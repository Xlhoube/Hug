import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SPRITE_GRIDS, PIXEL_FONT } from '../src/sprites.js';

import {
  WORLD_W,
  WORLD_H,
  SAFE_LANDING_VY,
  HARD_LANDING_VY,
  MAX_HULL,
  MAX_STAMINA,
  HELI_H
} from '../src/constants.js';
import { LEVELS, findLevelByPassword } from '../src/levels.js';
import { Helicopter, Stone, Fruit, Boost } from '../src/entities.js';
import { GameEngine } from '../src/game.js';
import { SoundEngine } from '../src/audio.js';

function boxesOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

test('Level definitions integrity: 12 unique levels (10 classic + 2 special expeditions), valid pads, clearances, and passengers', () => {
  assert.ok(LEVELS.length >= 12);
  const ids = new Set();
  const passwords = new Set();

  for (const lvl of LEVELS) {
    const worldW = lvl.worldWidth || WORLD_W;
    assert.ok(!ids.has(lvl.id), `Duplicate level id ${lvl.id}`);
    ids.add(lvl.id);
    assert.ok(!passwords.has(lvl.password), `Duplicate password ${lvl.password}`);
    passwords.add(lvl.password);

    assert.ok(lvl.platforms.length >= 3, `Level ${lvl.id} needs >= 3 platforms`);
    assert.ok(lvl.spawnP1.y < lvl.initialWaterY, `Level ${lvl.id} spawnP1 must be above water`);

    const padMap = new Map();
    for (const p of lvl.platforms) {
      assert.ok(p.w >= 120, `Level ${lvl.id} pad ${p.padId} width ${p.w} < 120`);
      assert.ok(p.x >= 22 && p.x + p.w <= worldW - 22, `Level ${lvl.id} pad ${p.padId} inside walls`);
      assert.ok(p.y >= 110 && p.y + p.h <= WORLD_H, `Level ${lvl.id} pad ${p.padId} vertical bounds`);
      assert.ok(!padMap.has(p.padId), `Duplicate padId ${p.padId} in level ${lvl.id}`);
      padMap.set(p.padId, p);
    }

    // Check non-overlapping platforms and >= 72px clearance above each platform
    for (let i = 0; i < lvl.platforms.length; i++) {
      const a = lvl.platforms[i];
      for (let j = i + 1; j < lvl.platforms.length; j++) {
        const b = lvl.platforms[j];
        assert.ok(!boxesOverlap(a, b), `Level ${lvl.id} pads ${a.padId} and ${b.padId} overlap`);
        // Check vertical clearance if horizontally overlapping
        if (a.x < b.x + b.w && a.x + a.w > b.x) {
          const upper = a.y < b.y ? a : b;
          const lower = a.y < b.y ? b : a;
          assert.ok(
            lower.y - (upper.y + upper.h) >= 72,
            `Level ${lvl.id} clearance between pad ${upper.padId} and ${lower.padId} < 72px`
          );
        }
      }
      for (const obs of lvl.obstacles || []) {
        assert.ok(!boxesOverlap(a, obs), `Level ${lvl.id} obstacle overlaps pad ${a.padId}`);
        if (a.x < obs.x + obs.w && a.x + a.w > obs.x && obs.y + obs.h <= a.y) {
          assert.ok(
            a.y - (obs.y + obs.h) >= 72,
            `Level ${lvl.id} obstacle too close above pad ${a.padId}`
          );
        }
      }
    }

    assert.ok(lvl.passengers.length >= 3, `Level ${lvl.id} needs >= 3 passengers`);
    for (const ps of lvl.passengers) {
      assert.ok(padMap.has(ps.fromPad), `Level ${lvl.id} missing fromPad ${ps.fromPad}`);
      assert.ok(padMap.has(ps.toPad), `Level ${lvl.id} missing toPad ${ps.toPad}`);
      assert.notEqual(ps.fromPad, ps.toPad, `Level ${lvl.id} passenger fromPad === toPad`);
    }
  }
});

test('Password lookup is case-insensitive and trims whitespace', () => {
  assert.equal(findLevelByPassword('amanhecer')?.id, 1);
  assert.equal(findLevelByPassword('  TriCeRa  ')?.id, 3);
  assert.equal(findLevelByPassword('DILUVIO')?.id, 10);
  assert.equal(findLevelByPassword('INVALID'), null);
});

