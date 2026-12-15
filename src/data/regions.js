// Calibrated to public/map-gb.webp (1200 x 1600, aspect ratio 3:4)
export const MAP_VIEWBOX = { width: 1200, height: 1600 };

export const MAP_REGIONS = [
  {
    id: 'oxford',
    cn: '牛津',
    en: 'Oxford',
    chapterId: '01-oxford',
    hit: { cx: 762, cy: 1245, rx: 52, ry: 42, rot: -10 },
    wash: [
      { cx: 760, cy: 1245, rx: 56, ry: 40, rot: -12 },
      { cx: 745, cy: 1252, rx: 38, ry: 30, rot: 8 },
    ],
    dots: [[762, 1245]],
    label: { x: 696, y: 1252, anchor: 'end' },
  },
  {
    id: 'shropshire',
    cn: '什罗普郡',
    en: 'Shropshire',
    chapterId: '02-shropshire-1',
    hit: { cx: 632, cy: 1088, rx: 56, ry: 52, rot: -8 },
    wash: [
      { cx: 628, cy: 1090, rx: 58, ry: 48, rot: -14 },
      { cx: 642, cy: 1078, rx: 40, ry: 34, rot: 12 },
    ],
    dots: [[630, 1088]],
    label: { x: 562, y: 1094, anchor: 'end' },
  },
  {
    id: 'midlands-nw',
    cn: '伯明翰 · 曼城',
    en: 'Midlands & North West',
    chapterId: '04-birmingham-manchester',
    hit: { cx: 690, cy: 1015, rx: 58, ry: 95, rot: -10 },
    wash: [
      { cx: 698, cy: 1072, rx: 46, ry: 42, rot: -8 },
      { cx: 676, cy: 958, rx: 52, ry: 46, rot: 10 },
      { cx: 688, cy: 1016, rx: 44, ry: 68, rot: -10 },
    ],
    dots: [
      [702, 1080],
      [672, 954],
    ],
    label: { x: 758, y: 1018, anchor: 'start' },
  },
  {
    id: 'cambridge',
    cn: '剑桥',
    en: 'Cambridge',
    chapterId: '05-cambridge',
    hit: { cx: 894, cy: 1168, rx: 56, ry: 48, rot: 8 },
    wash: [
      { cx: 896, cy: 1168, rx: 62, ry: 46, rot: 10 },
      { cx: 912, cy: 1158, rx: 40, ry: 34, rot: -12 },
    ],
    dots: [[894, 1168]],
    label: { x: 966, y: 1172, anchor: 'start' },
  },
  {
    id: 'london',
    cn: '伦敦',
    en: 'London',
    chapterId: '06-london',
    hit: { cx: 858, cy: 1278, rx: 54, ry: 42, rot: 6 },
    wash: [
      { cx: 860, cy: 1278, rx: 58, ry: 40, rot: 6 },
      { cx: 846, cy: 1284, rx: 38, ry: 30, rot: -10 },
    ],
    dots: [[858, 1278]],
    label: { x: 924, y: 1286, anchor: 'start' },
  },
  {
    id: 'durham',
    cn: '杜伦',
    en: 'Durham',
    chapterId: '07-durham',
    hit: { cx: 724, cy: 794, rx: 44, ry: 34, rot: -6 },
    wash: [
      { cx: 722, cy: 794, rx: 48, ry: 34, rot: -10 },
      { cx: 710, cy: 800, rx: 34, ry: 26, rot: 12 },
    ],
    dots: [[722, 794]],
    label: { x: 786, y: 804, anchor: 'start' },
  },
  {
    id: 'newcastle',
    cn: '纽卡斯尔',
    en: 'Newcastle',
    chapterId: '08-newcastle',
    hit: { cx: 724, cy: 742, rx: 46, ry: 34, rot: -8 },
    wash: [
      { cx: 722, cy: 742, rx: 50, ry: 34, rot: -10 },
      { cx: 708, cy: 748, rx: 36, ry: 26, rot: 8 },
    ],
    dots: [[724, 744]],
    label: { x: 786, y: 746, anchor: 'start' },
  },
  {
    id: 'central-belt',
    cn: '爱丁堡 · 格拉斯哥',
    en: 'Edinburgh & Glasgow',
    chapterId: '09-edinburgh-glasgow',
    hit: { cx: 552, cy: 622, rx: 94, ry: 50, rot: -12 },
    wash: [
      { cx: 604, cy: 612, rx: 56, ry: 38, rot: -8 },
      { cx: 498, cy: 632, rx: 56, ry: 40, rot: 10 },
      { cx: 552, cy: 622, rx: 84, ry: 38, rot: -10 },
    ],
    dots: [
      [604, 612],
      [498, 632],
    ],
    label: { x: 668, y: 612, anchor: 'start' },
  },
  {
    id: 'highlands',
    cn: '苏格兰高地',
    en: 'Highlands & Skye',
    chapterId: '10-highlands',
    hit: { cx: 430, cy: 405, rx: 145, ry: 125, rot: -16 },
    wash: [
      { cx: 340, cy: 412, rx: 78, ry: 72, rot: -20 },
      { cx: 505, cy: 418, rx: 96, ry: 78, rot: 12 },
      { cx: 435, cy: 330, rx: 92, ry: 68, rot: -14 },
    ],
    dots: [
      [332, 412],
      [512, 424],
    ],
    label: { x: 600, y: 368, anchor: 'start' },
  },
];

// Ten-year northward hairline journey shown when hovering 《不列颠之梦》
export const JOURNEY_PATH =
  'M 762 1245 Q 690 1180 630 1088 Q 672 1088 702 1080 Q 684 1018 672 954 Q 790 1055 894 1168 Q 886 1226 858 1278 Q 778 1045 722 794 L 724 744 Q 670 676 604 612 Q 552 624 498 632 Q 512 528 512 424 Q 422 414 332 412';
