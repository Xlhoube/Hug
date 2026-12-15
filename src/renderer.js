import {
  BIOMES,
  WORLD_W,
  SAFE_LANDING_VY,
  HARD_LANDING_VY,
  HELI_H
} from './constants.js';
import { collectNavigationWaypoints } from './navigation.js';
import {
  PIX_W,
  PIX_H,
  BAYER4,
  drawPixelText,
  measurePixelText,
  bakeSprite
} from './sprites.js';

const PALETTES = {
  chopper0: {
    k: '#1e110a', b: '#c47f35', B: '#f0bb65', d: '#73431a',
    s: '#ebbd94', S: '#c48a5f', h: '#3b2012', r: '#e64227',
    g: '#4f8f33', G: '#88cf53', w: '#f6e8c8'
  },
  chopper1: {
    k: '#1e110a', b: '#398ec4', B: '#72c4f5', d: '#1e5378',
    s: '#ebbd94', S: '#c48a5f', h: '#3b2012', r: '#2ecc71',
    g: '#4f8f33', G: '#88cf53', w: '#f6e8c8'
  },
  normal: { k: '#1e110a', s: '#ebbd94', S: '#c48a5f', h: '#3d2415', t: '#d86c1e', T: '#f59b42', c: '#8a5226', w: '#f6eedc' },
  elder: { k: '#1e110a', s: '#ebbd94', S: '#c48a5f', h: '#d6d0c4', t: '#7f6343', T: '#b39069', c: '#8c5b2e', w: '#f5f1e6' },
  heavy: { k: '#1e110a', s: '#ebbd94', S: '#c48a5f', h: '#2a1810', t: '#a82b1e', T: '#e34b39', c: '#f0c965', w: '#f6eedc' },
  kid: { k: '#1e110a', s: '#ebbd94', S: '#c48a5f', h: '#5a3319', t: '#239452', T: '#4cd480', c: '#8a5226', w: '#f6eedc' },
  ptero: { k: '#1e110a', p: '#7d4368', P: '#b56b96', m: '#9e5882', y: '#d98f32', Y: '#ffd066', w: '#ffffff' },
  triceraCalm: { k: '#1e110a', g: '#5d8a49', G: '#8ec26d', d: '#3f6130', f: '#37542a', w: '#f5eedc', s: '#4f753d' },
  triceraAngry: { k: '#1e110a', g: '#c94c2c', G: '#f07b51', d: '#872814', f: '#6b1c0b', w: '#fff3cc', s: '#a6351a' },
  sneeze: { k: '#1e110a', g: '#6f9442', G: '#9ec95f', d: '#476326', r: '#e67367', w: '#ffffff' },
  fruit: { k: '#1e110a', r: '#d9411e', o: '#ff7833', w: '#fff3c4', g: '#59b336' },
  boostHealth: { k: '#1e110a', r: '#e63b4e', R: '#a81c2e', w: '#ffd9df' },
  boostStamina: { k: '#1e110a', g: '#28a84e', G: '#6dff92', y: '#ffe866' },
  stone: { k: '#1e110a', d: '#595650', m: '#858178', l: '#b8b3a8' },
  torch: { k: '#1e110a', b: '#9e632b', d: '#593414', r: '#e64a19', o: '#ffa726', y: '#fff59d' }
};

function darkenHex(hex, factor) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = Math.max(0, Math.min(255, Math.round(((num >> 16) & 255) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(((num >> 8) & 255) * factor)));
  const b = Math.max(0, Math.min(255, Math.round((num & 255) * factor)));
  return `rgb(${r},${g},${b})`;
}

