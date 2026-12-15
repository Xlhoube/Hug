import {
  WebGLRenderer,
  PerspectiveCamera,
  Scene,
  Color,
  FogExp2,
  Group,
  Mesh,
  PlaneGeometry,
  BoxGeometry,
  SphereGeometry,
  CylinderGeometry,
  ConeGeometry,
  DodecahedronGeometry,
  OctahedronGeometry,
  CapsuleGeometry,
  RingGeometry,
  TorusGeometry,
  BufferGeometry,
  BufferAttribute,
  LineSegments,
  LineBasicMaterial,
  MeshStandardMaterial,
  MeshBasicMaterial,
  ShaderMaterial,
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace,
  HemisphereLight,
  DirectionalLight,
  PointLight,
  PCFSoftShadowMap,
  ACESFilmicToneMapping,
  DoubleSide,
  AdditiveBlending,
  Vector3
} from 'three';
import {
  WORLD_W,
  WORLD_H,
  BIOMES,
  SAFE_LANDING_VY,
  HARD_LANDING_VY,
  HELI_H
} from './constants.js';
import { PASSENGER_SPECS } from './entities.js';
import {
  computeOffscreenIndicator,
  collectNavigationWaypoints,
  computeMinimapLayout
} from './navigation.js';

const SCALE = 0.1;
const HALF_W = WORLD_W * 0.5;
const HALF_H = WORLD_H * 0.5;

function to3DX(wx) {
  return (wx - HALF_W) * SCALE;
}

