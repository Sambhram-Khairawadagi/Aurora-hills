// Static illustration traced from public/images/master-plan-2d.jpg, in source pixel coordinates.
// Run with node scripts/draw-layout.cjs to write the SVG to standard output.
// Export the 1120 x 1440 SVG in Chromium at 4x for the full-size JPEG, then resize
// the lossless render to 1344 and 1008 pixels wide for the two WebP previews.
// This is a visual guide. Never use these paths as surveyed boundaries or live inventory.
const assert = require("node:assert/strict");
const cells = new Map();
const lerp = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const path = (points) => points.map((p) => p.map((x) => +x.toFixed(2)).join(",")).join(" ");
function cell(id, ...corners) {
  assert.ok(!cells.has(id), "Repeated number " + id);
  cells.set(id, corners);
}
// A strip between two edges. Cuts follow shared parcel lines, including wider end plots.
function strip(a, b, start, end, cuts = []) {
  const n = Math.abs(a - b) + 1,
    at = (i) => lerp(start[0], end[0], cuts[i] ?? i / n);
  const lower = (i) => lerp(start[1], end[1], cuts[i] ?? i / n);
  for (let i = 0; i < n; i++) cell(a + i * Math.sign(b - a), at(i), at(i + 1), lower(i + 1), lower(i));
}
function pair(a, b, c, d, top, mid, base, cuts = []) {
  strip(a, b, [top[0], mid[0]], [top[1], mid[1]], cuts);
  strip(c, d, [mid[0], base[0]], [mid[1], base[1]], cuts);
}
// East blocks
pair(
  8,
  1,
  9,
  16,
  [
    [907, 210],
    [1125, 220],
  ],
  [
    [902, 261],
    [1119, 282],
  ],
  [
    [898, 302],
    [1115, 324],
  ],
);
pair(
  24,
  17,
  25,
  32,
  [
    [895, 323],
    [1112, 346],
  ],
  [
    [891, 363],
    [1108, 384],
  ],
  [
    [887, 403],
    [1104, 425],
  ],
);
for (let i = 0; i < 5; i++) {
  const x = 974 - i * 9.2,
    y = 434 + i * 87.8;
  pair(
    38 + i * 12,
    33 + i * 12,
    39 + i * 12,
    44 + i * 12,
    [
      [x, y],
      [x + 127, y + 13],
    ],
    [
      [x - 3.5, y + 34],
      [x + 123.5, y + 47],
    ],
    [
      [x - 7, y + 69],
      [x + 120, y + 82],
    ],
  );
}
strip(
  98,
  93,
  [
    [930, 873],
    [926, 907],
  ],
  [
    [1056, 886],
    [1053, 920],
  ],
);
// Long north-south strips
const col = (a, b, x1, y1, x2, y2, x3, y3, x4, y4, cuts) =>
  strip(
    a,
    b,
    [
      [x1, y1],
      [x2, y2],
    ],
    [
      [x3, y3],
      [x4, y4],
    ],
    cuts,
  );
