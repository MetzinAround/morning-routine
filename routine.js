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
    name: "Deep squat hold", seconds: 45, animation: "squat",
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
    name: "Arm circles forward", seconds: 30, animation: "circlesForward",
    message: "Hold your arms out and circle forward.",
  },
  {
    name: "Arm circles backward", seconds: 30, animation: "circlesBackward",
    message: "Switch direction. Circle backward.",
  },
  {
    name: "Bird dogs", seconds: 45, animation: "birdDogs",
    message: "Reach out with one arm and the opposite leg. Switch sides.",
  },
  {
    name: "Cat-cow", seconds: 45, animation: "catCow",
    message: "Round your back, then gently arch it.",
  },
  {
    name: "Kneeling rises", seconds: 60, animation: "kneelingRises",
    message: "From your heels, rise to tall kneeling. Squeeze, then sit back slowly.",
  },
  {
    name: "20 pushups", seconds: null, animation: "pushups",
    message: "You did the hard part. Now 20 pushups.",
  },
  {
    name: "Leg stretch", seconds: 120, animation: "stretch",
    message: "Pick any stretch. Aim for 30 seconds each.",
    options: [
      { name: "Hamstring stretch", animation: "stretch" },
      { name: "Sitting runner stretch", animation: "runner" },
      { name: "Butterfly", animation: "butterfly" },
      { name: "Figure four", animation: "figureFour" },
    ],
  },
  {
    name: "Journal reminder", seconds: null, animation: "journal",
    message: "Take two minutes to write in your journal. One sentence counts.",
  },
];
