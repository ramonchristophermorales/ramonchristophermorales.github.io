// Pixel art drawn as text: one character is one pixel, "." is empty.
// `half` sprites hold only the left side and are mirrored.
const mirror = (rows: string[]) => rows.map((r) => r + [...r].reverse().join(''));

export const palette: Record<string, string> = {
  k: '#1f1733', // ink
  w: '#ffffff',
  s: '#eab890',
  d: '#c98a66',
  h: '#352c47', // hair
  b: '#2f66ad', // shirt
  n: '#234875',
  g: '#4fae4a',
  G: '#2f7d3c',
  l: '#9add5c',
  o: '#8f5736',
  O: '#5c3526',
  t: '#d8a266',
  y: '#ffcc3d',
  Y: '#d98518',
  r: '#e2433b',
  R: '#a32638',
  f: '#ff7a2b', // fire
  a: '#b5b0c6',
  A: '#5d5672',
  p: '#a58bf0',
  P: '#6f52c4',
  e: '#fbeecb', // parchment
};

const body = mirror([
  '...kkkkk',
  '..khhhhh',
  '.khhhhhh',
  '.khhhhss',
  '.khhssss',
  '.khsskss',
  '.kssskss',
  '.kdsssss',
  '..kdssdd',
  '...kkkkk',
  '..kbbbbb',
  '.kbbbbbb',
  'kbkbbbbb',
  'kskbbbbb',
  'kskbbbbb',
  '.kknnnnn',
]);

