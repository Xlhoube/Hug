export const PIX_W = 480;
export const PIX_H = 300;
export const PIX_SCALE = 2;

export const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];

// 4x7 pixel bitmap font (row 0: accents, rows 1..5: body, row 6: cedilla)
export const PIXEL_FONT = {
  ' ': ['00', '00', '00', '00', '00', '00', '00'],
  '0': ['0000', '0110', '1001', '1001', '1001', '0110', '0000'],
  '1': ['0000', '0100', '1100', '0100', '0100', '1110', '0000'],
  '2': ['0000', '1110', '0001', '0110', '1000', '1111', '0000'],
  '3': ['0000', '1110', '0001', '0110', '0001', '1110', '0000'],
  '4': ['0000', '1010', '1010', '1111', '0010', '0010', '0000'],
  '5': ['0000', '1111', '1000', '1110', '0001', '1110', '0000'],
  '6': ['0000', '0111', '1000', '1110', '1001', '0110', '0000'],
  '7': ['0000', '1111', '0001', '0010', '0100', '0100', '0000'],
  '8': ['0000', '0110', '1001', '0110', '1001', '0110', '0000'],
  '9': ['0000', '0110', '1001', '0111', '0001', '1110', '0000'],
  A: ['0000', '0110', '1001', '1111', '1001', '1001', '0000'],
  B: ['0000', '1110', '1001', '1110', '1001', '1110', '0000'],
  C: ['0000', '0111', '1000', '1000', '1000', '0111', '0000'],
  D: ['0000', '1110', '1001', '1001', '1001', '1110', '0000'],
  E: ['0000', '1111', '1000', '1110', '1000', '1111', '0000'],
  F: ['0000', '1111', '1000', '1110', '1000', '1000', '0000'],
  G: ['0000', '0111', '1000', '1011', '1001', '0110', '0000'],
  H: ['0000', '1001', '1001', '1111', '1001', '1001', '0000'],
  I: ['000', '111', '010', '010', '010', '111', '000'],
  J: ['0000', '0001', '0001', '0001', '1001', '0110', '0000'],
  K: ['0000', '1001', '1010', '1100', '1010', '1001', '0000'],
  L: ['0000', '1000', '1000', '1000', '1000', '1111', '0000'],
  M: ['00000', '10001', '11011', '10101', '10001', '10001', '00000'],
  N: ['0000', '1001', '1101', '1011', '1001', '1001', '0000'],
  O: ['0000', '0110', '1001', '1001', '1001', '0110', '0000'],
  P: ['0000', '1110', '1001', '1110', '1000', '1000', '0000'],
  Q: ['0000', '0110', '1001', '1001', '1011', '0111', '0000'],
  R: ['0000', '1110', '1001', '1110', '1010', '1001', '0000'],
  S: ['0000', '0111', '1000', '0110', '0001', '1110', '0000'],
  T: ['00000', '11111', '00100', '00100', '00100', '00100', '00000'],
  U: ['0000', '1001', '1001', '1001', '1001', '0110', '0000'],
  V: ['0000', '1001', '1001', '1001', '0110', '0110', '0000'],
  W: ['00000', '10001', '10001', '10101', '11011', '10001', '00000'],
  X: ['0000', '1001', '0110', '0110', '0110', '1001', '0000'],
  Y: ['00000', '10001', '01010', '00100', '00100', '00100', '00000'],
  Z: ['0000', '1111', '0010', '0100', '1000', '1111', '0000'],
  'Á': ['0010', '0110', '1001', '1111', '1001', '1001', '0000'],
  'À': ['0100', '0110', '1001', '1111', '1001', '1001', '0000'],
  'Â': ['0110', '1001', '1111', '1001', '1001', '1001', '0000'],
  'Ã': ['1101', '0110', '1001', '1111', '1001', '1001', '0000'],
  'É': ['0010', '1111', '1000', '1110', '1000', '1111', '0000'],
  'Ê': ['0110', '1111', '1000', '1110', '1000', '1111', '0000'],
  'Í': ['010', '111', '010', '010', '010', '111', '000'],
  'Ó': ['0010', '0110', '1001', '1001', '1001', '0110', '0000'],
  'Ô': ['0110', '1001', '1001', '1001', '1001', '0110', '0000'],
  'Õ': ['1101', '0110', '1001', '1001', '1001', '0110', '0000'],
  'Ú': ['0010', '1001', '1001', '1001', '1001', '0110', '0000'],
  'Ç': ['0000', '0111', '1000', '1000', '1000', '0111', '0010'],
  '!': ['00', '10', '10', '10', '00', '10', '00'],
  '+': ['000', '000', '010', '111', '010', '000', '000'],
  '-': ['000', '000', '000', '111', '000', '000', '000'],
  '/': ['000', '001', '001', '010', '100', '100', '000'],
  ':': ['00', '00', '10', '00', '10', '00', '00'],
  '.': ['00', '00', '00', '00', '00', '10', '00'],
  '?': ['0000', '0110', '1001', '0010', '0000', '0010', '0000'],
  '(': ['00', '01', '10', '10', '10', '01', '00'],
  ')': ['00', '10', '01', '01', '01', '10', '00']
};

