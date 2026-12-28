// A pose gives the head, shoulders and hips, then each elbow/hand and knee/foot.
// All points are (x, y) pairs in the 320 x 260 illustration.
const upright = [160, 55, 160, 85, 160, 134];
const feet = [[141, 169, 136, 207], [179, 169, 184, 207]];
const arms = [[134, 111, 126, 141], [186, 111, 194, 141]];
const stand = [upright, ...arms, ...feet];
const squat = [
  [160, 105, 160, 135, 160, 184],
  [126, 138, 155, 118], [194, 138, 165, 118],
  [109, 163, 121, 207], [211, 163, 199, 207],
];
const kneel = [
  [165, 59, 165, 89, 165, 139],
  [153, 124, 143, 151], [170, 124, 160, 151],
  [160, 199, 109, 199], [176, 207, 121, 207],
];
const sit = [
  [137, 112, 136, 142, 128, 189],
  [150, 167, 171, 183], [159, 168, 187, 187],
  [181, 197, 111, 198], [195, 205, 121, 207],
];
const tap = (x, y) => [upright, [121, 82, 96, 62], [196, 114, x, y], ...feet];
const swingCenter = [upright, [147, 116, 157, 148], [173, 116, 163, 148], ...feet];
const stretchRight = [
  upright, [126, 94, 94, 80], [179, 116, 206, 140],
  [151, 170, 151, 207], [178, 174, 206, 140],
];
const stretchLeft = [
  upright, [141, 116, 114, 140], [194, 94, 226, 80],
  [142, 174, 114, 140], [169, 170, 169, 207],
];

// Repeated poses hold a position for part of the loop.
const moves = {
  ready: [3, stand, [[160, 51, 160, 81, 160, 132], ...arms, ...feet]],
  hops: [.95, stand, [
    [160, 34, 160, 64, 160, 113],
    [125, 80, 100, 105], [195, 80, 220, 105],
    [147, 149, 142, 185], [173, 149, 178, 185],
  ]],
  squat: [8, stand, squat, squat, squat, squat],
  waves: [2.6, [
    upright, [124, 76, 104, 45], [196, 76, 216, 45], ...feet,
  ], [
    [160, 83, 160, 113, 160, 162],
    [124, 119, 104, 147], [196, 119, 216, 147],
    [120, 173, 132, 207], [200, 173, 188, 207],
  ]],
  golf: [3, [
    [144, 54, 150, 84, 160, 134],
    [115, 88, 88, 63], [116, 94, 89, 70], ...feet,
  ], swingCenter, [
    [176, 54, 170, 84, 160, 134],
    [204, 94, 231, 70], [205, 88, 232, 63], ...feet,
  ], swingCenter],
  knees: [2.4, stand, [
    upright, [125, 99, 116, 126], [194, 104, 213, 82],
    [116, 134, 109, 173], feet[1],
  ], stand, [
    upright, [126, 104, 107, 82], [195, 99, 204, 126],
    feet[0], [204, 134, 211, 173],
  ]],
  breathe: [8, stand, [
    [160, 50, 160, 80, 160, 134],
    [123, 87, 93, 70], [197, 87, 227, 70], ...feet,
  ]],
  taps: [4.8,
    tap(193, 65), tap(169, 75), tap(193, 65), tap(169, 75),
    tap(182, 68), tap(154, 86), tap(182, 68), tap(154, 86),
    tap(169, 77), tap(140, 93), tap(169, 77), tap(140, 93),
  ],
  seiza: [9, kneel, sit, sit, sit, sit, sit],
  pushups: [2.4, [
    [239, 124, 210, 135, 161, 156],
    [199, 166, 205, 198], [209, 171, 218, 207],
    [121, 174, 81, 198], [124, 181, 91, 207],
  ], [
    [245, 175, 215, 178, 162, 185],
    [180, 167, 205, 198], [184, 174, 218, 207],
    [121, 189, 81, 198], [124, 196, 91, 207],
  ]],
  stretch: [10, stand, stretchRight, stretchRight, stand, stretchLeft, stretchLeft],
};

const journal = `
  <g stroke-linejoin="round" stroke-linecap="round">
    <path d="M83 95Q120 87 160 104Q200 87 237 95V193Q200 185 160 201Q120 185 83 193Z" fill="#fb996d" stroke="#362d51" stroke-width="5"/>
    <path d="M89 83Q122 76 160 94Q198 76 231 83V180Q198 173 160 191Q122 173 89 180Z" fill="#fff4d8"/>
    <path d="M160 95V189M106 106l36 5M106 125l36 5M106 144l24 3M177 156l35-6" fill="none" stroke="#cb9b87" stroke-width="4"/>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0;12 -7;15 0;25 -8;0 0" dur="3s" repeatCount="indefinite"/>
      <g transform="translate(172 139) rotate(31)">
        <path d="M0 0L-10-23V-93H10V-23Z" stroke="#362d51" stroke-width="4" fill="#ffb461"/>
        <path d="M-8-23H8L0-4Z" fill="#fff1bc"/>
        <path d="M-9-76H9V-90H-9Z" fill="#ee8178"/>
      </g>
    </g>
  </g>`;

function person(id) {
  const [duration, ...frames] = moves[id];
  frames.push(frames[0]);
  const animate = (attribute, value) => {
    const values = frames.map(value).join(";");
    const easing = frames.slice(1).map(() => ".42 0 .58 1").join(";");
    return `<animate attributeName="${attribute}" values="${values}" dur="${duration}s"
      calcMode="spline" keySplines="${easing}" repeatCount="indefinite"/>`;
  };
  const limb = (index, color) => {
    const start = index < 3 ? 2 : 4;
    const path = animate("d", pose => `M${pose[0].slice(start, start + 2)} L${pose[index]}`);
    return `<path stroke="${color}">${path}</path>`;
  };
  const breath = id === "breathe" ? `
    <circle cx="160" cy="130" r="60" fill="#ffedba44" stroke="#ffdda5" stroke-width="3">
      <animate attributeName="r" values="50;110;50" dur="8s" repeatCount="indefinite"/>
    </circle>` : "";
  return `${breath}
    <g fill="none" stroke-width="12" stroke-linejoin="round" stroke-linecap="round">
      ${limb(3, "#ffb785")}${limb(1, "#ffb785")}
      ${limb(4, "#fff4dd")}
      <path stroke="#fff4dd">${animate("d", ([body]) => `M${body.slice(0, 2)} L${body.slice(2)}`)}</path>
      ${limb(2, "#fff4dd")}
    </g>
    <circle r="17" fill="#fff4dd" stroke="#fff4dd" stroke-width="2">
      ${animate("cx", ([body]) => body[0])}${animate("cy", ([body]) => body[1])}
    </circle>`;
}

export function showMove(id) {
  const figure = document.getElementById("figure");
  document.getElementById("pose").innerHTML = id === "journal" ? journal : person(id);
  figure.setCurrentTime(0);
  figure.unpauseAnimations();
}
