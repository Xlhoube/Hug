import { APP_VERSION, FIXED_DT, MAX_HULL } from './constants.js';
import { SoundEngine } from './audio.js';
import { LEVELS, findLevelByPassword } from './levels.js';
import { GameEngine } from './game.js';
import { GameRenderer } from './renderer.js';
import { ThreeRenderer } from './renderer3d.js';
import { checkForAppUpdate, getEffectiveAppVersion, installAppUpdate } from './updater.js';
import { CoopNetworkManager, applyStateSnapshot } from './network.js';

const canvas3d = document.getElementById('game-canvas-3d');
const canvas = document.getElementById('game-canvas');
const canvasWrapper = canvas ? canvas.parentElement : null;
const renderer3d = new ThreeRenderer(canvas3d, canvas);
const renderer2d = new GameRenderer(canvas);
const audio = new SoundEngine();

const ui = {
  hudBar: document.querySelector('.hud-bar'),
  hudLevelLabel: document.getElementById('hud-level-label'),
  hudLevelVal: document.getElementById('hud-level-val'),
  hudRescuedLabel: document.getElementById('hud-rescued-label'),
  hudRescuedVal: document.getElementById('hud-rescued-val'),
  hudScoreLabel: document.getElementById('hud-score-label'),
  hudScoreVal: document.getElementById('hud-score-val'),
  hudComboBadge: document.getElementById('hud-combo-badge'),
  hudHullLabel: document.getElementById('hud-hull-label'),
  hudHullHearts: document.getElementById('hud-hull-hearts'),
  hudStaminaLabel: document.getElementById('hud-stamina-label'),
  hudStaminaFill: document.getElementById('hud-stamina-fill'),
  hudFloodLabel: document.getElementById('hud-flood-label'),
  hudFloodFill: document.getElementById('hud-flood-fill'),
  uiHudMenuLbl: document.getElementById('ui-hud-menu-lbl'),

  btnPause: document.getElementById('btn-pause'),
  crtOverlay: document.getElementById('crt-overlay'),
  levelBanner: document.getElementById('level-banner'),

  overlayTitle: document.getElementById('overlay-title'),
  overlayMenu: document.getElementById('overlay-menu'),
  overlayComplete: document.getElementById('overlay-complete'),
  overlayGameover: document.getElementById('overlay-gameover'),

  uiGameTitle: document.getElementById('ui-game-title'),
  uiSubtitle: document.getElementById('ui-subtitle'),
  uiTagline: document.getElementById('ui-tagline'),
  btnPlay: document.getElementById('btn-play'),
  btnOpenMenu: document.getElementById('btn-open-menu'),

  uiMenuTitle: document.getElementById('ui-menu-title'),
  btnMenuClose: document.getElementById('btn-menu-close'),
  tabBtnOptions: document.getElementById('tab-btn-options'),
  tabBtnLevels: document.getElementById('tab-btn-levels'),
  tabBtnCoop: document.getElementById('tab-btn-coop'),
  tabBtnHelp: document.getElementById('tab-btn-help'),
  tabPanelOptions: document.getElementById('tab-panel-options'),
  tabPanelLevels: document.getElementById('tab-panel-levels'),
  tabPanelCoop: document.getElementById('tab-panel-coop'),
  tabPanelHelp: document.getElementById('tab-panel-help'),

  coopStatusBadge: document.getElementById('coop-status-badge'),
  btnLanHost: document.getElementById('btn-lan-host'),
  btnLanJoin: document.getElementById('btn-lan-join'),
  btnLanAccept: document.getElementById('btn-lan-accept'),
  btnCoopCopy: document.getElementById('btn-coop-copy'),
  coopSignalOut: document.getElementById('coop-signal-out'),
  coopSignalIn: document.getElementById('coop-signal-in'),
  btnBtConnect: document.getElementById('btn-bt-connect'),
  btnCoopDisconnect: document.getElementById('btn-coop-disconnect'),

  menuGameActions: document.getElementById('menu-game-actions'),
  btnResume: document.getElementById('btn-resume'),
  btnPauseRestart: document.getElementById('btn-pause-restart'),
  btnPauseMenu: document.getElementById('btn-pause-menu'),

  btnMode1p: document.getElementById('btn-mode-1p'),
  btnMode2p: document.getElementById('btn-mode-2p'),
  uiVolumeLabel: document.getElementById('ui-volume-label'),
  volumeSlider: document.getElementById('volume-slider'),
  volumeVal: document.getElementById('volume-val'),

  btnMusic: document.getElementById('btn-music'),
  btnSfx: document.getElementById('btn-sfx'),
  btnGfx: document.getElementById('btn-gfx'),
  btnFullscreen: document.getElementById('btn-fullscreen'),
  btnCrt: document.getElementById('btn-crt'),
  btnTouchToggle: document.getElementById('btn-touch-toggle'),
  btnLang: document.getElementById('btn-lang'),
  btnReplayIntro: document.getElementById('btn-replay-intro'),
  btnUpdateCheck: document.getElementById('btn-update-check'),

  overlayIntro: document.getElementById('overlay-intro'),
  introVideo: document.getElementById('intro-video'),
  introFallback: document.getElementById('intro-fallback'),
  introFallbackBros: document.getElementById('intro-fallback-bros'),
  introFallbackUgh: document.getElementById('intro-fallback-ugh'),
  introStagePill: document.getElementById('intro-stage-pill'),
  uiIntroTapHint: document.getElementById('ui-intro-tap-hint'),

  overlayUpdate: document.getElementById('overlay-update'),
  btnUpdateClose: document.getElementById('btn-update-close'),
  uiUpdateTitle: document.getElementById('ui-update-title'),
  uiUpdateVersions: document.getElementById('ui-update-versions'),
  uiUpdateStatus: document.getElementById('ui-update-status'),
  updateProgressWrap: document.getElementById('update-progress-wrap'),
  updateProgressFill: document.getElementById('update-progress-fill'),
  updateProgressPct: document.getElementById('update-progress-pct'),
  btnUpdateInstall: document.getElementById('btn-update-install'),
  btnUpdateLater: document.getElementById('btn-update-later'),

  uiLockedHint: document.getElementById('ui-locked-hint'),
  levelsGrid: document.getElementById('levels-grid'),
  passwordForm: document.getElementById('password-form'),
  passwordInput: document.getElementById('password-input'),
  btnPasswordGo: document.getElementById('btn-password-go'),
  passwordFeedback: document.getElementById('password-feedback'),

  uiP1Label: document.getElementById('ui-p1-label'),
  uiP1Keys: document.getElementById('ui-p1-keys'),
  uiP2Label: document.getElementById('ui-p2-label'),
  uiP2Keys: document.getElementById('ui-p2-keys'),
  uiPauseHint: document.getElementById('ui-pause-hint'),
  uiRule1: document.getElementById('ui-rule-1'),
  uiRule2: document.getElementById('ui-rule-2'),
  uiRule3: document.getElementById('ui-rule-3'),
  uiRule4: document.getElementById('ui-rule-4'),

  uiCompleteTitle: document.getElementById('ui-complete-title'),
  uiCompleteSub: document.getElementById('ui-complete-sub'),
  uiStarsDisplay: document.getElementById('ui-stars-display'),
  statRescuesLbl: document.getElementById('stat-rescues-lbl'),
  statRescuesVal: document.getElementById('stat-rescues-val'),
  statTimeLbl: document.getElementById('stat-time-lbl'),
  statTimeVal: document.getElementById('stat-time-val'),
  statHullLbl: document.getElementById('stat-hull-lbl'),
  statHullVal: document.getElementById('stat-hull-val'),
  statTotalLbl: document.getElementById('stat-total-lbl'),
  statTotalVal: document.getElementById('stat-total-val'),
  nextPasswordBox: document.getElementById('next-password-box'),
  uiNextPwdLbl: document.getElementById('ui-next-pwd-lbl'),
  uiNextPwdVal: document.getElementById('ui-next-pwd-val'),
  btnNextLevel: document.getElementById('btn-next-level'),
  btnCompleteReplay: document.getElementById('btn-complete-replay'),
  btnCompleteMenu: document.getElementById('btn-complete-menu'),

  uiGameoverTitle: document.getElementById('ui-gameover-title'),
  uiGameoverReason: document.getElementById('ui-gameover-reason'),
  uiGoScoreLbl: document.getElementById('ui-go-score-lbl'),
  uiGoScoreVal: document.getElementById('ui-go-score-val'),
  btnRetry: document.getElementById('btn-retry'),
  btnGoMenu: document.getElementById('btn-go-menu'),

  touchControls: document.getElementById('touch-controls'),
  touchDpad: document.getElementById('touch-dpad'),
  touchLeft: document.getElementById('touch-left'),
  touchRight: document.getElementById('touch-right'),
  touchUp: document.getElementById('touch-up'),
  touchAction: document.getElementById('touch-action')
};