export function measurePixelText(text) {
  const upper = String(text || '').toUpperCase();
  let width = 0;
  for (let i = 0; i < upper.length; i++) {
    const glyph = PIXEL_FONT[upper[i]] || PIXEL_FONT[' '];
    width += glyph[0].length + (i < upper.length - 1 ? 1 : 0);
  }
  return width;
}

export function drawPixelText(ctx, text, x, y, color, outlineColor = null, align = 'center') {
  const upper = String(text || '').toUpperCase();
  const totalW = measurePixelText(upper);
  let cursorX = Math.round(x);
  if (align === 'center') cursorX = Math.round(x - totalW * 0.5);
  else if (align === 'right') cursorX = Math.round(x - totalW);
  const baseY = Math.round(y - 3);

  if (outlineColor) {
    ctx.fillStyle = outlineColor;
    let ox = cursorX;
    for (let i = 0; i < upper.length; i++) {
      const g = PIXEL_FONT[upper[i]] || PIXEL_FONT[' '];
      for (let r = 0; r < g.length; r++) {
        for (let c = 0; c < g[r].length; c++) {
          if (g[r][c] === '1') {
            ctx.fillRect(ox + c - 1, baseY + r, 3, 1);
            ctx.fillRect(ox + c, baseY + r - 1, 1, 3);
          }
        }
      }
      ox += g[0].length + 1;
    }
  }

  ctx.fillStyle = color;
  for (let i = 0; i < upper.length; i++) {
    const g = PIXEL_FONT[upper[i]] || PIXEL_FONT[' '];
    for (let r = 0; r < g.length; r++) {
      for (let c = 0; c < g[r].length; c++) {
        if (g[r][c] === '1') {
          ctx.fillRect(cursorX + c, baseY + r, 1, 1);
        }
      }
    }
    cursorX += g[0].length + 1;
  }
}