col(
  132,
  113,
  926,
  429,
  954,
  432,
  883,
  847,
  912,
  850,
  Array.from({ length: 20 }, (_, i) => (i * 20.48) / 418),
);
col(133, 146, 885, 425, 926, 429, 846, 803, 887, 807);
cell(147, [846, 803], [887, 807], [883, 847], [841, 843]);
col(112, 101, 880, 869, 909, 872, 853, 1123, 882, 1126);
col(148, 155, 839, 865, 880, 869, 816, 1084, 857, 1088);
cell(156, [816, 1084], [857, 1088], [853, 1123], [826, 1120]);
// Upper west, tapered end sites
col(157, 157, 824, 206, 867, 208, 821, 239, 864, 242);
col(158, 158, 821, 239, 864, 242, 818, 265, 861, 269);
cell(170, [818, 265], [861, 269], [858, 298], [815, 294]);
strip(
  162,
  159,
  [
    [713, 201],
    [709, 241],
  ],
  [
    [824, 206],
    [820, 251],
  ],
);
cell(163, [681, 199], [713, 201], [709, 241], [657, 236]);
cell(164, [657, 236], [683, 238.5], [679, 278], [630, 274]);
// 164–169 share the second row, whose left edge starts farther west.
strip(
  165,
  169,
  [
    [683, 238.5],
    [679, 278],
  ],
  [
    [820, 251],
    [815, 294],
  ],
);
col(171, 172, 813, 314, 855, 318, 808, 368, 850, 372);
cell(188, [808, 368], [850, 372], [847, 399], [805, 395]);
strip(
  178,
  173,
  [
    [647, 297],
    [643, 337],
  ],
  [
    [813, 314],
    [809, 353],
  ],
);
strip(
  181,
  187,
  [
    [617, 334],
    [613, 375],
  ],
  [
    [809, 353],
    [805, 395],
  ],
);
cell(179, [616, 294], [647, 297], [643, 337], [592, 332]);
cell(180, [592, 332], [617, 334], [613, 375], [565, 370]);
col(
  239,
  220,
  775,
  413,
  802,
  416,
  733,
  834,
  759,
  837,
  Array.from({ length: 20 }, (_, i) => (i * 20.35) / 421),
);
col(189, 202, 802, 416, 844, 420, 763.6, 794, 806.6, 798);
cell(203, [763.6, 794], [806.6, 798], [802, 841], [759, 837]);
col(204, 209, 757, 856, 799, 860, 741, 1019, 782, 1023);
cell(210, [741, 1019], [782, 1023], [777, 1073], [737, 1061]);
col(219, 212, 730, 853, 757, 856, 713, 1016, 741, 1019);
cell(211, [713, 1016], [741, 1019], [737, 1061], [709, 1053]);
// West and southwest
function terrace(top, mid, base, side, sideBottom, n, first, last, firstBelow, lastBelow, cuts) {
  pair(
    first,
    last,
    firstBelow,
    lastBelow,
    [top, side],
    [mid, lerp(side, sideBottom, 0.5)],
    [base, sideBottom],
    cuts,
  );
  const right = [side[0] + 35, side[1] + 3.6],
    rightBase = [sideBottom[0] + 35, sideBottom[1] + 3.6];
  strip(n, n + 1, [side, right], [lerp(side, sideBottom, 2 / 3), lerp(right, rightBase, 2 / 3)]);
  cell(lastBelow + 1, lerp(side, sideBottom, 2 / 3), lerp(right, rightBase, 2 / 3), rightBase, sideBottom);
}
terrace(
  [634, 398],
  [631, 432],
  [627, 466],
  [719, 407],
  [712, 475],
  240,
  245,
  242,
  246,
  249,
  [0, 0.28, 0.52, 0.76, 1],
);
terrace(
  [625, 486],
  [622, 520],
  [618, 554],
  [710, 495],
  [703, 563],
  251,
  256,
  253,
  257,
  260,
  [0, 0.28, 0.52, 0.76, 1],
);
terrace([498, 563], [494, 597], [491, 631], [702, 584], [695, 652], 262, 273, 264, 277, 286);
cell(274, [469, 560], [498, 563], [494, 597], [449, 592]);
strip(
  275,
  276,
  [
    [449, 592],
    [445, 627],
  ],
  [
    [494, 597],
    [491, 631],
  ],
);
terrace([443, 645], [440, 680], [436, 715], [692, 671], [685, 741], 288, 301, 290, 302, 313);
terrace([434, 735], [431, 770], [427, 804], [683, 761], [676, 830], 315, 328, 317, 329, 340);
terrace([336, 813], [333, 848], [329, 883], [674, 848], [667, 918], 342, 359, 344, 360, 375, [
  0,
  ...Array.from({ length: 15 }, (_, i) => (32 + 20.4 * i) / 338),
  1,
]);
strip(
  391,
  385,
  [
    [327, 902],
    [324, 935],
  ],
  [
    [519, 922],
    [513, 990],
  ],
);
col(384, 383, 519, 922, 560, 926, 513, 990, 552, 1002, [0, 0.47, 1]);
strip(
  381,
  379,
  [
    [580, 929],
    [576, 969],
  ],
  [
    [664, 938],
    [660, 977],
  ],
);
cell(377, [664, 938], [700, 942], [695, 980], [660, 977]);
cell(382, [576, 969], [631, 974], [626, 1027], [572, 1010]);
cell(378, [631, 974], [695, 980], [689, 1046], [626, 1027]);
assert.equal(cells.size, 389);
for (let i = 1; i <= 391; i++) assert.equal(cells.has(i), i !== 99 && i !== 100, "Missing number " + i);

// Static art direction. The plan stays orthographic so rear plots do not shrink.
let seed = 763,
  rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
const palette = ["#466639", "#719542", "#98ad5a", "#316547", "#264932", "#628049"];
const treeDefs = Array.from({ length: 5 }, (_, i) => {
  let tree = '<circle fill="#26462b" r="8.6"/>';
  for (let j = 0; j < 60; j++) {
    const angle = j * 2.4,
      radius = 8 * Math.sqrt(rand()),
      x = radius * Math.cos(angle),
      y = radius * Math.sin(angle);
    tree +=
      '<circle cx="' +
      x.toFixed(2) +
      '" cy="' +
      y.toFixed(2) +
      '" r="' +
      (1.1 + rand() * 2.3).toFixed(1) +
      '" fill="' +
      palette[(i + Math.floor(rand() * 6)) % 6] +
      '"/>';
  }
  return '<g id="t' + i + '">' + tree + '<circle r="10" fill="url(#light)"/></g>';
}).join("");
const outline =
  "M677 85L1170 107L1166 222L1125 220L1053 920L1030 1141L1050 1143L1048 1164L1027 1162L1006 1369L854 1295L860 1332L820 1339L777 1073L709 1053L689 1046L572 1010L570 1035L549 1032L552 1002L324 935L322 957L301 955L304 925L210 896L270 808L226 804L229 784L282 790L546 388L525 386L527 366L565 370L616 294L586 291L589 270L630 274L681 199Z";