let selectedPlayers = 1;
let crtEnabled = false;
let gfxMode = renderer3d.supported ? '3d' : '2d';
let menuOpen = false;
let introActive = false;
let activeMenuTab = 'options';
let touchEnabled =
  'ontouchstart' in window ||
  navigator.maxTouchPoints > 0 ||
  Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
let bannerTimer = 0;

const keysDown = new Set();
const touchState = { left: false, right: false, up: false, action: false };

let engine = null;
engine = new GameEngine({
  audio,
  lang: 'pt',
  onStateChange: () => {
    if (engine) syncOverlays();
  }
});

function showBanner(msg, seconds = 5.5) {
  ui.levelBanner.textContent = msg;
  ui.levelBanner.classList.remove('hidden');
  bannerTimer = seconds;
}

function isFullscreenActive() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

function syncOptionButtons() {
  ui.btnMusic.textContent = audio.musicEnabled ? engine.t('musicOn') : engine.t('musicOff');
  ui.btnMusic.classList.toggle('active-toggle', audio.musicEnabled);
  ui.btnMusic.classList.toggle('muted', !audio.musicEnabled);

  ui.btnSfx.textContent = audio.sfxEnabled ? engine.t('sfxOn') : engine.t('sfxOff');
  ui.btnSfx.classList.toggle('active-toggle', audio.sfxEnabled);
  ui.btnSfx.classList.toggle('muted', !audio.sfxEnabled);

  const isPixel = gfxMode === '2d';
  ui.btnGfx.textContent = isPixel ? engine.t('gfx2dFull') : engine.t('gfx3dFull');
  ui.btnGfx.classList.toggle('active-toggle', !isPixel);
  ui.btnGfx.disabled = !renderer3d.supported;

  const fsOn = isFullscreenActive();
  ui.btnFullscreen.textContent = fsOn ? engine.t('fullscreenOn') : engine.t('fullscreenOff');
  ui.btnFullscreen.classList.toggle('active-toggle', fsOn);

  ui.btnCrt.textContent = crtEnabled ? engine.t('crtOn') : engine.t('crtOff');
  ui.btnCrt.classList.toggle('active-toggle', crtEnabled);

  ui.btnTouchToggle.textContent = touchEnabled ? engine.t('touchOn') : engine.t('touchOff');
  ui.btnTouchToggle.classList.toggle('active-toggle', touchEnabled);

  ui.btnLang.textContent = `${engine.t('langLabel')}: ${engine.lang.toUpperCase()}`;
}

function selectMenuTab(tabName) {
  activeMenuTab = tabName;
  const isOpt = tabName === 'options';
  const isLvl = tabName === 'levels';
  const isCoop = tabName === 'coop';
  const isHelp = tabName === 'help';

  ui.tabBtnOptions.classList.toggle('active', isOpt);
  ui.tabBtnLevels.classList.toggle('active', isLvl);
  if (ui.tabBtnCoop) ui.tabBtnCoop.classList.toggle('active', isCoop);
  ui.tabBtnHelp.classList.toggle('active', isHelp);

  ui.tabBtnOptions.setAttribute('aria-selected', String(isOpt));
  ui.tabBtnLevels.setAttribute('aria-selected', String(isLvl));
  if (ui.tabBtnCoop) ui.tabBtnCoop.setAttribute('aria-selected', String(isCoop));
  ui.tabBtnHelp.setAttribute('aria-selected', String(isHelp));

  ui.tabPanelOptions.classList.toggle('hidden', !isOpt);
  ui.tabPanelLevels.classList.toggle('hidden', !isLvl);
  if (ui.tabPanelCoop) ui.tabPanelCoop.classList.toggle('hidden', !isCoop);
  ui.tabPanelHelp.classList.toggle('hidden', !isHelp);

  if (isLvl) {
    renderLevelsGrid();
  }
}

function openUnifiedMenu(tabName = 'options') {
  if (engine.state === 'playing') {
    engine.togglePause();
  }
  menuOpen = true;
  selectMenuTab(tabName);
  ui.passwordFeedback.textContent = '';
  ui.overlayMenu.classList.remove('hidden');
  syncMenuGameActions();
  syncOptionButtons();
  syncTouchControlsVisibility();
}

function closeUnifiedMenu() {
  menuOpen = false;
  ui.overlayMenu.classList.add('hidden');
  if (engine.state === 'paused') {
    engine.togglePause();
  }
  syncTouchControlsVisibility();
}

function syncMenuGameActions() {
  const inGame = engine.state === 'paused' || engine.state === 'playing';
  ui.menuGameActions.classList.toggle('hidden', !inGame);
}

