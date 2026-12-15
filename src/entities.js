import {
  GRAVITY,
  THRUST,
  HORIZ_ACCEL,
  HORIZ_DRAG,
  AIR_BRAKE_ACCEL,
  MAX_VX,
  MAX_VY_UP,
  MAX_VY_DOWN,
  MAX_HULL,
  MAX_STAMINA,
  PEDAL_STAMINA_DRAIN,
  REST_STAMINA_REGEN,
  HELI_W,
  HELI_H
} from './constants.js';

export const PASSENGER_SPECS = {
  normal: { weight: 1.0, fare: 300, color: '#e67e22', hair: '#3d2415', size: 1.0 },
  elder: { weight: 0.72, fare: 400, color: '#9b7b56', hair: '#e8e4dc', size: 0.94 },
  heavy: { weight: 1.48, fare: 550, color: '#c0392b', hair: '#2a1810', size: 1.24 },
  kid: { weight: 0.65, fare: 350, color: '#27ae60', hair: '#5a3319', size: 0.80 }
};

export class Helicopter {
  constructor(playerIndex, x, y) {
    this.playerIndex = playerIndex; // 0 = P1, 1 = P2
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.w = HELI_W;
    this.h = HELI_H;
    this.tilt = 0;
    this.facing = 1;
    this.rotorAngle = 0;
    this.rotorRpm = 0.2;
    this.pedalPhase = 0;
    this.isPedaling = false;

    this.hull = MAX_HULL;
    this.stamina = MAX_STAMINA;
    this.invulnTimer = 0;
    this.landed = false;
    this.landedPadId = null;

    this.passenger = null;
    this.hoistingPassenger = null;
    this.carryingStone = false;
    this.waterDipTimer = 0;
    this.alive = true;
    this.rescueRopeLen = 0;
    this.skidCompress = 0;
    this.sweatTimer = 0;
    this.actionCooldown = 0;
    this.staminaBoostTimer = 0;
    this.bodyColor = playerIndex === 0 ? '#d88b3a' : '#3a9fd8';
    this.bandanaColor = playerIndex === 0 ? '#e64227' : '#2ecc71';
  }

  getWeightMultiplier() {
    let mult = 1.0;
    if (this.passenger) {
      mult += (this.passenger.weight - 0.55) * 0.36;
    }
    if (this.carryingStone) {
      mult += 0.14;
    }
    return mult;
  }

  updatePhysics(dt, input, windForce = 0) {
    if (!this.alive) return;

    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.actionCooldown > 0) this.actionCooldown = Math.max(0, this.actionCooldown - dt);
    if (this.skidCompress > 0) this.skidCompress = Math.max(0, this.skidCompress - dt * 5);
    if (this.staminaBoostTimer > 0) this.staminaBoostTimer = Math.max(0, this.staminaBoostTimer - dt);

    const hasTurbo = this.staminaBoostTimer > 0;
    const wantsUp = Boolean(input.up) && (hasTurbo || this.stamina > 0.5);
    const wantsLeft = Boolean(input.left);
    const wantsRight = Boolean(input.right);
    const wantsDown = Boolean(input.down);

    this.isPedaling = wantsUp;

    if (this.landed) {
      this.vx = 0;
      this.vy = 0;
      this.tilt *= 0.8;
      this.stamina = Math.min(MAX_STAMINA, this.stamina + REST_STAMINA_REGEN * dt);
      this.rotorRpm = Math.max(0.15, this.rotorRpm - dt * 0.9);
      this.rotorAngle += this.rotorRpm * 14 * dt;

      if (wantsUp) {
        this.landed = false;
        this.landedPadId = null;
        this.vy = -78;
        this.y -= 2;
      } else if (wantsLeft || wantsRight) {
        this.facing = wantsRight ? 1 : -1;
      }
      return;
    }

    const weightMult = this.getWeightMultiplier();

    // Pedaling & rotor lift
    let ay = GRAVITY * weightMult;
    if (wantsUp) {
      ay -= hasTurbo ? THRUST * 1.12 : THRUST;
      if (hasTurbo) {
        this.stamina = Math.min(MAX_STAMINA, this.stamina + 14 * dt);
      } else {
        const drainRate = PEDAL_STAMINA_DRAIN * (0.85 + 0.25 * weightMult);
        this.stamina = Math.max(0, this.stamina - drainRate * dt);
      }
      this.pedalPhase += dt * 15;
      this.rotorRpm = Math.min(1, this.rotorRpm + dt * 3.4);
    } else {
      this.rotorRpm = Math.max(0.28, this.rotorRpm - dt * 0.75);
      // Slight gentle recovery when gliding/not pedaling
      this.stamina = Math.min(MAX_STAMINA, this.stamina + (hasTurbo ? 14 : 2.2) * dt);
      if (wantsDown) {
        ay += AIR_BRAKE_ACCEL;
      }
    }

    // Horizontal pedaling tilt
    let ax = windForce;
    const hAccel = hasTurbo ? HORIZ_ACCEL * 1.15 : HORIZ_ACCEL;
    if (wantsLeft) {
      ax -= hAccel;
      this.facing = -1;
    }
    if (wantsRight) {
      ax += hAccel;
      this.facing = 1;
    }