test('Helicopter physics: gravity, pedaling thrust, stamina drain, and passenger weight', () => {
  const heli = new Helicopter(0, 300, 200);
  heli.updatePhysics(1 / 60, { up: false });
  assert.ok(heli.vy > 0, 'Gravity should pull helicopter downward');

  const idleVy = heli.vy;
  const heliPedal = new Helicopter(0, 300, 200);
  for (let i = 0; i < 15; i++) {
    heliPedal.updatePhysics(1 / 60, { up: true });
  }
  assert.ok(heliPedal.vy < 0, 'Pedaling should produce upward velocity');
  assert.ok(heliPedal.stamina < MAX_STAMINA, 'Pedaling should drain stamina');
  assert.ok(heliPedal.vy < idleVy);

  // Heavy passenger increases effective downward pull
  const emptyHeli = new Helicopter(0, 300, 200);
  const heavyHeli = new Helicopter(0, 300, 200);
  heavyHeli.passenger = { weight: 1.5 };
  emptyHeli.updatePhysics(1 / 60, { up: false });
  heavyHeli.updatePhysics(1 / 60, { up: false });
  assert.ok(heavyHeli.vy > emptyHeli.vy, 'Carrying a heavy passenger should increase downward acceleration');
});

test('Landing speed thresholds: safe landing vs hard landing vs crash', () => {
  const engine = new GameEngine({ storage: null });
  engine.startGame(1, 1);
  const pad1 = engine.level.platforms[0];
  const heli = engine.choppers[0];

  // Safe landing
  heli.landed = false;
  heli.x = pad1.x + pad1.w * 0.7;
  heli.y = pad1.y - HELI_H / 2 - 2;
  heli.vy = SAFE_LANDING_VY - 25;
  engine.update(1 / 60, { p1: {} });
  assert.equal(heli.hull, MAX_HULL);
  assert.equal(heli.landed, true);

  // Hard landing (takes 1 hull damage)
  heli.landed = false;
  heli.invulnTimer = 0;
  heli.y = pad1.y - HELI_H / 2 - 2;
  heli.vy = SAFE_LANDING_VY + 25;
  engine.update(1 / 60, { p1: {} });
  assert.equal(heli.hull, MAX_HULL - 1);

  // Extreme impact (takes 2 hull damage -> hull 0 -> game over)
  heli.landed = false;
  heli.invulnTimer = 0;
  heli.y = pad1.y - HELI_H / 2 - 2;
  heli.vy = HARD_LANDING_VY + 35;
  engine.update(1 / 60, { p1: {} });
  assert.equal(heli.hull, 0);
  assert.equal(heli.alive, false);
  assert.equal(engine.state, 'game_over');
});

test('Full passenger rescue flow completes level and unlocks next level', () => {
  const engine = new GameEngine({ storage: null });
  engine.startGame(1, 1);

  const heli = engine.choppers[0];
  // Deliver all passengers in Level 1 cleanly
  for (const p of engine.passengers) {
    p.state = 'waiting';
    p.spawnTimer = 0;
    const fromPad = engine.level.platforms.find((pl) => pl.padId === p.fromPad);
    const toPad = engine.level.platforms.find((pl) => pl.padId === p.toPad);

    // Move chopper beside passenger on source pad
    heli.landed = true;
    heli.landedPadId = fromPad.padId;
    heli.x = p.x + 8;
    heli.y = fromPad.y - HELI_H / 2;
    engine.update(1 / 60, { p1: {} });
    assert.equal(p.state, 'aboard');
    assert.equal(heli.passenger, p);

    // Move chopper to destination pad
    heli.landed = true;
    heli.landedPadId = toPad.padId;
    heli.x = toPad.x + toPad.w * 0.6;
    heli.y = toPad.y - HELI_H / 2;
    engine.update(1 / 60, { p1: {} });
    assert.equal(p.state, 'exiting');
    assert.equal(heli.passenger, null);

    // Advance exit animation
    for (let i = 0; i < 60; i++) {
      engine.update(1 / 60, { p1: {} });
      if (p.state === 'delivered') break;
    }
    assert.equal(p.state, 'delivered');
  }

  assert.equal(engine.state, 'level_complete');
  assert.ok(engine.score > 0);
  assert.equal(engine.progress.unlockedLevel, 2);
});