function applyLocalization() {
  ui.hudLevelLabel.textContent = engine.t('levelLabel');
  ui.hudRescuedLabel.textContent = engine.t('rescuedLabel');
  ui.hudScoreLabel.textContent = engine.t('scoreLabel');
  ui.hudHullLabel.textContent = engine.t('hullLabel');
  ui.hudStaminaLabel.textContent = engine.t('staminaLabel');
  ui.hudFloodLabel.textContent = engine.t('floodLabel');
  ui.uiHudMenuLbl.textContent = engine.t('menuBtnShort');

  ui.uiGameTitle.textContent = engine.t('gameTitle');
  ui.uiSubtitle.textContent = engine.t('subtitle');
  ui.uiTagline.textContent = engine.t('tagline');
  if (ui.uiIntroTapHint) ui.uiIntroTapHint.textContent = engine.t('introTapHint');
  ui.btnPlay.textContent = engine.t('startGame');
  ui.btnOpenMenu.textContent = engine.t('menuTitle');

  ui.uiMenuTitle.textContent = engine.t('menuTitle');
  ui.tabBtnOptions.textContent = engine.t('tabOptions');
  ui.tabBtnLevels.textContent = engine.t('levelsBtn');
  ui.tabBtnHelp.textContent = engine.t('howToPlayBtn');

  ui.btnMode1p.textContent = engine.t('playSolo');
  ui.btnMode2p.textContent = engine.t('playCoop');
  ui.uiVolumeLabel.textContent = engine.t('volumeLabel');
  ui.btnResume.textContent = engine.t('resumeBtn');
  ui.btnPauseRestart.textContent = engine.t('restartBtn');
  ui.btnPauseMenu.textContent = engine.t('menuBtn');

  ui.uiLockedHint.textContent = engine.t('lockedHint');
  ui.passwordInput.placeholder = engine.t('passwordPlaceholder');
  ui.btnPasswordGo.textContent = engine.t('passwordGo');

  ui.uiP1Label.textContent = engine.t('p1Label');
  ui.uiP1Keys.textContent = engine.t('p1Keys');
  ui.uiP2Label.textContent = engine.t('p2Label');
  ui.uiP2Keys.textContent = engine.t('p2Keys');
  ui.uiPauseHint.textContent = engine.t('pauseKeyHint');
  ui.uiRule1.textContent = engine.t('rule1');
  ui.uiRule2.textContent = engine.t('rule2');
  ui.uiRule3.textContent = engine.t('rule3');
  ui.uiRule4.textContent = engine.t('rule4');

  ui.statRescuesLbl.textContent = engine.t('statRescues');
  ui.statTimeLbl.textContent = engine.t('statTime');
  ui.statHullLbl.textContent = engine.t('statHull');
  ui.statTotalLbl.textContent = engine.t('statTotal');
  ui.uiNextPwdLbl.textContent = engine.t('nextPasswordLabel');
  ui.btnNextLevel.textContent = engine.t('nextLevelBtn');
  ui.btnCompleteReplay.textContent = engine.t('restartBtn');
  ui.btnCompleteMenu.textContent = engine.t('menuBtn');

  ui.uiGameoverTitle.textContent = engine.t('gameOverTitle');
  ui.uiGoScoreLbl.textContent = engine.t('scoreLabel');
  ui.btnRetry.textContent = engine.t('restartBtn');
  ui.btnGoMenu.textContent = engine.t('menuBtn');

  document.documentElement.lang = engine.lang;

  document.querySelector('[data-touch="left"]').textContent = engine.t('touchLeft');
  document.querySelector('[data-touch="right"]').textContent = engine.t('touchRight');
  document.querySelector('[data-touch="up"]').textContent = engine.t('touchUp');
  document.querySelector('[data-touch="action"]').textContent = engine.t('touchAction');

  syncOptionButtons();
  renderLevelsGrid();
  syncHud();
  syncTouchControlsVisibility();
}

function renderLevelsGrid() {
  ui.levelsGrid.innerHTML = '';
  for (const lvl of LEVELS) {
    const unlocked = Boolean(lvl.isSpecial) || lvl.id <= engine.progress.unlockedLevel;
    const stars = engine.progress.stars[lvl.id] || 0;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'level-card';
    btn.disabled = !unlocked;
    const name = engine.lang === 'en' ? lvl.nameEn : lvl.namePt;
    const starsStr = unlocked ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '🔒';

    const numSpan = document.createElement('span');
    numSpan.className = 'level-card-num';
    numSpan.textContent = `${engine.t('levelLabel')} ${lvl.id}`;

    const nameSpan = document.createElement('span');
    nameSpan.className = 'level-card-name';
    nameSpan.textContent = name;

    const starsSpan = document.createElement('span');
    starsSpan.className = 'level-card-stars';
    starsSpan.textContent = starsStr;

    btn.append(numSpan, nameSpan, starsSpan);
    btn.addEventListener('click', () => {
      audio.unlock();
      audio.playUiClick();
      menuOpen = false;
      ui.overlayMenu.classList.add('hidden');
      startAndNotify(lvl.id);
    });
    ui.levelsGrid.appendChild(btn);
  }
}

function syncTouchControlsVisibility() {
  const updateOpen = Boolean(ui.overlayUpdate && !ui.overlayUpdate.classList.contains('hidden'));
  const showTouch = Boolean(
    touchEnabled &&
    engine &&
    engine.state === 'playing' &&
    !introActive &&
    !menuOpen &&
    !updateOpen
  );
  if (ui.touchControls) {
    ui.touchControls.classList.toggle('hidden', !showTouch);
  }
  if (!showTouch && (touchState.left || touchState.right || touchState.up || touchState.action)) {
    clearAllInputs();
  }
  if (ui.hudBar) {
    ui.hudBar.classList.toggle('hidden', Boolean(introActive));
  }
}

function syncOverlays() {
  ui.overlayTitle.classList.toggle('hidden', engine.state !== 'title');
  ui.overlayGameover.classList.toggle('hidden', engine.state !== 'game_over');

  const isWin = engine.state === 'level_complete' || engine.state === 'campaign_victory';
  ui.overlayComplete.classList.toggle('hidden', !isWin);

  if (engine.state === 'paused') {
    menuOpen = true;
    ui.overlayMenu.classList.remove('hidden');
  } else if (!menuOpen) {
    ui.overlayMenu.classList.add('hidden');
  }
  syncMenuGameActions();

  if (isWin) {
    const st = engine.lastStats;
    const isFinal = engine.state === 'campaign_victory';
    ui.uiCompleteTitle.textContent = isFinal
      ? engine.t('campaignVictoryTitle')
      : engine.t('levelCompleteTitle');
    ui.uiCompleteSub.textContent = engine.t('campaignVictorySub');
    ui.uiCompleteSub.classList.toggle('hidden', !isFinal);
    ui.uiStarsDisplay.textContent = '★'.repeat(st.stars) + '☆'.repeat(3 - st.stars);
    ui.statRescuesVal.textContent = String(st.rescuesScore);
    ui.statTimeVal.textContent = String(st.timeBonus);
    ui.statHullVal.textContent = String(st.hullBonus);
    ui.statTotalVal.textContent = String(st.totalLevelScore);
    ui.nextPasswordBox.classList.toggle('hidden', !st.nextPassword);
    ui.uiNextPwdVal.textContent = st.nextPassword;
    ui.btnNextLevel.classList.toggle('hidden', isFinal);
  }

  if (engine.state === 'game_over') {
    ui.uiGameoverReason.textContent = engine.t(engine.gameOverReason || 'reasonCrash');
    ui.uiGoScoreVal.textContent = String(engine.score);
  }

  if (engine.state !== 'playing') {
    ui.levelBanner.classList.add('hidden');
    ui.touchUp.classList.remove('hint-pulse');
  }

  renderLevelsGrid();
  syncHud();
  syncTouchControlsVisibility();
}