    // Air drag
    ax -= this.vx * HORIZ_DRAG;

    this.vx += ax * dt;
    this.vy += ay * dt;

    if (this.vx > MAX_VX) this.vx = MAX_VX;
    if (this.vx < -MAX_VX) this.vx = -MAX_VX;
    if (this.vy < MAX_VY_UP) this.vy = MAX_VY_UP;
    if (this.vy > MAX_VY_DOWN) this.vy = MAX_VY_DOWN;

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    const targetTilt = Math.max(-0.28, Math.min(0.28, this.vx / 480));
    this.tilt += (targetTilt - this.tilt) * Math.min(1, dt * 10);
    this.rotorAngle += (6 + this.rotorRpm * 24) * dt;
  }
}

export class Passenger {
  constructor(id, spec, platforms) {
    this.id = id;
    this.fromPad = spec.fromPad;
    this.toPad = spec.toPad;
    this.type = spec.type || 'normal';
    this.delay = spec.delay || 0;

    const pSpec = PASSENGER_SPECS[this.type] || PASSENGER_SPECS.normal;
    this.weight = pSpec.weight;
    this.fare = pSpec.fare;
    this.tunicColor = pSpec.color;
    this.hairColor = pSpec.hair;
    this.scale = pSpec.size;

    const srcPad = platforms.find((p) => p.padId === this.fromPad);
    this.pad = srcPad;
    this.x = srcPad ? srcPad.x + 56 + (id % 3) * 18 : 100;
    this.y = srcPad ? srcPad.y : 400;
    this.vx = 0;
    this.vy = 0;

    this.state = this.delay <= 0.5 ? 'waiting' : 'spawning';
    this.spawnTimer = this.delay;
    this.boardTarget = null;
    this.hoistCarrier = null;
    this.panic = false;
    this.shoutText = '';
    this.shoutTimer = 0;
    this.bobPhase = id * 1.4;
    this.waterBob = 0;
    this.drownTimer = 0;
    this.waitDuration = 0;
    this.deliverTimer = 0;
    this.exitTargetX = this.x;
  }
}

export class Stone {
  constructor(x, y, vx, vy, ownerIndex) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.r = 7;
    this.ownerIndex = ownerIndex;
    this.active = true;
    this.rotation = 0;
  }

  update(dt) {
    if (!this.active) return;
    this.vy += 460 * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.rotation += dt * 7;
  }
}

export class Fruit {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 45;
    this.vy = -40;
    this.r = 9;
    this.active = true;
    this.landed = false;
    this.life = 18;
    this.bob = Math.random() * Math.PI * 2;
  }
}

export class Boost {
  constructor(x, y, type = 'stamina', permanent = false) {
    this.x = x;
    this.y = y;
    this.baseY = y;
    this.type = type === 'health' ? 'health' : 'stamina';
    this.r = 14;
    this.active = true;
    this.bobPhase = Math.random() * Math.PI * 2;
    this.life = 28;
    this.permanent = Boolean(permanent);
  }
}

export class Enemy {
  constructor(cfg) {
    this.type = cfg.type;
    this.x = cfg.x;
    this.y = cfg.y;
    this.baseY = cfg.y;
    this.minX = cfg.minX ?? cfg.x - 80;
    this.maxX = cfg.maxX ?? cfg.x + 80;
    this.speed = cfg.speed || 90;
    this.dir = cfg.dir || 1;
    this.amp = cfg.amp || 18;
    this.padId = cfg.padId || null;
    this.range = cfg.range || 340;
    this.cycle = cfg.cycle || 6.0;
    this.phase = Math.random() * Math.PI * 2;
    this.stunTimer = 0;
    this.agitated = false;
    this.sneezeTimer = 1.5;
    this.isSneezing = false;
    this.isInhaling = false;
    this.wingPhase = 0;
  }
}

export class Geyser {
  constructor(cfg) {
    this.x = cfg.x;
    this.y = cfg.y;
    this.width = cfg.width || 60;
    this.height = cfg.height || 320;
    this.strength = cfg.strength || 380;
    this.period = cfg.period || 5.0;
    this.phase = cfg.phase || 0;
    this.active = false;
    this.power = 0;
  }

  update(time) {
    const cyclePos = ((time + this.phase) % this.period) / this.period;
    // Active during middle 50% of period
    if (cyclePos >= 0.25 && cyclePos <= 0.78) {
      this.active = true;
      const local = (cyclePos - 0.25) / 0.53;
      this.power = Math.sin(local * Math.PI);
    } else {
      this.active = false;
      this.power = 0;
    }
  }
}

export class Particle {
  constructor(x, y, vx, vy, color, size, life, gravity = 220) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.size = size;
    this.life = life;
    this.maxLife = life;
    this.gravity = gravity;
  }
}

export class FloatingText {
  constructor(x, y, text, color = '#fff7d6') {
    this.x = x;
    this.y = y;
    this.text = text;
    this.color = color;
    this.life = 1.35;
    this.maxLife = 1.35;
  }
}