export const sprites = {
  portrait: mirror([
    '.....kkkkk',
    '...kkhhhhh',
    '..khhhhhhh',
    '.khhhhhhhh',
    '.khhhhhhhh',
    '.khhhhhsss',
    '.khhssssss',
    '.khskkksss',
    'kkssssssss',
    'ksssswksss',
    'kdssswksss',
    '.kssssssss',
    '.kssssssdd',
    '.kssskssss',
    '..kssskkkk',
    '..kdssssss',
    '...kkdssss',
    '..kkbkdddd',
    '.kbbbbkdss',
    'kbbbbbbkkk',
    'kbbbbbbbbb',
    'kbbnbbbbbb',
  ]),
  hero: [...body, ...mirror(['...kAAAA', '...kAAAk', '...kAAk.', '...kAAk.', '..kkkkk.'])],
  heroStep: [...body, '...kAAAAAAAAk...', '..kAAAkkAAAAk...', '..kAAk..kkAAk...', '.kkkkk...kkkkk..', '................'],
  tree: mirror([
    '.....kkk',
    '...kkgll',
    '..kggggl',
    '.kgggggg',
    'kGgggggl',
    'kGGggggg',
    'kGGggggg',
    '.kGGgggg',
    'kGgggggg',
    'kGGGgggg',
    '.kGGGGGg',
    '..kkkkGG',
    '.....kko',
    '......ko',
    '......kO',
    '.....kkO',
  ]),
  house: mirror([
    '.........kkk',
    '.......kkrrr',
    '.....kkrrrrr',
    '...kkrrrrrrr',
    '.kkrrrrrrrrr',
    'kRRRRRRRRRRR',
    'kkkkkkkkkkkk',
    '..keeeeeeeee',
    '..kekkkkeekk',
    '..kekyykekoo',
    '..kekyykekoo',
    '..kekkkkekoo',
    '..keeeeeekoO',
    '..kttttttkoo',
    '..kttttttkoo',
    '..kkkkkkkkkk',
  ]),
  sign: ['.kkkkkkkkkkkk.', 'kttttttttttttk', 'ktOOtOOOtOOttk', 'kttttttttttttk', 'ktOOOtOOtOOttk', 'koooooooooooOk', '.kkkkkkkkkkkk.', '.....koOk.....', '.....koOk.....', '.....koOk.....', '.....koOk.....'],
  cloud: ['.......wwwwww...........', '.....wwwwwwwwww..wwww...', '...wwwwwwwwwwwwwwwwwww..', '.wwwwwwwwwwwwwwwwwwwwww.', 'wwwwwwwwwwwwwwwwwwwwwwww', '..wwwwwwwwwwwwwwwwwwww..'],
  coin: ['..kkkk..', '.kyyyyk.', 'kywyyyYk', 'kywyYyYk', 'kywyYyYk', 'kyyyyyYk', '.kYYYYk.', '..kkkk..'],
  scroll: ['.kkkkkkkkkkkk...', 'keeeeeeeeeeeek..', 'ktkeeeeeeeeeek..', '.kkeOOOOOOeeek..', '..keeeeeeeeeek..', '..keOOOOOOOeek..', '..keeeeeeeeeek..', '..keOOOOeeeeek..', '..keeeeerreeek..', '..keeeerrrreek..', '..keeeerRRreek..', '..keeeeeRReeekkk', '..kkkkkkkkkkkeek', '..ktttttttttttek', '...kkkkkkkkkkkk.'],
  bug: mirror(['...P....', '....P.kk', '.....kpp', '..P.kpwk', '...Pkppp', '....kkkk', '.PPkpppk', '....kppk', 'PPPkpPpk', '....kppk', '.PPkppPk', '..P.kppk', '.P...kkk']),
  flag: ['...kk...........', '..kyyk..........', '...kkkkkkkkk....', '...kakrrrrrrkkk.', '...kakrrrrrrrrrk', '...kakrrrrrrrrk.', '...kakrrrrrrrk..', '...kakRRRRRRRRk.', '...kakkkkkkRRRRk', '...kak....kkkkk.', '...kak..........', '...kak..........', '...kak..........', '.kkkakkk........', 'kGgggggGk.......', '.kkkkkkk........'],
  fire: mirror(['.......k', '......kf', '.....kff', '...k.kff', '..kfkfff', '..kfffyy', '.kfffyyy', '.kffyyyw', '.kffyyww', '..kfyyww', '.kkkfyyw', 'kookkkkk', 'kOOooooo', '.kkkkkkk']),
  chest: mirror(['..kkkkkkkk', '.kooooyooo', 'koooooyooo', 'koOOOOYOOO', 'kkkkkkkkkk', 'koooooykyy', 'koooooykyk', 'koooooyokk', 'kooooooyoo', 'koOOOOYOOO', 'kkkkkkkkkk']),
  chestOpen: mirror(['..kkkkkkkk', '.kOOOOYOOO', 'kOOOOOYOOO', 'kkkkkkkkkk', 'kywyyywyyy', 'kyyYyyyyYy', 'kkkkkkkkkk', 'koooooykyy', 'koooooyokk', 'koOOOOYOOO', 'kkkkkkkkkk']),
  star: mirror(['.....k', '....ky', '....ky', 'kkkkyy', 'kyyyyw', '.kyyyy', '..kyyy', '.kyyyY', '.kyYkk', '.kkk..']),
};
export type SpriteName = keyof typeof sprites;