export const SPRITE_GRIDS = {
  // 32x20 open-frame bamboo pedal chopper + expressive caveman pilot (2 pedal frames)
  chopperFrame0: [
    '..............kkk...............',
    '.............kBBBk..............',
    '............kkdddkk.............',
    '...........kbBkkkBbk............',
    '....kk....kBk.khhk..kBk.........',
    '...krrk...kb.krrrrk..kBk........',
    '..krBrrk.kb.krhswsk...kBk.......',
    '..kGGrBkkkBkkhssssSk...kBk......',
    '...kggbbbbbbbbhhssSkk..kdk......',
    '...kBBBBbkkkkdbBbbBkkk.kdk......',
    '..kkbbddk....kbBBbbbBkkBBk......',
    '....kkk......kbbkBBkbbbBbk......',
    '.............kdkssksdkkdk.......',
    '.............kbBBBBbk.kdk.......',
    '............kBkkddkkBkkdk.......',
    '...........kdk......kdk..kk.....',
    '..........kdk........kdkkBBk....',
    '........kkBBBBBBBBBBBBBBBBk.....',
    '........kkkkkkkkkkkkkkkkkk......',
    '................................'
  ],
  chopperFrame1: [
    '..............kkk...............',
    '.............kBBBk..............',
    '............kkdddkk.............',
    '...........kbBkkkBbk............',
    '....kk....kBk.khhk..kBk.........',
    '...krrk...kb.krrrrk..kBk........',
    '..krBrrk.kb.krhswsk...kBk.......',
    '..kGGrBkkkBkkhssssSk...kBk......',
    '...kggbbbbbbbbhhssSkk..kdk......',
    '...kBBBBbkkkkdBBbbbBkk.kdk......',
    '..kkbbddk....kbBbbBbbkkBBk......',
    '....kkk......kdkbBBkbbBBbk......',
    '.............ksskdksdkkdk.......',
    '.............kbBBBBbk.kdk.......',
    '............kBkkddkkBkkdk.......',
    '...........kdk......kdk..kk.....',
    '..........kdk........kdkkBBk....',
    '........kkBBBBBBBBBBBBBBBBk.....',
    '........kkkkkkkkkkkkkkkkkk......',
    '................................'
  ],

  // 12x17 Passengers (2 frames each)
  passengerNormal0: [
    '....kkkk....',
    '...khhhhk...',
    '..khhssssk..',
    '..khsSskSk..',
    '...kssssk...',
    '..kkTTTTkk..',
    '.kttTkkTttk.',
    '.ksttTTttsk.',
    '..kkttttkk..',
    '...ktTttk...',
    '...kttttk...',
    '...ksSSsk...',
    '...ks..sk...',
    '...kS..Sk...',
    '..kkS..Skk..',
    '..kkk..kkk..',
    '............'
  ],
  passengerNormal1: [
    '.........kk.',
    '....kkkkksk.',
    '...khhhhssk.',
    '..khhssssk..',
    '..khsSskSk..',
    '...kssssk...',
    '..kkTTTTkk..',
    '.ksttTtkk...',
    '..kttttkk...',
    '...ktTttk...',
    '...kttttk...',
    '...ksSSsk...',
    '...ks..sk...',
    '...kS..Sk...',
    '..kkS..Skk..',
    '..kkk..kkk..',
    '............'
  ],
  passengerElder0: [
    '....kkkk....',
    '...kwwwwk...',
    '..kwwssssk..',
    '..kwsSskSk..',
    '...kwwwwk...',
    '..kkwwwwkk..',
    '.kttTwwTttk.',
    'kctttwwttsk.',
    'kc.kttttkk..',
    'kc.ktTttk...',
    'kc.kttttk...',
    'kc.ksSSsk...',
    'kc.ks..sk...',
    'kc.kS..Sk...',
    'kckkS..Skk..',
    'kckkk..kkk..',
    '............'
  ],
  passengerElder1: [
    '.........kk.',
    '....kkkkksk.',
    '...kwwwwssk.',
    '..kwwssssk..',
    '..kwsSskSk..',
    '...kwwwwk...',
    '..kkwwwwkk..',
    'kctttwwtk...',
    'kc.kwwwwk...',
    'kc.ktTttk...',
    'kc.kttttk...',
    'kc.ksSSsk...',
    'kc.ks..sk...',
    'kc.kS..Sk...',
    'kckkS..Skk..',
    'kckkk..kkk..',
    '............'
  ],
  passengerHeavy0: [
    '...kkkkkk...',
    '..khhhhhhk..',
    '.khhssssssk.',
    '.khsSsksSsk.',
    '..kssssssk..',
    '.kkTTTTTTkk.',
    'kTTTccccTTTk',
    'ksttTTTTttsk',
    'kttttttttttk',
    '.kttttttttk.',
    '.kttTccTttk.',
    '..kssSSssk..',
    '..kss..ssk..',
    '..kSS..SSk..',
    '.kkSS..SSkk.',
    '.kkkk..kkkk.',
    '............'
  ],
  passengerHeavy1: [
    '..........kk',
    '...kkkkkkssk',
    '..khhhhhhssk',
    '.khhssssssk.',
    '.khsSsksSsk.',
    '..kssssssk..',
    '.kkTTTTTTkk.',
    'kTTTccccTTk.',
    'ksttTTTTttk.',
    '.kttttttttk.',
    '.kttTccTttk.',
    '..kssSSssk..',
    '..kss..ssk..',
    '..kSS..SSk..',
    '.kkSS..SSkk.',
    '.kkkk..kkkk.',
    '............'
  ],
  passengerKid0: [
    '............',
    '............',
    '....kkkk....',
    '...khhhhk...',
    '..khhssssk..',
    '..khsSskSk..',
    '...kssssk...',
    '...kTTTTk...',
    '..kstTTtsk..',
    '..kttttttk..',
    '...kttttk...',
    '...ks..sk...',
    '...ks..sk...',
    '..kkS..Skk..',
    '..kkk..kkk..',
    '............',
    '............'
  ],
  passengerKid1: [
    '............',
    '.........kk.',
    '....kkkkksk.',
    '...khhhhssk.',
    '..khhssssk..',
    '..khsSskSk..',
    '...kssssk...',
    '...kTTTTk...',
    '..kstTTtk...',
    '...kttttk...',
    '...kttttk...',
    '...ks..sk...',
    '...ks..sk...',
    '..kkS..Skk..',
    '..kkk..kkk..',
    '............',
    '............'
  ],

  // 24x15 Pterodactyl (3 flapping frames)
  ptero0: [
    '......kkk...............',
    '.....kPPPk..............',
    '....kPPPPpk.............',
    '....kPPPppk..kkk........',
    '.....kPpppk.kpppk.......',
    '......kpppkkmmpwk.kkk...',
    '.....kmmmmmmmmmmmkYYyk..',
    '..kkkmmmmmmmmmmmmYYYYYk.',
    '.kmmmmmkkkkmmmmmkkkkkk..',
    '..kkkk.....kkkk.........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................'
  ],
  ptero1: [
    '........................',
    '........................',
    '.............kkk........',
    '............kpppk.......',
    '.....kkkkkkkmmpwk.kkk...',
    '..kkkPPPPppmmmmmmkYYyk..',
    '.kmmPPPPppmmmmmmmYYYYYk.',
    '..kkkkkppmmmmmmmkkkkkk..',
    '......kkkk.kkkk.........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................'
  ],
  ptero2: [
    '........................',
    '........................',
    '.............kkk........',
    '............kpppk.......',
    '...........kmmpwk.kkk...',
    '..kkkkkkkkkmmmmmmkYYyk..',
    '.kmmmmmmmmmmmmmmmYYYYYk.',
    '..kkkkkpppmmmmmmkkkkkk..',
    '.....kPPppk.kkkk........',
    '....kPPPppk.............',
    '....kPPppk..............',
    '.....kPpk...............',
    '......kk................',
    '........................',
    '........................'
  ],

  // 28x17 Triceratops (2 stomping frames)
  tricera0: [
    '................kkkk........',
    '...............kffffk.......',
    '......kkkkkkk.kfGGGGfk...kk.',
    '....kkGGGGGGGkfGGGGGGk..kwwk',
    '..kkGGGGgggggkfGGggGGkkkwwk.',
    '.kGGGGgggggggkkggggggkkwk...',
    'kGGGgggggddddkfggwkggGGk....',
    'kggddddddddddkffgggggggkkkk.',
    'kddggggddddddkffgggggggwwkwk',
    'kddggggggggggkffggggggggkkk.',
    '.kkddddddggggggddddddkkk....',
    '..kdddsk.kdddddk.kdddk......',
    '..kdddk...kdddk...kdddk.....',
    '..kddwk...kddwk...kddwk.....',
    '..kkkkk...kkkkk...kkkkk.....',
    '............................',
    '............................'
  ],
  tricera1: [
    '................kkkk........',
    '...............kffffk.......',
    '......kkkkkkk.kfGGGGfk...kk.',
    '....kkGGGGGGGkfGGGGGGk..kwwk',
    '..kkGGGGgggggkfGGggGGkkkwwk.',
    '.kGGGGgggggggkkggggggkkwk...',
    'kGGGgggggddddkfggwkggGGk....',
    'kggddddddddddkffgggggggkkkk.',
    'kddggggddddddkffgggggggwwkwk',
    'kddggggggggggkffggggggggkkk.',
    '.kkddddddggggggddddddkkk....',
    '...kdddk..kdddsk..kdddk.....',
    '...kdddk...kdddk...kdddk....',
    '...kddwk...kddwk...kddwk....',
    '...kkkkk...kkkkk...kkkkk....',
    '............................',
    '............................'
  ],

  // 18x16 Wall Sneeze-Dino
  sneezeIdle: [
    '....kkkkkk........',
    '..kkGGGGGGkk......',
    '.kGGggggggggk.....',
    'kGGggggwkggggk....',
    'kGgggggkkgggggk...',
    'kggggggggggggggk..',
    'kggggdddgggggggk..',
    'kgggddddrrrrrrrrk.',
    'kgggdddrrrrrrrrrk.',
    'kggggddrrrrrrrrk..',
    '.kggggggggggggk...',
    '.kdddggggggdddk...',
    '..kkddddddddkk....',
    '....kkkkkkkk......',
    '..................',
    '..................'
  ],
  sneezeInhale: [
    '...kkkkkkkk.......',
    '.kkGGGGGGGGkk.....',
    'kGGGgggggggggk....',
    'kGGggggwkgggggk...',
    'kGgggggkkggggggk..',
    'kgggggggggrrrrrk..',
    'kggggdddgrrrrrrrk.',
    'kgggddddrrrrrrrrk.',
    'kgggddddrrrrrrrrk.',
    'kggggddgrrrrrrrk..',
    'kgggggggggrrrrrk..',
    '.kdddgggggggggk...',
    '.kkdddddddddkk....',
    '...kkkkkkkkk......',
    '..................',
    '..................'
  ],
  sneezeBlast: [
    '....kkkkkk........',
    '..kkGGGGGGkk......',
    '.kGGggggggggk.....',
    'kGGggggwkggggk....',
    'kGgggggkkgggggk...',
    'kggggggggggggggk..',
    'kggggdddggggwwwwk.',
    'kgggddddrrrrrrrrk.',
    'kgggdddrrrrrrrrrk.',
    'kggggddgggggwwwwk.',
    '.kggggggggggggk...',
    '.kdddggggggdddk...',
    '..kkddddddddkk....',
    '....kkkkkkkk......',
    '..................',
    '..................'
  ],

  // 26x18 Tree Crown
  treeCrown: [
    '........kkkkkkkkkk........',
    '......kkGGGGGGGGGGkk......',
    '....kkGGGGGGggggGGGGkk....',
    '...kGGGGggggggggggGGGGk...',
    '..kGGGggggggggggggggGGGk..',
    '.kGGgggggGGGGggggggggggGk.',
    '.kGgggggGGGGGGggggggggggk.',
    'kGGggggggggggggggGGGGggggk',
    'kGggggddddggggggggGGGGgggk',
    'kggggddddddggggggggggggggk',
    'kgggddddddddgggggddddggggk',
    '.kggddddddddddddddddddggk.',
    '.kddddddddddddddddddddddk.',
    '..kkddddddddddddddddddkk..',
    '....kkkkddddddddddkkkk....',
    '........kkkkkkkkkk........',
    '..........................',
    '..........................'
  ],

  // 7x7 Fruit
  fruit: [
    '...kgg.',
    '..kggk.',
    '.kwoork',
    'koooork',
    'kooorrk',
    '.krrrk.',
    '..kkk..'
  ],

  // 9x9 Life Heart Boost
  boostHealth: [
    '.kk...kk.',
    'krrk.kRRk',
    'rwwrrkRRr',
    'rwrrrrRRr',
    'krrrrrrRk',
    '.krrrrrk.',
    '..krrrk..',
    '...krk...',
    '....k....'
  ],

  // 9x9 Stamina Energy Boost
  boostStamina: [
    '..kkkkk..',
    '.kGGGGgk.',
    'kGGyyGggk',
    'kGyyGGGGk',
    'kGGGGyygk',
    'kggGyyGgk',
    '.kgggggk.',
    '..kkkkk..',
    '.........'
  ],

  // 7x6 Single Stone
  stone: [
    '..kkk..',
    '.kllmk.',
    'klmmmdk',
    'kmmdddk',
    '.kdddk.',
    '..kkk..'
  ],

  // 16x9 Stone Pile
  stonePile: [
    '.....kkkk.......',
    '....kllmmk......',
    '....kmmddk......',
    '.kkkkkdddkkkkk..',
    'kllmmkddkllmmmk.',
    'kmmdddkkmmddddk.',
    'kdddddkdddddkkk.',
    '.kkkkk.kkkkk....',
    '................'
  ],

  // 7x11 Flickering Torch (3 frames)
  torch0: [
    '...y...',
    '..yoy..',
    '..ror..',
    '.kror..',
    '..kkk..',
    '..kbk..',
    '..kdk..',
    '..kbk..',
    '..kdk..',
    '..kbk..',
    '..kkk..'
  ],
  torch1: [
    '..y....',
    '...oy..',
    '..ror..',
    '..rork.',
    '..kkk..',
    '..kbk..',
    '..kdk..',
    '..kbk..',
    '..kdk..',
    '..kbk..',
    '..kkk..'
  ],
  torch2: [
    '....y..',
    '..yo...',
    '.yror..',
    '..rokk.',
    '..kkk..',
    '..kbk..',
    '..kdk..',
    '..kbk..',
    '..kdk..',
    '..kbk..',
    '..kkk..'
  ]
};

const SPRITE_CACHE = new Map();

export function bakeSprite(gridName, palette, flipX = false) {
  const grid = SPRITE_GRIDS[gridName];
  if (!grid || typeof document === 'undefined') return null;

  const palKey = Object.keys(palette)
    .sort()
    .map((k) => `${k}:${palette[k]}`)
    .join('|');
  const cacheKey = `${gridName}|${flipX ? 1 : 0}|${palKey}`;
  if (SPRITE_CACHE.has(cacheKey)) {
    return SPRITE_CACHE.get(cacheKey);
  }

  const h = grid.length;
  const w = grid[0].length;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  for (let y = 0; y < h; y++) {
    const row = grid[y];
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      if (ch === '.') continue;
      const color = palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      const drawX = flipX ? w - 1 - x : x;
      ctx.fillRect(drawX, y, 1, 1);
    }
  }

  SPRITE_CACHE.set(cacheKey, canvas);
  return canvas;
}
