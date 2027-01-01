// A pose gives the head, shoulders and hips, then each elbow/hand and knee/foot.
// Cat-cow adds a curve control point after the hips for the bend in the spine.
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
const circles = Array.from({ length: 24 }, (_, i) => {
  const angle = i * Math.PI / 12;
  const reach = 76 + 15 * Math.cos(angle);
  const lift = 19 * Math.sin(angle);
  return [
    upright,
    [160 - reach / 2, 85 + lift / 2, 160 - reach, 85 + lift],
    [160 + reach / 2, 85 + lift / 2, 160 + reach, 85 + lift],
    ...feet,
  ];
});
const floorArms = [[199, 168, 206, 198], [189, 173, 185, 207]];
const floorLegs = [[144, 198, 92, 198], [131, 207, 79, 207]];
const level = [221, 122, 193, 140, 134, 140];
const table = [level, ...floorArms, ...floorLegs];
const reachLeft = [level, [227, 141, 261, 139], floorArms[1], floorLegs[0], [86, 143, 39, 141]];
const reachRight = [level, floorArms[0], [225, 147, 258, 144], [85, 136, 36, 134], floorLegs[1]];
const swingCenter = [upright, [147, 116, 157, 148], [173, 116, 163, 148], ...feet];
const stretchRight = [
  upright, [126, 94, 94, 80], [179, 116, 206, 140],
  [151, 170, 151, 207], [178, 174, 206, 140],
];
const stretchLeft = [
  upright, [141, 116, 114, 140], [194, 94, 226, 80],
  [142, 174, 114, 140], [169, 170, 169, 207],
];
const mirror = pose => pose.map(part => part.map((value, i) => i % 2 ? value : 320 - value));
// Seated runner stretch, seen from the side: one leg long, the other bent, reaching for the toes.
const runnerTall = [
  [138, 116, 138, 146, 138, 198],
  [152, 166, 150, 190], [156, 168, 158, 192],
  [170, 201, 216, 201], [170, 172, 156, 203],
];
const runnerReach = [
  [176, 140, 162, 160, 138, 198],
  [186, 176, 210, 194], [190, 174, 214, 192],
  [170, 201, 216, 201], [170, 172, 156, 203],
];
// Butterfly, seen from the front: soles together, knees open, hands on the feet.
const butterflyUp = [
  [160, 114, 160, 144, 160, 194],
  [140, 172, 154, 196], [180, 172, 166, 196],
  [116, 184, 154, 203], [204, 184, 166, 203],
];
const butterflyDown = [
  [160, 114, 160, 144, 160, 194],
  [138, 174, 154, 198], [182, 174, 166, 198],
  [110, 196, 154, 203], [210, 196, 166, 203],
];
// Figure four on the back, seen from the side: one ankle on the other knee, then a gentle pull.
const fourRest = [
  [101, 190, 131, 198, 180, 200],
  [155, 182, 183, 162], [155, 178, 183, 158],
  [187, 163, 225, 163], [215, 186, 179, 170],
];
const fourPull = [
  [101, 190, 131, 198, 180, 200],
  [149, 180, 171, 164], [149, 176, 171, 160],
  [173, 165, 209, 158], [211, 184, 173, 174],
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
  circlesForward: [2, ...circles],
  circlesBackward: [2, circles[0], ...circles.slice(1).reverse()],
  birdDogs: [7.2, table, reachLeft, reachLeft, table, reachRight, reachRight],
  catCow: [6,
    [[218, 153, 193, 136, 134, 136, 163, 88], ...floorArms, ...floorLegs],
    [[213, 111, 193, 136, 134, 136, 163, 165], ...floorArms, ...floorLegs],
  ],
  kneelingRises: [3.2, sit, kneel, kneel],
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
  runner: [12, runnerTall, runnerReach, runnerReach, runnerTall,
    mirror(runnerTall), mirror(runnerReach), mirror(runnerReach), mirror(runnerTall)],
  butterfly: [2.6, butterflyUp, butterflyDown],
  figureFour: [12, fourRest, fourPull, fourPull, fourRest,
    mirror(fourRest), mirror(fourPull), mirror(fourPull), mirror(fourRest)],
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
  const circling = id.startsWith("circles");
  const easing = circling ? "" :
    `calcMode="spline" keySplines="${frames.slice(1).map(() => ".42 0 .58 1").join(";")}"`;
  const animate = (attribute, value) => {
    const values = frames.map(value).join(";");
    return `<animate attributeName="${attribute}" values="${values}" dur="${duration}s"
      ${easing} repeatCount="indefinite"/>`;
  };
  const limb = (index, color) => {
    const start = index < 3 ? 2 : 4;
    const path = animate("d", pose => `M${pose[0].slice(start, start + 2)} L${pose[index]}`);
    return `<path stroke="${color}">${path}</path>`;
  };
  const body = animate("d", ([pose]) => {
    const back = pose.length === 8 ? `Q${pose.slice(6)}` : "L";
    return `M${pose.slice(0, 2)} L${pose.slice(2, 4)} ${back} ${pose.slice(4, 6)}`;
  });
  const arrows = circling ? [-1, 1].map(side => `
    <path transform="translate(${160 + 76 * side} 85) scale(${side} ${id === "circlesForward" ? 1 : -1})"
      stroke="#ffdaaa" stroke-width="3" d="M-20 -20 A28 28 0 1 1 -10 26 l7 8 M-10 26 l10 -2"/>`).join("") : "";
  return `
    <g fill="none" stroke-width="12" stroke-linejoin="round" stroke-linecap="round">
      ${arrows}
      ${limb(3, "#ffb785")}${limb(1, "#ffb785")}
      ${limb(4, "#fff4dd")}
      <path stroke="#fff4dd">${body}</path>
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