// One-colour icons on a 12 × 12 grid ("x" is drawn in the text colour).
export const icons = {
  'arrow-up-right': ['............', '...xxxxxxx..', '...xxxxxxx..', '.......xxx..', '......xxxx..', '.....xxxxx..', '....xxx.xx..', '...xxx..xx..', '..xxx.......', '.xxx........', '.xx.........', '............'],
  cursor: ['............', '...xx.......', '...xxxx.....', '...xxxxxx...', '...xxxxxxxx.', '...xxxxxxxx.', '...xxxxxx...', '...xxxx.....', '...xx.......', '............', '............', '............'],
  mail: ['............', 'xxxxxxxxxxxx', 'xx........xx', 'x.xx....xx.x', 'x...x..x...x', 'x....xx....x', 'x..........x', 'x..........x', 'x..........x', 'xxxxxxxxxxxx', '............', '............'],
  pin: ['...xxxxxx...', '..xxxxxxxx..', '..xxx..xxx..', '..xx....xx..', '..xxx..xxx..', '..xxxxxxxx..', '...xxxxxx...', '...xxxxxx...', '....xxxx....', '....xxxx....', '.....xx.....', '............'],
  sun: ['.....xx.....', '.x...xx...x.', '..x......x..', '....xxxx....', '...xxxxxx...', 'xx.xxxxxx.xx', 'xx.xxxxxx.xx', '...xxxxxx...', '....xxxx....', '..x......x..', '.x...xx...x.', '.....xx.....'],
  moon: ['....xxxx....', '..xxxx......', '.xxxx.......', '.xxx........', 'xxxx........', 'xxxx........', 'xxxxx.....x.', 'xxxxxx...xx.', '.xxxxxxxxxx.', '.xxxxxxxxx..', '..xxxxxxx...', '....xxx.....'],
  x: ['............', '.xx......xx.', '.xxx....xxx.', '..xxx..xxx..', '...xxxxxx...', '....xxxx....', '....xxxx....', '...xxxxxx...', '..xxx..xxx..', '.xxx....xxx.', '.xx......xx.', '............'],
  'chevron-left': ['............', '.......xx...', '......xxx...', '.....xxx....', '....xxx.....', '...xxx......', '...xxx......', '....xxx.....', '.....xxx....', '......xxx...', '.......xx...', '............'],
  'chevron-right': ['............', '...xx.......', '...xxx......', '....xxx.....', '.....xxx....', '......xxx...', '......xxx...', '.....xxx....', '....xxx.....', '...xxx......', '...xx.......', '............'],
  copy: ['xxxxxxxx....', 'x......x....', 'x..xxxxxxxxx', 'x..x.......x', 'x..x.......x', 'x..x.......x', 'x..x.......x', 'xxxx.......x', '...x.......x', '...x.......x', '...xxxxxxxxx', '............'],
  check: ['............', '..........xx', '.........xxx', '........xxx.', '.......xxx..', 'xx....xxx...', 'xxx..xxx....', '.xxxxxx.....', '..xxxx......', '...xx.......', '............', '............'],
  award: ['..xxxxxxxx..', 'xxxxxxxxxxxx', 'x.xxxxxxxx.x', 'x.xxxxxxxx.x', 'xxxxxxxxxxxx', '...xxxxxx...', '....xxxx....', '.....xx.....', '.....xx.....', '...xxxxxx...', '...xxxxxx...', '............'],
  cap: ['.....xx.....', '...xxxxxx...', '.xxxxxxxxxx.', 'xxxxxxxxxxxx', '.xxxxxxxxxx.', '...xxxxxx..x', '..x..xx..x.x', '..xxx..xxx.x', '..xxxxxxxx.x', '...xxxxxx...', '............', '............'],
  github: ['.x........x.', '.xxx.xx.xxx.', '.xxxxxxxxxx.', 'xxxxxxxxxxxx', 'xx.xxxxxx.xx', 'xx..xxxx..xx', 'xxxxxxxxxxxx', '.xxxxxxxxxx.', '...xxxxxx...', 'x..xxxxxx...', '.xxxxxxxx...', '...xx..xx...'],
  linkedin: ['xx..........', 'xx..........', '............', 'xx.xx.xxxx..', 'xx.xxxxxxxx.', 'xx.xxx..xxx.', 'xx.xx....xx.', 'xx.xx....xx.', 'xx.xx....xx.', 'xx.xx....xx.', 'xx.xx....xx.', '............'],
};
export type IconName = keyof typeof icons;

// Join each run of equal pixels into one rectangle, grouped by colour.
export function paths(rows: string[]) {
  const out: Record<string, string> = {};
  rows.forEach((row, y) => {
    for (const m of row.matchAll(/([^.])\1*/g)) {
      out[m[1]] = (out[m[1]] ?? '') + `M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`;
    }
  });
  return Object.entries(out);
}
export const size = (rows: string[]) => ({ w: Math.max(...rows.map((r) => r.length)), h: rows.length });

