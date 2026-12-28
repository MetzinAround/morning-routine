// Times are in seconds. Use null for a step that waits for a tap.
export const routine = [
  {
    name: "Get ready", seconds: 5, animation: "ready",
    message: "Find a little space to move.",
  },
  {
    name: "Lymphatic hops", seconds: 30, animation: "hops",
    message: "Hop gently and land softly.",
  },
  {
    name: "Deep squat", seconds: 45, animation: "squat",
    message: "Sink slowly. Hold where it feels comfortable.",
  },
  {
    name: "Arm waves / half squat", seconds: 30, animation: "waves",
    message: "Bend your knees as you wave your arms.",
  },
  {
    name: "Golf swings", seconds: 30, animation: "golf",
    message: "Swing gently from side to side.",
  },
  {
    name: "High knees / thigh taps", seconds: 30, animation: "knees",
    message: "Lift one knee at a time and tap your thigh.",
  },
  {
    name: "Deep breathing", seconds: 60, animation: "breathe",
    message: "Breathe in as the circle grows. Breathe out as it shrinks.",
  },
  {
    name: "Tapping lymph nodes", seconds: 45, animation: "taps",
    message: "Tap lightly at your neck, collarbone and armpit.",
  },
  {
    name: "Sitting in seiza", seconds: 60, animation: "seiza",
    message: "Kneel and sit back gently on your heels.",
  },
  {
    name: "20 pushups", seconds: null, animation: "pushups",
    message: "You did the hard part. Now 20 pushups.",
  },
  {
    name: "Leg stretch", seconds: 60, animation: "stretch",
    message: "Strong! Now stretch your legs.",
  },
  {
    name: "Journal reminder", seconds: null, animation: "journal",
    message: "Take two minutes to write in your journal. One sentence counts.",
  },
];