function syncHud() {
  const lvl = engine.level;
  const lvlName = engine.lang === 'en' ? lvl.nameEn : lvl.namePt;
  ui.hudLevelVal.textContent = `${lvl.id} — ${lvlName}`;

  const totalP = engine.passengers.length;
  const doneP = engine.getDeliveredCount();
  ui.hudRescuedVal.textContent = `${doneP} / ${totalP}`;
  ui.hudScoreVal.textContent = String(engine.score);

  if (engine.combo > 1) {
    ui.hudComboBadge.textContent = `x${engine.combo}`;
    ui.hudComboBadge.classList.remove('hidden');
  } else {
    ui.hudComboBadge.classList.add('hidden');
  }

  const p1 = engine.choppers[0];
  const p2 = engine.choppers[1];
  if (p1) {
    const h1 = '♥'.repeat(p1.hull) + '♡'.repeat(Math.max(0, MAX_HULL - p1.hull));
    if (p2) {
      const h2 = '♥'.repeat(p2.hull) + '♡'.repeat(Math.max(0, MAX_HULL - p2.hull));
      ui.hudHullHearts.textContent = `${h1} | ${h2}`;
    } else {
      ui.hudHullHearts.textContent = h1;
    }
    const minStam = p2 && p2.alive ? Math.min(p1.stamina, p2.stamina) : p1.stamina;
    const anyTurbo = (p1 && p1.staminaBoostTimer > 0) || (p2 && p2.alive && p2.staminaBoostTimer > 0);
    ui.hudStaminaFill.style.width = `${Math.max(0, Math.min(100, minStam))}%`;
    ui.hudStaminaFill.classList.toggle('turbo', Boolean(anyTurbo));
  }

  const floodPct = Math.max(0, Math.min(100, engine.getFloodRatio() * 100));
  ui.hudFloodFill.style.width = `${floodPct.toFixed(1)}%`;

  const showLiftoffHint =
    engine.state === 'playing' &&
    engine.levelTime < 6 &&
    Boolean(p1 && p1.landed);
  ui.touchUp.classList.toggle('hint-pulse', showLiftoffHint);
}

function startAndNotify(levelId) {
  engine.startGame(levelId, selectedPlayers);
  const tip = engine.lang === 'en' ? engine.level.tipEn : engine.level.tipPt;
  showBanner(`${engine.t('levelLabel')} ${engine.level.id}: ${tip}`, 6.0);
}

function applyGfxMode() {
  const isPixel = gfxMode === '2d';
  if (canvasWrapper) {
    canvasWrapper.classList.toggle('pixel-mode', isPixel);
  }
  syncOptionButtons();
  if (isPixel) {
    renderer2d.resize();
  } else {
    renderer3d.resize();
  }
}

function setTouchEnabled(enabled) {
  touchEnabled = Boolean(enabled);
  syncTouchControlsVisibility();
  syncOptionButtons();
}

// Unified Menu & Button Wiring
ui.btnPlay.addEventListener('click', () => {
  audio.unlock();
  audio.playUiClick();
  startAndNotify(1);
});

ui.btnOpenMenu.addEventListener('click', () => {
  audio.unlock();
  audio.playUiClick();
  openUnifiedMenu('options');
});

ui.btnPause.addEventListener('click', () => {
  audio.unlock();
  audio.playUiClick();
  if (menuOpen) {
    closeUnifiedMenu();
  } else {
    openUnifiedMenu('options');
  }
});

ui.btnMenuClose.addEventListener('click', () => {
  audio.playUiClick();
  closeUnifiedMenu();
});

ui.tabBtnOptions.addEventListener('click', () => {
  audio.playUiClick();
  selectMenuTab('options');
});
ui.tabBtnLevels.addEventListener('click', () => {
  audio.playUiClick();
  selectMenuTab('levels');
});
ui.tabBtnHelp.addEventListener('click', () => {
  audio.playUiClick();
  selectMenuTab('help');
});

if (ui.tabBtnCoop) {
  ui.tabBtnCoop.addEventListener('click', () => {
    audio.playUiClick();
    selectMenuTab('coop');
  });
}

const coopNet = new CoopNetworkManager({
  onStatus: (msg, isConn, role) => {
    if (ui.coopStatusBadge) {
      ui.coopStatusBadge.textContent = `Estado: ${msg}`;
    }
    if (isConn) {
      selectedPlayers = 2;
      ui.btnMode2p.classList.add('active');
      ui.btnMode1p.classList.remove('active');
      if (role === 'host' && engine.state === 'playing' && engine.playersCount < 2) {
        engine.startGame(engine.level.id, 2);
      }
    }
  },
  onStateSnapshot: (snap) => {
    if (coopNet.role === 'guest') {
      applyStateSnapshot(engine, snap);
    }
  }
});

if (ui.btnLanHost) {
  ui.btnLanHost.addEventListener('click', async () => {
    audio.unlock();
    audio.playUiClick();
    try {
      const code = await coopNet.createLanHostOffer();
      if (ui.coopSignalOut) ui.coopSignalOut.value = code;
    } catch (err) {
      if (ui.coopStatusBadge) ui.coopStatusBadge.textContent = `Erro: ${err.message}`;
    }
  });
}

if (ui.btnLanJoin) {
  ui.btnLanJoin.addEventListener('click', async () => {
    audio.unlock();
    audio.playUiClick();
    try {
      const offer = ui.coopSignalIn ? ui.coopSignalIn.value : '';
      const answer = await coopNet.joinLanAsGuest(offer);
      if (ui.coopSignalOut) ui.coopSignalOut.value = answer;
    } catch (err) {
      if (ui.coopStatusBadge) ui.coopStatusBadge.textContent = `Erro: ${err.message}`;
    }
  });
}

if (ui.btnLanAccept) {
  ui.btnLanAccept.addEventListener('click', async () => {
    audio.unlock();
    audio.playUiClick();
    try {
      const ans = ui.coopSignalIn ? ui.coopSignalIn.value : '';
      await coopNet.acceptLanHostAnswer(ans);
    } catch (err) {
      if (ui.coopStatusBadge) ui.coopStatusBadge.textContent = `Erro: ${err.message}`;
    }
  });
}

if (ui.btnCoopCopy) {
  ui.btnCoopCopy.addEventListener('click', async () => {
    audio.playUiClick();
    const val = ui.coopSignalOut ? ui.coopSignalOut.value : '';
    if (!val) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(val);
      } else if (ui.coopSignalOut) {
        ui.coopSignalOut.select();
        document.execCommand('copy');
      }
      if (ui.coopStatusBadge) ui.coopStatusBadge.textContent = 'Estado: Código copiado!';
    } catch {
      // ignore clipboard restrictions
    }
  });
}

if (ui.btnBtConnect) {
  ui.btnBtConnect.addEventListener('click', async () => {
    audio.unlock();
    audio.playUiClick();
    try {
      await coopNet.connectBluetooth('guest');
    } catch (err) {
      if (ui.coopStatusBadge) ui.coopStatusBadge.textContent = `Estado: ${err.message}`;
    }
  });
}

