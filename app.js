import { routine } from "./routine.js";
import { showMove } from "./moves.js";

const byId = id => document.getElementById(id);
const welcome = byId("welcome");
const session = byId("session");
const figure = byId("figure");
const clock = byId("clock");
const sound = byId("sound");
const action = byId("action");
const motion = byId("motion");
const start = byId("start");
const step = byId("step");
const themePicker = byId("theme-picker");
const second = new URLSearchParams(location.search).get("speed") === "10" ? 100 : 1000;
const total = routine.reduce((sum, move) => sum + (move.seconds ?? 0), 0);
byId("steps").textContent = `${routine.length} steps`;
byId("duration").textContent = `${Math.floor(total / 60)}m ${total % 60}s timed`;
const segments = routine.map(() => byId("progress").appendChild(document.createElement("span")));

try {
  const savedTheme = localStorage.getItem("morning-routine.theme");
  const choice = [...themePicker.querySelectorAll("input")].find(input => input.value === savedTheme);
  if (choice) choice.checked = true;
} catch (error) {
  console.warn("Cannot read visual style preference.", error);
}

function applyTheme() {
  const theme = themePicker.querySelector(":checked").value;
  document.documentElement.dataset.theme = theme;
  return theme;
}

applyTheme();
themePicker.addEventListener("change", () => {
  const theme = applyTheme();
  try {
    localStorage.setItem("morning-routine.theme", theme);
  } catch (error) {
    console.warn("Cannot save visual style preference.", error);
  }
});

let index = -1;
const optionChoice = new Map();
let deadline;
let timer;
let paused = false;
let remaining;

function label(button, icon, text) {
  button.querySelector("use").setAttribute("href", `#${icon}`);
  button.querySelector("span").textContent = text;
}

let audio;
let soundOn = true;
try {
  soundOn = localStorage.getItem("morning-routine.sound") !== "off";
} catch (error) {
  console.warn("Cannot read sound preference.", error);
}

function renderSound() {
  sound.setAttribute("aria-pressed", String(soundOn));
  label(sound, soundOn ? "volume" : "mute", soundOn ? "Sound on" : "Sound off");
}

// Mobile browsers need a tap to allow audio, even when the first beep is later.
function unlockAudio() {
  if (!soundOn || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    audio.resume().catch(error => console.warn("Cannot resume sound.", error));
  } catch (error) {
    console.warn("Cannot start sound.", error);
  }
}

function cue() {
  navigator.vibrate?.(180);
  if (!soundOn || audio?.state !== "running") return;
  const oscillator = audio.createOscillator();
  const volume = audio.createGain();
  const now = audio.currentTime;
  oscillator.frequency.value = 740;
  volume.gain.setValueAtTime(0, now);
  volume.gain.linearRampToValueAtTime(.25, now + .015);
  volume.gain.exponentialRampToValueAtTime(.001, now + .45);
  oscillator.connect(volume).connect(audio.destination);
  oscillator.start(now);
  oscillator.stop(now + .45);
}

renderSound();
sound.addEventListener("click", () => {
  soundOn = !soundOn;
  renderSound();
  unlockAudio();
  try {
    localStorage.setItem("morning-routine.sound", soundOn ? "on" : "off");
  } catch (error) {
    console.warn("Cannot save sound preference.", error);
  }
});

let wakeLock;
let requestingLock = false;
async function keepAwake() {
  if (!navigator.wakeLock || requestingLock || wakeLock || document.hidden || session.hidden) return;
  requestingLock = true;
  try {
    const lock = await navigator.wakeLock.request("screen");
    if (session.hidden || document.hidden) {
      await lock.release();
    } else {
      wakeLock = lock;
      lock.addEventListener("release", () => {
        if (wakeLock === lock) wakeLock = null;
      }, { once: true });
    }
  } catch (error) {
    console.warn("Cannot keep the screen awake.", error);
  } finally {
    requestingLock = false;
  }
}