test('Water rescue rope hoists swimming passenger aboard', () => {
  const engine = new GameEngine({ storage: null });
  engine.startGame(1, 1);
  const p = engine.passengers[0];
  const heli = engine.choppers[0];

  p.state = 'swimming';
  p.x = 500;
  p.y = engine.waterY;
  p.drownTimer = 15;

  heli.landed = false;
  heli.x = 500;
  heli.y = engine.waterY - 48;
  heli.vy = 0;

  engine.update(1 / 60, { p1: { up: true } });
  assert.ok(heli.rescueRopeLen > 0, 'Rescue rope should extend toward swimming passenger');

  // Lower closer to complete hoist
  heli.y = engine.waterY - 28;
  engine.update(1 / 60, { p1: { up: true } });
  assert.equal(p.state, 'aboard');
  assert.equal(heli.passenger, p);
});

test('Stone -> Tree -> Fruit -> Stamina recovery loop', () => {
  const engine = new GameEngine({ storage: null });
  engine.startGame(1, 1);

  const tree = engine.trees[0];
  const initialFruits = tree.fruits;
  const stone = new Stone(tree.x, tree.y - 50, 0, 10, 0);
  engine.stones.push(stone);

  engine.update(1 / 60, { p1: {} });
  assert.equal(tree.fruits, initialFruits - 1);
  assert.equal(engine.fruits.length, 1);

  const heli = engine.choppers[0];
  heli.stamina = 30;
  const fruit = engine.fruits[0];
  heli.x = fruit.x;
  heli.y = fruit.y;
  engine.update(1 / 60, { p1: {} });

  assert.ok(heli.stamina > 30, 'Eating fruit should replenish pilot stamina');
  assert.equal(engine.fruits.length, 0);
});

test('Stone stuns patrolling dinosaur and awards bonus points', () => {
  const engine = new GameEngine({ storage: null });
  engine.startGame(2, 1); // Level 2 has a Pterodactyl

  const ptero = engine.enemies[0];
  assert.equal(ptero.type, 'pterodactyl');
  assert.equal(ptero.stunTimer, 0);

  const prevScore = engine.score;
  engine.stones.push(new Stone(ptero.x, ptero.y, 0, 0, 0));
  engine.update(1 / 60, { p1: {} });

  assert.ok(ptero.stunTimer > 0, 'Stone hit should stun pterodactyl');
  assert.equal(engine.score, prevScore + 250);
});

test('Rising flood submerges low pads and triggers Game Over if swimmer drowns', () => {
  const engine = new GameEngine({ storage: null });
  engine.startGame(1, 1);
  const startWater = engine.waterY;

  for (let i = 0; i < 60; i++) {
    engine.update(1 / 60, { p1: {} });
  }
  assert.ok(engine.waterY < startWater, 'Water level Y should decrease (rise) over time');

  // Force flood to passenger pad and wait out drownTimer
  const p = engine.passengers[0];
  p.state = 'waiting';
  engine.waterY = p.pad.y;
  engine.update(1 / 60, { p1: {} });
  assert.equal(p.state, 'swimming');

  p.drownTimer = 0.01;
  engine.update(1 / 60, { p1: {} });
  assert.equal(engine.state, 'game_over');
  assert.equal(engine.gameOverReason, 'reasonFlood');
});