if (ui.btnCoopDisconnect) {
  ui.btnCoopDisconnect.addEventListener('click', () => {
    audio.playUiClick();
    coopNet.disconnect();
  });
}

ui.btnResume.addEventListener('click', () => {
  audio.playUiClick();
  closeUnifiedMenu();
});

ui.btnPauseRestart.addEventListener('click', () => {
  audio.playUiClick();
  menuOpen = false;
  ui.overlayMenu.classList.add('hidden');
  engine.restartLevel();
  const tip = engine.lang === 'en' ? engine.level.tipEn : engine.level.tipPt;
  showBanner(tip, 4.5);
});

ui.btnPauseMenu.addEventListener('click', () => {
  audio.playUiClick();
  menuOpen = false;
  ui.overlayMenu.classList.add('hidden');
  engine.startDemo();
});

ui.btnMode1p.addEventListener('click', () => {
  audio.unlock();
  audio.playUiClick();
  selectedPlayers = 1;
  ui.btnMode1p.classList.add('active');
  ui.btnMode2p.classList.remove('active');
});

ui.btnMode2p.addEventListener('click', () => {
  audio.unlock();
  audio.playUiClick();
  selectedPlayers = 2;
  ui.btnMode2p.classList.add('active');
  ui.btnMode1p.classList.remove('active');
});

ui.volumeSlider.addEventListener('input', () => {
  audio.unlock();
  const pct = Math.max(0, Math.min(150, Number(ui.volumeSlider.value) || 0));
  audio.setMasterVolume(pct / 100);
  ui.volumeVal.textContent = `${pct}%`;
});

ui.btnMusic.addEventListener('click', () => {
  audio.unlock();
  audio.setMusicEnabled(!audio.musicEnabled);
  syncOptionButtons();
});

ui.btnSfx.addEventListener('click', () => {
  audio.unlock();
  audio.setSfxEnabled(!audio.sfxEnabled);
  syncOptionButtons();
});

ui.btnGfx.addEventListener('click', () => {
  if (!renderer3d.supported) return;
  audio.unlock();
  audio.playUiClick();
  gfxMode = gfxMode === '3d' ? '2d' : '3d';
  applyGfxMode();
});

ui.btnFullscreen.addEventListener('click', () => {
  audio.unlock();
  audio.playUiClick();
  try {
    if (!isFullscreenActive()) {
      const req = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
      if (req) req.call(document.documentElement);
    } else {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) exit.call(document);
    }
  } catch {
    // ignore if sandbox disallows fullscreen API
  }
  syncOptionButtons();
});

document.addEventListener('fullscreenchange', () => {
  syncOptionButtons();
  if (gfxMode === '3d') renderer3d.resize();
  else renderer2d.resize();
});

ui.btnCrt.addEventListener('click', () => {
  crtEnabled = !crtEnabled;
  ui.crtOverlay.classList.toggle('hidden', !crtEnabled);
  syncOptionButtons();
});

ui.btnTouchToggle.addEventListener('click', () => {
  audio.unlock();
  setTouchEnabled(!touchEnabled);
});

ui.btnLang.addEventListener('click', () => {
  audio.unlock();
  audio.playUiClick();
  engine.setLang(engine.lang === 'pt' ? 'en' : 'pt');
  applyLocalization();
});

let effectiveAppVersion = APP_VERSION;
let latestUpdateInfo = null;
let lastUpdateCheckAt = 0;
let updateCheckInFlight = false;
let pendingUpdateModal = false;
let updatePromptDismissed = false;

// Remotion Cinematic Intro Player (Bros99StudioIntro + UghGameIntro)
let introFallbackTimers = [];
let introHideTimer = null;
let advanceActiveIntroClip = null;
let lastIntroTapMs = 0;

function clearIntroTimers() {
  for (const t of introFallbackTimers) clearTimeout(t);
  introFallbackTimers = [];
  if (introHideTimer) {
    clearTimeout(introHideTimer);
    introHideTimer = null;
  }
}

function finishIntro() {
  if (!introActive) return;
  introActive = false;
  advanceActiveIntroClip = null;
  clearIntroTimers();
  if (ui.introVideo) {
    ui.introVideo.classList.remove('is-playing');
    try {
      ui.introVideo.pause();
    } catch {
      // ignore pause errors
    }
  }
  if (ui.overlayIntro) {
    ui.overlayIntro.classList.add('fade-out');
    introHideTimer = setTimeout(() => {
      ui.overlayIntro.classList.add('hidden');
      ui.overlayIntro.classList.remove('fade-out');
    }, 360);
  }
  if (pendingUpdateModal && latestUpdateInfo && latestUpdateInfo.status === 'update_available') {
    pendingUpdateModal = false;
    openUpdateModal(latestUpdateInfo);
  }
  syncTouchControlsVisibility();
}

function runClipFallback(clip, onDone) {
  if (!introActive) return;
  if (!ui.introFallback || !ui.introFallbackBros || !ui.introFallbackUgh) {
    onDone();
    return;
  }
  if (ui.introVideo) ui.introVideo.classList.add('hidden');
  ui.introFallback.classList.remove('hidden');
  const isBros = clip.fallbackKey === 'bros';
  ui.introFallbackBros.classList.toggle('hidden', !isBros);
  ui.introFallbackUgh.classList.toggle('hidden', isBros);
  if (ui.introStagePill) ui.introStagePill.textContent = clip.label;

  introFallbackTimers.push(
    setTimeout(() => {
      if (!introActive) return;
      onDone();
    }, clip.fallbackMs)
  );
}

