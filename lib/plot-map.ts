// Label centres digitised from master-plan-2d.jpg. Coordinates use a 1600-wide
// reference raster cropped at (390, 256). These are navigation aids, not survey boundaries.
export type Plot = { id: number; x: number; y: number };
export const plots: Plot[] = [];

function line(from: number, to: number, x: number, y: number, endX: number, endY: number) {
  const count = Math.abs(to - from);
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    plots.push({ id: from + i * Math.sign(to - from), x: x + t * (endX - x), y: y + t * (endY - y) });
  }
}
function point(id: number, x: number, y: number) {
  plots.push({ id, x, y });
}

line(8, 1, 828, 60, 1084, 80);
line(9, 16, 821, 118, 1076, 146);
line(24, 17, 813, 202, 1068, 229);
line(25, 32, 805, 255, 1061, 282);
for (let i = 0; i < 5; i++) {
  line(38 + i * 12, 33 + i * 12, 915 - i * 12, 342 + i * 117, 1054 - i * 12, 357 + i * 117);
  line(39 + i * 12, 44 + i * 12, 910 - i * 12, 389 + i * 117, 1048 - i * 12, 403 + i * 117);
}
line(98, 93, 854, 927, 990, 942);
// 99 and 100 are green/common areas, never selectable as plots.
line(101, 112, 763, 1216, 796, 915);
line(113, 132, 802, 848, 856, 327);
line(133, 146, 810, 327, 760, 794);
point(147, 754, 839);
line(148, 155, 748, 914, 722, 1166);
point(156, 724, 1210);
line(157, 158, 730, 42, 726, 81);
line(159, 162, 683, 47, 571, 38);
point(163, 518, 36);
line(164, 169, 499, 86, 678, 103);
point(170, 721, 116);
line(171, 172, 716, 181, 713, 216);
line(173, 178, 668, 183, 487, 166);
line(179, 180, 432, 161, 394, 212);
line(181, 187, 445, 218, 661, 238);
point(188, 708, 253);
line(189, 202, 701, 315, 653, 783);
point(203, 648, 830);
line(204, 209, 643, 901, 627, 1081);
point(210, 618, 1134);
point(211, 572, 1122);
line(212, 219, 575, 1080, 596, 891);
line(220, 239, 600, 827, 654, 306);
point(240, 586, 300);
line(241, 242, 582, 332, 550, 303);
line(243, 245, 521, 300, 464, 295);
line(246, 249, 460, 342, 546, 351);
point(250, 578, 360);
line(251, 252, 575, 418, 572, 448);
line(253, 256, 538, 422, 455, 413);
line(257, 260, 449, 458, 532, 466);
point(261, 568, 478);
line(262, 263, 563, 534, 561, 565);
line(264, 273, 527, 537, 282, 512);
point(274, 236, 509);
line(275, 286, 218, 554, 522, 585);
point(287, 556, 595);
line(288, 289, 554, 651, 551, 682);
line(290, 300, 514, 652, 241, 628);
point(301, 212, 624);
line(302, 313, 208, 671, 509, 702);
point(314, 546, 712);
line(315, 316, 535, 798, 539, 769);
line(317, 327, 502, 772, 231, 746);
point(328, 200, 741);
line(329, 340, 195, 789, 497, 819);
point(341, 531, 830);
line(342, 343, 528, 886, 525, 915);
line(344, 358, 491, 889, 108, 851);
point(359, 75, 849);
point(360, 70, 894);
line(361, 375, 104, 899, 486, 934);
point(376, 522, 946);
line(377, 378, 507, 1014, 483, 1085);
line(379, 381, 470, 1010, 396, 1004);
point(382, 411, 1068);
line(383, 384, 320, 1030, 326, 988);
line(385, 391, 275, 1010, 61, 967);
plots.sort((a, b) => a.id - b.id);