const gardens = [
  [
    [548, 388],
    [614, 395],
    [598, 553],
    [450, 538],
  ],
  [
    [423, 580],
    [405, 802],
    [282, 790],
  ],
  [
    [270, 808],
    [317, 813],
    [304, 925],
    [210, 896],
  ],
  [
    [926, 914],
    [1053, 927],
    [1030, 1141],
    [903, 1128],
  ],
  [
    [830, 1141],
    [1027, 1162],
    [1006, 1369],
    [854, 1295],
  ],
];
let svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="120 12 1120 1440" width="1120" height="1440" font-family="Arial,sans-serif">
<title>The Aurora Hills • Dharwad | Illustrated site layout</title>
<desc>Numbered plots based on the developer’s layout. Green areas 99 and 100 are common spaces. For orientation only.</desc>
<defs>
<linearGradient id="paper" x2=".8" y2="1"><stop stop-color="#fcf8ed"/><stop offset="1" stop-color="#e2e5d8"/></linearGradient>
<linearGradient id="paving" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#687974"/><stop offset="1" stop-color="#394d4b"/></linearGradient>
<linearGradient id="lot" x2=".78" y2="1"><stop stop-color="#fff6d9"/><stop offset=".6" stop-color="#f7e4bc"/><stop offset="1" stop-color="#e3c28a"/></linearGradient>
<linearGradient id="park" x2=".4" y2="1"><stop stop-color="#adc784"/><stop offset="1" stop-color="#739560"/></linearGradient>
<linearGradient id="light" x2=".65" y2="1"><stop stop-color="#ffeb93" stop-opacity=".55"/><stop offset=".45" stop-color="#fbea84" stop-opacity=".07"/><stop offset="1" stop-color="#0c2c26" stop-opacity=".66"/></linearGradient>
<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="11"/></filter>
<filter id="fall" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
<path id="base" d="${outline}"/>${treeDefs}
</defs>
<rect x="120" y="12" width="1120" height="1440" fill="url(#paper)"/>`;
for (let i = 0; i < 40; i++)
  svg +=
    '<path fill="none" stroke="#76856f" stroke-width=".65" opacity=".12" transform="translate(' +
    -i * 9 +
    " " +
    i * 15 +
    ')" d="M80 505 Q250 548 470 352T1030 180T1720 225"/>';
svg += `<use xlink:href="#base" fill="#162d24" transform="translate(15 26)" opacity=".46" filter="url(#soft)"/>`;
for (let y = 15; y > 0; y--)
  svg +=
    '<use xlink:href="#base" transform="translate(' +
    y * 0.4 +
    " " +
    y +
    ')" fill="' +
    (y > 12 ? "#4d5947" : y > 6 ? "#9a8258" : y > 4 ? "#edd49f" : "#6b785c") +
    '"/>';
svg += `<use xlink:href="#base" fill="url(#paving)" stroke="#faf5da" stroke-width="2"/>
<path d="M679 142L1167 165" stroke="#e3ddba" stroke-width="12"/>
<path d="M682 111L1165 134 M683 161L1165 184" stroke="#f7e8c8" stroke-dasharray="10 9" stroke-width="1.6" opacity=".8"/>`;
let shade = "",
  parcels = "",
  numbers = "",
  trees = "";
function tree(x, y, r) {
  const s = (r / 10).toFixed(2);
  trees +=
    '<g transform="translate(' +
    x.toFixed(2) +
    " " +
    y.toFixed(2) +
    ") scale(" +
    s +
    ')"><ellipse cx="3.8" cy="5.2" rx="10" ry="10.2" fill="#142515" opacity=".35"/><use xlink:href="#t' +
    Math.floor(rand() * 5) +
    '"/></g>';
}
function row(a, b, step, size) {
  const count = Math.max(1, Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
  for (let i = 0; i < count; i++) tree(...lerp(a, b, (i + 0.5) / count), size * (0.84 + rand() * 0.26));
}
for (const pts of gardens) {
  const center = lerp(lerp(pts[0], pts[1], 0.5), lerp(pts[2], pts[3] || pts[2], 0.5), 0.5);
  const shape = path(pts);
  svg += '<polygon points="' + shape + '" fill="url(#park)" stroke="#fff3bc" stroke-width="2"/>';
  const inset = pts.map((p) => lerp(p, center, 0.17));
  for (let i = 0; i < pts.length; i++) row(inset[i], inset[(i + 1) % pts.length], 16, 9.3);
}
for (const [a, z] of [
  [
    [916, 188],
    [1100, 196],
  ],
  [
    [697, 177],
    [866, 185],
  ],
  [
    [888, 220],
    [879, 299],
  ],
  [
    [874, 320],
    [866, 401],
  ],
  [
    [864, 429],
    [823, 833],
  ],
  [
    [818, 868],
    [798, 1078],
  ],
])
  row(a, z, 9, 4.7);
// Isolated canopy symbols echo the perimeter planting in the reference.
for (const [x, y, r] of [
  [601, 214, 30],
  [521, 313, 23],
  [400, 500, 22],
  [238, 730, 25],
  [356, 980, 25],
  [495, 1031, 25],
  [600, 1068, 24],
  [731, 1134, 24],
  [1131, 938, 28],
  [1142, 828, 22],
  [1150, 670, 29],
  [1162, 503, 24],
  [1154, 378, 18],
  [1168, 269, 29],
]) {
  svg +=
    '<ellipse cx="' +
    (x + 8) +
    '" cy="' +
    (y + 12) +
    '" rx="' +
    r +
    '" ry="' +
    r +
    '" fill="#243621" opacity=".27" filter="url(#soft)"/>';
  tree(x, y, r);
  for (let j = 0; j < 13; j++) {
    const angle = j * 2.4,
      dist = r * 0.67 * Math.sqrt(rand());
    tree(x + Math.cos(angle) * dist, y + Math.sin(angle) * dist, r * (0.28 + rand() * 0.28));
  }
}
for (const [n, pts] of cells) {
  const [x, y] = lerp(lerp(pts[0], pts[1], 0.5), lerp(pts[2], pts[3], 0.5), 0.5);
  const d = path(pts);
  shade += '<polygon points="' + d + '"/>';
  parcels +=
    '<polygon points="' +
    d +
    '" fill="url(#lot)" stroke="#806542" stroke-width=".9" stroke-linejoin="round"/>';
  parcels +=
    '<polygon points="' +
    path(pts.map((p) => lerp(p, [x, y], 0.099))) +
    '" fill="none" stroke="#fffbed" stroke-width=".8" opacity=".75"/>';
  numbers +=
    "<text " +
    (n > 239 ? 'textLength="14.8" lengthAdjust="spacingAndGlyphs" ' : "") +
    'x="' +
    x.toFixed(1) +
    '" y="' +
    (y + 3.35).toFixed(1) +
    '">' +
    n +
    "</text>";
}
svg +=
  '<g transform="translate(3 5)" opacity=".8" fill="#11271e" filter="url(#fall)">' +
  shade +
  '</g><g transform="translate(1 3.3)" fill="#a08255">' +
  shade +
  "</g>" +
  parcels +
  trees;
svg += '<g fill="#192e27" text-anchor="middle" font-size="10.5" font-weight="bold">' + numbers + "</g>";
svg += `<g fill="#183b2d" text-anchor="middle" font-weight="bold" font-size="13">
<text x="979" y="1029">99</text><text x="926" y="1247">100</text></g>
<g fill="#163f34"><text font-size="15" letter-spacing="4" x="195" y="118">DHARWAD</text>
<text font-family="Georgia,serif" font-size="48" x="193" y="182">The Aurora Hills</text>
<path stroke="#a5854b" stroke-width="2" d="M196 215h76"/>
<text font-size="16" letter-spacing="2" x="196" y="256">SITE LAYOUT</text>
<g transform="translate(274 1114) rotate(72)">
<circle r="41" fill="none" stroke="#657e6c" stroke-width="1.4"/>
<path d="M0 -50 L11 23 L0 13 L-11 23Z"/><path d="M0 -50 L11 23 L0 13Z" fill="#b4945b"/>
<text x="0" y="-61" text-anchor="middle" font-size="17" font-weight="bold">N</text></g>
<g font-size="20">
<rect x="206" y="1216" width="21" height="19" fill="url(#lot)" stroke="#987a51"/><text x="246" y="1232">Villa plots</text>
<rect x="206" y="1259" width="21" height="19" fill="#536461"/><text x="246" y="1275">Roads</text>
<rect x="206" y="1302" width="21" height="19" fill="#84a568"/><text x="246" y="1318">Parks and common areas</text>
</g><text x="206" y="1384" font-size="15">Illustration only. Refer to the original plan for boundaries.</text>
</g></svg>`;
process.stdout.write(svg);