function playIntroSequence() {
  if (!ui.overlayIntro) return;
  clearIntroTimers();
  introActive = true;
  advanceActiveIntroClip = null;
  lastIntroTapMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  syncTouchControlsVisibility();
  ui.overlayIntro.classList.remove('hidden', 'fade-out');

  const clips = [
    {
      label: '1/2 · BROS99 STUDIOS',
      fallbackKey: 'bros',
      fallbackMs: 5000,
      sources: ['./bros99-intro.mp4', './public/bros99-intro.mp4', 'bros99-intro.mp4', 'public/bros99-intro.mp4']
    },
    {
      label: '2/2 · UGH! RESGATE PRÉ-HISTÓRICO',
      fallbackKey: 'ugh',
      fallbackMs: 6000,
      sources: ['./ugh-intro.mp4', './public/ugh-intro.mp4', 'ugh-intro.mp4', 'public/ugh-intro.mp4']
    }
  ];

  const video = ui.introVideo;

  const playClip = (clipIdx) => {
    if (!introActive) return;
    clearIntroTimers();
    if (clipIdx >= clips.length) {
      finishIntro();
      return;
    }

    const clip = clips[clipIdx];
    if (ui.introStagePill) ui.introStagePill.textContent = clip.label;

    const startFallback = () => {
      let fallbackDone = false;
      const doneFallback = () => {
        if (!introActive || fallbackDone) return;
        fallbackDone = true;
        advanceActiveIntroClip = null;
        clearIntroTimers();
        if (clipIdx + 1 >= clips.length) {
          finishIntro();
        } else {
          playClip(clipIdx + 1);
        }
      };
      advanceActiveIntroClip = doneFallback;
      runClipFallback(clip, doneFallback);
    };

    if (!video) {
      startFallback();
      return;
    }

    if (ui.introFallback) ui.introFallback.classList.add('hidden');
    video.classList.remove('hidden', 'is-playing');
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.autoplay = true;

    let clipSettled = false;
    let playAttemptedForIdx = -1;

    const advanceToNext = (immediate = false) => {
      if (!introActive || clipSettled) return;
      clipSettled = true;
      advanceActiveIntroClip = null;
      clearIntroTimers();
      video.classList.remove('is-playing');
      try {
        video.pause();
      } catch {
        // ignore pause errors
      }
      if (clipIdx + 1 >= clips.length) {
        finishIntro();
        return;
      }
      if (immediate) {
        playClip(clipIdx + 1);
        return;
      }
      introFallbackTimers.push(
        setTimeout(() => {
          if (introActive) playClip(clipIdx + 1);
        }, 140)
      );
    };

    advanceActiveIntroClip = () => advanceToNext(true);

    const fallbackClip = () => {
      if (!introActive || clipSettled) return;
      clipSettled = true;
      clearIntroTimers();
      video.classList.remove('is-playing');
      try {
        video.pause();
      } catch {
        // ignore pause errors
      }
      startFallback();
    };

    const tryPlayCurrent = (srcIdx) => {
      if (!introActive || clipSettled || playAttemptedForIdx === srcIdx) return;
      playAttemptedForIdx = srcIdx;
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err) => {
          if (!introActive || clipSettled) return;
          if (err && err.name === 'NotAllowedError') {
            fallbackClip();
          }
        });
      }
    };

    const tryLoadSource = (srcIdx) => {
      if (!introActive || clipSettled) return;
      if (srcIdx >= clip.sources.length) {
        fallbackClip();
        return;
      }
      video.onloadeddata = () => tryPlayCurrent(srcIdx);
      video.oncanplay = () => tryPlayCurrent(srcIdx);
      video.onerror = () => tryLoadSource(srcIdx + 1);
      video.src = clip.sources[srcIdx];
      video.load();
    };

    video.onended = () => advanceToNext(false);
    video.ontimeupdate = () => {
      if (!introActive || clipSettled) return;
      if (video.currentTime > 0.04) {
        video.classList.add('is-playing');
      }
    };
    tryLoadSource(0);

    introFallbackTimers.push(
      setTimeout(() => {
        if (!introActive || clipSettled) return;
        const fallbackHidden = !ui.introFallback || ui.introFallback.classList.contains('hidden');
        if (fallbackHidden && (video.readyState < 2 || (video.paused && video.currentTime === 0))) {
          fallbackClip();
        }
      }, 2200)
    );
  };

  playClip(0);
}

if (ui.overlayIntro) {
  ui.overlayIntro.addEventListener('pointerdown', (e) => {
    if (!introActive) return;
    e.preventDefault();
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - lastIntroTapMs < 180) return;
    lastIntroTapMs = now;
    audio.unlock();
    audio.playUiClick();
    if (typeof advanceActiveIntroClip === 'function') {
      advanceActiveIntroClip();
    } else {
      finishIntro();
    }
  });
}

if (ui.btnReplayIntro) {
  ui.btnReplayIntro.addEventListener('click', () => {
    audio.unlock();
    audio.playUiClick();
    menuOpen = false;
    ui.overlayMenu.classList.add('hidden');
    playIntroSequence();
  });
}

function openUpdateModal(info) {
  if (!ui.overlayUpdate || !info) return;
  const isEn = engine.lang === 'en';
  if (ui.uiUpdateTitle) {
    ui.uiUpdateTitle.textContent = isEn ? 'New Update Available!' : 'Nova Atualização Disponível!';
  }
  if (ui.uiUpdateVersions) {
    ui.uiUpdateVersions.textContent = `v${effectiveAppVersion} → v${info.latestVersion}`;
  }
  if (ui.uiUpdateStatus) {
    ui.uiUpdateStatus.textContent = isEn
      ? `Version v${info.latestVersion} is ready to download and install.`
      : `A versão v${info.latestVersion} está pronta para descarregar e instalar.`;
  }
  if (ui.updateProgressWrap) ui.updateProgressWrap.classList.add('hidden');
  if (ui.updateProgressFill) ui.updateProgressFill.style.width = '0%';
  if (ui.updateProgressPct) ui.updateProgressPct.textContent = '0%';
  if (ui.btnUpdateInstall) {
    ui.btnUpdateInstall.disabled = false;
    ui.btnUpdateInstall.textContent = isEn ? 'Update Now' : 'Atualizar Agora';
  }
  if (ui.btnUpdateLater) {
    ui.btnUpdateLater.textContent = isEn ? 'Later' : 'Mais Tarde';
  }
  ui.overlayUpdate.classList.remove('hidden');
  syncTouchControlsVisibility();
}

function closeUpdateModal() {
  if (!ui.overlayUpdate) return;
  ui.overlayUpdate.classList.add('hidden');
  syncTouchControlsVisibility();
}

if (ui.btnUpdateClose) {
  ui.btnUpdateClose.addEventListener('click', () => {
    audio.playUiClick();
    updatePromptDismissed = true;
    closeUpdateModal();
  });
}

if (ui.btnUpdateLater) {
  ui.btnUpdateLater.addEventListener('click', () => {
    audio.playUiClick();
    updatePromptDismissed = true;
    closeUpdateModal();
  });
}

if (ui.btnUpdateInstall) {
  ui.btnUpdateInstall.addEventListener('click', async () => {
    audio.unlock();
    audio.playUiClick();
    if (!latestUpdateInfo || latestUpdateInfo.status !== 'update_available') return;
    const isEn = engine.lang === 'en';
    ui.btnUpdateInstall.disabled = true;
    ui.btnUpdateInstall.textContent = isEn ? 'Downloading...' : 'A descarregar...';
    if (ui.updateProgressWrap) ui.updateProgressWrap.classList.remove('hidden');
    if (ui.uiUpdateStatus) {
      ui.uiUpdateStatus.textContent = isEn
        ? 'Downloading update package...'
        : 'A descarregar o pacote de atualização...';
    }
    try {
      const result = await installAppUpdate(latestUpdateInfo, (ev) => {
        const pct = Math.max(0, Math.min(100, Number(ev?.percent) || 0));
        if (ui.updateProgressFill) ui.updateProgressFill.style.width = `${pct}%`;
        if (ui.updateProgressPct) ui.updateProgressPct.textContent = `${pct}%`;
      });
      if (result.status === 'permission_required') {
        ui.btnUpdateInstall.disabled = false;
        ui.btnUpdateInstall.textContent = isEn ? 'Try Again' : 'Tentar Novamente';
        if (ui.uiUpdateStatus) {
          ui.uiUpdateStatus.textContent = isEn
            ? 'Allow "Install unknown apps" in Android Settings, then tap Try Again.'
            : 'Autoriza "Instalar apps desconhecidas" nas Definições do Android e toca em Tentar Novamente.';
        }
        return;
      }
      if (result.status === 'installing') {
        if (ui.updateProgressFill) ui.updateProgressFill.style.width = '100%';
        if (ui.updateProgressPct) ui.updateProgressPct.textContent = '100%';
        if (ui.uiUpdateStatus) {
          ui.uiUpdateStatus.textContent = isEn
            ? 'Installer opened! Confirm the update on screen.'
            : 'Instalador aberto! Confirma a atualização no ecrã.';
        }
        ui.btnUpdateInstall.disabled = false;
        ui.btnUpdateInstall.textContent = isEn ? 'Reopen Installer' : 'Reabrir Instalador';
      } else {
        closeUpdateModal();
      }
    } catch (err) {
      ui.btnUpdateInstall.disabled = false;
      ui.btnUpdateInstall.textContent = isEn ? 'Retry Update' : 'Tentar Novamente';
      if (ui.uiUpdateStatus) {
        ui.uiUpdateStatus.textContent = isEn
          ? `Update failed: ${err?.message || 'unknown error'}`
          : `Falha ao atualizar: ${err?.message || 'erro desconhecido'}`;
      }
    }
  });
}