function showWelcome(finished) {
  session.hidden = step.hidden = true;
  welcome.hidden = byId("brand").hidden = false;
  wakeLock?.release().catch(error => console.warn("Cannot release screen lock.", error));
  wakeLock = null;
  figure.pauseAnimations();
  const heading = welcome.querySelector("h1");
  heading.textContent = finished ? "All done." : "Good morning!";
  welcome.querySelector("p").textContent = finished ? "Have a great day!" : "Let's wake your body up.";
  welcome.querySelector(".summary").hidden = finished;
  label(start, finished ? "repeat" : "play", finished ? "Start again" : "Start");
  heading.focus({ preventScroll: true });
}

function renderControls() {
  const manual = routine[index].seconds === null;
  clock.hidden = manual;
  motion.hidden = !manual;
  if (manual) label(action, "check", index === routine.length - 1 ? "Finish" : "Done");
  label(manual ? motion : action, paused ? "play" : "pause", paused ? "Resume" : "Pause");
}

function showGuide(move) {
  const next = routine[index + 1];
  byId("move").textContent = move.name;
  byId("message").textContent = move.message;
  const options = byId("options");
  const chosen = move.options?.[optionChoice.get(move) ?? 0];
  options.replaceChildren(...(move.options ?? []).map(option => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option.name;
    button.setAttribute("aria-pressed", String(option === chosen));
    button.addEventListener("click", () => {
      optionChoice.set(move, move.options.indexOf(option));
      showGuide(move);
      if (paused) figure.pauseAnimations();
    });
    item.append(button);
    return item;
  }));
  options.hidden = !move.options;
  byId("upcoming").textContent = next ? `Next up: ${next.name}.` : "Next up: All done!";
  showMove(chosen?.animation ?? move.animation);
}

function tick() {
  const left = deadline - Date.now();
  if (left <= 0) {
    goTo(index + 1, deadline);
    return;
  }
  const seconds = Math.ceil(left / second);
  const pad = n => String(n).padStart(2, "0");
  clock.textContent = index === 0 ? seconds : `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
  if (index > 0 && seconds <= 5 && routine[index + 1]?.seconds !== null) {
    byId("message").textContent = "Nice work.";
  }
  timer = setTimeout(tick, left - (seconds - 1) * second);
}

function goTo(target, startedAt = Date.now()) {
  clearTimeout(timer);
  paused = false;
  index = target;
  // Keep the original timeline after a delayed callback. Never skip a manual step.
  while (routine[index] && routine[index].seconds !== null) {
    deadline = startedAt + routine[index].seconds * second;
    if (deadline > Date.now()) break;
    startedAt = deadline;
    index++;
  }
  if (target > 0 || !session.hidden) cue();
  if (!routine[index]) {
    showWelcome(index >= routine.length);
    return;
  }

  const move = routine[index];
  welcome.hidden = byId("brand").hidden = true;
  session.hidden = step.hidden = false;
  step.textContent = `Step ${index + 1} of ${routine.length}`;
  segments.forEach((segment, i) => segment.classList.toggle("filled", i <= index));
  renderControls();
  showGuide(move);
  if (move.seconds !== null) tick();
}

function togglePause() {
  const timed = routine[index].seconds !== null;
  paused = !paused;
  if (paused) {
    clearTimeout(timer);
    remaining = deadline - Date.now();
    figure.pauseAnimations();
  } else {
    unlockAudio();
    figure.unpauseAnimations();
    if (timed) {
      deadline = Date.now() + remaining;
      tick();
    }
  }
  renderControls();
}

start.addEventListener("click", () => {
  unlockAudio();
  goTo(0);
  keepAwake();
  byId("move").focus({ preventScroll: true });
});
byId("back").addEventListener("click", () => goTo(index - 1));
byId("skip").addEventListener("click", () => goTo(index + 1));
motion.addEventListener("click", togglePause);
action.addEventListener("click", () => {
  if (routine[index].seconds === null) goTo(index + 1);
  else togglePause();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden || session.hidden) return;
  if (!paused && routine[index].seconds !== null) {
    clearTimeout(timer);
    tick();
  }
  keepAwake();
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(error => console.error("Offline setup failed.", error));
}