test('index.html loads classic non-module game.bundle.js for proxy and mobile compatibility', () => {
  const html = fs.readFileSync(path.resolve('index.html'), 'utf8');
  assert.ok(!/type\s*=\s*["']module["']/i.test(html), 'index.html must not use type="module"');
  assert.match(html, /<script\s+src="game\.bundle\.js[^"]*"><\/script>/i);
});

test('Helicopter lifts off cleanly from landed state with strong initial boost', () => {
  const heli = new Helicopter(0, 200, 400);
  heli.landed = true;
  heli.landedPadId = 1;
  heli.updatePhysics(1 / 60, { up: true });
  assert.equal(heli.landed, false);
  assert.ok(heli.vy <= -70, `Expected takeoff vy <= -70, got ${heli.vy}`);
});

test('GameEngine safely initializes when window.localStorage throws SecurityError', () => {
  const prevWindow = globalThis.window;
  const fakeWindow = {};
  Object.defineProperty(fakeWindow, 'localStorage', {
    get() {
      throw new Error('SecurityError: The operation is insecure');
    }
  });
  globalThis.window = fakeWindow;
  try {
    const engine = new GameEngine();
    assert.equal(engine.state, 'title');
    assert.equal(engine.storage, null);
  } finally {
    if (prevWindow === undefined) {
      delete globalThis.window;
    } else {
      globalThis.window = prevWindow;
    }
  }
});

test('Pixel sprites and bitmap font have valid uniform grids and Portuguese glyphs', () => {
  const spriteNames = Object.keys(SPRITE_GRIDS);
  assert.ok(spriteNames.length >= 25);
  for (const name of spriteNames) {
    const grid = SPRITE_GRIDS[name];
    assert.ok(Array.isArray(grid) && grid.length > 0, `Sprite ${name} should be non-empty`);
    const rowWidth = grid[0].length;
    assert.ok(rowWidth > 0, `Sprite ${name} width should be > 0`);
    for (const row of grid) {
      assert.equal(row.length, rowWidth, `Sprite ${name} has non-uniform row length`);
    }
  }

  const requiredChars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZÁÀÂÃÉÊÍÓÔÕÚÇ';
  for (const ch of requiredChars) {
    const glyph = PIXEL_FONT[ch];
    assert.ok(Array.isArray(glyph), `Missing PIXEL_FONT glyph for ${ch}`);
    assert.equal(glyph.length, 7, `Glyph ${ch} must have 7 rows`);
    const width = glyph[0].length;
    assert.ok(width > 0, `Glyph ${ch} width must be > 0`);
    for (const row of glyph) {
      assert.equal(row.length, width, `Glyph ${ch} has non-uniform row width`);
    }
  }
});

test('SoundEngine uses amplified audio defaults and clamps setMasterVolume(0..1.5)', () => {
  const prevWindow = globalThis.window;
  const makeParam = (init = 1) => ({
    value: init,
    setValueAtTime(v) { this.value = v; },
    setTargetAtTime(v) { this.value = v; },
    linearRampToValueAtTime(v) { this.value = v; },
    exponentialRampToValueAtTime(v) { this.value = v; }
  });
  class FakeAudioContext {
    constructor() {
      this.currentTime = 0;
      this.sampleRate = 44100;
      this.state = 'running';
      this.destination = { connect() {} };
    }
    createGain() {
      return { gain: makeParam(1), connect() {} };
    }
    createDynamicsCompressor() {
      return {
        threshold: makeParam(0),
        knee: makeParam(0),
        ratio: makeParam(1),
        attack: makeParam(0),
        release: makeParam(0),
        connect() {}
      };
    }
    createBuffer(channels, length) {
      const data = new Float32Array(length);
      return { getChannelData: () => data };
    }
    resume() {
      return Promise.resolve();
    }
  }

  globalThis.window = { AudioContext: FakeAudioContext };
  try {
    const sound = new SoundEngine();
    sound.unlock();
    assert.ok(sound.musicGain.gain.value >= 0.75, `Expected musicGain >= 0.75, got ${sound.musicGain.gain.value}`);
    assert.ok(sound.sfxGain.gain.value >= 0.95, `Expected sfxGain >= 0.95, got ${sound.sfxGain.gain.value}`);
    assert.ok(sound.makeupGain.gain.value >= 1.5, `Expected makeupGain >= 1.5, got ${sound.makeupGain.gain.value}`);

    sound.setMasterVolume(1.4);
    assert.equal(sound.masterVolume, 1.4);
    assert.equal(sound.master.gain.value, 1.4);

    sound.setMasterVolume(3.0);
    assert.equal(sound.masterVolume, 1.5);

    sound.setMasterVolume(-1);
    assert.equal(sound.masterVolume, 0);
  } finally {
    if (prevWindow === undefined) {
      delete globalThis.window;
    } else {
      globalThis.window = prevWindow;
    }
  }
});

test('Bundled dist/ugh-remake.html inlines Three.js with zero external CDN URLs', () => {
  const htmlPath = path.resolve('dist', 'ugh-remake.html');
  assert.ok(fs.existsSync(htmlPath), 'dist/ugh-remake.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes('WebGLRenderer'), 'Bundled HTML must include inline Three.js WebGLRenderer');
  assert.ok(!/<script[^>]+src=["']https?:\/\//i.test(html), 'Must not reference external script CDN');
  assert.ok(!/<link[^>]+href=["']https?:\/\//i.test(html), 'Must not reference external stylesheet CDN');
});

test('Auto-updater compares semver tags, validates download hosts, and resolves APK download URL', async () => {
  const { isNewerVersion, isAllowedDownloadUrl, checkForAppUpdate } = await import('../src/updater.js');
  assert.equal(isNewerVersion('v1.0.1', '1.0.0'), true);
  assert.equal(isNewerVersion('v1.0.0', '1.0.0'), false);
  assert.equal(isNewerVersion('v2.0.0', '1.9.9'), true);

  assert.equal(isAllowedDownloadUrl('https://github.com/Xlhoube/Hug/releases/download/v1.0.5/ugh-remake-release.apk'), true);
  assert.equal(isAllowedDownloadUrl('https://objects.githubusercontent.com/github-production-release-asset-123/app.apk'), true);
  assert.equal(isAllowedDownloadUrl('http://github.com/Xlhoube/Hug/releases/download/v1.0.5/app.apk'), false);
  assert.equal(isAllowedDownloadUrl('https://evil.example.com/ugh.apk'), false);

  const mockFetch = async () => ({
    ok: true,
    json: async () => ({
      tag_name: 'v1.0.5',
      html_url: 'https://github.com/Xlhoube/Hug/releases/tag/v1.0.5',
      assets: [
        {
          name: 'ugh-remake-release.apk',
          browser_download_url: 'https://github.com/Xlhoube/Hug/releases/download/v1.0.5/ugh-remake-release.apk',
          digest: 'sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef'
        }
      ]
    })
  });
  const res = await checkForAppUpdate('1.0.0', mockFetch);
  assert.equal(res.status, 'update_available');
  assert.equal(res.latestVersion, '1.0.5');
  assert.equal(res.downloadUrl, 'https://github.com/Xlhoube/Hug/releases/download/v1.0.5/ugh-remake-release.apk');
  assert.equal(res.isDirectApk, true);
  assert.equal(res.sha256, '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef');

  // Untrusted asset URL falls back to safe releaseUrl
  const untrustedFetch = async () => ({
    ok: true,
    json: async () => ({
      tag_name: 'v1.0.6',
      html_url: 'https://github.com/Xlhoube/Hug/releases/tag/v1.0.6',
      assets: [{ name: 'ugh.apk', browser_download_url: 'https://evil.example.com/ugh.apk' }]
    })
  });
  const untrustedRes = await checkForAppUpdate('1.0.0', untrustedFetch);
  assert.equal(untrustedRes.isDirectApk, false);
  assert.equal(untrustedRes.downloadUrl, 'https://github.com/Xlhoube/Hug/releases/tag/v1.0.6');

  // HTTP 404 maps to private_or_not_found
  const notFoundRes = await checkForAppUpdate('1.0.0', async () => ({ ok: false, status: 404 }));
  assert.equal(notFoundRes.status, 'private_or_not_found');
  assert.equal(notFoundRes.httpStatus, 404);
});

test('Remotion intro and update modal are wired into index.html and bundled outputs', () => {
  const html = fs.readFileSync(path.resolve('index.html'), 'utf8');
  assert.ok(html.includes('id="overlay-intro"'), 'index.html must include #overlay-intro');
  assert.ok(html.includes('id="intro-video"'), 'index.html must include #intro-video');
  assert.ok(html.includes('id="ui-intro-tap-hint"'), 'index.html must include #ui-intro-tap-hint');
  const introSection = html.slice(
    html.indexOf('id="overlay-intro"'),
    html.indexOf('</section>', html.indexOf('id="overlay-intro"'))
  );
  assert.equal(introSection.includes('<button'), false, '#overlay-intro must not contain clickable buttons');
  assert.ok(html.includes('id="overlay-update"'), 'index.html must include #overlay-update');
  assert.ok(html.includes('12 Níveis'), 'index.html must advertise 12 Níveis');

  for (const dir of ['dist', 'www']) {
    for (const asset of ['bros99-intro.mp4', 'ugh-intro.mp4', 'icon-512.png']) {
      const p = path.resolve(dir, asset);
      assert.ok(fs.existsSync(p), `${dir}/${asset} must exist after bundle`);
      assert.ok(fs.statSync(p).size > 0, `${dir}/${asset} must be non-empty`);
    }
  }

  const ughComp = fs.readFileSync(path.resolve('remotion', 'UghGameIntro.tsx'), 'utf8');
  assert.ok(ughComp.includes("staticFile('icon-512.png')"), 'UghGameIntro.tsx must embed icon-512.png');

  assert.ok(html.includes('poster="data:image/'), 'intro video must include dark poster to suppress Android default player icon');
  const styles = fs.readFileSync(path.resolve('styles.css'), 'utf8');
  assert.ok(styles.includes('object-fit: cover;'), '.intro-video must use object-fit: cover for proportional fullscreen playback');
  const rootComp = fs.readFileSync(path.resolve('remotion', 'Root.tsx'), 'utf8');
  assert.ok(rootComp.includes('durationInFrames={180}'), 'Bros99StudioIntro must be 180 frames (6.0s)');
  assert.ok(rootComp.includes('durationInFrames={210}'), 'UghGameIntro must be 210 frames (7.0s)');
  assert.ok(rootComp.includes('width={960}') && rootComp.includes('height={960}'), 'Remotion root must use 960x960 cross-aspect safe master');

  const mainJs = fs.readFileSync(path.resolve('src', 'main.js'), 'utf8');
  assert.ok(
    mainJs.includes('function syncTouchControlsVisibility()') &&
      mainJs.includes("engine.state === 'playing'") &&
      mainJs.includes('!introActive'),
    'src/main.js must show touch controls only during active gameplay and hide them during intro'
  );
});

test('Android native AppUpdater plugin, security hardening, and CI Node 24 config are in place', () => {
  const manifest = fs.readFileSync(path.resolve('android', 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf8');
  assert.ok(manifest.includes('android.permission.REQUEST_INSTALL_PACKAGES'), 'AndroidManifest must request REQUEST_INSTALL_PACKAGES');
  assert.ok(manifest.includes('android:allowBackup="false"'), 'AndroidManifest must disable allowBackup');

  const pluginPath = path.resolve('android', 'app', 'src', 'main', 'java', 'com', 'xlhoube', 'ugh', 'AppUpdaterPlugin.java');
  assert.ok(fs.existsSync(pluginPath), 'AppUpdaterPlugin.java must exist');

  const mainActivity = fs.readFileSync(
    path.resolve('android', 'app', 'src', 'main', 'java', 'com', 'xlhoube', 'ugh', 'MainActivity.java'),
    'utf8'
  );
  assert.ok(mainActivity.includes('registerPlugin(AppUpdaterPlugin.class)'), 'MainActivity must register AppUpdaterPlugin');
  assert.ok(
    mainActivity.includes('setMediaPlaybackRequiresUserGesture(false)'),
    'MainActivity must allow muted autoplay video in WebView'
  );

  assert.equal(
    fs.existsSync(path.resolve('android', 'app', 'ugh-release.keystore')),
    false,
    'Tracked keystore must not exist in repository'
  );
  const buildGradle = fs.readFileSync(path.resolve('android', 'app', 'build.gradle'), 'utf8');
  assert.equal(buildGradle.includes('ughremake2026'), false, 'build.gradle must not contain hardcoded signing password');

  const workflow = fs.readFileSync(path.resolve('.github', 'workflows', 'release-apk.yml'), 'utf8');
  assert.ok(workflow.includes("node-version: '24'"), 'CI workflow must use Node 24 for Capacitor CLI 9');
  assert.ok(workflow.includes('bros99-intro.mp4'), 'CI workflow must verify bros99-intro.mp4 in Android assets');
  assert.ok(workflow.includes('ugh-intro.mp4'), 'CI workflow must verify ugh-intro.mp4 in Android assets');
});

test('Special left-to-right village expedition levels scroll cameraX horizontally beyond WORLD_W', () => {
  const lvl11 = findLevelByPassword('ALDEIA');
  const lvl12 = findLevelByPassword('CARAVANA');
  assert.ok(lvl11 && lvl11.isSpecial && lvl11.worldWidth >= 2400);
  assert.ok(lvl12 && lvl12.isSpecial && lvl12.worldWidth >= 2800);

  const engine = new GameEngine({ storage: null });
  engine.startGame(11, 1);
  assert.equal(engine.cameraX, 0);

  const heli = engine.choppers[0];
  heli.landed = false;
  heli.x = 1300;
  heli.y = 260;
  for (let i = 0; i < 30; i++) {
    engine.update(1 / 60, { p1: { up: true, right: true } });
  }
  assert.ok(heli.x > WORLD_W, `Chopper should fly past WORLD_W in special level, got x=${heli.x}`);
  assert.ok(engine.cameraX > 300, `Expected cameraX > 300 while scrolling right, got ${engine.cameraX}`);
});

test('Co-op network module encodes/decodes input bitmasks, WebRTC signals, rejects invalid payloads, and syncs snapshots', async () => {
  const {
    encodeInputMask,
    decodeInputMask,
    packSignal,
    unpackSignal,
    createStateSnapshot,
    applyStateSnapshot
  } = await import('../src/network.js');

  const mask = encodeInputMask({ up: true, left: true, action: true, right: false, down: false });
  const decoded = decodeInputMask(mask);
  assert.deepEqual(decoded, { up: true, down: false, left: true, right: false, action: true });

  const packed = packSignal({ type: 'offer', sdp: 'v=0\r\no=- 123 2 IN IP4 127.0.0.1\r\n' });
  const unpacked = unpackSignal(packed);
  assert.equal(unpacked.type, 'offer');
  assert.ok(unpacked.sdp.includes('127.0.0.1'));

  assert.throws(() => packSignal({ type: 'evil', sdp: 'v=0' }), /Invalid signal descriptor/);
  assert.throws(() => packSignal({ type: 'offer', sdp: 'x'.repeat(70000) }), /too large/);
  const badTypeB64 = Buffer.from(JSON.stringify({ t: 'pranswer', s: 'v=0' }), 'utf8').toString('base64');
  assert.throws(() => unpackSignal(badTypeB64), /Invalid signal payload/);

  const hostEngine = new GameEngine({ storage: null });
  hostEngine.startGame(1, 2);
  hostEngine.score = 1250;
  hostEngine.choppers[1].x = 420;
  const snap = createStateSnapshot(hostEngine);

  const guestEngine = new GameEngine({ storage: null });
  guestEngine.startGame(1, 2);
  applyStateSnapshot(guestEngine, snap);
  assert.equal(guestEngine.score, 1250);
  assert.equal(guestEngine.choppers[1].x, 420);
});

test('Spatial navigation computes 360-degree offscreen pointers, active waypoints, and responsive minimap layout', async () => {
  const {
    computeOffscreenIndicator,
    collectNavigationWaypoints,
    computeMinimapLayout
  } = await import('../src/navigation.js');

  const margins = { left: 30, right: 40, top: 80, bottom: 90 };
  const inside = computeOffscreenIndicator({ x: 180, y: 360 }, 360, 740, margins);
  assert.equal(inside.offscreen, false);

  for (const pt of [
    { x: -120, y: 360 },
    { x: 640, y: 360 },
    { x: 180, y: -90 },
    { x: 180, y: 980 },
    { x: 700, y: -150 }
  ]) {
    const out = computeOffscreenIndicator(pt, 360, 740, margins);
    assert.equal(out.offscreen, true);
    assert.ok(out.x >= margins.left && out.x <= 360 - margins.right, `x=${out.x} out of safe bounds`);
    assert.ok(out.y >= margins.top && out.y <= 740 - margins.bottom, `y=${out.y} out of safe bounds`);
    assert.ok(Number.isFinite(out.angle));
  }

  const engine = new GameEngine({ storage: null });
  engine.startGame(1, 1);
  engine.passengers[0].state = 'waiting';
  engine.passengers[1].state = 'swimming';
  const emptyWaypoints = collectNavigationWaypoints(engine);
  assert.equal(emptyWaypoints[0].kind, 'sos');
  assert.ok(emptyWaypoints.some((w) => w.kind === 'passenger'));

  // Carrying a passenger adds destination waypoint and hides non-panicking waiting passengers
  engine.choppers[0].passenger = engine.passengers[0];
  engine.passengers[0].state = 'aboard';
  engine.passengers[1].state = 'waiting';
  engine.passengers[1].panic = false;
  engine.passengers[2].state = 'waiting';
  engine.passengers[2].panic = false;
  const carryingWaypoints = collectNavigationWaypoints(engine);
  assert.equal(carryingWaypoints.length, 1);
  assert.equal(carryingWaypoints[0].kind, 'destination');
  assert.equal(carryingWaypoints[0].padId, engine.passengers[0].toPad);

  // Minimap bounds on mobile portrait & desktop for both 960 and 2800 worlds
  for (const [sw, sh, ww, hudB] of [
    [360, 740, 960, 72],
    [360, 740, 2800, 72],
    [1280, 720, 960, 46],
    [1280, 720, 2800, 46]
  ]) {
    const mm = computeMinimapLayout(ww, 600, sw, sh, hudB);
    assert.ok(mm.y >= hudB + 8, `Minimap y=${mm.y} must stay below HUD bottom=${hudB}`);
    assert.ok(mm.x >= 10 && mm.x + mm.w <= sw - 20, `Minimap x/w out of bounds for ${sw}x${sh}`);
    assert.ok(mm.y + mm.h <= sh - 80, `Minimap bottom overlaps touch controls for ${sw}x${sh}`);
  }
});

test('Rescue rope catches swimming passenger from high hover and actively hoists them aboard', () => {
  const engine = new GameEngine({ storage: null });
  engine.startGame(1, 1);
  const p = engine.passengers[0];
  const heli = engine.choppers[0];

  p.state = 'swimming';
  p.x = 500;
  p.y = engine.waterY;
  p.drownTimer = 15;

  // Hover 120px above the water — far above the water surface!
  heli.landed = false;
  heli.x = 500;
  heli.y = engine.waterY - 120;
  heli.vy = 0;

  engine.update(1 / 60, { p1: {} });
  assert.equal(p.state, 'hoisting');
  assert.ok(heli.rescueRopeLen >= 100, 'Rope should latch onto swimmer from high hover');

  // Keep hovering safely high above water; rope hoists passenger all the way up
  for (let i = 0; i < 90; i++) {
    heli.y = engine.waterY - 120;
    heli.vy = 0;
    engine.update(1 / 60, { p1: { up: true } });
    if (p.state === 'aboard') break;
  }
  assert.equal(p.state, 'aboard');
  assert.equal(heli.passenger, p);
  assert.equal(heli.rescueRopeLen, 0);
});

test('Health & Stamina boost pickups repair hull and grant zero-drain turbo flight', () => {
  const engine = new GameEngine({ storage: null });
  engine.startGame(1, 1);
  const heli = engine.choppers[0];

  // Test Health boost repair
  heli.hull = 1;
  engine.boosts = [new Boost(300, 260, 'health', false)];
  heli.landed = false;
  heli.x = 300;
  heli.y = 260;
  engine.update(1 / 60, { p1: {} });
  assert.equal(heli.hull, 2);

  // Test Stamina boost refill & zero-drain pedaling
  heli.stamina = 20;
  engine.boosts = [new Boost(320, 260, 'stamina', false)];
  heli.x = 320;
  heli.y = 260;
  engine.update(1 / 60, { p1: { up: true } });
  assert.ok(heli.stamina >= 88, `Stamina boost should refill stamina, got ${heli.stamina}`);
  assert.ok(heli.staminaBoostTimer > 0, 'Stamina boost should activate turbo timer');

  const boostedStamina = heli.stamina;
  for (let i = 0; i < 30; i++) {
    engine.update(1 / 60, { p1: { up: true } });
  }
  assert.ok(heli.stamina >= boostedStamina, 'Pedaling during turbo boost must not drain stamina');
});

test('Tighter enemy hitboxes allow near-misses and only hurt on genuine body contact', () => {
  const engine = new GameEngine({ storage: null });
  engine.startGame(3, 1); // Level 3 has Triceratops at enemies[0]
  const tricera = engine.enemies[0];
  const heli = engine.choppers[0];

  // Near-miss flying clearly above Triceratops back
  heli.landed = false;
  heli.invulnTimer = 0;
  heli.x = tricera.x;
  heli.y = tricera.y - 42;
  heli.vy = 0;
  engine.update(1 / 60, { p1: {} });
  assert.equal(heli.hull, MAX_HULL, 'Flying 42px above triceratops pad should not trigger damage');

  // Direct overlap hits body
  heli.invulnTimer = 0;
  heli.x = tricera.x;
  heli.y = tricera.y - 16;
  engine.update(1 / 60, { p1: {} });
  assert.equal(heli.hull, MAX_HULL - 1, 'Genuine body overlap with triceratops should deal 1 damage');
});
