export const LEVELS = [
  // 1. Vale do Amanhecer - Gentle tutorial level
  {
    id: 1,
    password: 'AMANHECER',
    biome: 'dawn',
    namePt: 'Vale do Amanhecer',
    nameEn: 'Dawn Valley',
    tipPt: 'Pedala devagar, aterra suavemente nas plataformas e leva cada passageiro ao número certo!',
    tipEn: 'Pedal gently, touch down softly on platforms, and carry each passenger to their requested pad!',
    initialWaterY: 560,
    maxWaterY: 260,
    waterRiseSpeed: 4.2,
    windBase: 0,
    rain: false,
    spawnP1: { x: 165, y: 444 },
    spawnP2: { x: 225, y: 444 },
    platforms: [
      { padId: 1, x: 90, y: 465, w: 185, h: 32, hasCave: true },
      { padId: 2, x: 405, y: 345, w: 170, h: 30, hasCave: true },
      { padId: 3, x: 685, y: 215, w: 195, h: 32, hasCave: true }
    ],
    obstacles: [],
    trees: [{ x: 495, y: 345, fruits: 3 }],
    stonePiles: [{ x: 120, y: 465 }],
    boosts: [
      { x: 335, y: 290, type: 'stamina' },
      { x: 615, y: 270, type: 'health' }
    ],
    enemies: [],
    geysers: [],
    passengers: [
      { fromPad: 1, toPad: 2, type: 'normal', delay: 0.4 },
      { fromPad: 2, toPad: 3, type: 'elder', delay: 3.0 },
      { fromPad: 1, toPad: 3, type: 'kid', delay: 7.0 }
    ]
  },

  // 2. Desfiladeiro dos Pedais - Introduces Pterodactyl & stone throwing
  {
    id: 2,
    password: 'BAMBU',
    biome: 'jungle',
    namePt: 'Desfiladeiro dos Pedais',
    nameEn: 'Pedal Gorge',
    tipPt: 'Apanha pedras na pilha para abanar frutas da árvore ou atordoar o pterodáctilo!',
    tipEn: 'Pick up stones to knock fruit from trees or bonk the patrolling pterodactyl!',
    initialWaterY: 560,
    maxWaterY: 235,
    waterRiseSpeed: 4.4,
    windBase: 0,
    rain: false,
    spawnP1: { x: 155, y: 448 },
    spawnP2: { x: 205, y: 448 },
    platforms: [
      { padId: 1, x: 70, y: 470, w: 175, h: 32, hasCave: true },
      { padId: 2, x: 690, y: 420, w: 175, h: 30, hasCave: true },
      { padId: 3, x: 375, y: 295, w: 185, h: 30, hasCave: true },
      { padId: 4, x: 105, y: 170, w: 190, h: 32, hasCave: true }
    ],
    obstacles: [],
    trees: [{ x: 468, y: 295, fruits: 3 }],
    stonePiles: [{ x: 102, y: 470 }, { x: 725, y: 420 }],
    boosts: [
      { x: 305, y: 370, type: 'stamina' },
      { x: 635, y: 230, type: 'health' }
    ],
    enemies: [
      { type: 'pterodactyl', x: 520, y: 210, minX: 250, maxX: 830, speed: 95, amp: 20 }
    ],
    geysers: [],
    passengers: [
      { fromPad: 1, toPad: 3, type: 'normal', delay: 0.4 },
      { fromPad: 2, toPad: 4, type: 'elder', delay: 2.5 },
      { fromPad: 3, toPad: 4, type: 'normal', delay: 6.5 },
      { fromPad: 2, toPad: 3, type: 'kid', delay: 11.0 }
    ]
  },

  // 3. Rochedo do Tricerátopo - Charging dinosaur on platform
  {
    id: 3,
    password: 'TRICERA',
    biome: 'canyon',
    namePt: 'Rochedo do Tricerátopo',
    nameEn: 'Triceratops Crag',
    tipPt: 'Cuidado ao aterrar perto do Tricerátopo! Atira-lhe uma pedra antes de recolher passageiros.',
    tipEn: 'Watch out when landing near the Triceratops! Drop a stone on it to stun it first.',
    initialWaterY: 560,
    maxWaterY: 220,
    waterRiseSpeed: 4.5,
    windBase: 6,
    rain: false,
    spawnP1: { x: 145, y: 438 },
    spawnP2: { x: 195, y: 438 },
    platforms: [
      { padId: 1, x: 65, y: 460, w: 175, h: 32, hasCave: true },
      { padId: 2, x: 455, y: 415, w: 230, h: 32, hasCave: true },
      { padId: 3, x: 725, y: 265, w: 175, h: 30, hasCave: true },
      { padId: 4, x: 205, y: 175, w: 195, h: 32, hasCave: true }
    ],
    obstacles: [],
    trees: [{ x: 290, y: 175, fruits: 3 }],
    stonePiles: [{ x: 100, y: 460 }, { x: 760, y: 265 }],
    boosts: [
      { x: 350, y: 315, type: 'stamina' },
      { x: 565, y: 220, type: 'health' }
    ],
    enemies: [
      { type: 'triceratops', padId: 2, x: 560, y: 415, minX: 475, maxX: 665, speed: 58 }
    ],
    geysers: [],
    passengers: [
      { fromPad: 1, toPad: 3, type: 'normal', delay: 0.4 },
      { fromPad: 2, toPad: 4, type: 'heavy', delay: 2.0 },
      { fromPad: 2, toPad: 3, type: 'kid', delay: 6.5 },
      { fromPad: 3, toPad: 4, type: 'elder', delay: 11.5 }
    ]
  },

  // 4. Cavernas da Cascata - Rock arches & tighter ceiling navigation
  {
    id: 4,
    password: 'CASCATA',
    biome: 'grotto',
    namePt: 'Cavernas da Cascata',
    nameEn: 'Waterfall Grotto',
    tipPt: 'Cuidado com os arcos de rocha por cima! Não deixes o rotor tocar no teto.',
    tipEn: 'Watch the overhanging rock arches! Keep your bamboo rotor clear of ceilings.',
    initialWaterY: 560,
    maxWaterY: 210,
    waterRiseSpeed: 4.5,
    windBase: 0,
    rain: false,
    spawnP1: { x: 145, y: 448 },
    spawnP2: { x: 195, y: 448 },
    platforms: [
      { padId: 1, x: 65, y: 470, w: 175, h: 32, hasCave: true },
      { padId: 2, x: 710, y: 445, w: 175, h: 32, hasCave: true },
      { padId: 3, x: 390, y: 315, w: 185, h: 30, hasCave: true },
      { padId: 4, x: 380, y: 155, w: 205, h: 32, hasCave: true }
    ],
    obstacles: [
      { x: 255, y: 225, w: 85, h: 50 },
      { x: 625, y: 225, w: 85, h: 50 }
    ],
    trees: [{ x: 475, y: 315, fruits: 3 }],
    stonePiles: [{ x: 95, y: 470 }, { x: 745, y: 445 }],
    boosts: [
      { x: 295, y: 365, type: 'stamina' },
      { x: 660, y: 155, type: 'health' }
    ],
    enemies: [
      { type: 'pterodactyl', x: 480, y: 235, minX: 110, maxX: 850, speed: 108, amp: 16 }
    ],
    geysers: [],
    passengers: [
      { fromPad: 1, toPad: 3, type: 'elder', delay: 0.4 },
      { fromPad: 2, toPad: 4, type: 'normal', delay: 2.2 },
      { fromPad: 1, toPad: 4, type: 'heavy', delay: 7.0 },
      { fromPad: 2, toPad: 3, type: 'kid', delay: 11.5 }
    ]
  },

  // 5. Sopro do Gigante - Sneeze Dino & Heavy Chiefs
  {
    id: 5,
    password: 'ESPIRRO',
    biome: 'tropical',
    namePt: 'Sopro do Gigante',
    nameEn: 'Giant’s Sneeze',
    tipPt: 'Quando o Dino inchar as bochechas, prepara-te para a rajada de vento do espirro!',
    tipEn: 'When the wall Dino puffs its cheeks, brace for a mighty sneeze gust!',
    initialWaterY: 560,
    maxWaterY: 205,
    waterRiseSpeed: 4.5,
    windBase: -8,
    rain: false,
    spawnP1: { x: 150, y: 448 },
    spawnP2: { x: 200, y: 448 },
    platforms: [
      { padId: 1, x: 70, y: 470, w: 175, h: 32, hasCave: true },
      { padId: 2, x: 690, y: 430, w: 185, h: 32, hasCave: true },
      { padId: 3, x: 110, y: 280, w: 185, h: 30, hasCave: true },
      { padId: 4, x: 635, y: 170, w: 200, h: 32, hasCave: true }
    ],
    obstacles: [
      { x: 425, y: 260, w: 110, h: 48 }
    ],
    trees: [{ x: 200, y: 280, fruits: 3 }, { x: 740, y: 430, fruits: 2 }],
    stonePiles: [{ x: 100, y: 470 }, { x: 715, y: 430 }],
    boosts: [
      { x: 480, y: 375, type: 'stamina' },
      { x: 480, y: 185, type: 'health' }
    ],
    enemies: [
      { type: 'sneeze', x: 40, y: 340, dir: 1, range: 430, cycle: 6.0 },
      { type: 'pterodactyl', x: 540, y: 140, minX: 280, maxX: 870, speed: 105, amp: 20 }
    ],
    geysers: [],
    passengers: [
      { fromPad: 1, toPad: 3, type: 'heavy', delay: 0.4 },
      { fromPad: 2, toPad: 4, type: 'normal', delay: 2.0 },
      { fromPad: 1, toPad: 4, type: 'elder', delay: 6.0 },
      { fromPad: 3, toPad: 4, type: 'heavy', delay: 10.5 },
      { fromPad: 2, toPad: 3, type: 'kid', delay: 14.5 }
    ]
  },

  // 6. Gêiseres de Vapor - Steam updrafts & 5 pads
  {
    id: 6,
    password: 'GEISER',
    biome: 'geyser',
    namePt: 'Gêiseres de Vapor',
    nameEn: 'Steam Geysers',
    tipPt: 'Usa os jatos de vapor dos gêiseres para poupar fôlego ao subir para o topo!',
    tipEn: 'Ride the rising steam geysers to save stamina on high climbs!',
    initialWaterY: 560,
    maxWaterY: 195,
    waterRiseSpeed: 4.5,
    windBase: 0,
    rain: false,
    spawnP1: { x: 135, y: 453 },
    spawnP2: { x: 185, y: 453 },
    platforms: [
      { padId: 1, x: 55, y: 475, w: 170, h: 32, hasCave: true },
      { padId: 2, x: 725, y: 455, w: 175, h: 32, hasCave: true },
      { padId: 3, x: 390, y: 365, w: 175, h: 30, hasCave: true },
      { padId: 4, x: 100, y: 215, w: 175, h: 30, hasCave: true },
      { padId: 5, x: 645, y: 155, w: 205, h: 32, hasCave: true }
    ],
    obstacles: [],
    trees: [{ x: 475, y: 365, fruits: 3 }, { x: 188, y: 215, fruits: 2 }],
    stonePiles: [{ x: 88, y: 475 }, { x: 755, y: 455 }],
    boosts: [
      { x: 295, y: 265, type: 'stamina' },
      { x: 605, y: 270, type: 'health' }
    ],
    enemies: [
      { type: 'pterodactyl', x: 500, y: 235, minX: 210, maxX: 830, speed: 118, amp: 24 }
    ],
    geysers: [
      { x: 295, y: 555, width: 64, height: 340, strength: 390, period: 5.0, phase: 0.0 },
      { x: 605, y: 555, width: 64, height: 360, strength: 410, period: 5.0, phase: 2.5 }
    ],
    passengers: [
      { fromPad: 1, toPad: 3, type: 'normal', delay: 0.4 },
      { fromPad: 2, toPad: 5, type: 'elder', delay: 2.0 },
      { fromPad: 3, toPad: 4, type: 'kid', delay: 5.5 },
      { fromPad: 1, toPad: 4, type: 'heavy', delay: 9.5 },
      { fromPad: 4, toPad: 5, type: 'normal', delay: 14.0 }
    ]
  },

  // 7. Tempestade Jurássica - Rain, lightning, wind & fast rising flood
  {
    id: 7,
    password: 'TEMPESTADE',
    biome: 'storm',
    namePt: 'Tempestade Jurássica',
    nameEn: 'Jurassic Storm',
    tipPt: 'Vento forte e chuva! Compensa o vento lateral ao aterrar e salva rápido quem está em baixo.',
    tipEn: 'Heavy storm winds! Counteract the crosswind on landing and evacuate lower pads fast.',
    initialWaterY: 555,
    maxWaterY: 190,
    waterRiseSpeed: 4.7,
    windBase: 28,
    rain: true,
    spawnP1: { x: 135, y: 448 },
    spawnP2: { x: 185, y: 448 },
    platforms: [
      { padId: 1, x: 55, y: 470, w: 170, h: 32, hasCave: true },
      { padId: 2, x: 720, y: 440, w: 175, h: 32, hasCave: true },
      { padId: 3, x: 385, y: 340, w: 185, h: 30, hasCave: true },
      { padId: 4, x: 80, y: 200, w: 180, h: 30, hasCave: true },
      { padId: 5, x: 675, y: 150, w: 205, h: 32, hasCave: true }
    ],
    obstacles: [
      { x: 435, y: 190, w: 90, h: 42 }
    ],
    trees: [{ x: 475, y: 340, fruits: 3 }, { x: 760, y: 440, fruits: 2 }],
    stonePiles: [{ x: 88, y: 470 }, { x: 418, y: 340 }],
    boosts: [
      { x: 305, y: 390, type: 'stamina' },
      { x: 615, y: 270, type: 'health' }
    ],
    enemies: [
      { type: 'triceratops', padId: 3, x: 475, y: 340, minX: 405, maxX: 550, speed: 64 },
      { type: 'pterodactyl', x: 320, y: 135, minX: 230, maxX: 700, speed: 122, amp: 18 }
    ],
    geysers: [],
    passengers: [
      { fromPad: 1, toPad: 4, type: 'normal', delay: 0.4 },
      { fromPad: 2, toPad: 5, type: 'heavy', delay: 1.8 },
      { fromPad: 1, toPad: 3, type: 'kid', delay: 5.5 },
      { fromPad: 3, toPad: 5, type: 'elder', delay: 9.5 },
      { fromPad: 4, toPad: 5, type: 'normal', delay: 13.5 }
    ]
  },

  // 8. Labirinto de Estalactites - Cavern pillars + dual threats
  {
    id: 8,
    password: 'ESTALACTITE',
    biome: 'cavern',
    namePt: 'Labirinto de Estalactites',
    nameEn: 'Stalactite Cavern',
    tipPt: 'Navega entre as estalactites e mantém pedras prontas para atordoar os monstros!',
    tipEn: 'Thread carefully past stalactites and keep a stone ready for the beasts!',
    initialWaterY: 560,
    maxWaterY: 185,
    waterRiseSpeed: 4.9,
    windBase: 0,
    rain: false,
    spawnP1: { x: 140, y: 448 },
    spawnP2: { x: 190, y: 448 },
    platforms: [
      { padId: 1, x: 60, y: 470, w: 170, h: 32, hasCave: true },
      { padId: 2, x: 715, y: 460, w: 185, h: 32, hasCave: true },
      { padId: 3, x: 390, y: 350, w: 185, h: 30, hasCave: true },
      { padId: 4, x: 115, y: 205, w: 180, h: 30, hasCave: true },
      { padId: 5, x: 660, y: 150, w: 205, h: 32, hasCave: true }
    ],
    obstacles: [
      { x: 270, y: 0, w: 58, h: 118 },
      { x: 595, y: 0, w: 58, h: 118 },
      { x: 280, y: 245, w: 72, h: 48 },
      { x: 610, y: 255, w: 72, h: 48 }
    ],
    trees: [{ x: 480, y: 350, fruits: 3 }, { x: 205, y: 205, fruits: 2 }],
    stonePiles: [{ x: 92, y: 470 }, { x: 750, y: 460 }],
    boosts: [
      { x: 475, y: 255, type: 'stamina' },
      { x: 645, y: 345, type: 'health' }
    ],
    enemies: [
      { type: 'triceratops', padId: 2, x: 800, y: 460, minX: 735, maxX: 880, speed: 66 },
      { type: 'pterodactyl', x: 470, y: 180, minX: 290, maxX: 670, speed: 128, amp: 20 }
    ],
    geysers: [
      { x: 320, y: 555, width: 58, height: 300, strength: 360, period: 5.5, phase: 0 }
    ],
    passengers: [
      { fromPad: 1, toPad: 4, type: 'elder', delay: 0.4 },
      { fromPad: 2, toPad: 5, type: 'normal', delay: 2.0 },
      { fromPad: 1, toPad: 3, type: 'heavy', delay: 6.0 },
      { fromPad: 3, toPad: 5, type: 'kid', delay: 10.5 },
      { fromPad: 2, toPad: 4, type: 'normal', delay: 14.5 }
    ]
  },

  // 9. Cratera do Vulcão - Volcanic thermals, 2 Pterodactyls, 6 passengers
  {
    id: 9,
    password: 'VULCAO',
    biome: 'volcano',
    namePt: 'Cratera do Vulcão',
    nameEn: 'Volcano Crater',
    tipPt: 'Dois pterodáctilos vigiam a cratera! Usa as correntes térmicas com inteligência.',
    tipEn: 'Two pterodactyls guard the crater! Leverage the thermal updrafts wisely.',
    initialWaterY: 560,
    maxWaterY: 180,
    waterRiseSpeed: 5.2,
    windBase: -18,
    rain: false,
    spawnP1: { x: 135, y: 453 },
    spawnP2: { x: 185, y: 453 },
    platforms: [
      { padId: 1, x: 55, y: 475, w: 170, h: 32, hasCave: true },
      { padId: 2, x: 725, y: 455, w: 175, h: 32, hasCave: true },
      { padId: 3, x: 390, y: 365, w: 185, h: 30, hasCave: true },
      { padId: 4, x: 95, y: 205, w: 185, h: 30, hasCave: true },
      { padId: 5, x: 670, y: 145, w: 205, h: 32, hasCave: true }
    ],
    obstacles: [
      { x: 430, y: 175, w: 96, h: 48 }
    ],
    trees: [{ x: 485, y: 365, fruits: 3 }, { x: 185, y: 205, fruits: 3 }],
    stonePiles: [{ x: 88, y: 475 }, { x: 758, y: 455 }, { x: 422, y: 365 }],
    boosts: [
      { x: 295, y: 280, type: 'stamina' },
      { x: 625, y: 270, type: 'health' }
    ],
    enemies: [
      { type: 'pterodactyl', x: 350, y: 270, minX: 140, maxX: 840, speed: 126, amp: 20 },
      { type: 'pterodactyl', x: 640, y: 115, minX: 280, maxX: 870, speed: 134, amp: 14 },
      { type: 'sneeze', x: 920, y: 300, dir: -1, range: 360, cycle: 5.5 }
    ],
    geysers: [
      { x: 265, y: 555, width: 60, height: 340, strength: 395, period: 4.5, phase: 0.5 },
      { x: 615, y: 555, width: 60, height: 350, strength: 405, period: 4.5, phase: 2.75 }
    ],
    passengers: [
      { fromPad: 1, toPad: 4, type: 'heavy', delay: 0.4 },
      { fromPad: 2, toPad: 5, type: 'normal', delay: 1.8 },
      { fromPad: 1, toPad: 3, type: 'elder', delay: 5.0 },
      { fromPad: 2, toPad: 3, type: 'kid', delay: 8.5 },
      { fromPad: 3, toPad: 5, type: 'heavy', delay: 12.5 },
      { fromPad: 4, toPad: 5, type: 'normal', delay: 16.5 }
    ]
  },

  // 10. O Grande Dilúvio - Epic finale! Evacuate everyone to Sanctuary Pad 5
  {
    id: 10,
    password: 'DILUVIO',
    biome: 'deluge',
    namePt: 'O Grande Dilúvio',
    nameEn: 'The Great Deluge',
    tipPt: 'Final épico! Evacua toda a tribo para o santuário no cimo antes que o dilúvio cubra tudo!',
    tipEn: 'Epic finale! Evacuate the entire tribe to the summit sanctuary before the deluge hits!',
    initialWaterY: 560,
    maxWaterY: 175,
    waterRiseSpeed: 5.5,
    windBase: 20,
    rain: true,
    spawnP1: { x: 130, y: 453 },
    spawnP2: { x: 180, y: 453 },
    platforms: [
      { padId: 1, x: 50, y: 475, w: 170, h: 32, hasCave: true },
      { padId: 2, x: 725, y: 465, w: 180, h: 32, hasCave: true },
      { padId: 3, x: 390, y: 360, w: 195, h: 30, hasCave: true },
      { padId: 4, x: 95, y: 230, w: 175, h: 30, hasCave: true },
      { padId: 5, x: 640, y: 135, w: 235, h: 34, hasCave: true }
    ],
    obstacles: [
      { x: 320, y: 175, w: 74, h: 46 },
      { x: 530, y: 0, w: 54, h: 95 }
    ],
    trees: [{ x: 490, y: 360, fruits: 3 }, { x: 180, y: 230, fruits: 3 }],
    stonePiles: [{ x: 84, y: 475 }, { x: 760, y: 465 }, { x: 420, y: 360 }],
    boosts: [
      { x: 275, y: 280, type: 'stamina' },
      { x: 625, y: 265, type: 'health' }
    ],
    enemies: [
      { type: 'triceratops', padId: 3, x: 485, y: 360, minX: 410, maxX: 565, speed: 68 },
      { type: 'pterodactyl', x: 510, y: 210, minX: 250, maxX: 850, speed: 138, amp: 22 },
      { type: 'sneeze', x: 38, y: 315, dir: 1, range: 360, cycle: 5.8 }
    ],
    geysers: [
      { x: 275, y: 555, width: 62, height: 350, strength: 415, period: 4.2, phase: 0 }
    ],
    passengers: [
      { fromPad: 1, toPad: 5, type: 'elder', delay: 0.4 },
      { fromPad: 2, toPad: 5, type: 'heavy', delay: 1.8 },
      { fromPad: 1, toPad: 4, type: 'kid', delay: 5.0 },
      { fromPad: 2, toPad: 3, type: 'normal', delay: 8.5 },
      { fromPad: 3, toPad: 5, type: 'heavy', delay: 12.5 },
      { fromPad: 4, toPad: 5, type: 'normal', delay: 16.5 }
    ]
  },

  // 11. ESPECIAL — Travessia das Aldeias (Left-to-Right Expedition, 2400px wide)
  {
    id: 11,
    password: 'ALDEIA',
    isSpecial: true,
    worldWidth: 2400,
    biome: 'tropical',
    namePt: '★ Travessia das Aldeias',
    nameEn: '★ Village Crossing',
    tipPt: 'Nível Especial! Voa da esquerda para a direita para levar o aldeão da Aldeia Oeste (1) até à Aldeia Leste (3)!',
    tipEn: 'Special Level! Fly left-to-right across the valley to carry the villager from West Village (1) to East Village (3)!',
    initialWaterY: 560,
    maxWaterY: 360,
    waterRiseSpeed: 2.6,
    windBase: 4,
    rain: false,
    spawnP1: { x: 150, y: 438 },
    spawnP2: { x: 205, y: 438 },
    platforms: [
      { padId: 1, x: 70, y: 460, w: 210, h: 32, hasCave: true },
      { padId: 2, x: 1100, y: 375, w: 220, h: 32, hasCave: true },
      { padId: 3, x: 2110, y: 420, w: 220, h: 32, hasCave: true }
    ],
    obstacles: [
      { x: 640, y: 195, w: 120, h: 52 },
      { x: 1620, y: 215, w: 130, h: 52 }
    ],
    trees: [
      { x: 1210, y: 375, fruits: 4 },
      { x: 2210, y: 420, fruits: 3 }
    ],
    stonePiles: [
      { x: 105, y: 460 },
      { x: 1140, y: 375 }
    ],
    boosts: [
      { x: 520, y: 320, type: 'stamina' },
      { x: 920, y: 265, type: 'health' },
      { x: 1685, y: 325, type: 'stamina' }
    ],
    enemies: [
      { type: 'pterodactyl', x: 760, y: 290, minX: 420, maxX: 1040, speed: 105, amp: 24 },
      { type: 'pterodactyl', x: 1750, y: 270, minX: 1400, maxX: 2040, speed: 115, amp: 26 }
    ],
    geysers: [
      { x: 920, y: 555, width: 64, height: 340, strength: 390, period: 5.0, phase: 0 }
    ],
    passengers: [
      { fromPad: 1, toPad: 3, type: 'normal', delay: 0.4 },
      { fromPad: 2, toPad: 3, type: 'elder', delay: 2.0 },
      { fromPad: 1, toPad: 2, type: 'kid', delay: 5.5 }
    ]
  },

  // 12. ESPECIAL — Rota do Vulcão (Left-to-Right Expedition, 2800px wide)
  {
    id: 12,
    password: 'CARAVANA',
    isSpecial: true,
    worldWidth: 2800,
    biome: 'volcano',
    namePt: '★ Rota do Vulcão',
    nameEn: '★ Volcano Caravan',
    tipPt: 'Expedição Especial! Cruza o desfiladeiro vulcânico da esquerda para a direita usando os gêiseres até à Aldeia do Cume (4)!',
    tipEn: 'Special Expedition! Cross the volcanic gorge left-to-right riding steam geysers to Summit Village (4)!',
    initialWaterY: 560,
    maxWaterY: 320,
    waterRiseSpeed: 2.8,
    windBase: 10,
    rain: false,
    spawnP1: { x: 150, y: 443 },
    spawnP2: { x: 205, y: 443 },
    platforms: [
      { padId: 1, x: 70, y: 465, w: 200, h: 32, hasCave: true },
      { padId: 2, x: 960, y: 410, w: 230, h: 32, hasCave: true },
      { padId: 3, x: 1800, y: 315, w: 210, h: 32, hasCave: true },
      { padId: 4, x: 2510, y: 240, w: 220, h: 34, hasCave: true }
    ],
    obstacles: [
      { x: 560, y: 215, w: 115, h: 50 },
      { x: 1460, y: 185, w: 120, h: 52 },
      { x: 2180, y: 140, w: 105, h: 48 }
    ],
    trees: [
      { x: 1070, y: 410, fruits: 3 },
      { x: 1900, y: 315, fruits: 4 }
    ],
    stonePiles: [
      { x: 102, y: 465 },
      { x: 1000, y: 410 },
      { x: 1835, y: 315 }
    ],
    boosts: [
      { x: 615, y: 335, type: 'stamina' },
      { x: 1520, y: 295, type: 'health' },
      { x: 2235, y: 245, type: 'stamina' }
    ],
    enemies: [
      { type: 'triceratops', padId: 2, x: 1075, y: 410, minX: 985, maxX: 1170, speed: 62 },
      { type: 'pterodactyl', x: 1550, y: 255, minX: 1240, maxX: 1760, speed: 120, amp: 24 },
      { type: 'pterodactyl', x: 2240, y: 220, minX: 2030, maxX: 2470, speed: 125, amp: 22 }
    ],
    geysers: [
      { x: 740, y: 555, width: 64, height: 360, strength: 410, period: 4.8, phase: 0 },
      { x: 1560, y: 555, width: 64, height: 370, strength: 420, period: 4.8, phase: 2.2 },
      { x: 2290, y: 555, width: 64, height: 390, strength: 430, period: 4.6, phase: 1.0 }
    ],
    passengers: [
      { fromPad: 1, toPad: 4, type: 'heavy', delay: 0.4 },
      { fromPad: 2, toPad: 4, type: 'kid', delay: 2.5 },
      { fromPad: 3, toPad: 4, type: 'elder', delay: 5.0 }
    ]
  }
];

export function findLevelByPassword(code) {
  if (!code || typeof code !== 'string') return null;
  const clean = code.trim().toUpperCase();
  return LEVELS.find((lvl) => lvl.password === clean) || null;
}