async function runUpdateCheck(manual = false) {
  if (!ui.btnUpdateCheck || updateCheckInFlight) return;
  updateCheckInFlight = true;
  lastUpdateCheckAt = Date.now();
  const isEn = engine.lang === 'en';
  try {
    effectiveAppVersion = await getEffectiveAppVersion(APP_VERSION);
    if (manual) {
      ui.btnUpdateCheck.textContent = isEn ? 'Checking...' : 'A verificar...';
    }
    const res = await checkForAppUpdate(effectiveAppVersion);
    latestUpdateInfo = res;
    if (res.status === 'update_available') {
      ui.btnUpdateCheck.textContent = isEn
        ? `Update APK (v${res.latestVersion})`
        : `Atualizar APK (v${res.latestVersion})`;
      ui.btnUpdateCheck.classList.add('active-toggle');
      if (manual) {
        openUpdateModal(res);
      } else if (!updatePromptDismissed) {
        if (introActive) {
          pendingUpdateModal = true;
        } else {
          openUpdateModal(res);
        }
      }
    } else if (res.status === 'up_to_date') {
      ui.btnUpdateCheck.textContent = isEn
        ? `Up to date (v${effectiveAppVersion})`
        : `Atualizado (v${effectiveAppVersion})`;
      ui.btnUpdateCheck.classList.remove('active-toggle');
      if (manual) {
        showBanner(
          isEn
            ? `You already have the latest version (v${effectiveAppVersion}).`
            : `Já tens a versão mais recente (v${effectiveAppVersion}).`,
          4.0
        );
      }
    } else if (res.status === 'private_or_not_found') {
      ui.btnUpdateCheck.textContent = isEn
        ? `Updates: Repo Private (v${effectiveAppVersion})`
        : `Atualizações: Repo Privado (v${effectiveAppVersion})`;
      ui.btnUpdateCheck.classList.remove('active-toggle');
      if (manual) {
        showBanner(
          isEn
            ? 'GitHub returned HTTP 404 (private repository). Make releases public to enable auto-updates.'
            : 'GitHub devolveu HTTP 404 (repositório privado). Torna as releases públicas para ativar atualizações.',
          6.5
        );
      }
    } else if (res.status === 'rate_limited' || res.status === 'error') {
      ui.btnUpdateCheck.textContent = isEn
        ? `Updates HTTP ${res.httpStatus} (v${effectiveAppVersion})`
        : `Atualizações HTTP ${res.httpStatus} (v${effectiveAppVersion})`;
      if (manual) {
        showBanner(
          isEn
            ? `Could not check updates (HTTP ${res.httpStatus}).`
            : `Não foi possível verificar atualizações (HTTP ${res.httpStatus}).`,
          5.0
        );
      }
    } else {
      ui.btnUpdateCheck.textContent = isEn
        ? `Updates Offline (v${effectiveAppVersion})`
        : `Atualizações Offline (v${effectiveAppVersion})`;
    }
  } finally {
    updateCheckInFlight = false;
  }
}

if (ui.btnUpdateCheck) {
  ui.btnUpdateCheck.addEventListener('click', () => {
    audio.unlock();
    audio.playUiClick();
    if (latestUpdateInfo && latestUpdateInfo.status === 'update_available') {
      openUpdateModal(latestUpdateInfo);
      return;
    }
    runUpdateCheck(true);
  });
  setTimeout(() => runUpdateCheck(false), 1200);
  window.addEventListener('online', () => runUpdateCheck(false));
}

ui.passwordForm.addEventListener('submit', (e) => {
  e.preventDefault();
  audio.unlock();
  const lvl = findLevelByPassword(ui.passwordInput.value);
  if (!lvl) {
    ui.passwordFeedback.textContent = engine.t('passwordInvalid');
    return;
  }
  engine.unlockLevel(lvl.id);
  ui.passwordFeedback.textContent = engine.t('passwordAccepted');
  audio.playBoard();
  menuOpen = false;
  ui.overlayMenu.classList.add('hidden');
  startAndNotify(lvl.id);
});

ui.btnNextLevel.addEventListener('click', () => {
  audio.unlock();
  audio.playUiClick();
  engine.nextLevel();
  const tip = engine.lang === 'en' ? engine.level.tipEn : engine.level.tipPt;
  showBanner(`${engine.t('levelLabel')} ${engine.level.id}: ${tip}`, 6.0);
});

ui.btnCompleteReplay.addEventListener('click', () => {
  audio.playUiClick();
  engine.restartLevel();
});

ui.btnCompleteMenu.addEventListener('click', () => {
  audio.playUiClick();
  engine.startDemo();
});

ui.btnRetry.addEventListener('click', () => {
  audio.unlock();
  audio.playUiClick();
  engine.restartLevel();
});

ui.btnGoMenu.addEventListener('click', () => {
  audio.playUiClick();
  engine.startDemo();
});

if (ui.levelBanner) {
  ui.levelBanner.addEventListener('click', () => {
    bannerTimer = 0;
    ui.levelBanner.classList.add('hidden');
  });
}

// Global first-gesture audio unlock + auto-show touch controls on real touch
const unlockAudioOnce = () => audio.unlock();
window.addEventListener('pointerdown', unlockAudioOnce, { passive: true });
window.addEventListener(
  'touchstart',
  () => {
    audio.unlock();
    if (!touchEnabled) {
      setTouchEnabled(true);
    }
  },
  { passive: true }
);

// Keyboard handling
window.addEventListener('keydown', (e) => {
  audio.unlock();
  if (introActive) {
    e.preventDefault();
    if (e.code === 'Escape') {
      finishIntro();
      return;
    }
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - lastIntroTapMs < 180) return;
    lastIntroTapMs = now;
    if (typeof advanceActiveIntroClip === 'function') {
      advanceActiveIntroClip();
    } else {
      finishIntro();
    }
    return;
  }
  if (document.activeElement === ui.passwordInput) return;

  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
    if (engine.state === 'playing' || engine.state === 'paused') {
      e.preventDefault();
    }
  }

  keysDown.add(e.code);

  if (e.code === 'KeyP' || e.code === 'Escape') {
    if (menuOpen) {
      closeUnifiedMenu();
    } else {
      openUnifiedMenu('options');
    }
  } else if (e.code === 'KeyR' && (engine.state === 'playing' || engine.state === 'game_over')) {
    engine.restartLevel();
  }
});

