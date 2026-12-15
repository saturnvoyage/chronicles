import md_01 from '../../content/01-oxford.md?raw';
import md_02 from '../../content/02-shropshire-1.md?raw';
import md_03 from '../../content/03-shropshire-2.md?raw';
import md_04 from '../../content/04-birmingham-manchester.md?raw';
import md_05 from '../../content/05-cambridge.md?raw';
import md_06 from '../../content/06-london.md?raw';
import md_07 from '../../content/07-durham.md?raw';
import md_08 from '../../content/08-newcastle.md?raw';
import md_09 from '../../content/09-edinburgh-glasgow.md?raw';
import md_10 from '../../content/10-highlands.md?raw';
import md_11 from '../../content/11-postscript.md?raw';

export const BOOK_META = {
  title: '英伦十记',
  author: 'Hilda Xiao',
  year: '2026',
  publication: '兔博之土星漫游',
  copyright: '© 2026 Hilda Xiao · 首发于公众号「兔博之土星漫游」· CC BY-NC-ND 4.0',
};

export const chapters = [
  {
    id: '01-oxford',
    index: '一',
    title: '牛津的夏天',
    subtitle: '英伦十记之一',
    date: '4月28日',
    region: 'oxford',
    place: '牛津 · Oxford',
    anchor: [0.635, 0.785],
    content: md_01,
  },
  {
    id: '02-shropshire-1',
    index: '二',
    title: '什罗普郡一少年（上）',
    subtitle: '英伦十记之二',
    date: '6月1日',
    region: 'shropshire',
    place: '什罗普郡 · Shropshire',
    anchor: [0.515, 0.695],
    content: md_02,
  },
  {
    id: '03-shropshire-2',
    index: '三',
    title: '什罗普郡一少年（下）',
    subtitle: '英伦十记之三',
    date: '6月6日',
    region: 'shropshire',
    place: '什罗普郡 · Shropshire',
    anchor: [0.515, 0.695],
    content: md_03,
  },
  {
    id: '04-birmingham-manchester',
    index: '四',
    title: '从伯明翰到曼城',
    subtitle: '英伦十记之四',
    date: '6月20日',
    region: 'midlands-nw',
    place: '伯明翰与曼城 · Midlands & North West',
    anchor: [0.545, 0.625],
    content: md_04,
  },
  {
    id: '05-cambridge',
    index: '五',
    title: '剑桥的星空',
    subtitle: '英伦十记之五',
    date: '7月4日',
    region: 'cambridge',
    place: '剑桥 · Cambridge',
    anchor: [0.725, 0.74],
    content: md_05,
  },
  {
    id: '06-london',
    index: '六',
    title: '伦敦碎片',
    subtitle: '英伦十记之六',
    date: '7月10日',
    region: 'london',
    place: '伦敦 · London',
    anchor: [0.705, 0.815],
    content: md_06,
  },
  {
    id: '07-durham',
    index: '七',
    title: '杜伦晚钟',
    subtitle: '英伦十记之七',
    date: '7月30日',
    region: 'durham',
    place: '杜伦 · Durham',
    anchor: [0.595, 0.495],
    content: md_07,
  },
  {
    id: '08-newcastle',
    index: '八',
    title: '纽卡斯尔的桥',
    subtitle: '英伦十记之八',
    date: '8月22日',
    region: 'newcastle',
    place: '纽卡斯尔 · Newcastle',
    anchor: [0.585, 0.465],
    content: md_08,
  },
  {
    id: '09-edinburgh-glasgow',
    index: '九',
    title: '经爱丁堡往格拉斯哥',
    subtitle: '英伦十记之九',
    date: '9月12日',
    region: 'central-belt',
    place: '爱丁堡与格拉斯哥 · Central Belt',
    anchor: [0.455, 0.395],
    content: md_09,
  },
  {
    id: '10-highlands',
    index: '十',
    title: '高地漫游',
    subtitle: '英伦十记之十',
    date: '9月26日',
    region: 'highlands',
    place: '苏格兰高地 · Highlands & Skye',
    anchor: [0.345, 0.255],
    content: md_10,
  },
  {
    id: '11-postscript',
    index: '跋',
    title: '不列颠之梦',
    subtitle: '英伦十记之后记',
    date: '12月4日',
    region: 'all',
    place: '不列颠 · Great Britain',
    anchor: [0.52, 0.56],
    content: md_11,
  },
];