const uri = (w: number, h: number, inner: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${inner}</svg>`)}")`;
export function art(rows: string[], colors: Record<string, string> = palette) {
  const { w, h } = size(rows);
  return uri(w, h, paths(rows).map(([c, d]) => `<path fill='${colors[c] ?? '#000'}' d='${d}'/>`).join(''));
}

// A stepped skyline: heights per column, filled down to the bottom.
function skyline(w: number, h: number, height: (x: number) => number) {
  let d = '';
  for (let x = 0; x < w; x++) {
    const y = h - Math.max(0, Math.min(h, Math.round(height(x))));
    if (y < h) d += `M${x} ${y}h1v${h - y}h-1z`;
  }
  return uri(w, h, `<path d='${d}'/>`);
}
const wobble = (x: number) => Math.sin(x * 1.7) * 0.9 + Math.sin(x * 0.61) * 1.3;

// Mount Arayat, the twin-peaked volcano you can see from Angeles City.
const arayat = skyline(200, 56, (x) => {
  const north = 54 - Math.abs(x - 84) * 0.72;
  const south = 45 - Math.abs(x - 118) * 0.64;
  return Math.max(north, south) - 1 + wobble(x);
});
const hills = skyline(160, 24, (x) => 13 + Math.sin((x / 160) * Math.PI * 4) * 5 + Math.sin((x / 160) * Math.PI * 10) * 2);
const teeth = skyline(32, 6, (x) => [2, 2, 3, 5, 6, 5, 3, 3, 2, 1, 1, 2, 4, 4, 3, 2, 2, 3, 3, 5, 5, 6, 4, 3, 1, 1, 2, 2, 4, 5, 3, 2][x]);

const speck = { x: 'rgb(255 255 255 / 0.06)', o: 'rgb(0 0 0 / 0.16)' };
const blank = (n: number) => '.'.repeat(n);

// Everything the stylesheets use as url(), exposed as custom properties.
export const cssArt = {
  '--art-arayat': arayat,
  '--art-hills': hills,
  '--art-teeth': teeth,
  '--art-cloud': art(sprites.cloud),
  '--art-coin': art(sprites.coin),
  '--art-soil': art(
    [blank(24), '...xx...................', '...oo..........oo.......', '..............oooo......', blank(24), '........x...............', '..................xx....', '.oo...............oo....', blank(24), '..........oooo..........', '..........o..o......x...', blank(24), '....x.................o.', '.............x..........', '.oo....oo...............', '.....................xx.'],
    speck,
  ),
  '--art-stone': art(
    ['xxxxxxxxxxx.xxxxxxxxxxx.', '..........o...........o.', '..........o...........o.', '..........o...........o.', 'ooooooooooo.ooooooooooo.', blank(24), 'xxxxx.xxxxxxxxxxx.xxxxxx', '....o...........o.......', '....o...........o.......', '....o...........o.......', 'ooooo.ooooooooooo.oooooo', blank(24)],
    speck,
  ),
  '--art-wood': art(
    ['xxxxxxxxxxxxxxxxxxxxxxxx', blank(24), '...oooooo...............', '.................oooo...', blank(24), 'oooooooooooooooooooooooo', 'xxxxxxxxxxxxxxxxxxxxxxxx', blank(24), '..............ooooo.....', '....ooo.................', blank(24), 'oooooooooooooooooooooooo'],
    speck,
  ),
  '--art-lava': art(['....yy..........', '..yyffyy....yy..', 'yyffffffyyyyffyy', 'ffffffffffffffff', 'fffffyyfffffffff', 'fffffffffffyffff', 'rfffrrfffffffrrf', 'rrrrrrrrfrrrrrrr']),
  '--art-stars': uri(128, 80, `<path fill='#c3c6ee' d='${[[9, 6], [40, 14], [71, 4], [103, 11], [22, 31], [88, 36], [118, 47], [55, 52], [12, 64], [80, 71]].map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('')}'/>`),
};
