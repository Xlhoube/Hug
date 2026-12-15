import {
  WORLD_W,
  WORLD_H,
  SAFE_LANDING_VY,
  HARD_LANDING_VY,
  SIDE_DAMAGE_VX,
  MAX_HULL,
  MAX_STAMINA,
  FRUIT_STAMINA_GAIN,
  BOOST_STAMINA_GAIN,
  BOOST_TURBO_DURATION,
  BOOST_HEALTH_GAIN,
  HELI_W,
  HELI_H,
  I18N
} from './constants.js';
import { LEVELS } from './levels.js';
import {
  Helicopter,
  Passenger,
  Stone,
  Fruit,
  Boost,
  Enemy,
  Geyser,
  Particle,
  FloatingText
} from './entities.js';

const STORAGE_KEY = 'ugh_remake_save_v1';

function getSafeStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export class GameEngine {
  constructor(options = {}) {
    this.audio = options.audio || null;
    this.storage = options.storage !== undefined ? options.storage : getSafeStorage();
    this.lang = options.lang || 'pt';
    this.onStateChange = options.onStateChange || null;

    this.state = 'title'; // 'title' | 'playing' | 'paused' | 'level_complete' | 'game_over' | 'campaign_victory'
    this.playersCount = 1;
    this.currentLevelIndex = 0;

    this.score = 0;
    this.levelScore = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.gameOverReason = '';

    this.progress = this._loadProgress();

    // Level runtime state
    this.level = LEVELS[0];
    this.levelTime = 0;
    this.cameraX = 0;
    this.waterY = 560;
    this.choppers = [];
    this.passengers = [];
    this.stones = [];
    this.fruits = [];
    this.boosts = [];
    this._boostSpawnTimer = 14;
    this.trees = [];
    this.stonePiles = [];
    this.enemies = [];
    this.geysers = [];
    this.particles = [];
    this.floatingTexts = [];
    this.rainDrops = [];
    this.lightningAlpha = 0;
    this.lightningTimer = 4;

    this.lastStats = {
      rescuesScore: 0,
      timeBonus: 0,
      hullBonus: 0,
      totalLevelScore: 0,
      stars: 3,
      nextPassword: ''
    };

    this.startDemo();
  }

  _loadProgress() {
    const fallback = {
      unlockedLevel: 1,
      highScore: 0,
      stars: {},
      bestScores: {}
    };
    if (!this.storage) return fallback;
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        unlockedLevel: Math.max(1, Math.min(LEVELS.length, Number(parsed.unlockedLevel) || 1)),
        highScore: Number(parsed.highScore) || 0,
        stars: parsed.stars && typeof parsed.stars === 'object' ? parsed.stars : {},
        bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {}
      };
    } catch {
      return fallback;
    }
  }

  _saveProgress() {
    if (!this.storage) return;
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    } catch {
      // ignore storage quota errors
    }
  }

  unlockLevel(levelId) {
    if (levelId > this.progress.unlockedLevel) {
      this.progress.unlockedLevel = Math.min(LEVELS.length, levelId);
      this._saveProgress();
    }
  }

  t(key) {
    const dict = I18N[this.lang] || I18N.pt;
    return dict[key] || key;
  }

  setLang(lang) {
    this.lang = lang === 'en' ? 'en' : 'pt';
    this._emitState();
  }

  _emitState() {
    if (this.onStateChange) {
      this.onStateChange(this.state);
    }
  }

  _setState(nextState) {
    this.state = nextState;
    if (nextState !== 'playing') {
      this.audio?.stopRotor();
    }
    this._emitState();
  }

  startDemo() {
    this._setupLevel(0, 1, true);
    this._setState('title');
    this.audio?.setTension(0);
    this.audio?.playMusic('title');
  }

  startGame(levelId = 1, playersCount = 1) {
    const idx = Math.max(0, Math.min(LEVELS.length - 1, levelId - 1));
    this.playersCount = playersCount === 2 ? 2 : 1;
    if (idx === 0) {
      this.score = 0;
    }
    this._setupLevel(idx, this.playersCount, false);
    this._setState('playing');
    this.audio?.setTension(0);
    this.audio?.playMusic('game');
  }

  restartLevel() {
    this._setupLevel(this.currentLevelIndex, this.playersCount, false);
    this._setState('playing');
    this.audio?.setTension(0);
    this.audio?.playMusic('game');
  }

  nextLevel() {
    if (this.currentLevelIndex + 1 < LEVELS.length) {
      this._setupLevel(this.currentLevelIndex + 1, this.playersCount, false);
      this._setState('playing');
      this.audio?.setTension(0);
      this.audio?.playMusic('game');
    } else {
      this._setState('campaign_victory');
    }
  }

  togglePause() {
    if (this.state === 'playing') {
      this._setState('paused');
    } else if (this.state === 'paused') {
      this._setState('playing');
    }
  }

  _setupLevel(levelIndex, playersCount, isDemo) {
    this.currentLevelIndex = levelIndex;
    this.level = LEVELS[levelIndex];
    this.levelTime = 0;
    this.levelScore = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.gameOverReason = '';

    this.waterY = this.level.initialWaterY;
    this.particles = [];
    this.floatingTexts = [];
    this.stones = [];
    this.fruits = [];
    this.boosts = (this.level.boosts || []).map((b) => new Boost(b.x, b.y, b.type, true));
    this._boostSpawnTimer = 14;

    this.trees = (this.level.trees || []).map((tr) => ({
      x: tr.x,
      y: tr.y,
      fruits: tr.fruits ?? 3,
      maxFruits: tr.fruits ?? 3,
      shakeTimer: 0,
      regrowTimer: 0
    }));

    this.stonePiles = (this.level.stonePiles || []).map((sp) => ({ x: sp.x, y: sp.y }));
    this.enemies = (this.level.enemies || []).map((ec) => new Enemy(ec));
    this.geysers = (this.level.geysers || []).map((gc) => new Geyser(gc));

    this.choppers = [new Helicopter(0, this.level.spawnP1.x, this.level.spawnP1.y)];
    if (!isDemo && playersCount === 2) {
      this.choppers.push(new Helicopter(1, this.level.spawnP2.x, this.level.spawnP2.y));
    }

    this.passengers = (this.level.passengers || []).map(
      (ps, idx) => new Passenger(idx + 1, ps, this.level.platforms)
    );

    this.rainDrops = [];
    if (this.level.rain) {
      for (let i = 0; i < 85; i++) {
        this.rainDrops.push({
          x: Math.random() * WORLD_W,
          y: Math.random() * WORLD_H,
          speed: 380 + Math.random() * 160,
          len: 10 + Math.random() * 10
        });
      }
    }
    this.lightningAlpha = 0;
    this.lightningTimer = 3.5;
  }

  getDeliveredCount() {
    return this.passengers.filter((p) => p.state === 'delivered').length;
  }

  getFloodRatio() {
    const span = Math.max(1, this.level.initialWaterY - this.level.maxWaterY);
    return Math.max(0, Math.min(1, (this.level.initialWaterY - this.waterY) / span));
  }

  update(dt, inputs = {}) {
    const clampedDt = Math.min(0.05, Math.max(0.001, dt));

    if (this.state === 'title') {
      this._updateDemo(clampedDt);
      return;
    }

    if (this.state !== 'playing') {
      this.audio?.stopRotor();
      return;
    }

    this.levelTime += clampedDt;
    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - clampedDt);
      if (this.comboTimer === 0) this.combo = 1;
    }

    // Rising floodwater
    if (this.waterY > this.level.maxWaterY) {
      this.waterY = Math.max(
        this.level.maxWaterY,
        this.waterY - this.level.waterRiseSpeed * clampedDt
      );
    }
    this.audio?.setTension(this.getFloodRatio());

    // Rain & thunder
    if (this.level.rain) {
      for (const drop of this.rainDrops) {
        drop.x += (this.level.windBase * 1.4) * clampedDt;
        drop.y += drop.speed * clampedDt;
        if (drop.y > this.waterY) {
          drop.y = -10;
          drop.x = Math.random() * WORLD_W;
        }
        if (drop.x > WORLD_W) drop.x -= WORLD_W;
        if (drop.x < 0) drop.x += WORLD_W;
      }
      this.lightningTimer -= clampedDt;
      if (this.lightningTimer <= 0) {
        this.lightningAlpha = 0.65;
        this.lightningTimer = 6 + Math.random() * 7;
        this.audio?.playThunder();
      }
      if (this.lightningAlpha > 0) {
        this.lightningAlpha = Math.max(0, this.lightningAlpha - clampedDt * 2.2);
      }
    }

    // Geysers
    for (const g of this.geysers) {
      g.update(this.levelTime);
    }

    // Trees shake / fruit regrow
    for (const tr of this.trees) {
      if (tr.shakeTimer > 0) tr.shakeTimer = Math.max(0, tr.shakeTimer - clampedDt);
      if (tr.fruits < tr.maxFruits) {
        tr.regrowTimer += clampedDt;
        if (tr.regrowTimer >= 14) {
          tr.fruits += 1;
          tr.regrowTimer = 0;
        }
      }
    }

    // Enemies
    this._updateEnemies(clampedDt);

    // Choppers
    const p1Input = inputs.p1 || {};
    const p2Input = inputs.p2 || {};
    let maxRpm = 0;
    let anyPedaling = false;
    let anyFlying = false;

    for (const heli of this.choppers) {
      if (!heli.alive) continue;
      const ctrl = heli.playerIndex === 0 ? p1Input : p2Input;
      this._updateChopper(heli, clampedDt, ctrl);
      if (!heli.landed) anyFlying = true;
      if (heli.isPedaling) anyPedaling = true;
      if (heli.rotorRpm > maxRpm) maxRpm = heli.rotorRpm;
    }

    this.audio?.updateRotor(maxRpm, anyPedaling, anyFlying || anyPedaling);

    // Stones, Fruits, Boosts, Passengers, Particles
    this._updateStones(clampedDt);
    this._updateFruits(clampedDt);
    this._updateBoosts(clampedDt);
    this._updatePassengers(clampedDt);
    this._updateParticles(clampedDt);

    // Check win / loss
    if (this.passengers.length > 0 && this.getDeliveredCount() === this.passengers.length) {
      this._completeLevel();
      return;
    }

    const aliveChoppers = this.choppers.filter((c) => c.alive);
    if (aliveChoppers.length === 0) {
      this._triggerGameOver(this.gameOverReason || 'reasonCrash');
    }
  }

  _updateDemo(dt) {
    this.levelTime += dt;
    const heli = this.choppers[0];
    if (heli) {
      const targetX = WORLD_W * 0.5 + Math.sin(this.levelTime * 0.55) * 260;
      const targetY = 230 + Math.cos(this.levelTime * 0.85) * 55;
      const dx = targetX - heli.x;
      const dy = targetY - heli.y;
      heli.vx += (dx * 1.4 - heli.vx) * dt * 2.2;
      heli.vy += (dy * 1.6 - heli.vy) * dt * 2.5;
      heli.x += heli.vx * dt;
      heli.y += heli.vy * dt;
      heli.facing = heli.vx >= 0 ? 1 : -1;
      heli.tilt = Math.max(-0.22, Math.min(0.22, heli.vx / 420));
      heli.rotorRpm = 0.85;
      heli.rotorAngle += 24 * dt;
      heli.pedalPhase += 12 * dt;
      heli.isPedaling = true;
    }
    this.audio?.stopRotor();
  }

  _computeWindAt(x, y) {
    let wind = this.level.windBase ? this.level.windBase + Math.sin(this.levelTime * 0.8) * 14 : 0;
    for (const enemy of this.enemies) {
      if (enemy.type === 'sneeze' && enemy.isSneezing && enemy.stunTimer <= 0) {
        const inY = Math.abs(y - enemy.y) < 55;
        const dx = (x - enemy.x) * enemy.dir;
        if (inY && dx >= 0 && dx <= enemy.range) {
          wind += enemy.dir * 320;
        }
      }
    }
    return wind;
  }

  _updateChopper(heli, dt, input) {
    const wind = this._computeWindAt(heli.x, heli.y);

    // Geyser updrafts
    if (!heli.landed) {
      for (const g of this.geysers) {
        if (g.active && Math.abs(heli.x - g.x) < g.width * 0.55) {
          if (heli.y <= g.y && heli.y >= g.y - g.height) {
            heli.vy -= g.strength * g.power * dt;
            if (Math.random() < 0.28) {
              this.particles.push(
                new Particle(
                  heli.x + (Math.random() - 0.5) * 26,
                  heli.y + 16,
                  (Math.random() - 0.5) * 30,
                  -90 - Math.random() * 80,
                  'rgba(240, 250, 255, 0.75)',
                  4 + Math.random() * 4,
                  0.45,
                  -30
                )
              );
            }
          }
        }
      }
    }

    // Sweat drop visual when low stamina / emerald sparkles during stamina boost
    if (heli.staminaBoostTimer > 0 && Math.random() < 0.35) {
      this.particles.push(
        new Particle(
          heli.x + (Math.random() - 0.5) * 26,
          heli.y + 6,
          -heli.vx * 0.25 + (Math.random() - 0.5) * 30,
          18 + Math.random() * 25,
          Math.random() < 0.5 ? '#7dff9c' : '#ffe478',
          3.2,
          0.36,
          -20
        )
      );
    } else if (heli.stamina < 25 && heli.isPedaling) {
      heli.sweatTimer += dt;
      if (heli.sweatTimer > 0.25) {
        heli.sweatTimer = 0;
        this.particles.push(
          new Particle(heli.x + heli.facing * 8, heli.y - 8, heli.facing * 35, -35, '#89d4ff', 3, 0.45, 250)
        );
      }
    }

    const prevY = heli.y;
    const prevX = heli.x;
    heli.updatePhysics(dt, input, wind);

    // Screen / Expedition world boundaries
    const worldW = this.level.worldWidth || WORLD_W;
    const halfW = HELI_W * 0.5;
    const halfH = HELI_H * 0.5;
    if (heli.x < halfW + 4) {
      heli.x = halfW + 4;
      heli.vx = Math.abs(heli.vx) * 0.35;
    } else if (heli.x > worldW - halfW - 4) {
      heli.x = worldW - halfW - 4;
      heli.vx = -Math.abs(heli.vx) * 0.35;
    }
    if (heli.playerIndex === 0) {
      if (worldW > WORLD_W) {
        const targetCamX = Math.max(0, Math.min(worldW - WORLD_W, heli.x - WORLD_W * 0.42));
        this.cameraX += (targetCamX - this.cameraX) * Math.min(1, dt * 6);
      } else {
        this.cameraX = 0;
      }
    }
    if (heli.y < halfH + 8) {
      heli.y = halfH + 8;
      if (heli.vy < -160 && heli.invulnTimer === 0) {
        this._damageChopper(heli, 1, 'reasonCrash');
      }
      heli.vy = Math.max(25, Math.abs(heli.vy) * 0.35);
    }

    // Action button: Pick up stone or drop stone
    if (input.action && heli.actionCooldown === 0) {
      if (heli.carryingStone) {
        const stone = new Stone(
          heli.x,
          heli.y + 16,
          heli.vx * 0.65 + heli.facing * 75,
          Math.max(30, heli.vy * 0.3 + 45),
          heli.playerIndex
        );
        this.stones.push(stone);
        heli.carryingStone = false;
        heli.actionCooldown = 0.35;
        this.audio?.playStoneDrop();
      } else {
        for (const pile of this.stonePiles) {
          if (Math.abs(heli.x - pile.x) < 46 && Math.abs(heli.y + halfH - pile.y) < 38) {
            heli.carryingStone = true;
            heli.actionCooldown = 0.35;
            this.audio?.playStonePickup();
            this.floatingTexts.push(new FloatingText(heli.x, heli.y - 26, this.t('shoutStone'), '#f3d285'));
            break;
          }
        }
      }
    }

    // Collide with platforms & obstacles
    const colliders = [
      ...this.level.platforms.map((p) => ({ ...p, isPad: true })),
      ...(this.level.obstacles || []).map((o) => ({ ...o, isPad: false, padId: null }))
    ];

    for (const box of colliders) {
      // Skip submerged landing pad collision except solid rock below water? Still keep rock collision,
      // unless water has submerged the top deck so choppers dip into water instead of parking underwater!
      const isSubmergedPad = box.isPad && box.y >= this.waterY - 4;
      this._resolveBoxCollision(heli, prevX, prevY, box, isSubmergedPad);
    }

    // Water surface collision & splash grace
    const heliBottom = heli.y + halfH;
    if (heliBottom >= this.waterY) {
      heli.landed = false;
      heli.landedPadId = null;
      if (!heli._inWater) {
        heli._inWater = true;
        this.audio?.playSplash(false);
        this._spawnSplash(heli.x, this.waterY, 10);
      }
      heli.waterDipTimer += dt;
      // Slight surface buoyancy resistance so quick accidental dips are recoverable
      heli.vx *= Math.pow(0.2, dt);
      heli.vy -= 130 * dt;
      if (heli.waterDipTimer > 0.72) {
        heli.hull = 0;
        heli.alive = false;
        this.gameOverReason = 'reasonDrown';
        this.audio?.playSplash(true);
        this._spawnSplash(heli.x, this.waterY, 22);
      }
    } else {
      heli._inWater = false;
      heli.waterDipTimer = Math.max(0, heli.waterDipTimer - dt * 2.5);
    }

    // Enemy collisions (tight visual-core elliptical hitboxes)
    if (heli.invulnTimer <= 0 && heli.alive) {
      for (const enemy of this.enemies) {
        if (enemy.stunTimer > 0) continue;
        if (enemy.type === 'pterodactyl') {
          const pdx = (heli.x - (enemy.x + enemy.dir * 4)) / 24;
          const pdy = (heli.y - enemy.y) / 16;
          if (pdx * pdx + pdy * pdy < 1.0) {
            this._damageChopper(heli, 1, 'reasonCrash');
            heli.vx = (heli.x < enemy.x ? -1 : 1) * 145;
            heli.vy = -105;
            break;
          }
        } else if (enemy.type === 'triceratops') {
          const tdx = (heli.x - (enemy.x + enemy.dir * 3)) / 24;
          const tdy = ((heli.y + 3) - (enemy.y - 12)) / 18;
          if (tdx * tdx + tdy * tdy < 1.0) {
            this._damageChopper(heli, 1, 'reasonCrash');
            heli.vx = (heli.x < enemy.x ? -1 : 1) * 155;
            heli.vy = -135;
            heli.landed = false;
            heli.landedPadId = null;
            break;
          }
        }
      }
    }
  }

  _resolveBoxCollision(heli, prevX, prevY, box, isSubmergedPad) {
    const halfW = HELI_W * 0.5;
    const halfH = HELI_H * 0.5;

    const left = heli.x - halfW;
    const right = heli.x + halfW;
    const top = heli.y - halfH;
    const bottom = heli.y + halfH;

    if (right <= box.x || left >= box.x + box.w || bottom <= box.y || top >= box.y + box.h) {
      return;
    }

    const prevBottom = prevY + halfH;
    const prevTop = prevY - halfH;

    // Landed on top
    if (prevBottom <= box.y + 10 && heli.vy >= 0 && !isSubmergedPad) {
      const impactVy = heli.vy;
      heli.y = box.y - halfH;

      // Check anti-squash: knocking a waiting passenger into the water instead of instant game over
      for (const p of this.passengers) {
        if (p.state === 'waiting' && p.fromPad === box.padId && Math.abs(heli.x - p.x) < 22) {
          p.state = 'swimming';
          p.y = Math.min(this.waterY, box.y + 24);
          p.x = heli.x < box.x + box.w / 2 ? box.x - 18 : box.x + box.w + 18;
          p.drownTimer = 15.0;
          p.shoutText = this.t('shoutWater');
          p.shoutTimer = 3.0;
          this.audio?.playSplash(false);
          this._spawnSplash(p.x, this.waterY, 10);
        }
      }

      if (impactVy > HARD_LANDING_VY) {
        heli.vy = -90;
        heli.skidCompress = 1;
        this._damageChopper(heli, 2, 'reasonCrash');
      } else if (impactVy > SAFE_LANDING_VY) {
        heli.vy = -55;
        heli.skidCompress = 1;
        this._damageChopper(heli, 1, 'reasonCrash');
      } else {
        if (!heli.landed && impactVy > 30) {
          this.audio?.playSoftLand();
          this._spawnDust(heli.x, box.y, 5);
        }
        heli.vy = 0;
        heli.vx = 0;
        heli.landed = true;
        heli.landedPadId = box.padId;
        heli.skidCompress = Math.max(heli.skidCompress, Math.min(1, impactVy / SAFE_LANDING_VY));
      }
      return;
    }

    // Rotor hit underside
    if (prevTop >= box.y + box.h - 10 && heli.vy <= 0) {
      heli.y = box.y + box.h + halfH + 1;
      heli.vy = Math.max(65, Math.abs(heli.vy) * 0.45);
      if (heli.invulnTimer <= 0) {
        this._damageChopper(heli, 1, 'reasonCrash');
      }
      return;
    }

    // Side bump
    if (prevX < box.x + box.w * 0.5) {
      heli.x = box.x - halfW - 1;
    } else {
      heli.x = box.x + box.w + halfW + 1;
    }
    if (Math.abs(heli.vx) > SIDE_DAMAGE_VX && heli.invulnTimer <= 0) {
      this._damageChopper(heli, 1, 'reasonCrash');
    }
    heli.vx = -heli.vx * 0.45;
  }

  _damageChopper(heli, amount, reasonKey) {
    if (!heli.alive || heli.invulnTimer > 0) return;
    heli.hull = Math.max(0, heli.hull - amount);
    heli.invulnTimer = 1.25;
    this.combo = 1;
    this._spawnSplinters(heli.x, heli.y, amount > 1 ? 14 : 8);
    if (heli.hull <= 0) {
      heli.alive = false;
      this.gameOverReason = reasonKey || 'reasonCrash';
      this.audio?.playCrash();
    } else {
      this.audio?.playHardHit();
    }
  }

  _updateEnemies(dt) {
    for (const enemy of this.enemies) {
      if (enemy.stunTimer > 0) {
        enemy.stunTimer = Math.max(0, enemy.stunTimer - dt);
        enemy.isSneezing = false;
        enemy.isInhaling = false;
        continue;
      }

      if (enemy.type === 'pterodactyl') {
        enemy.phase += dt * 3.2;
        enemy.wingPhase += dt * 11;
        enemy.x += enemy.dir * enemy.speed * dt;
        if (enemy.x <= enemy.minX) {
          enemy.x = enemy.minX;
          enemy.dir = 1;
          if (Math.random() < 0.35) this.audio?.playPteroScreech();
        } else if (enemy.x >= enemy.maxX) {
          enemy.x = enemy.maxX;
          enemy.dir = -1;
          if (Math.random() < 0.35) this.audio?.playPteroScreech();
        }
        enemy.y = enemy.baseY + Math.sin(enemy.phase) * enemy.amp;
      } else if (enemy.type === 'triceratops') {
        // Check if any chopper landed on this triceratops's platform
        const target = this.choppers.find(
          (c) => c.alive && c.landed && c.landedPadId === enemy.padId
        );
        if (target) {
          if (!enemy.agitated) {
            enemy.agitated = true;
            this.audio?.playTriceraCharge();
          }
          enemy.dir = target.x >= enemy.x ? 1 : -1;
          enemy.x += enemy.dir * enemy.speed * 2.05 * dt;
        } else {
          enemy.agitated = false;
          enemy.x += enemy.dir * enemy.speed * dt;
          if (enemy.x <= enemy.minX) {
            enemy.x = enemy.minX;
            enemy.dir = 1;
          } else if (enemy.x >= enemy.maxX) {
            enemy.x = enemy.maxX;
            enemy.dir = -1;
          }
        }
        enemy.x = Math.max(enemy.minX, Math.min(enemy.maxX, enemy.x));
      } else if (enemy.type === 'sneeze') {
        enemy.sneezeTimer = (enemy.sneezeTimer + dt) % enemy.cycle;
        const inhaleStart = enemy.cycle - 2.4;
        const sneezeStart = enemy.cycle - 1.3;
        const wasSneezing = enemy.isSneezing;
        enemy.isInhaling = enemy.sneezeTimer >= inhaleStart && enemy.sneezeTimer < sneezeStart;
        enemy.isSneezing = enemy.sneezeTimer >= sneezeStart;
        if (enemy.isSneezing && !wasSneezing) {
          this.audio?.playDinoSneeze();
        }
      }
    }
  }

  _updateStones(dt) {
    for (const stone of this.stones) {
      if (!stone.active) continue;
      stone.update(dt);

      // Hit trees -> drop fruit
      for (const tr of this.trees) {
        const canopyX = tr.x;
        const canopyY = tr.y - 48;
        if (Math.hypot(stone.x - canopyX, stone.y - canopyY) < 34) {
          stone.active = false;
          tr.shakeTimer = 0.55;
          this.audio?.playTreeHit();
          this._spawnLeaves(canopyX, canopyY, 8);
          if (tr.fruits > 0) {
            tr.fruits -= 1;
            this.fruits.push(new Fruit(canopyX + (Math.random() - 0.5) * 24, canopyY + 14));
          }
          break;
        }
      }
      if (!stone.active) continue;

      // Hit enemies -> stun
      for (const enemy of this.enemies) {
        if (enemy.type === 'sneeze') {
          if (Math.hypot(stone.x - enemy.x, stone.y - enemy.y) < 36 && enemy.stunTimer <= 0) {
            enemy.stunTimer = 6.5;
            stone.active = false;
            this.score += 250;
            this.levelScore += 250;
            this.audio?.playDinoBonk();
            this.floatingTexts.push(new FloatingText(enemy.x, enemy.y - 34, 'BONK! +250', '#ffe57f'));
            this._maybeDropHealthBoost(enemy.x, Math.max(115, enemy.y - 24));
            break;
          }
        } else {
          const ey = enemy.type === 'triceratops' ? enemy.y - 16 : enemy.y;
          if (Math.hypot(stone.x - enemy.x, stone.y - ey) < 34 && enemy.stunTimer <= 0) {
            enemy.stunTimer = 6.0;
            enemy.agitated = false;
            stone.active = false;
            this.score += 250;
            this.levelScore += 250;
            this.audio?.playDinoBonk();
            this.floatingTexts.push(new FloatingText(enemy.x, ey - 28, 'BONK! +250', '#ffe57f'));
            this._maybeDropHealthBoost(enemy.x, Math.max(115, ey - 24));
            break;
          }
        }
      }
      if (!stone.active) continue;

      // Hit platforms or obstacles
      const stoneTargets = [...this.level.platforms, ...(this.level.obstacles || [])];
      for (const plat of stoneTargets) {
        if (stone.x > plat.x && stone.x < plat.x + plat.w && stone.y + stone.r >= plat.y && stone.y < plat.y + plat.h) {
          stone.active = false;
          this._spawnDust(stone.x, plat.y, 4);
          break;
        }
      }
      if (!stone.active) continue;

      // Splash into water
      if (stone.y >= this.waterY) {
        stone.active = false;
        this.audio?.playSplash(false);
        this._spawnSplash(stone.x, this.waterY, 7);
      }
    }
    this.stones = this.stones.filter((s) => s.active && s.y < WORLD_H + 30);
  }

  _updateFruits(dt) {
    for (const f of this.fruits) {
      if (!f.active) continue;
      f.life -= dt;
      f.bob += dt * 4;
      if (f.life <= 0) {
        f.active = false;
        continue;
      }

      if (!f.landed) {
        f.vy += 290 * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;

        for (const plat of this.level.platforms) {
          if (
            plat.y < this.waterY &&
            f.x >= plat.x &&
            f.x <= plat.x + plat.w &&
            f.y + f.r >= plat.y &&
            f.y - f.r <= plat.y + 12 &&
            f.vy > 0
          ) {
            f.y = plat.y - f.r;
            f.vy = -f.vy * 0.35;
            f.vx *= 0.5;
            if (Math.abs(f.vy) < 35) {
              f.vy = 0;
              f.vx = 0;
              f.landed = true;
            }
          }
        }
        if (f.y >= this.waterY - 4) {
          f.y = this.waterY - 4;
          f.vy = 0;
          f.vx *= 0.85;
        }
      } else if (f.y >= this.waterY - 4) {
        f.y = this.waterY - 4;
      }

      // Collect by any helicopter
      for (const heli of this.choppers) {
        if (!heli.alive) continue;
        if (Math.hypot(heli.x - f.x, heli.y - f.y) < 32) {
          f.active = false;
          heli.stamina = Math.min(MAX_STAMINA, heli.stamina + FRUIT_STAMINA_GAIN);
          this.score += 100;
          this.levelScore += 100;
          this.audio?.playFruitEat();
          this.floatingTexts.push(new FloatingText(heli.x, heli.y - 28, '+FÔLEGO +100', '#a8ff78'));
          break;
        }
      }
    }
    this.fruits = this.fruits.filter((f) => f.active);
  }

  _maybeDropHealthBoost(x, y) {
    const needsHull = this.choppers.some((c) => c.alive && c.hull < MAX_HULL);
    if (!needsHull) return;
    const activeHealth = this.boosts.filter((b) => b.active && b.type === 'health').length;
    if (activeHealth >= 2) return;
    this.boosts.push(new Boost(x, y, 'health', false));
  }

  _updateBoosts(dt) {
    this._boostSpawnTimer -= dt;
    if (this._boostSpawnTimer <= 0) {
      this._boostSpawnTimer = 16;
      const activeCount = this.boosts.filter((b) => b.active).length;
      if (activeCount < 3) {
        const needsHull = this.choppers.some((c) => c.alive && c.hull < MAX_HULL);
        const type = needsHull && Math.random() < 0.6 ? 'health' : 'stamina';
        const worldW = this.level.worldWidth || WORLD_W;
        const focus = this.choppers.find((c) => c.alive)?.x ?? worldW * 0.5;
        const minX = Math.max(95, focus - 280);
        const maxX = Math.min(worldW - 95, focus + 280);
        const bx = minX + Math.random() * Math.max(20, maxX - minX);
        const maxSafeY = Math.max(135, this.waterY - 120);
        const by = Math.max(120, Math.min(maxSafeY, 190 + Math.random() * 140));
        this.boosts.push(new Boost(bx, by, type, false));
      }
    }

    for (const b of this.boosts) {
      if (!b.active) continue;
      if (!b.permanent) {
        b.life -= dt;
        if (b.life <= 0) {
          b.active = false;
          continue;
        }
      }
      b.baseY = Math.min(b.baseY, this.waterY - 26);
      b.y = b.baseY + Math.sin(this.levelTime * 3.4 + b.bobPhase) * 7;

      for (const heli of this.choppers) {
        if (!heli.alive) continue;
        if (Math.hypot(heli.x - b.x, heli.y - b.y) < 34) {
          b.active = false;
          if (b.type === 'health') {
            if (heli.hull < MAX_HULL) {
              heli.hull = Math.min(MAX_HULL, heli.hull + BOOST_HEALTH_GAIN);
              this.score += 150;
              this.levelScore += 150;
              this.floatingTexts.push(new FloatingText(heli.x, heli.y - 30, this.t('boostHealth'), '#ff6b81'));
            } else {
              this.score += 250;
              this.levelScore += 250;
              this.floatingTexts.push(new FloatingText(heli.x, heli.y - 30, this.t('boostHealthFull'), '#ff99aa'));
            }
            this.audio?.playBoostHealth();
            for (let i = 0; i < 10; i++) {
              this.particles.push(
                new Particle(b.x, b.y, (Math.random() - 0.5) * 140, (Math.random() - 0.5) * 140, '#ff6b81', 4, 0.5, 40)
              );
            }
          } else {
            heli.stamina = Math.min(MAX_STAMINA, heli.stamina + BOOST_STAMINA_GAIN);
            heli.staminaBoostTimer = Math.max(heli.staminaBoostTimer, BOOST_TURBO_DURATION);
            this.score += 150;
            this.levelScore += 150;
            this.audio?.playBoostStamina();
            this.floatingTexts.push(new FloatingText(heli.x, heli.y - 30, this.t('boostStamina'), '#7dff9c'));
            for (let i = 0; i < 10; i++) {
              this.particles.push(
                new Particle(b.x, b.y, (Math.random() - 0.5) * 140, (Math.random() - 0.5) * 140, '#7dff9c', 4, 0.5, 40)
              );
            }
          }
          break;
        }
      }
    }
    this.boosts = this.boosts.filter((b) => b.active);
  }

  _updatePassengers(dt) {
    // Identify highest dry pad for emergency evacuation if a requested pad goes underwater
    const dryPads = this.level.platforms.filter((p) => p.y < this.waterY - 6);
    const highestDryPad = dryPads.length
      ? dryPads.reduce((best, p) => (p.y < best.y ? p : best), dryPads[0])
      : null;

    for (const p of this.passengers) {
      p.bobPhase += dt * 5;
      if (p.shoutTimer > 0) p.shoutTimer = Math.max(0, p.shoutTimer - dt);

      if (p.state === 'spawning') {
        p.spawnTimer -= dt;
        if (p.spawnTimer <= 0) {
          p.state = 'waiting';
          p.shoutText = `${this.t('shoutPad')} ${p.toPad}!`;
          p.shoutTimer = 3.2;
          this.audio?.playCaveCall();
        }
        continue;
      }

      if (p.state === 'waiting') {
        p.waitDuration += dt;
        if (p.pad && this.waterY <= p.pad.y + 4) {
          // Cave flooded! Passenger swims for rescue
          p.state = 'swimming';
          p.y = this.waterY;
          p.drownTimer = 15.0;
          p.panic = true;
          p.shoutText = this.t('shoutHelp');
          p.shoutTimer = 4.0;
          this.audio?.playSplash(false);
          this._spawnSplash(p.x, this.waterY, 10);
          continue;
        }

        if (p.pad && this.waterY - p.pad.y < 60) {
          p.panic = true;
          if (p.shoutTimer <= 0) {
            p.shoutText = this.t('shoutWater');
            p.shoutTimer = 2.0;
          }
        } else if (p.shoutTimer <= 0) {
          p.shoutText = `${p.toPad}!`;
          p.shoutTimer = 2.6;
        }

        // Check boarding
        for (const heli of this.choppers) {
          if (!heli.alive || heli.passenger) continue;
          const onSamePad = heli.landed && heli.landedPadId === p.fromPad;
          const hoveringClose =
            Math.abs(heli.x - p.x) < 42 &&
            Math.abs(heli.y + HELI_H * 0.5 - p.y) < 18 &&
            Math.abs(heli.vy) < 45;
          if (onSamePad || hoveringClose) {
            const dx = heli.x - p.x;
            if (Math.abs(dx) < 28) {
              this._boardPassenger(p, heli);
              break;
            } else {
              p.x += Math.sign(dx) * 65 * dt;
            }
          }
        }
      } else if (p.state === 'swimming') {
        p.y = this.waterY;
        p.waterBob += dt * 4;
        p.drownTimer -= dt;
        if (p.drownTimer <= 0) {
          this._triggerGameOver('reasonFlood');
          return;
        }

        // Rescue rope latch check (generous hover range: up to 155px above swimmer!)
        for (const heli of this.choppers) {
          if (!heli.alive || heli.passenger || heli.landed || heli.hoistingPassenger) continue;
          const dx = Math.abs(heli.x - p.x);
          const dy = p.y - heli.y;
          if (dx < 56 && dy >= 10 && dy <= 155) {
            if (dy <= 31) {
              this._boardPassenger(p, heli);
              heli.rescueRopeLen = 0;
              break;
            }
            p.state = 'hoisting';
            p.hoistCarrier = heli;
            heli.hoistingPassenger = p;
            heli.rescueRopeLen = Math.max(16, dy);
            p.drownTimer = Math.min(15.0, p.drownTimer + 2.0);
            p.shoutText = this.t('shoutHoist');
            p.shoutTimer = 2.5;
            this.audio?.playRopeLatch();
            break;
          }
        }
      } else if (p.state === 'hoisting') {
        const carrier = p.hoistCarrier;
        if (
          !carrier ||
          !carrier.alive ||
          carrier.landed ||
          carrier.passenger ||
          Math.abs(carrier.x - p.x) > 130 ||
          (p.y - carrier.y) > 200
        ) {
          if (carrier && carrier.hoistingPassenger === p) {
            carrier.hoistingPassenger = null;
          }
          p.hoistCarrier = null;
          p.state = 'swimming';
          p.y = Math.min(this.waterY, Math.max(p.y, this.waterY - 12));
          continue;
        }

        p.x += (carrier.x - p.x) * Math.min(1, dt * 8);
        p.y = Math.min(this.waterY, Math.max(carrier.y + 18, p.y - 115 * dt));
        p.drownTimer = Math.min(15.0, p.drownTimer + dt * 2.0);
        carrier.rescueRopeLen = Math.max(12, p.y - carrier.y);

        if (p.y - carrier.y <= 31) {
          p.hoistCarrier = null;
          carrier.hoistingPassenger = null;
          carrier.rescueRopeLen = 0;
          this._boardPassenger(p, carrier);
        }
      } else if (p.state === 'aboard') {
        const carrier = this.choppers.find((c) => c.passenger === p);
        if (!carrier || !carrier.alive) {
          // Carrier crashed! Drop passenger to swim if above water
          p.state = 'swimming';
          p.hoistCarrier = null;
          p.y = Math.min(this.waterY, p.y);
          p.drownTimer = 14.0;
          continue;
        }
        p.x = carrier.x - carrier.facing * 6;
        p.y = carrier.y + 4;

        // Check destination pad
        const targetPad = this.level.platforms.find((pl) => pl.padId === p.toPad);
        const targetSubmerged = targetPad && targetPad.y >= this.waterY - 4;
        const canDeliverHere =
          carrier.landed &&
          (carrier.landedPadId === p.toPad ||
            (targetSubmerged && highestDryPad && carrier.landedPadId === highestDryPad.padId));

        if (canDeliverHere) {
          this._deliverPassenger(p, carrier);
        }
      } else if (p.state === 'exiting') {
        p.deliverTimer -= dt;
        p.x += (p.exitTargetX - p.x) * Math.min(1, dt * 4.5);
        if (p.deliverTimer <= 0) {
          p.state = 'delivered';
        }
      }
    }

    // Smoothly retract rescue ropes when not actively hoisting
    for (const heli of this.choppers) {
      if (!heli.hoistingPassenger && heli.rescueRopeLen > 0) {
        heli.rescueRopeLen = Math.max(0, heli.rescueRopeLen - dt * 160);
      }
    }
  }

  _boardPassenger(p, heli) {
    p.hoistCarrier = null;
    if (heli.hoistingPassenger === p) {
      heli.hoistingPassenger = null;
    }
    p.state = 'aboard';
    p.panic = false;
    p.shoutText = `${p.toPad}!`;
    p.shoutTimer = 2.0;
    heli.passenger = p;
    this.audio?.playBoard();
  }

  _deliverPassenger(p, heli) {
    heli.passenger = null;
    p.state = 'exiting';
    p.deliverTimer = 0.7;
    const pad = this.level.platforms.find((pl) => pl.padId === heli.landedPadId);
    p.y = pad ? pad.y : heli.y + HELI_H * 0.5;
    p.exitTargetX = pad ? pad.x + 28 : p.x;
    p.shoutText = this.t('shoutThanks');
    p.shoutTimer = 1.4;

    const speedBonus = Math.round(Math.max(0, 220 - p.waitDuration * 5.5));
    const earned = Math.round((p.fare + speedBonus) * this.combo);
    this.score += earned;
    this.levelScore += earned;
    this.combo = Math.min(5, this.combo + 1);
    this.comboTimer = 24;

    this.audio?.playDeliver(this.combo - 1);
    const label = this.combo > 2 ? `+${earned} (x${this.combo - 1})` : `+${earned}`;
    this.floatingTexts.push(new FloatingText(heli.x, heli.y - 30, label, '#ffe066'));
  }

  _completeLevel() {
    const remainingSec = Math.max(0, Math.round((this.waterY - this.level.maxWaterY) * 0.8));
    const timeBonus = remainingSec * 4;
    const totalHull = this.choppers.reduce((sum, c) => sum + (c.alive ? c.hull : 0), 0);
    const hullBonus = totalHull * 200;

    this.score += timeBonus + hullBonus;
    this.levelScore += timeBonus + hullBonus;

    const minHullRatio =
      this.choppers.reduce((sum, c) => sum + c.hull, 0) / (this.choppers.length * MAX_HULL);
    let stars = 1;
    if (minHullRatio >= 0.66 && this.getFloodRatio() < 0.88) stars = 2;
    if (minHullRatio >= 0.99 && this.getFloodRatio() < 0.75) stars = 3;

    const lvlId = this.level.id;
    const prevStars = this.progress.stars[lvlId] || 0;
    if (stars > prevStars) this.progress.stars[lvlId] = stars;
    const prevBest = this.progress.bestScores[lvlId] || 0;
    if (this.levelScore > prevBest) this.progress.bestScores[lvlId] = this.levelScore;
    if (this.score > this.progress.highScore) this.progress.highScore = this.score;

    const nextLvl = LEVELS[this.currentLevelIndex + 1] || null;
    if (nextLvl) {
      this.unlockLevel(nextLvl.id);
    }
    this._saveProgress();

    this.lastStats = {
      rescuesScore: this.levelScore - timeBonus - hullBonus,
      timeBonus,
      hullBonus,
      totalLevelScore: this.levelScore,
      stars,
      nextPassword: nextLvl ? nextLvl.password : ''
    };

    this.audio?.playVictory();
    if (this.currentLevelIndex + 1 >= LEVELS.length) {
      this._setState('campaign_victory');
    } else {
      this._setState('level_complete');
    }
  }

  _triggerGameOver(reasonKey) {
    this.gameOverReason = reasonKey;
    if (this.score > this.progress.highScore) {
      this.progress.highScore = this.score;
      this._saveProgress();
    }
    this.audio?.playGameOver();
    this._setState('game_over');
  }

  _updateParticles(dt) {
    for (const pt of this.particles) {
      pt.life -= dt;
      pt.vy += pt.gravity * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
    }
    this.particles = this.particles.filter((pt) => pt.life > 0);

    for (const ft of this.floatingTexts) {
      ft.life -= dt;
      ft.y -= 28 * dt;
    }
    this.floatingTexts = this.floatingTexts.filter((ft) => ft.life > 0);
  }

  _spawnSplash(x, y, count) {
    for (let i = 0; i < count; i++) {
      this.particles.push(
        new Particle(
          x + (Math.random() - 0.5) * 20,
          y,
          (Math.random() - 0.5) * 140,
          -60 - Math.random() * 140,
          '#d8fbff',
          3 + Math.random() * 3,
          0.45 + Math.random() * 0.25,
          340
        )
      );
    }
  }

  _spawnDust(x, y, count) {
    for (let i = 0; i < count; i++) {
      this.particles.push(
        new Particle(
          x + (Math.random() - 0.5) * 24,
          y - 2,
          (Math.random() - 0.5) * 80,
          -20 - Math.random() * 35,
          'rgba(220, 195, 155, 0.75)',
          3 + Math.random() * 3,
          0.35 + Math.random() * 0.2,
          20
        )
      );
    }
  }

  _spawnSplinters(x, y, count) {
    for (let i = 0; i < count; i++) {
      this.particles.push(
        new Particle(
          x,
          y,
          (Math.random() - 0.5) * 220,
          -90 - Math.random() * 140,
          i % 2 === 0 ? '#c9893a' : '#6f9d3a',
          3 + Math.random() * 4,
          0.65 + Math.random() * 0.35,
          380
        )
      );
    }
  }

  _spawnLeaves(x, y, count) {
    for (let i = 0; i < count; i++) {
      this.particles.push(
        new Particle(
          x + (Math.random() - 0.5) * 32,
          y,
          (Math.random() - 0.5) * 90,
          -20 - Math.random() * 60,
          '#59a335',
          4 + Math.random() * 3,
          0.7 + Math.random() * 0.4,
          120
        )
      );
    }
  }
}