function to3DY(wy) {
  return (HALF_H - wy) * SCALE;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function rgbaToColor(str) {
  if (!str) return new Color('#1b6e84');
  const m = String(str).match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (m) {
    return new Color(Number(m[1]) / 255, Number(m[2]) / 255, Number(m[3]) / 255);
  }
  return new Color(str);
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export class ThreeRenderer {
  constructor(canvas3d, overlayCanvas2d) {
    this.canvas3d = canvas3d;
    this.overlayCanvas = overlayCanvas2d;
    this.ctx2d = overlayCanvas2d ? overlayCanvas2d.getContext('2d') : null;
    this.supported = false;
    this.animTime = 0;

    if (!canvas3d || typeof window === 'undefined') {
      return;
    }

    try {
      this.renderer = new WebGLRenderer({
        canvas: canvas3d,
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false
      });
    } catch {
      this.supported = false;
      return;
    }

    this.supported = true;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFSoftShadowMap;
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = SRGBColorSpace;

    canvas3d.addEventListener('webglcontextlost', (ev) => {
      ev.preventDefault();
    });

    this.scene = new Scene();
    this.camera = new PerspectiveCamera(36, WORLD_W / WORLD_H, 1, 1000);
    this.camera.position.set(0, 0, 108);
    this.camera.lookAt(0, 0, 0);
    this.camX = 0;
    this.camY = 0;

    // Shared procedural textures & reusable geometries/materials
    this.textures = {
      rock: this._createNoiseTexture('#b5aba0', '#6d6259', 128, 3),
      bamboo: this._createBambooTexture(),
      grass: this._createNoiseTexture('#86ba5c', '#4d782d', 128, 2),
      leopardP1: this._createLeopardTexture('#f29b2e', '#5a2b0d'),
      leopardP2: this._createLeopardTexture('#30b9e8', '#145073'),
      pads: new Map()
    };

    this.sharedGeo = {
      box1: new BoxGeometry(1, 1, 1),
      sphere1: new SphereGeometry(1, 14, 12),
      sphereLow: new DodecahedronGeometry(1, 0),
      cyl1: new CylinderGeometry(1, 1, 1, 10),
      cone6: new ConeGeometry(1, 1, 6),
      capsule: new CapsuleGeometry(0.32, 0.55, 4, 8),
      star: new OctahedronGeometry(0.28, 0),
      particle: new DodecahedronGeometry(0.25, 0)
    };

    this.sharedMat = {
      stoneDark: new MeshStandardMaterial({ color: '#47433e', roughness: 0.9, flatShading: true }),
      stoneMid: new MeshStandardMaterial({ color: '#78726a', roughness: 0.85, flatShading: true }),
      stoneLight: new MeshStandardMaterial({ color: '#a59f94', roughness: 0.8, flatShading: true }),
      fruit: new MeshStandardMaterial({ color: '#e64227', emissive: '#5a1004', emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.1 }),
      leafFruit: new MeshStandardMaterial({ color: '#5bb83b', roughness: 0.65 }),
      wood: new MeshStandardMaterial({ color: '#784824', roughness: 0.85 }),
      rope: new MeshStandardMaterial({ color: '#e8d090', roughness: 0.7 }),
      star: new MeshBasicMaterial({ color: '#ffe566' })
    };

    // Scene hierarchy containers
    this.levelGroup = new Group();
    this.entityGroup = new Group();
    this.scene.add(this.levelGroup);
    this.scene.add(this.entityGroup);

    this.currentLevelKey = '';
    this.biome = BIOMES.dawn;
    this.sunDir = null;
    this.cloudMinX = -62;
    this.cloudMaxX = 62;
    this.skyMat = null;
    this.waterSurfaceMat = null;
    this.waterFrontMat = null;
    this.waterFrontCrest = null;
    this.waterGroup = null;
    this.waterfallMat = null;
    this.waterfallGroup = null;
    this.waterfallMist = null;
    this.clouds = [];
    this.torchLights = [];
    this.torchFlames = [];
    this.padSignMeshes = new Map();
    this.treeFruitGroups = [];
    this.geyserGroups = [];

    // Dynamic entity caches
    this.chopperMap = new Map();
    this.passengerMap = new Map();
    this.enemyMap = new Map();
    this.stoneMap = new Map();
    this.fruitMap = new Map();
    this.boostMap = new Map();
    this.particlePool = [];
    this.rainLines = null;
    this.rainPositions = null;

    this._projVec = new Vector3();
    this.resize();
  }

  _createNoiseTexture(lightHex, darkHex, size = 128, grain = 3) {
    const cv = document.createElement('canvas');
    cv.width = size;
    cv.height = size;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = lightHex;
    ctx.fillRect(0, 0, size, size);

    const cDark = new Color(darkHex);
    const cLight = new Color(lightHex);
    const step = grain;
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        const hash = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
        const mix = cDark.clone().lerp(cLight, hash);
        ctx.fillStyle = `#${mix.getHexString()}`;
        ctx.fillRect(x, y, step, step);
      }
    }
    const tex = new CanvasTexture(cv);
    tex.wrapS = RepeatWrapping;
    tex.wrapT = RepeatWrapping;
    tex.colorSpace = SRGBColorSpace;
    return tex;
  }

  _createBambooTexture() {
    const cv = document.createElement('canvas');
    cv.width = 128;
    cv.height = 64;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#c58f48';
    ctx.fillRect(0, 0, 128, 64);
    for (let x = 0; x < 128; x += 16) {
      ctx.fillStyle = '#8e5a23';
      ctx.fillRect(x, 0, 2, 64);
      ctx.fillStyle = '#e5b76d';
      ctx.fillRect(x + 3, 0, 3, 64);
    }
    ctx.fillStyle = '#6c4016';
    ctx.fillRect(0, 30, 128, 3);
    const tex = new CanvasTexture(cv);
    tex.wrapS = RepeatWrapping;
    tex.wrapT = RepeatWrapping;
    tex.colorSpace = SRGBColorSpace;
    return tex;
  }

  _createLeopardTexture(baseHex, spotHex) {
    const cv = document.createElement('canvas');
    cv.width = 128;
    cv.height = 128;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = spotHex;
    const spots = [
      [18, 22, 8, 6], [52, 16, 7, 9], [96, 26, 9, 7],
      [34, 52, 10, 7], [78, 48, 8, 10], [112, 62, 7, 8],
      [16, 84, 9, 8], [58, 88, 10, 7], [94, 92, 8, 9],
      [32, 114, 7, 6], [76, 118, 9, 6], [114, 110, 7, 7]
    ];
    for (const [sx, sy, rx, ry] of spots) {
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, (sx + sy) * 0.05, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new CanvasTexture(cv);
    tex.wrapS = RepeatWrapping;
    tex.wrapT = RepeatWrapping;
    tex.colorSpace = SRGBColorSpace;
    return tex;
  }

  _getPadTexture(padId) {
    if (this.textures.pads.has(padId)) {
      return this.textures.pads.get(padId);
    }
    const cv = document.createElement('canvas');
    cv.width = 128;
    cv.height = 128;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#6b665d';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = '#332e29';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, 118, 118);
    ctx.fillStyle = '#25190d';
    ctx.fillRect(18, 18, 92, 92);
    ctx.fillStyle = '#ffe585';
    ctx.font = 'bold 74px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(padId), 64, 68);
    const tex = new CanvasTexture(cv);
    tex.colorSpace = SRGBColorSpace;
    this.textures.pads.set(padId, tex);
    return tex;
  }

  resize() {
    if (!this.supported || !this.canvas3d) return;
    const parent = this.canvas3d.parentElement;
    const width = parent && parent.clientWidth > 0 ? parent.clientWidth : (window.innerWidth || WORLD_W);
    const height = parent && parent.clientHeight > 0 ? parent.clientHeight : (window.innerHeight || WORLD_H);
    this._lastW = width;
    this._lastH = height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);

    const aspect = width / Math.max(1, height);
    const halfFovRad = (18 * Math.PI) / 180;
    const tanHalfFov = Math.tan(halfFovRad);
    // Keep the 3D scene close, vivid, and immersive on both portrait phones and widescreen desktops
    if (aspect < 1.0) {
      this.camZ = clamp(27.5 / tanHalfFov, 74, 88);
    } else {
      const zFitW = 47.5 / (tanHalfFov * Math.max(0.5, aspect));
      const zFitH = 28.5 / tanHalfFov;
      this.camZ = clamp(Math.min(zFitH, zFitW), 68, 92);
    }
    this.visibleHalfH = this.camZ * tanHalfFov;
    this.visibleHalfW = this.visibleHalfH * aspect;

    if (this.camera) {
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();
    }

    this.overlayWidth = Math.max(1, Math.round(width));
    this.overlayHeight = Math.max(1, Math.round(height));
    if (this.overlayCanvas) {
      if (this.overlayCanvas.width !== this.overlayWidth || this.overlayCanvas.height !== this.overlayHeight) {
        this.overlayCanvas.width = this.overlayWidth;
        this.overlayCanvas.height = this.overlayHeight;
      }
    }
  }

  _disposeGroup(group) {
    group.traverse((obj) => {
      if (obj.geometry && !obj.userData.sharedGeo) {
        obj.geometry.dispose();
      }
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (m && !m.userData?.sharedMat) {
            m.dispose();
          }
        }
      }
    });
    group.clear();
  }

  _rebuildLevel(level) {
    this._disposeGroup(this.levelGroup);
    this.clouds = [];
    this.torchLights = [];
    this.torchFlames = [];
    this.padSignMeshes.clear();
    this.treeFruitGroups = [];
    this.geyserGroups = [];

    const biome = BIOMES[level.biome] || BIOMES.dawn;
    this.biome = biome;
    this.currentLevelKey = `${level.id}:${level.biome}`;

    const worldW = level.worldWidth || WORLD_W;
    const worldWidth3D = worldW * SCALE;
    const worldCenter3D = to3DX(worldW * 0.5);
    const span3D = Math.max(220, worldWidth3D + 160);

    const fogColor = rgbaToColor(biome.skyBot);
    this.scene.background = fogColor;
    this.scene.fog = new FogExp2(fogColor.getHex(), 0.00055);

    // 1. Lighting
    const hemi = new HemisphereLight(biome.skyMid, biome.cliffBg, 1.05);
    this.levelGroup.add(hemi);

    const sunDir = new DirectionalLight(biome.sunColor, 1.85);
    sunDir.position.set(28, 36, 42);
    sunDir.castShadow = true;
    sunDir.shadow.mapSize.set(1024, 1024);
    sunDir.shadow.camera.left = -56;
    sunDir.shadow.camera.right = 56;
    sunDir.shadow.camera.top = 36;
    sunDir.shadow.camera.bottom = -36;
    sunDir.shadow.camera.near = 5;
    sunDir.shadow.camera.far = 140;
    sunDir.shadow.bias = -0.0008;
    this.sunDir = sunDir;
    this.levelGroup.add(sunDir);
    this.levelGroup.add(sunDir.target);

    const waterFill = new DirectionalLight('#6ee7f5', 0.45);
    waterFill.position.set(-22, -26, 28);
    this.levelGroup.add(waterFill);

    // 2. Sky Gradient Backdrop Shader
    this.skyMat = new ShaderMaterial({
      uniforms: {
        uTop: { value: rgbaToColor(biome.skyTop) },
        uMid: { value: rgbaToColor(biome.skyMid) },
        uBot: { value: rgbaToColor(biome.skyBot) },
        uSun: { value: rgbaToColor(biome.sunColor) },
        uFlash: { value: 0 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uBot;
        uniform vec3 uSun;
        uniform float uFlash;
        varying vec2 vUv;
        void main() {
          vec3 col = vUv.y > 0.55
            ? mix(uMid, uTop, (vUv.y - 0.55) / 0.45)
            : mix(uBot, uMid, vUv.y / 0.55);
          float d = distance(vUv, vec2(0.75, 0.77));
          float halo = smoothstep(0.28, 0.04, d);
          col = mix(col, uSun, halo * 0.42);
          col = mix(col, vec3(0.95, 0.98, 1.0), clamp(uFlash, 0.0, 0.85));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
      depthWrite: false
    });
    const skyPlane = new Mesh(new PlaneGeometry(Math.max(820, worldWidth3D + 600), 640), this.skyMat);
    skyPlane.position.set(worldCenter3D, 0, -110);
    this.levelGroup.add(skyPlane);

    // 3. Sun sphere + glow ring
    const sunGroup = new Group();
    sunGroup.position.set(34, 24, -68);
    const sunSphere = new Mesh(
      new SphereGeometry(5.8, 18, 14),
      new MeshBasicMaterial({ color: biome.sunColor, fog: false })
    );
    const sunGlow = new Mesh(
      new RingGeometry(5.9, 10.5, 24),
      new MeshBasicMaterial({
        color: biome.sunColor,
        transparent: true,
        opacity: 0.28,
        blending: AdditiveBlending,
        depthWrite: false,
        fog: false
      })
    );
    sunGroup.add(sunSphere, sunGlow);
    this.levelGroup.add(sunGroup);

    // 4. Stylized 3D Clouds
    const cloudMat = new MeshStandardMaterial({
      color: '#fff8ea',
      emissive: biome.skyMid,
      emissiveIntensity: 0.25,
      roughness: 0.9,
      transparent: true,
      opacity: 0.86
    });
    this.cloudMinX = to3DX(0) - 20;
    this.cloudMaxX = to3DX(worldW) + 20;
    const cloudSpan = this.cloudMaxX - this.cloudMinX;
    const cloudCount = Math.max(6, Math.round(worldWidth3D / 16));
    for (let i = 0; i < cloudCount; i++) {
      const cGroup = new Group();
      const s = 0.75 + (i % 3) * 0.28;
      const offsets = [
        [0, 0, 0, 2.2],
        [-2.0, -0.35, 0.3, 1.55],
        [2.1, -0.25, -0.2, 1.65],
        [0.8, 0.75, 0.1, 1.45]
      ];
      for (const [ox, oy, oz, rad] of offsets) {
        const puff = new Mesh(new DodecahedronGeometry(rad * s, 1), cloudMat);
        puff.position.set(ox * s, oy * s, oz * s);
        cGroup.add(puff);
      }
      cGroup.position.set(this.cloudMinX + (i / cloudCount) * cloudSpan, 14 + (i % 3) * 4.5, -24 - (i % 3) * 6);
      cGroup.userData.speed = 0.65 + (i % 4) * 0.22;
      cGroup.userData.baseY = cGroup.position.y;
      this.clouds.push(cGroup);
      this.levelGroup.add(cGroup);
    }

    // 5. Layered 3D Mountains (tiled across full worldWidth for expedition levels)
    const farMtMat = new MeshStandardMaterial({ color: biome.mountFar, roughness: 0.95, flatShading: true });
    const midMtMat = new MeshStandardMaterial({ color: biome.mountMid, roughness: 0.92, flatShading: true });

    const farSpecs = [
      [-42, -2, 22, 34, 6],
      [-20, 4, 24, 40, 7],
      [4, 2, 26, 44, 6],
      [27, -1, 21, 36, 5],
      [44, 1, 20, 34, 6]
    ];
    const midSpecs = [
      [-36, -6, 17, 26, 6],
      [-10, -4, 19, 30, 6],
      [15, -5, 18, 28, 7],
      [38, -7, 17, 25, 5]
    ];
    for (let tileX = 0; tileX < worldWidth3D; tileX += 96) {
      for (const [mx, my, mr, mh, segs] of farSpecs) {
        const cone = new Mesh(new ConeGeometry(mr, mh, segs), farMtMat);
        cone.position.set(mx + tileX, my - 10, -56);
        this.levelGroup.add(cone);
      }
      for (const [mx, my, mr, mh, segs] of midSpecs) {
        const cone = new Mesh(new ConeGeometry(mr, mh, segs), midMtMat);
        cone.position.set(mx + tileX, my - 12, -32);
        cone.receiveShadow = true;
        this.levelGroup.add(cone);
      }
    }

    if (level.biome === 'volcano' || level.biome === 'deluge') {
      const crater = new Mesh(
        new ConeGeometry(12, 22, 7, 1, true),
        new MeshStandardMaterial({ color: biome.cliffBg, roughness: 0.92, flatShading: true })
      );
      crater.position.set(22, -7, -38);
      const lavaGlow = new Mesh(
        new CylinderGeometry(3.4, 2.2, 1.2, 10),
        new MeshBasicMaterial({ color: '#ff6d1f' })
      );
      lavaGlow.position.set(22, 3.8, -38);
      this.levelGroup.add(crater, lavaGlow);
    }

    // 6. Canyon Side Cliff Walls framing the valley
    const cliffMat = new MeshStandardMaterial({
      color: biome.cliffBg,
      map: this.textures.rock,
      roughness: 0.92,
      flatShading: true
    });
    const leftCliffX = to3DX(0) - 2.2;
    const rightCliffX = to3DX(worldW) + 2.2;
    for (const [side, cliffX] of [[-1, leftCliffX], [1, rightCliffX]]) {
      for (let i = 0; i < 6; i++) {
        const yPos = -25 + i * 10.5;
        const w = 4.2 + ((i * 7) % 3) * 0.65;
        const block = new Mesh(new DodecahedronGeometry(w, 0), cliffMat);
        block.scale.set(0.95, 1.9, 1.8);
        block.position.set(cliffX, yPos, -1.5 + (i % 2) * 1.2);
        block.rotation.set(i * 0.3, i * 0.6, side * 0.15);
        block.receiveShadow = true;
        this.levelGroup.add(block);
      }
      for (let m = -24; m <= 18; m += 7) {
        const rib = new Mesh(new BoxGeometry(1.4, 0.38, 4.6), cliffMat);
        rib.position.set(cliffX - side * 2.1, m, 2.2);
        rib.receiveShadow = true;
        this.levelGroup.add(rib);
      }
    }

    // 7. Animated 3D Waterfall in background canyon
    const wfGroup = new Group();
    wfGroup.position.set(17, 2, -20);
    this.waterfallMat = new ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      transparent: true,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float flow = fract(vUv.y * 5.0 + uTime * 1.8);
          float streak = sin(vUv.x * 24.0 + uTime * 3.0) * 0.5 + 0.5;
          float foam = smoothstep(0.55, 0.95, flow * 0.7 + streak * 0.45);
          vec3 col = mix(vec3(0.45, 0.88, 0.96), vec3(0.93, 0.99, 1.0), foam);
          float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
          gl_FragColor = vec4(col, edge * (0.58 + foam * 0.32));
        }
      `
    });
    const wfRibbon = new Mesh(new PlaneGeometry(3.8, 48), this.waterfallMat);
    wfGroup.add(wfRibbon);
    this.waterfallMist = new Mesh(
      new CylinderGeometry(3.2, 4.4, 1.2, 12),
      new MeshBasicMaterial({ color: '#e6fcff', transparent: true, opacity: 0.42, depthWrite: false })
    );
    wfGroup.add(this.waterfallMist);
    this.waterfallGroup = wfGroup;
    this.levelGroup.add(wfGroup);

    // 8. 3D Platforms, Caves, Torches & Signposts
    const turfMat = new MeshStandardMaterial({ color: biome.rockTop, map: this.textures.grass, roughness: 0.82 });
    const faceMat = new MeshStandardMaterial({ color: biome.rockFace, map: this.textures.rock, roughness: 0.9, flatShading: true });
    const deepMat = new MeshStandardMaterial({ color: biome.rockDeep, roughness: 0.94, flatShading: true });
    const bambooMat = new MeshStandardMaterial({ color: '#d89d54', map: this.textures.bamboo, roughness: 0.72 });

    for (const p of level.platforms) {
      const px = to3DX(p.x + p.w * 0.5);
      const py = to3DY(p.y);
      const pw = p.w * SCALE;
      const ph = p.h * SCALE;

      const pGroup = new Group();
      pGroup.position.set(px, py, 0);

      // Top grassy landing turf flush at y = 0
      const turf = new Mesh(new BoxGeometry(pw + 0.3, 0.52, 6.4), turfMat);
      turf.position.set(0, -0.26, 0);
      turf.castShadow = true;
      turf.receiveShadow = true;
      pGroup.add(turf);

      // Rocky ledge core
      const rockBody = new Mesh(new BoxGeometry(pw, ph, 5.8), faceMat);
      rockBody.position.set(0, -0.52 - ph * 0.5, 0);
      rockBody.castShadow = true;
      rockBody.receiveShadow = true;
      pGroup.add(rockBody);

      // Tapered stony under-keel
      const keelCount = Math.max(2, Math.floor(pw / 4.5));
      for (let k = 0; k < keelCount; k++) {
        const kx = -pw * 0.34 + (keelCount > 1 ? (k / (keelCount - 1)) * pw * 0.68 : 0);
        const kr = 1.6 + (k % 2) * 0.4;
        const keel = new Mesh(new ConeGeometry(kr, 2.2, 5), deepMat);
        keel.rotation.x = Math.PI;
        keel.position.set(kx, -ph - 1.3, (k % 2 - 0.5) * 1.2);
        pGroup.add(keel);
      }

      // Wooden bamboo landing deck strip
      const deckW = Math.max(4, pw - 7.5);
      const deck = new Mesh(new BoxGeometry(deckW, 0.14, 3.6), bambooMat);
      deck.position.set(0.5, 0.05, 0);
      deck.receiveShadow = true;
      pGroup.add(deck);

      // Cave Entrance + Torch
      if (p.hasCave) {
        const caveX = to3DX(p.x + 36) - px;
        const caveGroup = new Group();
        caveGroup.position.set(caveX, 0, -1.35);

        const archBox = new Mesh(new BoxGeometry(3.4, 3.3, 2.6), this.sharedMat.stoneDark);
        archBox.position.set(0, 1.65, 0);
        archBox.castShadow = true;

        const archCap = new Mesh(new DodecahedronGeometry(2.15, 0), this.sharedMat.stoneMid);
        archCap.scale.set(1.0, 0.72, 0.85);
        archCap.position.set(0, 3.2, 0);
        archCap.castShadow = true;

        const voidDoor = new Mesh(
          new BoxGeometry(2.1, 2.55, 0.35),
          new MeshBasicMaterial({ color: '#100a06' })
        );
        voidDoor.position.set(0, 1.28, 1.22);

        const ember = new Mesh(
          new SphereGeometry(0.45, 8, 8),
          new MeshBasicMaterial({ color: '#ff6e24' })
        );
        ember.position.set(0, 0.4, 1.05);

        caveGroup.add(archBox, archCap, voidDoor, ember);
        pGroup.add(caveGroup);

        // Animated 3D Torch right next to cave mouth
        const torchGroup = new Group();
        torchGroup.position.set(caveX + 2.45, 0, -0.35);
        const pole = new Mesh(new CylinderGeometry(0.11, 0.14, 1.65, 6), this.sharedMat.wood);
        pole.position.y = 0.82;
        const sconce = new Mesh(new CylinderGeometry(0.24, 0.14, 0.25, 6), this.sharedMat.stoneDark);
        sconce.position.y = 1.68;
        const flameMat = new MeshBasicMaterial({ color: '#ffaa2b' });
        const flame = new Mesh(new ConeGeometry(0.28, 0.72, 6), flameMat);
        flame.position.y = 2.08;
        flame.userData.phase = p.padId * 1.9;
        torchGroup.add(pole, sconce, flame);
        this.torchFlames.push(flame);

        if (this.torchLights.length < 4) {
          const tLight = new PointLight('#ff9a36', 4.8, 18, 1.6);
          tLight.position.set(0, 2.25, 0.8);
          tLight.userData.phase = p.padId * 1.9;
          torchGroup.add(tLight);
          this.torchLights.push(tLight);
        }
        pGroup.add(torchGroup);
      }

      // Signpost with Pad Number
      const signX = to3DX(p.x + p.w - 28) - px;
      const signGroup = new Group();
      signGroup.position.set(signX, 0, -0.75);
      const post = new Mesh(new BoxGeometry(0.28, 1.4, 0.28), this.sharedMat.wood);
      post.position.y = 0.7;
      const boardMat = new MeshStandardMaterial({
        map: this._getPadTexture(p.padId),
        roughness: 0.65,
        emissive: new Color('#f0b143'),
        emissiveIntensity: 0
      });
      const board = new Mesh(new BoxGeometry(1.8, 1.8, 0.34), boardMat);
      board.position.y = 2.15;
      board.castShadow = true;
      signGroup.add(post, board);
      this.padSignMeshes.set(p.padId, board);
      pGroup.add(signGroup);

      this.levelGroup.add(pGroup);
    }

    // 9. Overhanging Rock Obstacles
    for (const o of level.obstacles || []) {
      const ox = to3DX(o.x + o.w * 0.5);
      const oy = to3DY(o.y + o.h * 0.5);
      const ow = o.w * SCALE;
      const oh = o.h * SCALE;

      const oGroup = new Group();
      oGroup.position.set(ox, oy, 0);
      const core = new Mesh(new BoxGeometry(ow * 0.92, oh * 0.88, 5.2), faceMat);
      core.castShadow = true;
      core.receiveShadow = true;
      const cap = new Mesh(new BoxGeometry(ow + 0.25, 0.45, 5.6), turfMat);
      cap.position.y = oh * 0.46;
      const stal = new Mesh(new ConeGeometry(ow * 0.34, 1.8, 5), deepMat);
      stal.rotation.x = Math.PI;
      stal.position.y = -oh * 0.55;
      oGroup.add(core, cap, stal);
      this.levelGroup.add(oGroup);
    }

    // 10. Prehistoric Fruit Trees
    const crownMat = new MeshStandardMaterial({ color: biome.foliage, roughness: 0.8, flatShading: true });
    for (const t of level.trees || []) {
      const tGroup = new Group();
      tGroup.position.set(to3DX(t.x), to3DY(t.y), -0.9);

      const trunk = new Mesh(new CylinderGeometry(0.32, 0.52, 5.8, 7), this.sharedMat.wood);
      trunk.position.y = 2.9;
      trunk.castShadow = true;
      tGroup.add(trunk);

      const crownPuffs = [
        [0, 6.2, 0, 2.25],
        [-1.6, 5.5, 0.4, 1.55],
        [1.65, 5.6, -0.25, 1.6],
        [0.15, 7.1, 0.2, 1.45]
      ];
      for (const [cx, cy, cz, cr] of crownPuffs) {
        const puff = new Mesh(new DodecahedronGeometry(cr, 1), crownMat);
        puff.position.set(cx, cy, cz);
        puff.castShadow = true;
        tGroup.add(puff);
      }

      const fruitMeshes = [];
      const fOffsets = [
        [-1.1, 4.9, 1.35],
        [1.05, 5.1, 1.3],
        [0, 4.5, 1.65],
        [0.45, 5.6, 1.5]
      ];
      for (let i = 0; i < 4; i++) {
        const fm = new Mesh(this.sharedGeo.sphere1, this.sharedMat.fruit);
        fm.userData.sharedGeo = true;
        fm.userData.sharedMat = true;
        fm.scale.setScalar(0.38);
        fm.position.set(fOffsets[i][0], fOffsets[i][1], fOffsets[i][2]);
        tGroup.add(fm);
        fruitMeshes.push(fm);
      }
      this.treeFruitGroups.push({ tree: t, fruitMeshes });
      this.levelGroup.add(tGroup);
    }

    // 11. Stone Piles
    for (const sp of level.stonePiles || []) {
      const spGroup = new Group();
      spGroup.position.set(to3DX(sp.x), to3DY(sp.y), 0.7);
      const rocks = [
        [-0.55, 0.38, 0.2, 0.55],
        [0.45, 0.35, -0.1, 0.5],
        [0.0, 0.82, 0.05, 0.48],
        [0.95, 0.25, 0.25, 0.38]
      ];
      for (const [rx, ry, rz, rs] of rocks) {
        const rMesh = new Mesh(this.sharedGeo.sphereLow, this.sharedMat.stoneMid);
        rMesh.userData.sharedGeo = true;
        rMesh.userData.sharedMat = true;
        rMesh.scale.setScalar(rs);
        rMesh.position.set(rx, ry, rz);
        rMesh.castShadow = true;
        spGroup.add(rMesh);
      }
      this.levelGroup.add(spGroup);
    }

    // 12. Steam Geysers
    for (const g of level.geysers || []) {
      const gx = to3DX(g.x);
      const gy = to3DY(g.y);
      const gGroup = new Group();
      gGroup.position.set(gx, gy, -0.2);

      const vent = new Mesh(
        new CylinderGeometry(1.4, 2.2, 1.0, 10),
        this.sharedMat.stoneDark
      );
      vent.position.y = 0.5;
      gGroup.add(vent);

      const columnMat = new MeshBasicMaterial({
        color: '#ebfcff',
        transparent: true,
        opacity: 0,
        depthWrite: false
      });
      const column = new Mesh(
        new CylinderGeometry(g.width * SCALE * 0.42, 0.9, g.height * SCALE, 12, 1, true),
        columnMat
      );
      column.position.y = g.height * SCALE * 0.5;
      gGroup.add(column);

      const puffs = [];
      for (let i = 0; i < 6; i++) {
        const pMat = new MeshBasicMaterial({
          color: '#ffffff',
          transparent: true,
          opacity: 0,
          depthWrite: false
        });
        const pMesh = new Mesh(this.sharedGeo.sphereLow, pMat);
        pMesh.userData.sharedGeo = true;
        pGroupAdd(gGroup, pMesh);
        puffs.push(pMesh);
      }

      this.geyserGroups.push({
        source: g,
        group: gGroup,
        column,
        columnMat,
        puffs,
        maxH: g.height * SCALE
      });
      this.levelGroup.add(gGroup);
    }

    // 13. Animated 3D Rising Flood Water
    const wGroup = new Group();
    const waterTopCol = rgbaToColor(biome.waterTop);
    const waterBotCol = rgbaToColor(biome.waterBot);
    const foamCol = rgbaToColor(biome.foam);

    this.waterSurfaceMat = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uWaterTop: { value: waterTopCol },
        uWaterBot: { value: waterBotCol },
        uFoam: { value: foamCol }
      },
      transparent: true,
      depthWrite: false,
      fog: false,
      side: DoubleSide,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float w1 = sin(pos.x * 0.38 + uTime * 2.4) * 0.28;
          float w2 = cos(pos.x * 0.72 - uTime * 3.1 + pos.y * 0.25) * 0.16;
          pos.z += w1 + w2;
          vWave = w1 + w2;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uWaterTop;
        uniform vec3 uWaterBot;
        uniform vec3 uFoam;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          float depthFade = clamp(vUv.y, 0.0, 1.0);
          vec3 base = mix(uWaterBot, uWaterTop, depthFade * 0.85 + 0.15);
          float crest = smoothstep(0.16, 0.44, vWave);
          float frontFoam = smoothstep(0.08, 0.0, vUv.y);
          vec3 col = mix(base, uFoam, max(crest * 0.48, frontFoam * 0.92));
          gl_FragColor = vec4(col, 0.84);
        }
      `
    });

    const surface = new Mesh(new PlaneGeometry(span3D, 24, Math.max(56, Math.round(span3D * 0.3)), 10), this.waterSurfaceMat);
    surface.rotation.x = -Math.PI * 0.5;
    surface.position.set(0, 0, -8.65);

    this.waterFrontMat = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uWaterTop: { value: waterTopCol },
        uWaterBot: { value: waterBotCol },
        uFoam: { value: foamCol }
      },
      transparent: true,
      depthWrite: false,
      fog: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uWaterTop;
        uniform vec3 uWaterBot;
        uniform vec3 uFoam;
        varying vec2 vUv;
        void main() {
          float topBand = smoothstep(0.90, 1.0, vUv.y);
          vec3 base = mix(uWaterBot, uWaterTop, pow(vUv.y, 1.65));
          float caustic = sin(vUv.x * 95.0 + uTime * 3.1 + sin(vUv.y * 42.0)) *
                          cos(vUv.y * 160.0 - uTime * 2.4);
          float bubbles = smoothstep(0.45, 0.92, caustic) * smoothstep(0.70, 1.0, vUv.y);
          float foamLip = smoothstep(0.992, 0.999, vUv.y);
          vec3 col = mix(base, uFoam, max(bubbles * 0.48, foamLip * 0.88));
          float alpha = mix(0.68, 0.54, topBand);
          gl_FragColor = vec4(col, alpha);
        }
      `
    });

    const waterFrontBody = new Mesh(new PlaneGeometry(span3D, 130, 1, 1), this.waterFrontMat);
    waterFrontBody.position.set(0, -65, 3.35);

    this.waterFrontCrest = new Mesh(
      new BoxGeometry(span3D, 0.42, 0.42),
      new MeshBasicMaterial({ color: foamCol, transparent: true, opacity: 0.96, fog: false })
    );
    this.waterFrontCrest.position.set(0, 0.06, 3.42);

    wGroup.add(surface, waterFrontBody, this.waterFrontCrest);
    wGroup.position.set(worldCenter3D, to3DY(level.initialWaterY), 0);
    this.waterGroup = wGroup;
    this.levelGroup.add(wGroup);
  }

  _buildChopperMesh(playerIndex) {
    const tiltPivot = new Group();
    const yawPivot = new Group();
    yawPivot.scale.setScalar(1.16);
    tiltPivot.add(yawPivot);

    const bandanaHex = playerIndex === 0 ? '#e63928' : '#24d16c';
    const bambooMat = new MeshStandardMaterial({ color: '#dfa960', map: this.textures.bamboo, roughness: 0.62 });
    const skiWoodMat = new MeshStandardMaterial({ color: '#a86a2e', roughness: 0.78 });
    const darkWoodMat = new MeshStandardMaterial({ color: '#4e2c14', roughness: 0.88 });
    const vineMat = new MeshStandardMaterial({ color: '#2b180a', roughness: 0.95 });
    const gearMat = new MeshStandardMaterial({ color: '#ebb962', roughness: 0.55 });
    const leopardMat = new MeshStandardMaterial({
      map: playerIndex === 0 ? this.textures.leopardP1 : this.textures.leopardP2,
      roughness: 0.76
    });
    const skinMat = new MeshStandardMaterial({ color: '#ebb78a', roughness: 0.72 });
    const hairMat = new MeshStandardMaterial({ color: '#361c0e', roughness: 0.9 });
    const bandanaMat = new MeshStandardMaterial({ color: bandanaHex, roughness: 0.55 });
    const goldMat = new MeshStandardMaterial({ color: '#f5c542', roughness: 0.45 });
    const leafMat = new MeshStandardMaterial({ color: '#5cc43e', roughness: 0.55 });
    const leafLightMat = new MeshStandardMaterial({ color: '#9ae854', roughness: 0.5 });
    const eyeWhiteMat = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.35 });
    const pupilMat = new MeshStandardMaterial({ color: '#140b05', roughness: 0.5 });

    // 1. Curved Ski Skids assembly (drops flush to platform deck)
    const skidGroup = new Group();
    for (const sz of [-0.88, 0.88]) {
      const runner = new Mesh(new CylinderGeometry(0.11, 0.11, 3.25, 8), skiWoodMat);
      runner.rotation.z = Math.PI * 0.5;
      runner.position.set(0.05, -1.33, sz);
      runner.castShadow = true;

      // Upturned curved front ski tip
      const frontTip = new Mesh(new CylinderGeometry(0.08, 0.11, 0.78, 8), skiWoodMat);
      frontTip.rotation.z = -0.95;
      frontTip.position.set(1.88, -1.11, sz);
      frontTip.castShadow = true;

      // Slight upturned rear ski heel
      const rearTip = new Mesh(new CylinderGeometry(0.08, 0.11, 0.45, 8), skiWoodMat);
      rearTip.rotation.z = 1.05;
      rearTip.position.set(-1.68, -1.22, sz);

      // Angled landing struts + vine lashings
      const strutF = new Mesh(new CylinderGeometry(0.07, 0.08, 0.75, 6), darkWoodMat);
      strutF.position.set(0.82, -1.04, sz * 0.9);
      strutF.rotation.z = -0.32;
      strutF.rotation.x = sz > 0 ? 0.22 : -0.22;

      const strutB = new Mesh(new CylinderGeometry(0.07, 0.08, 0.75, 6), darkWoodMat);
      strutB.position.set(-0.78, -1.04, sz * 0.9);
      strutB.rotation.z = 0.28;
      strutB.rotation.x = sz > 0 ? 0.22 : -0.22;

      skidGroup.add(runner, frontTip, rearTip, strutF, strutB);
    }
    for (const cx of [-0.78, 0.82]) {
      const crossbar = new Mesh(new CylinderGeometry(0.06, 0.06, 1.82, 6), darkWoodMat);
      crossbar.rotation.x = Math.PI * 0.5;
      crossbar.position.set(cx, -1.32, 0);
      skidGroup.add(crossbar);
    }
    yawPivot.add(skidGroup);

    // 2. Open Bamboo Floor Deck & Arching Roll-Cage (both sides open!)
    const floorDeck = new Mesh(new BoxGeometry(2.35, 0.15, 1.46), bambooMat);
    floorDeck.position.set(0.05, -0.80, 0);
    floorDeck.castShadow = true;

    for (const rz of [-0.75, 0.75]) {
      const sideRail = new Mesh(new CylinderGeometry(0.11, 0.11, 2.55, 8), bambooMat);
      sideRail.rotation.z = Math.PI * 0.5;
      sideRail.position.set(0.08, -0.78, rz);
      sideRail.castShadow = true;

      // Swept open bamboo roll-cage from nose bumper up to overhead mast
      const cageFront = new Mesh(new CylinderGeometry(0.075, 0.085, 1.15, 8), bambooMat);
      cageFront.position.set(1.26, -0.26, rz * 0.82);
      cageFront.rotation.z = -0.18;

      const cageArch = new Mesh(new CylinderGeometry(0.07, 0.08, 1.56, 8), bambooMat);
      cageArch.position.set(0.62, 0.80, rz * 0.68);
      cageArch.rotation.z = 0.76;

      // Vine lashing collars at corners
      const knotFront = new Mesh(new CylinderGeometry(0.105, 0.105, 0.16, 8), vineMat);
      knotFront.position.set(1.18, 0.28, rz * 0.8);
      yawPivot.add(sideRail, cageFront, cageArch, knotFront);
    }

    // Carved front handlebar grip & nose bumper log
    const noseBar = new Mesh(new CylinderGeometry(0.10, 0.10, 1.56, 8), darkWoodMat);
    noseBar.rotation.x = Math.PI * 0.5;
    noseBar.position.set(1.36, -0.78, 0);

    const handleBar = new Mesh(new CylinderGeometry(0.065, 0.065, 1.18, 8), darkWoodMat);
    handleBar.rotation.x = Math.PI * 0.5;
    handleBar.position.set(0.95, 0.02, 0);

    const handleStem = new Mesh(new CylinderGeometry(0.065, 0.08, 0.82, 6), bambooMat);
    handleStem.position.set(1.06, -0.38, 0);
    handleStem.rotation.z = 0.25;

    // Woven rear passenger bench behind central mast
    const rearBench = new Mesh(new BoxGeometry(0.86, 0.18, 1.24), skiWoodMat);
    rearBench.position.set(-0.74, -0.60, 0);
    const backRail = new Mesh(new CylinderGeometry(0.065, 0.065, 1.28, 8), bambooMat);
    backRail.rotation.x = Math.PI * 0.5;
    backRail.position.set(-1.12, -0.18, 0);

    yawPivot.add(floorDeck, noseBar, handleBar, handleStem, rearBench, backRail);

    // 3. Central Rotor Mast & Bevel Gearbox + Vine Drive Belt
    const mast = new Mesh(new CylinderGeometry(0.14, 0.19, 2.32, 8), bambooMat);
    mast.position.set(0.0, 0.36, 0);
    mast.castShadow = true;

    const mastKnot = new Mesh(new CylinderGeometry(0.19, 0.19, 0.18, 8), vineMat);
    mastKnot.position.set(0.0, -0.58, 0);

    const gearHousing = new Mesh(new CylinderGeometry(0.32, 0.24, 0.34, 10), darkWoodMat);
    gearHousing.position.set(0.0, 1.38, 0);

    const driveBelt = new Mesh(new CylinderGeometry(0.045, 0.045, 2.08, 6), vineMat);
    driveBelt.position.set(0.41, 0.42, 0.26);
    driveBelt.rotation.z = -0.38;

    yawPivot.add(mast, mastKnot, gearHousing, driveBelt);

    // 4. Animated Pedal Crank & Spoked Wooden Gear Sprocket
    const crankGroup = new Group();
    crankGroup.position.set(0.76, -0.54, 0);
    const gearRim = new Mesh(new TorusGeometry(0.38, 0.065, 6, 14), gearMat);
    const gearAxle = new Mesh(new CylinderGeometry(0.09, 0.09, 1.06, 8), darkWoodMat);
    gearAxle.rotation.x = Math.PI * 0.5;
    crankGroup.add(gearRim, gearAxle);

    for (let s = 0; s < 4; s++) {
      const spoke = new Mesh(new BoxGeometry(0.70, 0.07, 0.07), skiWoodMat);
      spoke.rotation.z = (s * Math.PI) / 4;
      crankGroup.add(spoke);
    }

    for (const [side, dir] of [[0.52, 1], [-0.52, -1]]) {
      const crankArm = new Mesh(new BoxGeometry(0.38, 0.08, 0.08), darkWoodMat);
      crankArm.position.set(dir * 0.18, 0, side);
      const pedalPad = new Mesh(new BoxGeometry(0.24, 0.08, 0.18), gearMat);
      pedalPad.position.set(dir * 0.36, 0, side + dir * 0.04);
      crankGroup.add(crankArm, pedalPad);
    }
    yawPivot.add(crankGroup);

    // 5. Open Bamboo Lattice Tail Boom + Feathered Tail Fin + Tail Rotor
    const tailUpper = new Mesh(new CylinderGeometry(0.07, 0.10, 2.38, 8), bambooMat);
    tailUpper.rotation.z = Math.PI * 0.5 - 0.16;
    tailUpper.position.set(-1.95, 0.02, 0);
    tailUpper.castShadow = true;

    const tailLower = new Mesh(new CylinderGeometry(0.065, 0.095, 2.36, 8), bambooMat);
    tailLower.rotation.z = Math.PI * 0.5 + 0.14;
    tailLower.position.set(-1.95, -0.40, 0);

    for (const [bx, bh] of [[-1.35, 0.72], [-2.05, 0.46], [-2.68, 0.28]]) {
      const brace = new Mesh(new CylinderGeometry(0.045, 0.045, bh, 6), darkWoodMat);
      brace.position.set(bx, -0.19, 0);
      yawPivot.add(brace);
    }

    const tailFin = new Mesh(new BoxGeometry(0.78, 1.02, 0.14), bandanaMat);
    tailFin.position.set(-3.04, 0.28, 0);
    tailFin.rotation.z = 0.26;
    const tailTip = new Mesh(new BoxGeometry(0.62, 0.22, 0.16), goldMat);
    tailTip.position.set(-3.16, 0.78, 0);
    tailTip.rotation.z = 0.26;

    const tailRotorHub = new Group();
    tailRotorHub.position.set(-3.08, 0.18, 0.26);
    const tCap = new Mesh(new CylinderGeometry(0.11, 0.11, 0.16, 8), darkWoodMat);
    tCap.rotation.x = Math.PI * 0.5;
    const tBlade1 = new Mesh(new BoxGeometry(0.16, 1.05, 0.06), leafLightMat);
    const tBlade2 = new Mesh(new BoxGeometry(1.05, 0.16, 0.06), leafLightMat);
    tailRotorHub.add(tCap, tBlade1, tBlade2);

    yawPivot.add(tailUpper, tailLower, tailFin, tailTip, tailRotorHub);

    // 6. Expressive 3D Caveman Pilot (spotted tunic, big nose, eyes, spiky hair, bandana ribbons)
    const pilotGroup = new Group();
    pilotGroup.position.set(0.24, -0.22, 0);

    const pTorso = new Mesh(new CylinderGeometry(0.38, 0.45, 0.86, 10), leopardMat);
    pTorso.position.set(0, 0.06, 0);
    pTorso.castShadow = true;

    // Head forward at y = 0.74
    const headPivot = new Group();
    headPivot.position.set(0.06, 0.74, 0);

    const pHead = new Mesh(new SphereGeometry(0.44, 14, 12), skinMat);
    pHead.castShadow = true;

    const pNose = new Mesh(new SphereGeometry(0.16, 10, 8), skinMat);
    pNose.scale.set(1.25, 0.95, 0.9);
    pNose.position.set(0.43, -0.02, 0);

    const pBeard = new Mesh(new SphereGeometry(0.34, 10, 8), hairMat);
    pBeard.scale.set(0.95, 0.72, 0.95);
    pBeard.position.set(0.12, -0.22, 0);

    for (const ez of [-0.18, 0.18]) {
      const eye = new Mesh(new SphereGeometry(0.11, 8, 8), eyeWhiteMat);
      eye.position.set(0.34, 0.14, ez);
      const pupil = new Mesh(new SphereGeometry(0.055, 6, 6), pupilMat);
      pupil.position.set(0.43, 0.14, ez);
      headPivot.add(eye, pupil);
    }

    const pHairCap = new Mesh(
      new SphereGeometry(0.45, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.54),
      hairMat
    );
    pHairCap.position.set(-0.05, 0.06, 0);
    for (const [hx, hy, hz, rx, rz] of [
      [-0.36, 0.36, 0, 0, 0.95],
      [-0.22, 0.46, 0.18, 0.3, 0.5],
      [-0.22, 0.46, -0.18, -0.3, 0.5]
    ]) {
      const spike = new Mesh(new ConeGeometry(0.16, 0.42, 5), hairMat);
      spike.position.set(hx, hy, hz);
      spike.rotation.set(rx, 0, rz);
      headPivot.add(spike);
    }

    const pBand = new Mesh(new CylinderGeometry(0.455, 0.455, 0.17, 14), bandanaMat);
    pBand.position.set(0, 0.18, 0);

    const bandanaTail = new Group();
    bandanaTail.position.set(-0.42, 0.18, 0);
    const tailRibbon1 = new Mesh(new BoxGeometry(0.55, 0.12, 0.08), bandanaMat);
    tailRibbon1.position.set(-0.26, 0.05, 0.06);
    tailRibbon1.rotation.z = 0.22;
    const tailRibbon2 = new Mesh(new BoxGeometry(0.48, 0.10, 0.08), bandanaMat);
    tailRibbon2.position.set(-0.22, -0.06, -0.06);
    tailRibbon2.rotation.z = -0.18;
    bandanaTail.add(tailRibbon1, tailRibbon2);

    headPivot.add(pHead, pNose, pBeard, pHairCap, pBand, bandanaTail);

    // Arms reaching forward onto handlebars
    for (const az of [-0.46, 0.46]) {
      const arm = new Mesh(new CapsuleGeometry(0.095, 0.48, 4, 6), skinMat);
      arm.position.set(0.36, 0.20, az);
      arm.rotation.z = -1.18;
      pilotGroup.add(arm);
    }

    // Animated Pedaling Legs + Caveman Feet
    const legL = new Group();
    legL.position.set(0.28, -0.28, 0.34);
    const thighL = new Mesh(new CapsuleGeometry(0.11, 0.38, 4, 6), skinMat);
    thighL.position.set(0.14, -0.14, 0);
    thighL.rotation.z = 0.65;
    const footL = new Mesh(new BoxGeometry(0.26, 0.12, 0.18), skinMat);
    footL.position.set(0.32, -0.28, 0);
    legL.add(thighL, footL);

    const legR = new Group();
    legR.position.set(0.28, -0.28, -0.34);
    const thighR = new Mesh(new CapsuleGeometry(0.11, 0.38, 4, 6), skinMat);
    thighR.position.set(0.14, -0.14, 0);
    thighR.rotation.z = 0.65;
    const footR = new Mesh(new BoxGeometry(0.26, 0.12, 0.18), skinMat);
    footR.position.set(0.32, -0.28, 0);
    legR.add(thighR, footR);

    pilotGroup.add(pTorso, headPivot, legL, legR);
    yawPivot.add(pilotGroup);

    // 7. Boarded Passenger Seated on Rear Bench
    const seatSlot = new Group();
    seatSlot.position.set(-0.76, -0.20, 0);
    const seatMat = new MeshStandardMaterial({ color: '#e67e22', roughness: 0.72 });
    const seatHairMat = new MeshStandardMaterial({ color: '#3d2415', roughness: 0.88 });
    const seatBody = new Mesh(new CylinderGeometry(0.32, 0.38, 0.72, 8), seatMat);
    seatBody.position.y = 0.08;
    seatBody.castShadow = true;
    const seatHead = new Mesh(new SphereGeometry(0.36, 10, 8), skinMat);
    seatHead.position.y = 0.66;
    const seatHair = new Mesh(
      new SphereGeometry(0.37, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.56),
      seatHairMat
    );
    seatHair.position.set(-0.04, 0.71, 0);
    for (const sz of [-0.42, 0.42]) {
      const sArm = new Mesh(new CapsuleGeometry(0.08, 0.36, 4, 6), skinMat);
      sArm.position.set(0, 0.35, sz);
      sArm.rotation.x = sz > 0 ? 2.4 : -2.4;
      seatSlot.add(sArm);
    }
    seatSlot.add(seatBody, seatHead, seatHair);
    seatSlot.visible = false;
    yawPivot.add(seatSlot);

    // 8. Broad Angled Woven-Leaf & Bamboo Main Rotor
    const rotorHub = new Group();
    rotorHub.position.set(0, 1.62, 0);
    const cap = new Mesh(new CylinderGeometry(0.26, 0.30, 0.28, 8), goldMat);
    const spar1 = new Mesh(new CylinderGeometry(0.07, 0.07, 6.2, 6), darkWoodMat);
    spar1.rotation.z = Math.PI * 0.5;
    const leafPanel1 = new Mesh(new BoxGeometry(5.9, 0.08, 0.62), leafMat);
    leafPanel1.rotation.x = 0.22; // Pitched blade angle catches 3D lighting cleanly
    leafPanel1.castShadow = true;
    const leafPanel2 = new Mesh(new BoxGeometry(0.62, 0.08, 5.9), leafLightMat);
    leafPanel2.rotation.z = -0.22;
    leafPanel2.castShadow = true;

    const blurMat = new MeshBasicMaterial({
      color: '#dcf5b8',
      transparent: true,
      opacity: 0.18,
      side: DoubleSide,
      depthWrite: false
    });
    const blurDisc = new Mesh(new RingGeometry(0.45, 3.05, 28), blurMat);
    blurDisc.rotation.x = -Math.PI * 0.5;
    rotorHub.add(cap, spar1, leafPanel1, leafPanel2, blurDisc);
    yawPivot.add(rotorHub);

    // 9. Carried Stone Slung Under Skids
    const stoneMesh = new Mesh(this.sharedGeo.sphereLow, this.sharedMat.stoneMid);
    stoneMesh.userData.sharedGeo = true;
    stoneMesh.userData.sharedMat = true;
    stoneMesh.scale.setScalar(0.66);
    stoneMesh.position.set(0.1, -1.78, 0);
    stoneMesh.visible = false;
    yawPivot.add(stoneMesh);

    // 10. Rescue Rope Hanging Below Cockpit
    const ropeGroup = new Group();
    ropeGroup.position.set(0, -1.45, 0);
    const ropeLine = new Mesh(new CylinderGeometry(0.06, 0.06, 1.0, 6), this.sharedMat.rope);
    ropeLine.position.y = -0.5;
    const ropeHook = new Mesh(new TorusGeometry(0.24, 0.07, 6, 12), this.sharedMat.wood);
    ropeHook.position.y = -1.0;
    ropeGroup.add(ropeLine, ropeHook);
    ropeGroup.visible = false;
    tiltPivot.add(ropeGroup);

    this.entityGroup.add(tiltPivot);
    return {
      root: tiltPivot,
      yawPivot,
      yawAngle: 0.16,
      skidGroup,
      crankGroup,
      tailRotorHub,
      bandanaTail,
      rotorHub,
      blurMat,
      legL,
      legR,
      seatSlot,
      seatMat,
      seatHairMat,
      stoneMesh,
      ropeGroup,
      ropeLine,
      ropeHook
    };
  }

  _buildPassengerMesh(specType) {
    const spec = PASSENGER_SPECS[specType] || PASSENGER_SPECS.normal;
    const root = new Group();
    const s = spec.size || 1;
    root.scale.setScalar(s);

    const tunicMat = new MeshStandardMaterial({ color: spec.color, roughness: 0.72 });
    const hairMat = new MeshStandardMaterial({ color: spec.hair, roughness: 0.88 });
    const skinMat = new MeshStandardMaterial({ color: '#ebbd94', roughness: 0.75 });

    const bodyRadius = specType === 'heavy' ? 0.56 : 0.42;
    const body = new Mesh(new CylinderGeometry(bodyRadius * 0.85, bodyRadius, 1.15, 8), tunicMat);
    body.position.y = 0.85;
    body.castShadow = true;

    const head = new Mesh(new SphereGeometry(0.45, 10, 8), skinMat);
    head.position.y = 1.72;
    head.castShadow = true;

    const hair = new Mesh(new SphereGeometry(0.47, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
    hair.position.set(-0.04, 1.78, 0);

    const armL = new Mesh(new CapsuleGeometry(0.1, 0.52, 4, 6), skinMat);
    armL.position.set(-bodyRadius - 0.14, 1.15, 0);
    const armR = new Mesh(new CapsuleGeometry(0.1, 0.52, 4, 6), skinMat);
    armR.position.set(bodyRadius + 0.14, 1.15, 0);

    root.add(body, head, hair, armL, armR);

    if (specType === 'elder') {
      const staff = new Mesh(new CylinderGeometry(0.06, 0.06, 1.85, 6), this.sharedMat.wood);
      staff.position.set(0.58, 0.92, 0.22);
      root.add(staff);
    } else if (specType === 'heavy') {
      const belt = new Mesh(new CylinderGeometry(bodyRadius * 0.97, bodyRadius * 0.97, 0.2, 8), new MeshStandardMaterial({ color: '#f0c965', roughness: 0.4 }));
      belt.position.y = 0.75;
      root.add(belt);
    }

    this.entityGroup.add(root);
    return { root, armL, armR };
  }

  _buildEnemyMesh(enemy) {
    const root = new Group();
    const stunStars = [];
    const stunGroup = new Group();
    for (let i = 0; i < 3; i++) {
      const st = new Mesh(this.sharedGeo.star, this.sharedMat.star);
      st.userData.sharedGeo = true;
      st.userData.sharedMat = true;
      stunGroup.add(st);
      stunStars.push(st);
    }
    stunGroup.visible = false;

    if (enemy.type === 'pterodactyl') {
      const bodyMat = new MeshStandardMaterial({ color: '#8c4c74', roughness: 0.72, flatShading: true });
      const wingMat = new MeshStandardMaterial({ color: '#b56b96', roughness: 0.7, side: DoubleSide });
      const beakMat = new MeshStandardMaterial({ color: '#f0b143', roughness: 0.5 });

      const torso = new Mesh(new ConeGeometry(0.65, 2.6, 6), bodyMat);
      torso.rotation.z = -Math.PI * 0.5;
      torso.castShadow = true;

      const head = new Mesh(new SphereGeometry(0.55, 8, 8), bodyMat);
      head.position.set(1.35, 0.35, 0);

      const crest = new Mesh(new ConeGeometry(0.32, 1.5, 5), bodyMat);
      crest.rotation.z = 1.15;
      crest.position.set(0.85, 0.85, 0);

      const beak = new Mesh(new ConeGeometry(0.32, 1.65, 5), beakMat);
      beak.rotation.z = -Math.PI * 0.5;
      beak.position.set(2.35, 0.22, 0);

      const wingL = new Group();
      wingL.position.set(0, 0.25, 0.45);
      const wingMeshL = new Mesh(new BoxGeometry(1.7, 0.12, 2.7), wingMat);
      wingMeshL.position.set(-0.2, 0, 1.35);
      wingMeshL.castShadow = true;
      wingL.add(wingMeshL);

      const wingR = new Group();
      wingR.position.set(0, 0.25, -0.45);
      const wingMeshR = new Mesh(new BoxGeometry(1.7, 0.12, 2.7), wingMat);
      wingMeshR.position.set(-0.2, 0, -1.35);
      wingMeshR.castShadow = true;
      wingR.add(wingMeshR);

      stunGroup.position.set(0, 1.7, 0);
      root.add(torso, head, crest, beak, wingL, wingR, stunGroup);
      this.entityGroup.add(root);
      return { root, kind: 'pterodactyl', wingL, wingR, stunGroup, stunStars };
    }

    if (enemy.type === 'triceratops') {
      const bodyMat = new MeshStandardMaterial({ color: '#5d8a49', roughness: 0.8, flatShading: true });
      const hornMat = new MeshStandardMaterial({ color: '#f5eedc', roughness: 0.45 });

      const body = new Mesh(new CylinderGeometry(0.95, 1.0, 2.6, 8), bodyMat);
      body.rotation.z = Math.PI * 0.5;
      body.position.set(-0.1, 1.2, 0);
      body.castShadow = true;

      const headGroup = new Group();
      headGroup.position.set(1.45, 1.28, 0);
      const head = new Mesh(new BoxGeometry(1.25, 0.95, 1.1), bodyMat);
      head.position.set(0.35, -0.1, 0);
      head.castShadow = true;
      const frill = new Mesh(new CylinderGeometry(1.1, 1.0, 0.28, 7), bodyMat);
      frill.rotation.z = Math.PI * 0.38;
      frill.position.set(-0.22, 0.42, 0);
      frill.castShadow = true;

      const hornL = new Mesh(new ConeGeometry(0.14, 1.05, 6), hornMat);
      hornL.rotation.z = -1.25;
      hornL.position.set(0.9, 0.35, 0.34);
      const hornR = new Mesh(new ConeGeometry(0.14, 1.05, 6), hornMat);
      hornR.rotation.z = -1.25;
      hornR.position.set(0.9, 0.35, -0.34);
      const hornNose = new Mesh(new ConeGeometry(0.12, 0.55, 6), hornMat);
      hornNose.rotation.z = -0.7;
      hornNose.position.set(1.05, -0.05, 0);

      headGroup.add(head, frill, hornL, hornR, hornNose);

      const legs = [];
      for (const [lx, lz] of [[-0.85, 0.62], [-0.85, -0.62], [0.75, 0.62], [0.75, -0.62]]) {
        const leg = new Mesh(new CylinderGeometry(0.24, 0.22, 0.95, 6), bodyMat);
        leg.position.set(lx, 0.48, lz);
        root.add(leg);
        legs.push(leg);
      }

      const tail = new Mesh(new ConeGeometry(0.45, 1.4, 6), bodyMat);
      tail.rotation.z = 1.25;
      tail.position.set(-1.8, 1.05, 0);

      stunGroup.position.set(0, 2.7, 0);
      root.add(body, headGroup, tail, stunGroup);
      this.entityGroup.add(root);
      return { root, kind: 'triceratops', bodyMat, headGroup, legs, stunGroup, stunStars };
    }

    // Wall Sneeze Dino
    const skinMat = new MeshStandardMaterial({ color: '#6f9442', roughness: 0.75, flatShading: true });
    const cheekMat = new MeshStandardMaterial({ color: '#8cb852', roughness: 0.65 });
    const eyeMat = new MeshBasicMaterial({ color: '#ffffff' });
    const pupilMat = new MeshBasicMaterial({ color: '#1b110a' });

    const snout = new Mesh(new DodecahedronGeometry(1.9, 1), skinMat);
    snout.scale.set(1.3, 1.05, 1.0);
    snout.castShadow = true;

    const cheekL = new Mesh(new SphereGeometry(0.85, 10, 8), cheekMat);
    cheekL.position.set(0.6, -0.35, 1.15);
    const cheekR = new Mesh(new SphereGeometry(0.85, 10, 8), cheekMat);
    cheekR.position.set(0.6, -0.35, -1.15);

    const eyeL = new Mesh(new SphereGeometry(0.36, 8, 8), eyeMat);
    eyeL.position.set(0.55, 1.05, 0.72);
    const pupilL = new Mesh(new SphereGeometry(0.18, 6, 6), pupilMat);
    pupilL.position.set(0.82, 1.05, 0.78);

    const eyeR = new Mesh(new SphereGeometry(0.36, 8, 8), eyeMat);
    eyeR.position.set(0.55, 1.05, -0.72);
    const pupilR = new Mesh(new SphereGeometry(0.18, 6, 6), pupilMat);
    pupilR.position.set(0.82, 1.05, -0.78);

    const blastGroup = new Group();
    const blastMat = new MeshBasicMaterial({
      color: '#ccf7ff',
      transparent: true,
      opacity: 0.42,
      side: DoubleSide,
      depthWrite: false
    });
    const blastCone = new Mesh(
      new CylinderGeometry(0.7, 3.6, Math.max(10, enemy.range * SCALE), 12, 1, true),
      blastMat
    );
    blastCone.rotation.z = -Math.PI * 0.5;
    blastCone.position.set(Math.max(10, enemy.range * SCALE) * 0.5 + 1.8, 0, 0);
    blastGroup.add(blastCone);
    blastGroup.visible = false;

    root.add(snout, cheekL, cheekR, eyeL, pupilL, eyeR, pupilR, blastGroup);
    this.entityGroup.add(root);
    return { root, kind: 'sneeze', cheekL, cheekR, cheekMat, blastGroup, blastMat };
  }

  _buildBoostMesh(boostType) {
    const root = new Group();
    const isHealth = boostType === 'health';

    const haloMat = new MeshBasicMaterial({
      color: isHealth ? '#ff8fa3' : '#ffe866',
      transparent: true,
      opacity: 0.82
    });
    const halo = new Mesh(new TorusGeometry(1.05, 0.08, 8, 24), haloMat);
    root.add(halo);

    if (isHealth) {
      const heartMat = new MeshStandardMaterial({
        color: '#ff3358',
        emissive: '#b80c2e',
        emissiveIntensity: 0.72,
        roughness: 0.22,
        metalness: 0.12
      });
      const lobeL = new Mesh(new SphereGeometry(0.45, 10, 8), heartMat);
      lobeL.position.set(-0.31, 0.24, 0);
      const lobeR = new Mesh(new SphereGeometry(0.45, 10, 8), heartMat);
      lobeR.position.set(0.31, 0.24, 0);
      const tip = new Mesh(new ConeGeometry(0.68, 0.92, 10), heartMat);
      tip.rotation.z = Math.PI;
      tip.position.set(0, -0.22, 0);
      root.add(lobeL, lobeR, tip);
    } else {
      const gemMat = new MeshStandardMaterial({
        color: '#4dff88',
        emissive: '#14b848',
        emissiveIntensity: 0.78,
        roughness: 0.18,
        metalness: 0.22
      });
      const gem = new Mesh(new OctahedronGeometry(0.68, 0), gemMat);
      gem.scale.set(0.84, 1.24, 0.84);
      const sparkMat = new MeshBasicMaterial({ color: '#fff3a8' });
      const spark = new Mesh(new OctahedronGeometry(0.32, 0), sparkMat);
      spark.position.set(0, 0.85, 0);
      root.add(gem, spark);
    }

    this.entityGroup.add(root);
    return { root, halo };
  }

  _syncChopper(heli, dt) {
    let view = this.chopperMap.get(heli);
    if (!view) {
      view = this._buildChopperMesh(heli.playerIndex);
      this.chopperMap.set(heli, view);
    }

    if (!heli.alive) {
      view.root.visible = false;
      return;
    }

    const blinkHide = heli.invulnTimer > 0 && Math.floor(heli.invulnTimer * 16) % 2 === 0;
    view.root.visible = !blinkHide;
    view.root.position.set(to3DX(heli.x), to3DY(heli.y), 0);

    const targetYaw = heli.facing >= 0 ? -0.16 : Math.PI + 0.16;
    let diff = targetYaw - view.yawAngle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    view.yawAngle += diff * Math.min(1, dt * 14);
    view.yawPivot.rotation.y = view.yawAngle;
    view.root.rotation.z = -heli.tilt;

    view.rotorHub.rotation.y = heli.rotorAngle;
    view.blurMat.opacity = clamp((heli.rotorRpm - 0.35) * 0.48, 0.04, 0.32);
    view.tailRotorHub.rotation.z += (12 + heli.rotorRpm * 28) * dt;
    view.crankGroup.rotation.z = -heli.pedalPhase;
    view.bandanaTail.rotation.z = Math.sin(this.animTime * 16 + heli.rotorAngle) * 0.25 * (0.4 + heli.rotorRpm);
    view.skidGroup.position.y = heli.skidCompress * 0.14;

    const legSwing = Math.sin(heli.pedalPhase) * 0.48;
    view.legL.rotation.z = legSwing;
    view.legR.rotation.z = -legSwing;

    if (heli.passenger) {
      view.seatSlot.visible = true;
      view.seatMat.color.set(heli.passenger.tunicColor || '#e67e22');
      view.seatHairMat.color.set(heli.passenger.hairColor || '#3d2415');
    } else {
      view.seatSlot.visible = false;
    }

    view.stoneMesh.visible = Boolean(heli.carryingStone);

    if (heli.rescueRopeLen > 0) {
      const cableLen = Math.max(0.45, heli.rescueRopeLen * SCALE - 1.35);
      view.ropeGroup.visible = true;
      view.ropeGroup.rotation.z = heli.tilt;
      view.ropeLine.scale.y = cableLen;
      view.ropeLine.position.y = -cableLen * 0.5;
      view.ropeHook.position.y = -cableLen;
    } else {
      view.ropeGroup.visible = false;
    }
  }

  _syncDynamicEntities(engine, dt) {
    // 1. Choppers
    const activeChoppers = new Set(engine.choppers);
    for (const [k, v] of this.chopperMap.entries()) {
      if (!activeChoppers.has(k)) {
        this._disposeGroup(v.root);
        this.entityGroup.remove(v.root);
        this.chopperMap.delete(k);
      }
    }
    for (const h of engine.choppers) {
      this._syncChopper(h, dt);
    }

    // 2. Passengers
    const activePassengers = new Set(engine.passengers);
    for (const [k, v] of this.passengerMap.entries()) {
      if (!activePassengers.has(k)) {
        this._disposeGroup(v.root);
        this.entityGroup.remove(v.root);
        this.passengerMap.delete(k);
      }
    }
    for (const p of engine.passengers) {
      let view = this.passengerMap.get(p);
      if (!view) {
        view = this._buildPassengerMesh(p.type);
        this.passengerMap.set(p, view);
      }
      const hidden = p.state === 'aboard' || p.state === 'delivered' || p.state === 'spawning';
      view.root.visible = !hidden;
      if (hidden) continue;

      if (p.state === 'hoisting') {
        const swing = Math.sin(this.animTime * 9 + p.bobPhase) * 0.12;
        view.root.position.set(to3DX(p.x), to3DY(p.y) - 1.45, 0.45);
        view.root.rotation.z = swing;
        view.armL.rotation.z = 3.0;
        view.armR.rotation.z = -3.0;
      } else {
        view.root.rotation.z = 0;
        const bob = p.state === 'swimming'
          ? Math.sin(this.animTime * 5 + p.bobPhase) * 0.25
          : Math.abs(Math.sin(this.animTime * 4.5 + p.bobPhase)) * 0.22;
        const shakeX = p.panic ? Math.sin(this.animTime * 28) * 0.14 : 0;
        view.root.position.set(to3DX(p.x) + shakeX, to3DY(p.y) + bob, 0.55);

        const wave = Math.sin(this.animTime * (p.panic ? 14 : 6) + p.bobPhase) * 0.65;
        view.armL.rotation.z = 2.4 + wave;
        view.armR.rotation.z = -2.4 - wave;
      }
    }

    // 3. Dinosaurs
    const activeEnemies = new Set(engine.enemies);
    for (const [k, v] of this.enemyMap.entries()) {
      if (!activeEnemies.has(k)) {
        this._disposeGroup(v.root);
        this.entityGroup.remove(v.root);
        this.enemyMap.delete(k);
      }
    }
    for (const e of engine.enemies) {
      let view = this.enemyMap.get(e);
      if (!view) {
        view = this._buildEnemyMesh(e);
        this.enemyMap.set(e, view);
      }
      view.root.position.set(to3DX(e.x), to3DY(e.y), e.type === 'sneeze' ? -0.4 : 0.2);

      if (view.kind === 'pterodactyl') {
        view.root.rotation.y = e.dir >= 0 ? 0 : Math.PI;
        const flap = e.stunTimer > 0 ? 0.25 : Math.sin(e.wingPhase) * 0.62;
        view.wingL.rotation.x = flap;
        view.wingR.rotation.x = -flap;
        view.root.rotation.z = e.stunTimer > 0 ? Math.sin(this.animTime * 16) * 0.18 : 0;
      } else if (view.kind === 'triceratops') {
        view.root.rotation.y = e.dir >= 0 ? 0 : Math.PI;
        if (e.agitated) {
          view.bodyMat.color.set('#d44d2a');
          view.bodyMat.emissive.set('#661100');
          view.bodyMat.emissiveIntensity = 0.4;
          view.headGroup.rotation.z = -0.22;
        } else {
          view.bodyMat.color.set('#5d8a49');
          view.bodyMat.emissiveIntensity = 0;
          view.headGroup.rotation.z = 0;
        }
        const stride = e.stunTimer > 0 ? 0 : Math.sin(this.animTime * (e.agitated ? 18 : 10)) * 0.45;
        view.legs[0].rotation.z = stride;
        view.legs[1].rotation.z = -stride;
        view.legs[2].rotation.z = -stride;
        view.legs[3].rotation.z = stride;
      } else if (view.kind === 'sneeze') {
        view.root.rotation.y = e.dir >= 0 ? 0 : Math.PI;
        if (e.isInhaling) {
          view.cheekL.scale.setScalar(1.52);
          view.cheekR.scale.setScalar(1.52);
          view.cheekMat.color.set('#e67367');
        } else {
          view.cheekL.scale.setScalar(1.0);
          view.cheekR.scale.setScalar(1.0);
          view.cheekMat.color.set('#8cb852');
        }
        view.blastGroup.visible = Boolean(e.isSneezing);
        if (e.isSneezing) {
          view.blastGroup.rotation.x += dt * 10;
          view.blastMat.opacity = 0.32 + Math.sin(this.animTime * 24) * 0.14;
        }
      }

      if (view.stunGroup) {
        view.stunGroup.visible = e.stunTimer > 0;
        if (e.stunTimer > 0) {
          for (let i = 0; i < view.stunStars.length; i++) {
            const ang = this.animTime * 6 + (i * Math.PI * 2) / view.stunStars.length;
            view.stunStars[i].position.set(Math.cos(ang) * 1.1, 0, Math.sin(ang) * 0.8);
            view.stunStars[i].rotation.y = ang;
          }
        }
      }
    }

    // 4. Thrown Stones
    const activeStones = new Set(engine.stones.filter((s) => s.active));
    for (const [k, mesh] of this.stoneMap.entries()) {
      if (!activeStones.has(k)) {
        this.entityGroup.remove(mesh);
        this.stoneMap.delete(k);
      }
    }
    for (const s of activeStones) {
      let mesh = this.stoneMap.get(s);
      if (!mesh) {
        mesh = new Mesh(this.sharedGeo.sphereLow, this.sharedMat.stoneMid);
        mesh.scale.setScalar(0.68);
        mesh.castShadow = true;
        this.entityGroup.add(mesh);
        this.stoneMap.set(s, mesh);
      }
      mesh.position.set(to3DX(s.x), to3DY(s.y), 0.3);
      mesh.rotation.set(s.rotation, s.rotation * 0.6, 0);
    }

    // 5. Dropped Fruits
    const activeFruits = new Set(engine.fruits.filter((f) => f.active));
    for (const [k, mesh] of this.fruitMap.entries()) {
      if (!activeFruits.has(k)) {
        this.entityGroup.remove(mesh);
        this.fruitMap.delete(k);
      }
    }
    for (const f of activeFruits) {
      let mesh = this.fruitMap.get(f);
      if (!mesh) {
        mesh = new Mesh(this.sharedGeo.sphere1, this.sharedMat.fruit);
        mesh.scale.setScalar(0.55);
        mesh.castShadow = true;
        this.entityGroup.add(mesh);
        this.fruitMap.set(f, mesh);
      }
      const bob = f.landed ? Math.sin(this.animTime * 5 + f.bob) * 0.16 : 0;
      mesh.position.set(to3DX(f.x), to3DY(f.y) + bob, 0.45);
    }

    // 5b. Collectible Life & Stamina Boosts
    const activeBoosts = new Set((engine.boosts || []).filter((b) => b.active));
    for (const [k, view] of this.boostMap.entries()) {
      if (!activeBoosts.has(k)) {
        this._disposeGroup(view.root);
        this.entityGroup.remove(view.root);
        this.boostMap.delete(k);
      }
    }
    for (const b of activeBoosts) {
      let view = this.boostMap.get(b);
      if (!view) {
        view = this._buildBoostMesh(b.type);
        this.boostMap.set(b, view);
      }
      view.root.position.set(to3DX(b.x), to3DY(b.y), 0.65);
      view.root.rotation.y = this.animTime * 2.2 + (b.bobPhase || 0);
      view.halo.rotation.x = Math.sin(this.animTime * 2.8) * 0.45;
      view.halo.rotation.y = this.animTime * 1.9;
      const pulse = 1.0 + Math.sin(this.animTime * 6.5 + (b.bobPhase || 0)) * 0.12;
      view.root.scale.setScalar(pulse);
    }

    // 6. Tree remaining hanging fruits sync
    for (const tf of this.treeFruitGroups) {
      const rem = tf.tree.fruits || 0;
      for (let i = 0; i < tf.fruitMeshes.length; i++) {
        tf.fruitMeshes[i].visible = i < rem;
      }
    }

    // 7. Particles Pool (cap at 120 active)
    const count = Math.min(engine.particles.length, 120);
    while (this.particlePool.length < count) {
      const mat = new MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 1 });
      const m = new Mesh(this.sharedGeo.particle, mat);
      m.userData.sharedGeo = true;
      this.entityGroup.add(m);
      this.particlePool.push(m);
    }
    for (let i = 0; i < this.particlePool.length; i++) {
      const pm = this.particlePool[i];
      if (i < count) {
        const pt = engine.particles[i];
        pm.visible = true;
        pm.position.set(to3DX(pt.x), to3DY(pt.y), 0.7);
        pm.scale.setScalar(Math.max(0.25, pt.size * 0.08));
        pm.material.color.set(pt.color || '#ffffff');
        pm.material.opacity = clamp(pt.life / (pt.maxLife || 1), 0, 1);
      } else {
        pm.visible = false;
      }
    }

    // 8. Rain Lines
    const rainDrops = engine.rainDrops || [];
    if (rainDrops.length > 0) {
      if (!this.rainLines || this.rainPositions.length !== rainDrops.length * 6) {
        if (this.rainLines) {
          this.rainLines.geometry.dispose();
          this.entityGroup.remove(this.rainLines);
        }
        this.rainPositions = new Float32Array(rainDrops.length * 6);
        const geo = new BufferGeometry();
        geo.setAttribute('position', new BufferAttribute(this.rainPositions, 3));
        this.rainLines = new LineSegments(
          geo,
          new LineBasicMaterial({ color: '#bfe6ff', transparent: true, opacity: 0.55 })
        );
        this.entityGroup.add(this.rainLines);
      }
      this.rainLines.visible = true;
      for (let i = 0; i < rainDrops.length; i++) {
        const rd = rainDrops[i];
        const idx = i * 6;
        const x1 = to3DX(rd.x);
        const y1 = to3DY(rd.y);
        this.rainPositions[idx] = x1;
        this.rainPositions[idx + 1] = y1;
        this.rainPositions[idx + 2] = 2.0;
        this.rainPositions[idx + 3] = x1 - 0.35;
        this.rainPositions[idx + 4] = y1 - (rd.len || 12) * SCALE;
        this.rainPositions[idx + 5] = 2.0;
      }
      this.rainLines.geometry.attributes.position.needsUpdate = true;
    } else if (this.rainLines) {
      this.rainLines.visible = false;
    }
  }

  _updateEnvironment(engine, dt) {
    if (this.skyMat) {
      this.skyMat.uniforms.uFlash.value = engine.lightningAlpha || 0;
    }
    if (this.waterSurfaceMat) {
      this.waterSurfaceMat.uniforms.uTime.value = this.animTime;
    }
    if (this.waterFrontMat) {
      this.waterFrontMat.uniforms.uTime.value = this.animTime;
    }
    if (this.waterGroup) {
      this.waterGroup.position.y = to3DY(engine.waterY);
    }
    if (this.waterFrontCrest) {
      this.waterFrontCrest.position.y = 0.06 + Math.sin(this.animTime * 3.5) * 0.12;
    }
    if (this.waterfallMat && this.waterfallMist) {
      this.waterfallMat.uniforms.uTime.value = this.animTime;
      const waterRelY = to3DY(engine.waterY) - this.waterfallGroup.position.y;
      this.waterfallMist.position.y = waterRelY;
      this.waterfallMist.scale.setScalar(0.92 + Math.sin(this.animTime * 8) * 0.12);
    }

    for (const c of this.clouds) {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > this.cloudMaxX) c.position.x = this.cloudMinX;
      c.position.y = c.userData.baseY + Math.sin(this.animTime * 0.7 + c.position.x * 0.1) * 0.45;
    }

    for (const fl of this.torchFlames) {
      const f = 0.85 + Math.sin(this.animTime * 16 + fl.userData.phase) * 0.25;
      fl.scale.set(0.9 + f * 0.15, f, 0.9 + f * 0.15);
    }
    for (const tl of this.torchLights) {
      tl.intensity = 4.2 + Math.sin(this.animTime * 19 + tl.userData.phase) * 1.1;
    }

    // Highlight targeted pad signposts
    const wantedPads = new Set();
    for (const h of engine.choppers) {
      if (h.alive && h.passenger) wantedPads.add(h.passenger.toPad);
    }
    for (const [padId, mesh] of this.padSignMeshes.entries()) {
      const active = wantedPads.has(padId);
      mesh.material.emissiveIntensity = active ? 0.55 + Math.sin(this.animTime * 8) * 0.35 : 0;
    }

    // Steam geysers
    for (const gg of this.geyserGroups) {
      const pwr = gg.source.power || 0;
      gg.columnMat.opacity = pwr * 0.36;
      gg.column.scale.set(0.6 + pwr * 0.5, 0.2 + pwr * 0.8, 0.6 + pwr * 0.5);
      for (let i = 0; i < gg.puffs.length; i++) {
        const pm = gg.puffs[i];
        if (pwr <= 0.04) {
          pm.material.opacity = 0;
          continue;
        }
        const cycle = (this.animTime * 1.4 + i / gg.puffs.length) % 1;
        pm.position.set(
          Math.sin(cycle * 9 + i) * 0.85,
          cycle * gg.maxH * pwr,
          Math.cos(cycle * 7 + i) * 0.55
        );
        pm.scale.setScalar(0.55 + cycle * 1.1);
        pm.material.opacity = (1 - cycle) * pwr * 0.55;
      }
    }
  }

  _getHudBottomPx() {
    try {
      const hud = typeof document !== 'undefined' ? document.querySelector('.hud-bar') : null;
      if (!hud) return 0;
      const rect = hud.getBoundingClientRect();
      return rect && Number.isFinite(rect.bottom) ? rect.bottom : 0;
    } catch {
      return 0;
    }
  }

  _drawMinimap(ctx, engine, ow, oh, hudBottom) {
    const worldW = engine.level.worldWidth || WORLD_W;
    const mm = computeMinimapLayout(worldW, WORLD_H, ow, oh, hudBottom);
    const targetPads = new Set();
    for (const h of engine.choppers) {
      if (h.alive && h.passenger) targetPads.add(h.passenger.toPad);
    }

    ctx.save();
    ctx.fillStyle = 'rgba(20, 14, 9, 0.74)';
    ctx.strokeStyle = '#d49546';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, mm.x, mm.y, mm.w, mm.h, 6);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    drawRoundedRect(ctx, mm.x + 1, mm.y + 1, mm.w - 2, mm.h - 2, 5);
    ctx.clip();

    // Floodwater level & foam crest
    const waterTop = clamp(mm.y + engine.waterY * mm.scaleY, mm.y, mm.y + mm.h);
    if (waterTop < mm.y + mm.h) {
      ctx.fillStyle = 'rgba(42, 186, 204, 0.45)';
      ctx.fillRect(mm.x, waterTop, mm.w, mm.y + mm.h - waterTop);
      ctx.fillStyle = '#b8f8ff';
      ctx.fillRect(mm.x, waterTop, mm.w, 1.5);
    }

    // Platforms (highlight active delivery target pad in pulsing gold)
    const goldPulse = 0.65 + 0.35 * Math.sin(this.animTime * 8);
    ctx.font = '900 9px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    for (const p of engine.level.platforms) {
      const px = mm.x + p.x * mm.scaleX;
      const py = mm.y + p.y * mm.scaleY;
      const pw = Math.max(4, p.w * mm.scaleX);
      const ph = Math.max(2.5, p.h * mm.scaleY);
      const isTarget = targetPads.has(p.padId);
      ctx.fillStyle = isTarget ? `rgba(255, 224, 102, ${goldPulse})` : '#8f6a40';
      ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = isTarget ? '#fff7c2' : '#62b846';
      ctx.fillRect(px, py, pw, 1.5);
      if (isTarget) {
        ctx.fillStyle = '#ffe066';
        ctx.fillText(String(p.padId), px + pw * 0.5, Math.max(mm.y + 9, py - 1));
      }
    }

    // Current 3D camera viewport rectangle
    const visW = this.visibleHalfW || 52;
    const visH = this.visibleHalfH || 30;
    const vx0 = mm.x + ((this.camX - visW) / SCALE + HALF_W) * mm.scaleX;
    const vx1 = mm.x + ((this.camX + visW) / SCALE + HALF_W) * mm.scaleX;
    const vy0 = mm.y + (HALF_H - (this.camY + visH) / SCALE) * mm.scaleY;
    const vy1 = mm.y + (HALF_H - (this.camY - visH) / SCALE) * mm.scaleY;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(vx0, vy0, Math.max(4, vx1 - vx0), Math.max(4, vy1 - vy0));

    // Active enemies
    ctx.fillStyle = '#c870ff';
    for (const e of engine.enemies) {
      ctx.beginPath();
      ctx.arc(mm.x + e.x * mm.scaleX, mm.y + e.y * mm.scaleY, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Waiting / entering / swimming passengers
    const pPulse = 2.4 + Math.sin(this.animTime * 7) * 0.45;
    for (const ps of engine.passengers) {
      if (ps.state !== 'waiting' && ps.state !== 'entering' && ps.state !== 'swimming') continue;
      const urgent = ps.state === 'swimming' || ps.panic;
      ctx.fillStyle = urgent ? '#ff4d3b' : '#55f07c';
      ctx.beginPath();
      ctx.arc(mm.x + ps.x * mm.scaleX, mm.y + (ps.y - 8) * mm.scaleY, urgent ? pPulse + 0.5 : pPulse, 0, Math.PI * 2);
      ctx.fill();
    }

    // Living choppers
    for (const h of engine.choppers) {
      if (!h.alive) continue;
      const hx = mm.x + h.x * mm.scaleX;
      const hy = mm.y + h.y * mm.scaleY;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(hx, hy, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = h.playerIndex === 0 ? '#ffae2b' : '#34d4ff';
      ctx.beginPath();
      ctx.arc(hx, hy, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  _projectTo2D(wx, wy, wz = 0) {
    const ow = this.overlayWidth || WORLD_W;
    const oh = this.overlayHeight || WORLD_H;
    this._projVec.set(to3DX(wx), to3DY(wy), wz);
    this._projVec.project(this.camera);
    return {
      x: (this._projVec.x * 0.5 + 0.5) * ow,
      y: (-this._projVec.y * 0.5 + 0.5) * oh
    };
  }

  _renderOverlay2D(engine) {
    const ctx = this.ctx2d;
    if (!ctx) return;
    const ow = this.overlayWidth || WORLD_W;
    const oh = this.overlayHeight || WORLD_H;
    ctx.clearRect(0, 0, ow, oh);

    // 1. 360-degree off-screen waypoint pointers & on-screen golden destination chevron
    if (engine.state === 'playing') {
      const hudBottom = this._getHudBottomPx();
      const topMargin = Math.max(hudBottom + 18, 76);
      const botMargin = Math.max(96, oh * 0.14);
      const margins = { left: 34, right: 42, top: topMargin, bottom: botMargin };
      const waypoints = collectNavigationWaypoints(engine);
      const focusHeli = (engine.choppers || []).find((h) => h.alive) || (engine.choppers || [])[0];
      const placedEdges = [];

      ctx.font = '800 11px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const wp of waypoints) {
        const yOff = wp.kind === 'destination' ? wp.y - 20 + Math.sin(this.animTime * 6) * 5 : wp.y;
        const pt = this._projectTo2D(wp.x, yOff, 0.5);
        const ind = computeOffscreenIndicator(pt, ow, oh, margins);

        if (!ind.offscreen) {
          if (wp.kind === 'destination') {
            ctx.save();
            ctx.translate(pt.x, pt.y);
            ctx.fillStyle = '#ffe066';
            ctx.strokeStyle = '#3b1e08';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(0, 12);
            ctx.lineTo(-10, -2);
            ctx.lineTo(-4, -2);
            ctx.lineTo(-4, -12);
            ctx.lineTo(4, -12);
            ctx.lineTo(4, -2);
            ctx.lineTo(10, -2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
          continue;
        }

        // De-overlap edge indicators along the border tangent
        let ix = ind.x;
        let iy = ind.y;
        const tx = -Math.sin(ind.angle);
        const ty = Math.cos(ind.angle);
        for (let step = 0; step < 4; step++) {
          const clash = placedEdges.some((pe) => Math.hypot(pe.x - ix, pe.y - iy) < 32);
          if (!clash) break;
          const sign = step % 2 === 0 ? 1 : -1;
          const mag = (Math.floor(step / 2) + 1) * 32;
          ix = clamp(ind.x + tx * mag * sign, margins.left, ow - margins.right);
          iy = clamp(ind.y + ty * mag * sign, margins.top, oh - margins.bottom);
        }
        placedEdges.push({ x: ix, y: iy });

        const distM = focusHeli ? Math.max(1, Math.round(Math.hypot(wp.x - focusHeli.x, wp.y - focusHeli.y) / 18)) : 0;
        const baseLbl = engine.lang === 'en' ? wp.labelEn : wp.labelPt;
        const text = wp.kind === 'destination'
          ? `★ ${baseLbl}${distM ? ` · ${distM}m` : ''}`
          : wp.kind === 'sos'
            ? `${baseLbl}${distM ? ` ${distM}m` : ''}`
            : `● ${baseLbl}${distM ? ` · ${distM}m` : ''}`;

        const pulse = 0.86 + 0.14 * Math.sin(this.animTime * 9);
        let bg = '#4ad970';
        let fg = '#0f2614';
        let border = '#16381d';
        if (wp.kind === 'sos') {
          bg = '#ff473a';
          fg = '#fff5e6';
          border = '#4f0c07';
        } else if (wp.kind === 'destination') {
          bg = '#ffd447';
          fg = '#291504';
          border = '#4f2c08';
        } else if (wp.panic) {
          bg = '#ff6e40';
          fg = '#fff8e6';
          border = '#4d1909';
        }

        // Directional arrowhead pointing outward toward the off-screen target
        const tipX = ix + Math.cos(ind.angle) * 14;
        const tipY = iy + Math.sin(ind.angle) * 14;
        ctx.save();
        ctx.globalAlpha = wp.kind === 'passenger' && !wp.panic ? 0.94 : pulse;
        ctx.translate(tipX, tipY);
        ctx.rotate(ind.angle);
        ctx.fillStyle = bg;
        ctx.strokeStyle = border;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(8, 0);
        ctx.lineTo(-5, -6);
        ctx.lineTo(-5, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Compact pill anchored slightly inward from the tip
        const tw = Math.ceil(ctx.measureText(text).width + 14);
        const ph = 20;
        const inwardX = ix - Math.cos(ind.angle) * 16;
        const inwardY = iy - Math.sin(ind.angle) * 10;
        const bx = clamp(inwardX - tw * 0.5, 6, Math.max(6, ow - tw - 6));
        const by = clamp(inwardY - ph * 0.5, Math.max(8, topMargin - 10), Math.max(8, oh - ph - 8));

        ctx.save();
        ctx.globalAlpha = wp.kind === 'passenger' && !wp.panic ? 0.94 : pulse;
        ctx.fillStyle = bg;
        ctx.strokeStyle = border;
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, bx, by, tw, ph, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = fg;
        ctx.fillText(text, bx + tw * 0.5, by + ph * 0.5 + 0.5);
        ctx.restore();
      }

      // Live prehistoric valley minimap
      this._drawMinimap(ctx, engine, ow, oh, hudBottom);
    }

    // 2. Passenger speech bubbles
    ctx.font = '800 13px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const p of engine.passengers) {
      if (p.state === 'aboard' || p.state === 'delivered' || p.state === 'spawning') continue;
      const text = p.state === 'swimming'
        ? 'SOS!'
        : p.state === 'hoisting'
          ? (p.shoutText || engine.t('shoutHoist'))
          : p.shoutText || `${engine.lang === 'en' ? 'PAD' : 'PARA'} ${p.toPad}!`;
      const pos = this._projectTo2D(p.x, p.y - 46, 0.6);
      const tw = ctx.measureText(text).width + 18;
      if (pos.x < -tw || pos.x > ow + tw) continue;
      const bx = clamp(pos.x - tw * 0.5, 8, Math.max(8, ow - tw - 22));
      const by = clamp(pos.y - 14, 56, Math.max(56, oh - 90));

      ctx.save();
      ctx.fillStyle = p.panic ? '#ffe4df' : '#fff8e6';
      ctx.strokeStyle = p.panic ? '#d93829' : '#3d2410';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, bx, by, tw, 24, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = p.panic ? '#b31d12' : '#2b1808';
      ctx.fillText(text, bx + tw * 0.5, by + 12.5);
      ctx.restore();
    }

    // 3. Chopper landing safety chevron, turbo badge & low stamina warning
    for (const h of engine.choppers) {
      if (!h.alive) continue;
      if (h.staminaBoostTimer > 0) {
        const tPos = this._projectTo2D(h.x, h.y - 36, 0.6);
        ctx.save();
        ctx.fillStyle = '#7dff9c';
        ctx.strokeStyle = '#14331a';
        ctx.lineWidth = 3;
        ctx.font = '900 11px "Trebuchet MS", sans-serif';
        ctx.strokeText('TURBO', tPos.x, tPos.y);
        ctx.fillText('TURBO', tPos.x, tPos.y);
        ctx.restore();
      }
      if (h.landed) continue;
      const hp = this._projectTo2D(h.x, h.y + HELI_H * 0.5 + 14, 0.5);
      if (h.vy > 35) {
        let color = '#55e070';
        if (h.vy > HARD_LANDING_VY) color = '#ff4d3b';
        else if (h.vy > SAFE_LANDING_VY) color = '#ffc845';
        ctx.save();
        ctx.fillStyle = color;
        ctx.strokeStyle = '#1f1208';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(hp.x, hp.y + 8);
        ctx.lineTo(hp.x - 8, hp.y - 1);
        ctx.lineTo(hp.x + 8, hp.y - 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      if (h.stamina < 25) {
        const warnPos = this._projectTo2D(h.x, h.y - 34, 0.5);
        ctx.save();
        ctx.fillStyle = Math.floor(this.animTime * 8) % 2 === 0 ? '#ff5242' : '#ffd54f';
        ctx.font = '800 12px "Trebuchet MS", sans-serif';
        ctx.fillText(engine.lang === 'en' ? 'LOW STAMINA!' : 'SEM FÔLEGO!', warnPos.x, warnPos.y);
        ctx.restore();
      }
    }

    // 4. Floating callout popups
    for (const ft of engine.floatingTexts) {
      const alpha = clamp(ft.life / (ft.maxLife || 1), 0, 1);
      const fp = this._projectTo2D(ft.x, ft.y, 1.0);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '900 16px "Trebuchet MS", sans-serif';
      ctx.strokeStyle = '#1c0f06';
      ctx.lineWidth = 4;
      ctx.strokeText(ft.text, fp.x, fp.y);
      ctx.fillStyle = ft.color || '#fff7d6';
      ctx.fillText(ft.text, fp.x, fp.y);
      ctx.restore();
    }

    // 5. Right-edge rising flood altitude indicator bar
    const barX = ow - 14;
    const barTop = 64;
    const barBot = Math.max(barTop + 40, oh - 84);
    const barH = barBot - barTop;
    const ratio = clamp((engine.level.initialWaterY - engine.waterY) / Math.max(1, engine.level.initialWaterY - engine.level.maxWaterY), 0, 1);
    ctx.save();
    ctx.fillStyle = 'rgba(18, 12, 8, 0.62)';
    ctx.strokeStyle = '#a68256';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, barX, barTop, 7, barH, 3);
    ctx.fill();
    ctx.stroke();
    const fillH = Math.max(6, barH * ratio);
    ctx.fillStyle = ratio > 0.72 ? '#ff6248' : '#34e0f2';
    ctx.fillRect(barX + 1.5, barBot - fillH, 4, fillH);
    const markY = barBot - fillH;
    ctx.fillStyle = '#e8ffff';
    ctx.beginPath();
    ctx.moveTo(barX - 5, markY);
    ctx.lineTo(barX, markY - 4);
    ctx.lineTo(barX, markY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  render(engine, dt = 1 / 60) {
    if (!this.supported) return;
    const parent = this.canvas3d && this.canvas3d.parentElement;
    if (parent && (parent.clientWidth !== this._lastW || parent.clientHeight !== this._lastH)) {
      this.resize();
    }
    this.animTime += dt;

    const levelKey = `${engine.level.id}:${engine.level.biome}`;
    if (levelKey !== this.currentLevelKey) {
      this._rebuildLevel(engine.level);
    }

    // Camera tracking: smooth X + Y follow-cam keeping the scene close, vivid, and centered
    const aliveChoppers = engine.choppers.filter((h) => h.alive);
    let focusX;
    let focusY;
    let focusVx = 0;
    if (aliveChoppers.length >= 2) {
      focusX = to3DX((aliveChoppers[0].x + aliveChoppers[1].x) * 0.5);
      focusY = to3DY((aliveChoppers[0].y + aliveChoppers[1].y) * 0.5);
      focusVx = (aliveChoppers[0].vx + aliveChoppers[1].vx) * 0.5;
    } else if (aliveChoppers.length === 1) {
      focusX = to3DX(aliveChoppers[0].x);
      focusY = to3DY(aliveChoppers[0].y);
      focusVx = aliveChoppers[0].vx;
    } else {
      const p1 = engine.choppers[0];
      focusX = p1 ? to3DX(p1.x) : to3DX((engine.cameraX || 0) + WORLD_W * 0.5);
      focusY = p1 ? to3DY(p1.y) : 0;
    }

    const worldW = engine.level.worldWidth || WORLD_W;
    const minWorldX = to3DX(0) - 1.5;
    const maxWorldX = to3DX(worldW) + 1.5;
    const halfWorldW = (maxWorldX - minWorldX) * 0.5;
    const centerWorldX = (minWorldX + maxWorldX) * 0.5;
    const visHalfW = this.visibleHalfW || 52;
    const visHalfH = this.visibleHalfH || 30;
    const needsPanX = visHalfW < halfWorldW - 0.5;
    const lookAheadX = clamp(focusVx * 0.015, -3.0, 3.0);

    const targetCamX = needsPanX
      ? clamp(focusX + lookAheadX, minWorldX + visHalfW, maxWorldX - visHalfW)
      : centerWorldX + clamp((focusX - centerWorldX) * 0.04, -1.5, 1.5);

    const minWorldY = -30.2;
    const maxWorldY = 30.2;
    const halfWorldH = 30.2;
    const needsPanY = visHalfH < halfWorldH - 0.5;
    const targetCamY = needsPanY
      ? clamp(focusY, minWorldY + visHalfH, maxWorldY - visHalfH)
      : clamp(focusY * 0.05, -1.2, 1.2);

    const smooth = Math.min(1, dt * (needsPanX || needsPanY ? 7 : 5));
    this.camX += (targetCamX - this.camX) * smooth;
    this.camY += (targetCamY - this.camY) * smooth;
    this.camera.position.set(this.camX, this.camY, this.camZ || 82);
    this.camera.lookAt(this.camX, this.camY, 0);
    this.camera.updateMatrixWorld();

    if (this.sunDir) {
      this.sunDir.position.x = this.camX + 28;
      this.sunDir.target.position.x = this.camX;
      this.sunDir.target.updateMatrixWorld();
    }

    this._updateEnvironment(engine, dt);
    this._syncDynamicEntities(engine, dt);

    this.renderer.render(this.scene, this.camera);
    this._renderOverlay2D(engine);
  }

  dispose() {
    if (!this.supported) return;
    this._disposeGroup(this.levelGroup);
    this._disposeGroup(this.entityGroup);
    this.renderer.dispose();
  }
}

function pGroupAdd(group, child) {
  group.add(child);
}