window.addEventListener('keyup', (e) => {
  keysDown.delete(e.code);
});

// Multi-touch Pointer Engine
const pointerSets = {
  left: new Set(),
  right: new Set(),
  up: new Set(),
  action: new Set()
};
const dpadPointers = new Map();

function syncTouchStateFromSets() {
  touchState.left = pointerSets.left.size > 0;
  touchState.right = pointerSets.right.size > 0;
  touchState.up = pointerSets.up.size > 0;
  touchState.action = pointerSets.action.size > 0;

  ui.touchLeft.classList.toggle('pressed', touchState.left);
  ui.touchRight.classList.toggle('pressed', touchState.right);
  ui.touchUp.classList.toggle('pressed', touchState.up);
  ui.touchAction.classList.toggle('pressed', touchState.action);
}

function clearAllInputs() {
  keysDown.clear();
  pointerSets.left.clear();
  pointerSets.right.clear();
  pointerSets.up.clear();
  pointerSets.action.clear();
  dpadPointers.clear();
  syncTouchStateFromSets();
}

window.addEventListener('blur', () => {
  clearAllInputs();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearAllInputs();
    if (engine.state === 'playing') {
      openUnifiedMenu('options');
    }
  } else if (Date.now() - lastUpdateCheckAt > 5 * 60 * 1000) {
    runUpdateCheck(false);
  }
});

window.addEventListener('resize', () => {
  if (gfxMode === '3d') {
    renderer3d.resize();
  } else {
    renderer2d.resize();
  }
});

function bindPointerAction(el, prop) {
  const onDown = (ev) => {
    ev.preventDefault();
    audio.unlock();
    pointerSets[prop].add(ev.pointerId);
    try {
      el.setPointerCapture(ev.pointerId);
    } catch {
      // ignore if capture unavailable
    }
    syncTouchStateFromSets();
  };
  const onUp = (ev) => {
    ev.preventDefault();
    pointerSets[prop].delete(ev.pointerId);
    syncTouchStateFromSets();
  };
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointercancel', onUp);
  el.addEventListener('lostpointercapture', onUp);
}

function getDpadDirection(clientX) {
  const rect = ui.touchDpad.getBoundingClientRect();
  return clientX < rect.left + rect.width * 0.5 ? 'left' : 'right';
}

function syncDpadFromMap() {
  pointerSets.left.clear();
  pointerSets.right.clear();
  for (const [pid, dir] of dpadPointers.entries()) {
    if (dir === 'left') pointerSets.left.add(pid);
    else pointerSets.right.add(pid);
  }
  syncTouchStateFromSets();
}

if (ui.touchDpad) {
  ui.touchDpad.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    audio.unlock();
    dpadPointers.set(ev.pointerId, getDpadDirection(ev.clientX));
    try {
      ui.touchDpad.setPointerCapture(ev.pointerId);
    } catch {
      // ignore if capture unavailable
    }
    syncDpadFromMap();
  });

  ui.touchDpad.addEventListener('pointermove', (ev) => {
    if (!dpadPointers.has(ev.pointerId)) return;
    ev.preventDefault();
    const nextDir = getDpadDirection(ev.clientX);
    if (dpadPointers.get(ev.pointerId) !== nextDir) {
      dpadPointers.set(ev.pointerId, nextDir);
      syncDpadFromMap();
    }
  });

  const releaseDpad = (ev) => {
    if (!dpadPointers.has(ev.pointerId)) return;
    ev.preventDefault();
    dpadPointers.delete(ev.pointerId);
    syncDpadFromMap();
  };
  ui.touchDpad.addEventListener('pointerup', releaseDpad);
  ui.touchDpad.addEventListener('pointercancel', releaseDpad);
  ui.touchDpad.addEventListener('lostpointercapture', releaseDpad);
}

bindPointerAction(ui.touchUp, 'up');
bindPointerAction(ui.touchAction, 'action');

// Prevent long-press context menus on touch controls and canvas
ui.touchControls.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
if (canvas3d) {
  canvas3d.addEventListener('contextmenu', (e) => e.preventDefault());
}

setTouchEnabled(touchEnabled);
applyGfxMode();

function gatherInputs() {
  const localP1 = {
    up: keysDown.has('ArrowUp') || touchState.up || (selectedPlayers === 1 && keysDown.has('KeyW')),
    down: keysDown.has('ArrowDown') || (selectedPlayers === 1 && keysDown.has('KeyS')),
    left: keysDown.has('ArrowLeft') || touchState.left || (selectedPlayers === 1 && keysDown.has('KeyA')),
    right: keysDown.has('ArrowRight') || touchState.right || (selectedPlayers === 1 && keysDown.has('KeyD')),
    action:
      keysDown.has('Space') ||
      keysDown.has('Enter') ||
      keysDown.has('ShiftRight') ||
      touchState.action ||
      (selectedPlayers === 1 && keysDown.has('KeyE'))
  };

  if (coopNet.connected && coopNet.role === 'guest') {
    coopNet.sendInput(localP1);
  }

  const remoteP2 = coopNet.connected && coopNet.role === 'host' ? coopNet.remoteInput : null;
  return {
    p1: localP1,
    p2: {
      up: keysDown.has('KeyW') || Boolean(remoteP2 && remoteP2.up),
      down: keysDown.has('KeyS') || Boolean(remoteP2 && remoteP2.down),
      left: keysDown.has('KeyA') || Boolean(remoteP2 && remoteP2.left),
      right: keysDown.has('KeyD') || Boolean(remoteP2 && remoteP2.right),
      action: keysDown.has('KeyE') || keysDown.has('ShiftLeft') || Boolean(remoteP2 && remoteP2.action)
    }
  };
}

// Main fixed-timestep loop
let lastTs = performance.now();
let acc = 0;
let netSyncTimer = 0;

function frame(ts) {
  const elapsed = Math.min(0.1, (ts - lastTs) / 1000);
  lastTs = ts;
  acc += elapsed;
  netSyncTimer += elapsed;

  if (bannerTimer > 0) {
    bannerTimer -= elapsed;
    if (bannerTimer <= 0) {
      ui.levelBanner.classList.add('hidden');
    }
  }

  while (acc >= FIXED_DT) {
    engine.update(FIXED_DT, gatherInputs());
    acc -= FIXED_DT;
  }

  if (coopNet.connected && coopNet.role === 'host' && netSyncTimer >= 0.05) {
    netSyncTimer = 0;
    coopNet.sendState(engine);
  }

  if (gfxMode === '3d') {
    renderer3d.render(engine, elapsed);
  } else {
    renderer2d.render(engine, elapsed);
  }
  if (engine.state === 'playing') {
    syncHud();
  }

  requestAnimationFrame(frame);
}

applyLocalization();
syncOverlays();
playIntroSequence();
requestAnimationFrame(frame);