export class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.animTime = 0;
    this.backdropCache = new Map();
    this.resize();
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = PIX_W;
    this.canvas.height = PIX_H;
    this.ctx.imageSmoothingEnabled = false;
  }

  _px(val) {
    return Math.round(val * 0.5);
  }

  _getBackdropCanvas(biomeKey, level) {
    const key = `${level.id}_${biomeKey}`;
    if (this.backdropCache.has(key)) return this.backdropCache.get(key);

    const biome = BIOMES[biomeKey] || BIOMES.dawn;
    const off = document.createElement('canvas');
    off.width = PIX_W;
    off.height = PIX_H;
    const ctx = off.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // 1. Ordered-dithered 3-band 16-bit sky gradient
    const midY = 165;
    for (let y = 0; y < PIX_H; y++) {
      const bandTop = y < midY ? biome.skyTop : biome.skyMid;
      const bandBot = y < midY ? biome.skyMid : biome.skyBot;
      const t = y < midY ? y / midY : (y - midY) / (PIX_H - midY);
      const bayerRow = BAYER4[y & 3];
      for (let x = 0; x < PIX_W; x++) {
        const thresh = (bayerRow[x & 3] + 0.5) / 16;
        ctx.fillStyle = t > thresh ? bandBot : bandTop;
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // 2. Pixel stars in dramatic/cave/storm skies
    if (biomeKey === 'storm' || biomeKey === 'deluge' || biomeKey === 'cavern' || biomeKey === 'grotto') {
      for (let i = 0; i < 32; i++) {
        const sx = (i * 73 + 19) % (PIX_W - 24) + 12;
        const sy = (i * 41 + 9) % 105;
        ctx.fillStyle = i % 3 === 0 ? '#fff5cc' : 'rgba(255,255,255,0.6)';
        ctx.fillRect(sx, sy, 1, 1);
      }
    }

    // 3. Stepped pixel Sun / Moon with dithered halo
    const sunX = 380;
    const sunY = 52;
    for (let dy = -34; dy <= 34; dy++) {
      for (let dx = -34; dx <= 34; dx++) {
        const d2 = dx * dx + dy * dy;
        const px = sunX + dx;
        const py = sunY + dy;
        if (d2 <= 16 * 16) {
          ctx.fillStyle = biome.sunColor;
          ctx.fillRect(px, py, 1, 1);
        } else if (d2 <= 25 * 25 && ((px + py) & 1) === 0) {
          ctx.fillStyle = biome.sunColor;
          ctx.fillRect(px, py, 1, 1);
        } else if (d2 <= 34 * 34 && (px & 1) === 0 && (py & 1) === 0) {
          ctx.fillStyle = biome.sunGlow;
          ctx.fillRect(px, py, 1, 1);
        }
      }
    }

    // 4. Stepped two-tone shaded far mountains (zero AA!)
    const peaks = biomeKey === 'volcano'
      ? [
          { x0: 0, y0: 170, px: 68, py: 112, x1: 145, y1: 168 },
          { x0: 120, y0: 168, px: 215, py: 98, x1: 300, y1: 165 },
          { x0: 265, y0: 165, px: 345, py: 74, x1: 480, y1: 156, volcano: true }
        ]
      : [
          { x0: 0, y0: 170, px: 68, py: 112, x1: 145, y1: 168 },
          { x0: 120, y0: 168, px: 215, py: 98, x1: 318, y1: 162 },
          { x0: 280, y0: 162, px: 392, py: 105, x1: 480, y1: 152 }
        ];
    const farLit = biome.mountFar;
    const farShade = darkenHex(biome.mountFar, 0.78);
    for (const pk of peaks) {
      for (let x = pk.x0; x <= pk.x1; x++) {
        let topY;
        if (pk.volcano && Math.abs(x - pk.px) <= 14) {
          topY = pk.py + 2;
        } else if (x <= pk.px) {
          const t = (x - pk.x0) / Math.max(1, pk.px - pk.x0);
          topY = Math.round(pk.y0 + (pk.py - pk.y0) * t);
        } else {
          const t = (x - pk.px) / Math.max(1, pk.x1 - pk.px);
          topY = Math.round(pk.py + (pk.y1 - pk.py) * t);
        }
        ctx.fillStyle = x <= pk.px ? farLit : farShade;
        ctx.fillRect(x, topY, 1, PIX_H - topY);
        ctx.fillStyle = '#3b2419';
        ctx.fillRect(x, topY, 1, 1);
      }
      if (pk.volcano) {
        ctx.fillStyle = '#ff6d2e';
        ctx.fillRect(pk.px - 12, pk.py + 1, 24, 3);
        ctx.fillStyle = '#ffe066';
        ctx.fillRect(pk.px - 7, pk.py + 1, 14, 2);
      }
    }

    // 5. Stepped mid-ground canyon ridges
    const midShade = darkenHex(biome.mountMid, 0.85);
    const anchors = [
      [0, 210], [85, 180], [175, 224], [275, 188], [375, 218], [480, 178]
    ];
    for (let i = 0; i < anchors.length - 1; i++) {
      const [ax, ay] = anchors[i];
      const [bx, by] = anchors[i + 1];
      const isRising = by < ay;
      for (let x = ax; x < bx; x++) {
        const t = (x - ax) / (bx - ax);
        const y = Math.round(ay + (by - ay) * t);
        ctx.fillStyle = isRising ? biome.mountMid : midShade;
        ctx.fillRect(x, y, 1, PIX_H - y);
        ctx.fillStyle = darkenHex(biome.mountMid, 0.65);
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // 6. Side canyon rock walls with stepped ledges & moss
    const wallDark = darkenHex(biome.cliffBg, 0.72);
    for (let y = 0; y < PIX_H; y++) {
      const jagL = 9 + ((y * 7 + (y >> 3) * 3) % 4);
      const jagR = 9 + ((y * 5 + (y >> 2) * 3) % 4);
      ctx.fillStyle = biome.cliffBg;
      ctx.fillRect(0, y, jagL, 1);
      ctx.fillRect(PIX_W - jagR, y, jagR, 1);
      ctx.fillStyle = wallDark;
      ctx.fillRect(jagL - 1, y, 1, 1);
      ctx.fillRect(PIX_W - jagR, y, 1, 1);
      if (y % 28 === 0) {
        ctx.fillStyle = biome.rockTop;
        ctx.fillRect(0, y, jagL + 1, 2);
        ctx.fillRect(PIX_W - jagR - 1, y, jagR + 1, 2);
      }
    }

    this.backdropCache.set(key, off);
    return off;
  }

  render(engine, dt = 0.016) {
    this.animTime += dt;
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = false;

    const level = engine.level;
    const biomeKey = level.biome || 'dawn';
    const biome = BIOMES[biomeKey] || BIOMES.dawn;

    ctx.save();
    ctx.drawImage(this._getBackdropCanvas(biomeKey, level), 0, 0);
    this._drawClouds(ctx, level);
    this._drawWaterfall(ctx, biomeKey, engine.waterY);

    const camPx = this._px(engine.cameraX || 0);
    ctx.save();
    ctx.translate(-camPx, 0);
    this._drawGeysers(ctx, engine.geysers);
    this._drawObstacles(ctx, level.obstacles || [], biome);
    this._drawPlatforms(ctx, level.platforms, biome, engine);
    this._drawStonePiles(ctx, engine.stonePiles);
    this._drawTrees(ctx, engine.trees, biome);
    this._drawFruits(ctx, engine.fruits);
    this._drawBoosts(ctx, engine.boosts || []);
    this._drawEnemies(ctx, engine.enemies);
    this._drawPassengers(ctx, engine.passengers, engine);
    this._drawStones(ctx, engine.stones);
    this._drawChoppers(ctx, engine.choppers, level.platforms);
    this._drawParticles(ctx, engine.particles, engine.floatingTexts);
    ctx.restore();

    this._drawWater(ctx, engine.waterY, biome, engine);
    this._drawWeather(ctx, engine);
    this._drawFloodIndicator(ctx, engine);
    this._drawMinimapAndPointers2D(ctx, engine);
    ctx.restore();
  }

  _drawClouds(ctx, level) {
    for (let i = 0; i < 4; i++) {
      const cx = Math.round(((i * 135 + this.animTime * (5 + i * 1.5)) % (PIX_W + 90)) - 45);
      const cy = 26 + (i % 2) * 18;
      ctx.fillStyle = 'rgba(255,250,235,0.45)';
      ctx.fillRect(cx - 18, cy, 36, 6);
      ctx.fillRect(cx - 12, cy - 3, 24, 3);
      ctx.fillRect(cx - 6, cy - 5, 11, 2);
      ctx.fillStyle = 'rgba(220,210,195,0.35)';
      ctx.fillRect(cx - 16, cy + 5, 32, 2);
    }

    if (level.biome === 'volcano') {
      for (let i = 0; i < 4; i++) {
        const t = (this.animTime * 0.4 + i * 0.25) % 1;
        const sx = Math.round(345 - t * 20);
        const sy = Math.round(68 - t * 44);
        const sz = Math.round(6 + t * 10);
        ctx.fillStyle = `rgba(95,78,72,${(1 - t) * 0.55})`;
        ctx.fillRect(sx - (sz >> 1), sy - (sz >> 1), sz, sz);
      }
    }
  }

  _drawWaterfall(ctx, biomeKey, waterY) {
    if (biomeKey !== 'dawn' && biomeKey !== 'jungle' && biomeKey !== 'grotto' && biomeKey !== 'tropical' && biomeKey !== 'deluge') {
      return;
    }
    const wx = biomeKey === 'grotto' ? 112 : 318;
    const topY = 186;
    const botY = Math.min(PIX_H, this._px(waterY) + 2);
    if (botY <= topY) return;

    ctx.fillStyle = 'rgba(72, 188, 204, 0.55)';
    ctx.fillRect(wx, topY, 10, botY - topY);
    ctx.fillStyle = 'rgba(218, 250, 255, 0.72)';
    const offset = Math.floor(this.animTime * 28) % 8;
    for (let y = topY + offset; y < botY - 2; y += 8) {
      ctx.fillRect(wx + 2, y, 2, 4);
      ctx.fillRect(wx + 6, y + 3, 2, 3);
    }
    // Splash mist at bottom
    const pulse = Math.floor(this.animTime * 8) % 2;
    ctx.fillStyle = '#e8ffff';
    ctx.fillRect(wx - 2 - pulse, botY - 3, 14 + pulse * 2, 2);
  }

  _drawGeysers(ctx, geysers) {
    for (const g of geysers) {
      const gx = this._px(g.x);
      const gy = this._px(g.y);
      ctx.fillStyle = '#242927';
      ctx.fillRect(gx - 12, gy - 4, 24, 4);
      ctx.fillStyle = '#5c6662';
      ctx.fillRect(gx - 10, gy - 5, 20, 2);

      if (g.active && g.power > 0.05) {
        const gh = Math.round(g.height * 0.5 * g.power);
        const topY = gy - gh;
        const hw = Math.max(4, Math.round(g.width * 0.2));
        for (let y = topY; y < gy; y += 3) {
          const prog = (y - topY) / Math.max(1, gh);
          const w = Math.round(hw * (1.5 - prog * 0.7));
          ctx.fillStyle = y % 6 === 0 ? 'rgba(245,252,255,0.7)' : 'rgba(195,235,245,0.45)';
          ctx.fillRect(gx - w, y, w * 2, 2);
        }
        for (let i = 0; i < 4; i++) {
          const p = (this.animTime * 1.9 + i * 0.25) % 1;
          const py = Math.round(gy - p * gh);
          const px = gx + Math.round(Math.sin(this.animTime * 6 + i) * 5);
          ctx.fillStyle = 'rgba(255,255,255,0.65)';
          ctx.fillRect(px - 3, py - 2, 6, 4);
        }
      }
    }
  }

  _drawObstacles(ctx, obstacles, biome) {
    const hi = darkenHex(biome.rockFace, 1.25);
    for (const o of obstacles) {
      const x = this._px(o.x);
      const y = this._px(o.y);
      const w = Math.max(8, this._px(o.w));
      const h = Math.max(8, this._px(o.h));

      ctx.fillStyle = '#1e110a';
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = biome.rockDeep;
      ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
      ctx.fillStyle = biome.rockFace;
      ctx.fillRect(x + 2, y + 2, w - 4, Math.max(2, h - 6));
      ctx.fillStyle = hi;
      ctx.fillRect(x + 2, y + 2, w - 4, 2);

      // Chiseled cracks & stalactite pixel teeth
      ctx.fillStyle = biome.rockDeep;
      for (let cx = x + 6; cx < x + w - 6; cx += 11) {
        ctx.fillRect(cx, y + 5, 1, 4);
        ctx.fillRect(cx + 1, y + 8, 2, 1);
      }

      const spikes = Math.max(2, Math.floor(w / 10));
      const step = w / spikes;
      for (let i = 0; i < spikes; i++) {
        const sx = Math.round(x + i * step + step * 0.5);
        ctx.fillStyle = '#1e110a';
        ctx.fillRect(sx - 3, y + h, 6, 2);
        ctx.fillRect(sx - 2, y + h + 2, 4, 2);
        ctx.fillRect(sx - 1, y + h + 4, 2, 2);
        ctx.fillStyle = biome.rockDeep;
        ctx.fillRect(sx - 2, y + h, 4, 2);
        ctx.fillRect(sx - 1, y + h + 2, 2, 2);
      }
    }
  }

  _drawPlatforms(ctx, platforms, biome, engine) {
    const desiredPads = new Set(
      engine.choppers.filter((c) => c.alive && c.passenger).map((c) => c.passenger.toPad)
    );
    const rockHi = darkenHex(biome.rockFace, 1.22);
    const grassHi = darkenHex(biome.rockTop, 1.28);
    const torchName = `torch${Math.floor(this.animTime * 9) % 3}`;
    const torchSprite = bakeSprite(torchName, PALETTES.torch);

    for (const plat of platforms) {
      const x = this._px(plat.x);
      const y = this._px(plat.y);
      const w = this._px(plat.w);
      const h = this._px(plat.h);

      // Stepped rock body with 1px dark outline
      ctx.fillStyle = '#1e110a';
      ctx.fillRect(x, y, w, h - 2);
      ctx.fillRect(x + 2, y + h - 2, w - 4, 2);
      ctx.fillRect(x + 5, y + h, w - 10, 1);

      ctx.fillStyle = biome.rockDeep;
      ctx.fillRect(x + 1, y + 1, w - 2, h - 3);
      ctx.fillRect(x + 3, y + h - 2, w - 6, 1);

      ctx.fillStyle = biome.rockFace;
      ctx.fillRect(x + 2, y + 2, w - 4, Math.max(4, h - 6));

      // Rock strata & highlight pebbles
      ctx.fillStyle = rockHi;
      for (let rx = x + 5; rx < x + w - 8; rx += 13) {
        ctx.fillRect(rx, y + 6, 4, 1);
      }
      ctx.fillStyle = biome.rockDeep;
      for (let rx = x + 9; rx < x + w - 6; rx += 15) {
        ctx.fillRect(rx, y + 9, 3, 2);
      }

      // Mossy pixel grass overhang & dangling vines
      ctx.fillStyle = biome.rockTop;
      ctx.fillRect(x, y, w, 3);
      ctx.fillStyle = grassHi;
      ctx.fillRect(x + 1, y, w - 2, 1);
      for (let gx = x + 2; gx < x + w - 3; gx += 5) {
        ctx.fillStyle = biome.rockTop;
        ctx.fillRect(gx, y + 3, 2, (gx % 2) + 1);
        if (gx % 25 === 0) {
          ctx.fillStyle = biome.foliage;
          ctx.fillRect(gx, y + 4, 1, 6);
        }
      }

      // Wooden landing plank deck strip
      const dx = x + 24;
      const dw = w - 31;
      ctx.fillStyle = '#5c3416';
      ctx.fillRect(dx, y - 1, dw, 3);
      for (let bx = dx + 1; bx < dx + dw - 2; bx += 6) {
        ctx.fillStyle = '#d99a52';
        ctx.fillRect(bx, y - 1, 5, 1);
        ctx.fillStyle = '#9e622b';
        ctx.fillRect(bx, y, 5, 1);
      }

      // Arched pixel stone cave mouth + animated pixel torch
      if (plat.hasCave) {
        const cx = x + 6;
        // Stone arch bricks
        ctx.fillStyle = '#1e110a';
        ctx.fillRect(cx + 3, y - 18, 12, 1);
        ctx.fillRect(cx + 1, y - 17, 16, 2);
        ctx.fillRect(cx - 1, y - 15, 20, 15);
        ctx.fillStyle = biome.rockFace;
        ctx.fillRect(cx + 3, y - 17, 12, 2);
        ctx.fillRect(cx + 1, y - 15, 16, 15);
        ctx.fillStyle = rockHi;
        ctx.fillRect(cx + 4, y - 17, 4, 1);
        ctx.fillRect(cx + 10, y - 17, 4, 1);
        // Pitch black cave mouth
        ctx.fillStyle = '#120a06';
        ctx.fillRect(cx + 4, y - 14, 10, 14);
        ctx.fillRect(cx + 3, y - 11, 12, 11);

        // Flickering pixel torch & Bayer dithered warm glow
        const tx = cx + 21;
        const ty = y - 11;
        for (let gy = -6; gy <= 3; gy++) {
          for (let gx = -5; gx <= 5; gx++) {
            if (gx * gx + gy * gy <= 28 && ((tx + gx + ty + gy) & 1) === 0) {
              ctx.fillStyle = 'rgba(255, 175, 55, 0.36)';
              ctx.fillRect(tx + gx, ty + 2 + gy, 1, 1);
            }
          }
        }
        if (torchSprite) ctx.drawImage(torchSprite, tx - 3, ty);
      }

      // Carved stone totem sign with crisp pixel pad number
      const sx = x + w - 11;
      const sy = y - 13;
      ctx.fillStyle = '#1e110a';
      ctx.fillRect(sx - 6, sy, 12, 13);
      ctx.fillStyle = '#7b7467';
      ctx.fillRect(sx - 5, sy + 1, 10, 11);
      ctx.fillStyle = '#a1998a';
      ctx.fillRect(sx - 5, sy + 1, 10, 1);
      ctx.fillRect(sx - 5, sy + 1, 1, 11);
      drawPixelText(
        ctx,
        String(plat.padId),
        sx,
        sy + 6,
        desiredPads.has(plat.padId) ? '#ffe066' : '#f7eed8',
        '#1e110a'
      );

      // Bouncing golden pixel beacon arrow
      if (desiredPads.has(plat.padId)) {
        const bounce = Math.round(Math.sin(this.animTime * 6) * 2.5);
        const ax = x + Math.round(w * 0.55);
        const ay = y - 22 + bounce;
        ctx.fillStyle = '#1e110a';
        ctx.fillRect(ax - 2, ay - 6, 4, 6);
        ctx.fillRect(ax - 5, ay, 10, 2);
        ctx.fillRect(ax - 3, ay + 2, 6, 2);
        ctx.fillRect(ax - 1, ay + 4, 2, 2);
        ctx.fillStyle = '#ffd54f';
        ctx.fillRect(ax - 1, ay - 5, 2, 6);
        ctx.fillRect(ax - 4, ay + 1, 8, 1);
        ctx.fillRect(ax - 2, ay + 2, 4, 1);
        ctx.fillRect(ax - 1, ay + 3, 2, 1);
      }
    }
  }

  _drawStonePiles(ctx, piles) {
    const sprite = bakeSprite('stonePile', PALETTES.stone);
    if (!sprite) return;
    for (const sp of piles) {
      ctx.drawImage(sprite, this._px(sp.x) - 8, this._px(sp.y) - 8);
    }
  }

  _drawTrees(ctx, trees, biome) {
    const crownPal = { k: '#1e110a', d: darkenHex(biome.foliage, 0.72), g: biome.foliage, G: darkenHex(biome.foliage, 1.32) };
    const crown = bakeSprite('treeCrown', crownPal);
    const fruitSpr = bakeSprite('fruit', PALETTES.fruit);
    const offs = [{ dx: -6, dy: -21 }, { dx: 5, dy: -20 }, { dx: -1, dy: -25 }];

    for (const tr of trees) {
      const tx = this._px(tr.x);
      const ty = this._px(tr.y);
      const shake = tr.shakeTimer > 0 ? Math.round(Math.sin(this.animTime * 55) * 2) : 0;
      const sway = Math.round(Math.sin(this.animTime * 2 + tr.x * 0.01)) + shake;

      // Pixel trunk
      ctx.fillStyle = '#1e110a';
      ctx.fillRect(tx - 3, ty - 23, 6, 23);
      ctx.fillStyle = '#6e4222';
      ctx.fillRect(tx - 2, ty - 23, 4, 23);
      ctx.fillStyle = '#9c6236';
      ctx.fillRect(tx - 1, ty - 22, 1, 21);

      if (crown) ctx.drawImage(crown, tx - 13 + sway, ty - 34);
      if (fruitSpr) {
        for (let i = 0; i < tr.fruits; i++) {
          const o = offs[i % 3];
          ctx.drawImage(fruitSpr, tx + sway + o.dx - 3, ty + o.dy - 3);
        }
      }
    }
  }

  _drawFruits(ctx, fruits) {
    const spr = bakeSprite('fruit', PALETTES.fruit);
    if (!spr) return;
    for (const f of fruits) {
      ctx.drawImage(spr, this._px(f.x) - 3, this._px(f.y) - 3);
    }
  }

  _drawBoosts(ctx, boosts) {
    if (!boosts || boosts.length === 0) return;
    for (const b of boosts) {
      if (!b.active) continue;
      const isHealth = b.type === 'health';
      const spr = bakeSprite(
        isHealth ? 'boostHealth' : 'boostStamina',
        isHealth ? PALETTES.boostHealth : PALETTES.boostStamina
      );
      const bx = this._px(b.x);
      const by = this._px(b.y);
      const pulse = 5 + Math.round(Math.sin(this.animTime * 6 + b.bobPhase));
      ctx.fillStyle = isHealth ? 'rgba(255, 90, 120, 0.25)' : 'rgba(110, 255, 145, 0.26)';
      ctx.fillRect(bx - pulse, by - pulse, pulse * 2 + 1, pulse * 2 + 1);
      if (spr) {
        ctx.drawImage(spr, bx - 4, by - 4);
      }
    }
  }

  _drawStones(ctx, stones) {
    const spr = bakeSprite('stone', PALETTES.stone);
    if (!spr) return;
    for (const st of stones) {
      ctx.drawImage(spr, this._px(st.x) - 3, this._px(st.y) - 3);
    }
  }

  _drawEnemies(ctx, enemies) {
    const pteroFrames = ['ptero0', 'ptero1', 'ptero2', 'ptero1'];
    for (const e of enemies) {
      const ex = this._px(e.x);
      const ey = this._px(e.y);

      if (e.type === 'pterodactyl') {
        const idx = e.stunTimer > 0 ? 1 : Math.floor(e.wingPhase * 0.45) % 4;
        const spr = bakeSprite(pteroFrames[idx], PALETTES.ptero, e.dir < 0);
        if (spr) ctx.drawImage(spr, ex - 12, ey - 7);
      } else if (e.type === 'triceratops') {
        const frame = e.stunTimer > 0 ? 'tricera0' : (Math.floor(this.animTime * (e.agitated ? 10 : 5)) % 2 === 0 ? 'tricera0' : 'tricera1');
        const pal = e.agitated ? PALETTES.triceraAngry : PALETTES.triceraCalm;
        const spr = bakeSprite(frame, pal, e.dir < 0);
        if (spr) ctx.drawImage(spr, ex - 14, ey - 15);
        if (e.agitated && e.stunTimer <= 0) {
          drawPixelText(ctx, '!', ex, ey - 20, '#ff4d40', '#1e110a');
        }
      } else if (e.type === 'sneeze') {
        const name = e.isSneezing && e.stunTimer <= 0 ? 'sneezeBlast' : (e.isInhaling ? 'sneezeInhale' : 'sneezeIdle');
        const spr = bakeSprite(name, PALETTES.sneeze, e.dir < 0);
        if (spr) ctx.drawImage(spr, ex - 9, ey - 8);
        if (e.isSneezing && e.stunTimer <= 0) {
          const rw = this._px(e.range);
          for (let i = -1; i <= 1; i++) {
            const off = Math.round((this.animTime * 210 + (i + 1) * 30) % rw);
            const gx = e.dir > 0 ? ex + 10 + off : ex - 22 - off;
            ctx.fillStyle = '#e8fbff';
            ctx.fillRect(gx, ey + i * 7, 14, 2);
            ctx.fillStyle = 'rgba(200,242,255,0.65)';
            ctx.fillRect(gx + 3, ey + i * 7 + 2, 8, 1);
          }
        }
      }

      if (e.stunTimer > 0) {
        const sy = e.type === 'triceratops' ? ey - 19 : ey - 11;
        for (let i = 0; i < 3; i++) {
          const ang = this.animTime * 6 + (i * Math.PI * 2) / 3;
          const sx = ex + Math.round(Math.cos(ang) * 8);
          const ssy = sy + Math.round(Math.sin(ang) * 3);
          ctx.fillStyle = '#ffe14d';
          ctx.fillRect(sx - 1, ssy - 1, 2, 2);
        }
      }
    }
  }

  _drawPassengers(ctx, passengers, engine) {
    for (const p of passengers) {
      if (p.state === 'spawning' || p.state === 'delivered' || p.state === 'aboard') continue;

      const bob = p.state === 'swimming' ? Math.round(Math.sin(p.waterBob) * 1.5) : 0;
      const px = this._px(p.x);
      const py = this._px(p.y) + bob;

      const key = p.type === 'elder' ? 'passengerElder' : (p.type === 'heavy' ? 'passengerHeavy' : (p.type === 'kid' ? 'passengerKid' : 'passengerNormal'));
      const pal = PALETTES[key.replace('passenger', '').toLowerCase()] || PALETTES.normal;
      const frame = (p.state === 'waiting' || p.state === 'swimming' || p.state === 'hoisting') && Math.floor(this.animTime * (p.panic ? 8 : 4) + p.id) % 2 === 1 ? '1' : '0';
      const spr = bakeSprite(key + frame, pal, false);
      if (spr) {
        if (p.state === 'swimming') {
          ctx.drawImage(spr, 0, 0, 12, 10, px - 6, py - 9, 12, 10);
          ctx.fillStyle = '#e8ffff';
          ctx.fillRect(px - 6, py + 1, 12, 1);
        } else if (p.state === 'hoisting') {
          ctx.drawImage(spr, px - 6, py - 4);
        } else {
          ctx.drawImage(spr, px - 6, py - 16);
        }
      }

      if (p.state === 'swimming') {
        const ratio = Math.max(0, Math.min(1, p.drownTimer / 15));
        ctx.fillStyle = '#1e110a';
        ctx.fillRect(px - 9, py - 18, 18, 3);
        ctx.fillStyle = ratio > 0.4 ? '#ffbe3d' : '#ff4757';
        ctx.fillRect(px - 8, py - 17, Math.round(16 * ratio), 1);
      }

      if (p.shoutText && (p.shoutTimer > 0 || p.state === 'waiting' || p.state === 'swimming' || p.state === 'hoisting')) {
        const text = p.shoutText || `${engine.t('shoutPad')} ${p.toPad}!`;
        const tw = Math.max(14, measurePixelText(text) + 6);
        const bx = Math.max((tw >> 1) + 4, Math.min(PIX_W - (tw >> 1) - 4, px));
        const by = p.state === 'hoisting' ? py - 14 : py - 24;

        ctx.fillStyle = p.panic ? '#b02318' : '#3a2410';
        ctx.fillRect(bx - (tw >> 1) - 1, by - 5, tw + 2, 11);
        ctx.fillRect(px - 1, by + 6, 2, 2);
        ctx.fillStyle = p.panic ? '#ffe0d9' : '#fff8e7';
        ctx.fillRect(bx - (tw >> 1), by - 4, tw, 9);
        drawPixelText(ctx, text, bx, by, p.panic ? '#b02318' : '#3a2410');
      }
    }
  }

  _drawChoppers(ctx, choppers, platforms) {
    for (const heli of choppers) {
      if (!heli.alive) continue;
      const hx = this._px(heli.x);
      const hy = this._px(heli.y) + Math.round(heli.skidCompress * 1.5);

      // Rescue rope & hook
      if (heli.rescueRopeLen > 4) {
        const rLen = this._px(heli.rescueRopeLen);
        const ry0 = hy + this._px(HELI_H * 0.4);
        for (let ry = ry0; ry < hy + rLen; ry++) {
          ctx.fillStyle = ry % 2 === 0 ? '#f0c472' : '#7a471b';
          ctx.fillRect(hx, ry, 1, 1);
        }
        ctx.fillStyle = '#ffe585';
        ctx.fillRect(hx - 1, hy + rLen, 3, 2);
      }

      // Diegetic landing speed guide bar
      if (!heli.landed && heli.vy > 10) {
        const below = platforms.find(
          (pl) => heli.x >= pl.x - 10 && heli.x <= pl.x + pl.w + 10 && pl.y > heli.y && pl.y - heli.y < 140
        );
        if (below) {
          let barColor = '#2ecc71';
          if (heli.vy > HARD_LANDING_VY) barColor = '#e74c3c';
          else if (heli.vy > SAFE_LANDING_VY) barColor = '#f39c12';
          const gy = hy + this._px(HELI_H * 0.5) + 3;
          ctx.fillStyle = '#1e110a';
          ctx.fillRect(hx - 9, gy, 18, 3);
          ctx.fillStyle = barColor;
          ctx.fillRect(hx - 8, gy + 1, Math.round(16 * Math.min(1, heli.vy / (HARD_LANDING_VY + 40))), 1);
        }
      }

      if (heli.invulnTimer > 0 && Math.floor(heli.invulnTimer * 14) % 2 === 0) {
        ctx.globalAlpha = 0.45;
      }

      // 2-frame pedal chopper sprite (32x20)
      const frameName = Math.floor(heli.pedalPhase * 0.4) % 2 === 0 ? 'chopperFrame0' : 'chopperFrame1';
      const pal = heli.playerIndex === 0 ? PALETTES.chopper0 : PALETTES.chopper1;
      const spr = bakeSprite(frameName, pal, heli.facing < 0);
      if (spr) {
        ctx.drawImage(spr, hx - 16, hy - 10);
      }

      // Carried passenger seated behind pilot on open deck
      if (heli.passenger) {
        const pxOff = heli.facing > 0 ? -6 : 2;
        ctx.fillStyle = '#1e110a';
        ctx.fillRect(hx + pxOff - 1, hy - 5, 5, 6);
        ctx.fillStyle = heli.passenger.tunicColor;
        ctx.fillRect(hx + pxOff, hy - 2, 3, 3);
        ctx.fillStyle = '#ebbd94';
        ctx.fillRect(hx + pxOff, hy - 4, 3, 2);
      }

      // Carried stone slung below frame
      if (heli.carryingStone) {
        const stoneSpr = bakeSprite('stone', PALETTES.stone);
        if (stoneSpr) ctx.drawImage(stoneSpr, hx - 3, hy + 6);
      }

      // 3-frame pixel rotor blades
      const rPhase = Math.floor(heli.rotorAngle * 0.7) % 3;
      const rHalf = rPhase === 0 ? 16 : (rPhase === 1 ? 9 : 4);
      const ry = hy - 10;
      ctx.fillStyle = 'rgba(245, 225, 165, 0.38)';
      ctx.fillRect(hx - 16, ry, 32, 1);
      ctx.fillStyle = '#1e110a';
      ctx.fillRect(hx - rHalf - 1, ry - 1, rHalf * 2 + 2, 3);
      ctx.fillStyle = '#4f8f33';
      ctx.fillRect(hx - rHalf, ry, rHalf * 2, 1);
      ctx.fillStyle = '#9be364';
      ctx.fillRect(hx - Math.max(1, rHalf >> 1), ry, Math.max(2, rHalf), 1);

      ctx.globalAlpha = 1;
    }
  }

  _drawWater(ctx, waterY, biome, engine) {
    const wyBase = this._px(waterY);
    if (wyBase >= PIX_H) return;

    const topCol = biome.waterTop;
    const botCol = biome.waterBot;
    for (let x = 0; x < PIX_W; x += 2) {
      const wave = Math.round(Math.sin(x * 0.06 + this.animTime * 3.2) * 1.6 + Math.cos(x * 0.11 - this.animTime * 2.1) * 1.0);
      const sy = wyBase + wave;
      // Bright foam pixel crest
      ctx.fillStyle = biome.foam;
      ctx.fillRect(x, sy, 2, 1);
      // Translucent top band + Bayer dither into deep water
      ctx.fillStyle = topCol;
      ctx.fillRect(x, sy + 1, 2, 10);
      ctx.fillStyle = botCol;
      ctx.fillRect(x, sy + 11, 2, Math.max(0, PIX_H - (sy + 11)));
      if ((x & 2) === 0) {
        ctx.fillStyle = topCol;
        ctx.fillRect(x, sy + 11, 2, 2);
      }
      // Surface glints
      if (((x + Math.floor(this.animTime * 16)) % 22) === 0) {
        ctx.fillStyle = 'rgba(235, 255, 255, 0.55)';
        ctx.fillRect(x, sy + 4, 4, 1);
      }
    }

    // Rising pixel bubbles
    const depth = PIX_H - wyBase;
    if (depth > 12) {
      ctx.fillStyle = 'rgba(235, 255, 255, 0.45)';
      for (let i = 0; i < 8; i++) {
        const bx = (i * 63 + 22) % PIX_W;
        const by = PIX_H - Math.round((this.animTime * 19 + i * 16) % depth);
        ctx.fillRect(bx, by, 2, 2);
      }
    }

    if (engine.getFloodRatio() > 0.78 && engine.state === 'playing') {
      const pulse = 0.08 + Math.sin(this.animTime * 6) * 0.05;
      ctx.fillStyle = `rgba(255, 70, 50, ${pulse})`;
      ctx.fillRect(0, 0, PIX_W, 4);
    }
  }

  _drawParticles(ctx, particles, floatingTexts) {
    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      const sz = Math.max(1, Math.round(pt.size * 0.6));
      ctx.fillRect(this._px(pt.x), this._px(pt.y), sz, sz);
    }
    ctx.globalAlpha = 1;

    for (const ft of floatingTexts) {
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      drawPixelText(ctx, ft.text, this._px(ft.x), this._px(ft.y), ft.color, '#1e110a');
    }
    ctx.globalAlpha = 1;
  }

  _drawWeather(ctx, engine) {
    if (!engine.level.rain) return;
    ctx.fillStyle = 'rgba(215, 238, 255, 0.52)';
    const dx = Math.round(engine.level.windBase * 0.04);
    for (const drop of engine.rainDrops) {
      const rx = this._px(drop.x);
      const ry = this._px(drop.y);
      ctx.fillRect(rx, ry, 1, 3);
      ctx.fillRect(rx + Math.sign(dx), ry + 3, 1, 2);
    }
    if (engine.lightningAlpha > 0) {
      ctx.fillStyle = `rgba(245, 252, 255, ${engine.lightningAlpha})`;
      ctx.fillRect(0, 0, PIX_W, PIX_H);
    }
  }

  _drawFloodIndicator(ctx, engine) {
    if (engine.state !== 'playing') return;
    const x = PIX_W - 7;
    const top = this._px(engine.level.maxWaterY);
    const bot = this._px(engine.level.initialWaterY);
    const cur = this._px(engine.waterY);
    ctx.fillStyle = '#1e110a';
    ctx.fillRect(x - 1, top - 1, 5, bot - top + 2);
    ctx.fillStyle = '#38d9e8';
    ctx.fillRect(x, cur, 3, Math.max(0, bot - cur));
    ctx.fillStyle = '#ff6b6b';
    ctx.fillRect(x - 1, top - 1, 5, 2);
  }

  _drawMinimapAndPointers2D(ctx, engine) {
    if (engine.state !== 'playing') return;
    const worldW = engine.level.worldWidth || WORLD_W;
    const camX = engine.cameraX || 0;

    // 1. Left/right off-screen waypoint hints for wide expedition levels
    const waypoints = collectNavigationWaypoints(engine);
    for (const wp of waypoints) {
      const relX = wp.x - camX;
      if (relX >= 0 && relX <= WORLD_W) continue;
      const isRight = relX > WORLD_W;
      const ax = isRight ? PIX_W - 18 : 10;
      const ay = Math.max(24, Math.min(PIX_H - 36, this._px(wp.y)));
      const col = wp.kind === 'sos' ? '#ff473a' : wp.kind === 'destination' ? '#ffe066' : '#55f07c';
      ctx.fillStyle = '#1e110a';
      ctx.fillRect(ax - 1, ay - 4, 9, 9);
      ctx.fillStyle = col;
      ctx.fillRect(ax, ay - 3, 7, 7);
      drawPixelText(ctx, isRight ? '>' : '<', ax + 2, ay - 2, '#1e110a', col);
    }

    // 2. Compact 2D pixel minimap in top-right
    const mw = 78;
    const mh = 34;
    const mx = PIX_W - mw - 14;
    const my = 26;
    const sx = mw / worldW;
    const sy = mh / 600;

    ctx.fillStyle = 'rgba(20, 14, 9, 0.78)';
    ctx.fillRect(mx, my, mw, mh);
    ctx.strokeStyle = '#d49546';
    ctx.lineWidth = 1;
    ctx.strokeRect(mx + 0.5, my + 0.5, mw - 1, mh - 1);

    // Water band
    const wy = Math.max(my, Math.min(my + mh, my + Math.round(engine.waterY * sy)));
    if (wy < my + mh) {
      ctx.fillStyle = 'rgba(42, 186, 204, 0.48)';
      ctx.fillRect(mx + 1, wy, mw - 2, my + mh - wy - 1);
    }

    // Platforms
    const targetPads = new Set();
    for (const h of engine.choppers) {
      if (h.alive && h.passenger) targetPads.add(h.passenger.toPad);
    }
    for (const p of engine.level.platforms) {
      const px = mx + Math.round(p.x * sx);
      const py = my + Math.round(p.y * sy);
      const pw = Math.max(3, Math.round(p.w * sx));
      ctx.fillStyle = targetPads.has(p.padId) ? '#ffe066' : '#62b846';
      ctx.fillRect(px, py, pw, 2);
    }

    // Visible viewport frame if wide world
    if (worldW > WORLD_W) {
      const vx = mx + Math.round(camX * sx);
      const vw = Math.max(4, Math.round(WORLD_W * sx));
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.strokeRect(vx + 0.5, my + 1.5, vw - 1, mh - 3);
    }

    // Passengers
    for (const ps of engine.passengers) {
      if (ps.state !== 'waiting' && ps.state !== 'entering' && ps.state !== 'swimming') continue;
      ctx.fillStyle = ps.state === 'swimming' || ps.panic ? '#ff4d3b' : '#55f07c';
      ctx.fillRect(mx + Math.round(ps.x * sx) - 1, my + Math.round(ps.y * sy) - 2, 2, 2);
    }

    // Choppers
    for (const h of engine.choppers) {
      if (!h.alive) continue;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(mx + Math.round(h.x * sx) - 2, my + Math.round(h.y * sy) - 2, 4, 4);
      ctx.fillStyle = h.playerIndex === 0 ? '#ffae2b' : '#34d4ff';
      ctx.fillRect(mx + Math.round(h.x * sx) - 1, my + Math.round(h.y * sy) - 1, 2, 2);
    }
  }
}
