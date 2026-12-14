function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Note helpers (MIDI numbers)
const REST = 0;
// D Dorian / Pentatonic-friendly prehistoric scale notes
const D3 = 50, E3 = 52, F3 = 53, G3 = 55, A3 = 57, Bb3 = 58, B3 = 59, C4 = 60;
const D4 = 62, E4 = 64, F4 = 65, G4 = 67, A4 = 69, Bb4 = 70, B4 = 71, C5 = 72;
const D5 = 74, E5 = 76, F5 = 77, G5 = 79, A5 = 81;
const D2 = 38, F2 = 41, G2 = 43, A2 = 45, Bb2 = 46, C3 = 48;

// Title theme (64 16th-note steps = 4 bars of upbeat Stone-Age marimba groove)
const TITLE_LEAD = [
  D5, REST, A4, D5,  F5, REST, D5, C5,  A4, REST, G4, A4,  C5, REST, A4, REST,
  D5, REST, A4, D5,  F5, REST, G5, F5,  E5, REST, C5, A4,  D5, REST, REST, REST,
  F5, REST, D5, C5,  D5, REST, A4, G4,  A4, REST, C5, D5,  E5, REST, C5, REST,
  G5, REST, F5, E5,  D5, REST, C5, A4,  G4, REST, A4, C5,  D5, REST, REST, REST
];

const TITLE_BASS = [
  D2, REST, D3, REST,  D2, REST, D3, REST,  C3, REST, C4, REST,  A2, REST, A3, REST,
  D2, REST, D3, REST,  Bb2, REST, Bb3, REST, C3, REST, A2, REST,  D2, REST, A2, REST,
  F2, REST, F3, REST,  D2, REST, D3, REST,  A2, REST, A3, REST,  C3, REST, C4, REST,
  G2, REST, G3, REST,  Bb2, REST, A2, REST, G2, REST, A2, REST,  D2, REST, D3, REST
];

// Gameplay theme (128 16th-note steps = 8 bars A-B-A-C inspired by 1992 Amiga TFMX prehistoric grooves)
const GAME_LEAD = [
  // Bar 1 (A1)
  D5, REST, F5, REST,  D5, C5, A4, REST,  G4, A4, C5, REST,  A4, REST, G4, REST,
  // Bar 2
  D5, REST, F5, G5,    A5, REST, G5, F5,  E5, REST, C5, E5,  D5, REST, REST, REST,
  // Bar 3 (A2)
  D5, REST, F5, REST,  D5, C5, A4, G4,    F4, G4, A4, C5,    D5, REST, A4, REST,
  // Bar 4
  Bb4, REST, D5, C5,   A4, REST, G4, F4,  E4, G4, A4, C5,    D5, REST, REST, REST,
  // Bar 5 (B - Bridge with upbeat bounce)
  F5, REST, F5, E5,    D5, REST, C5, D5,  E5, REST, G5, E5,  C5, REST, A4, REST,
  // Bar 6
  G5, REST, F5, E5,    D5, REST, C5, A4,  Bb4, REST, D5, F5, E5, REST, C5, REST,
  // Bar 7 (C - Heroic climb)
  A4, C5, D5, E5,      F5, REST, D5, F5,  G5, REST, E5, C5,  D5, REST, A4, REST,
  // Bar 8
  Bb4, D5, F5, REST,   G5, F5, E5, C5,    A4, REST, G4, A4,  D5, REST, REST, REST
];

const GAME_BASS = [
  D2, REST, D3, D2,  REST, D3, D2, REST,  C3, REST, C4, C3,  REST, A2, G2, REST,
  D2, REST, D3, D2,  REST, D3, F2, G2,    A2, REST, C3, A2,  D2, REST, A2, REST,
  D2, REST, D3, D2,  REST, D3, D2, REST,  F2, REST, F3, F2,  D2, REST, A2, REST,
  Bb2, REST, Bb3, Bb2, G2, REST, G3, G2,  A2, REST, A3, C3,  D2, REST, D3, A2,
  F2, REST, F3, F2,  D2, REST, D3, D2,    C3, REST, C4, C3,  A2, REST, A3, A2,
  G2, REST, G3, G2,  D2, REST, D3, D2,    Bb2, REST, Bb3, Bb2, C3, REST, A2, REST,
  D2, REST, D3, D2,  F2, REST, F3, F2,    C3, REST, C4, C3,  D2, REST, A2, REST,
  Bb2, REST, Bb3, Bb2, G2, REST, C3, C4,  A2, REST, A3, A2,  D2, REST, D3, REST
];

const GAME_FLUTE = [
  // Bars 1-2: subtle calls
  REST, REST, REST, REST, REST, REST, REST, REST, A4, REST, REST, REST, D5, REST, REST, REST,
  REST, REST, REST, REST, F5, REST, REST, REST,   C5, REST, REST, REST, A4, REST, REST, REST,
  // Bars 3-4
  REST, REST, REST, REST, A4, REST, REST, REST,   C5, REST, REST, REST, D5, REST, REST, REST,
  D5, REST, REST, REST,   C5, REST, REST, REST,   A4, REST, REST, REST, D5, REST, REST, REST,
  // Bars 5-8: soaring Stone-Age pan flute melody
  A5, REST, G5, F5,       A5, REST, F5, D5,       G5, REST, E5, C5,     E5, REST, REST, REST,
  Bb4, REST, A5, G5, F5, REST, D5, REST,     D5, REST, F5, G5,     E5, REST, REST, REST,
  D5, REST, F5, A5,       D5, REST, A5, REST,     E5, REST, G5, E5,     F5, REST, D5, REST,
  D5, REST, Bb4, D5,      E5, REST, C5, G4,       A4, REST, C5, E5,     D5, REST, REST, REST
];

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.makeupGain = null;
    this.limiter = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.noiseBuffer = null;

    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.masterVolume = 1.0;

    this.currentTrack = null;
    this.stepIndex = 0;
    this.nextNoteTime = 0;
    this.schedulerId = null;
    this.tension = 0; // 0..1 flood urgency

    // Continuous rotor engine nodes
    this.rotorRunning = false;
    this.rotorOsc = null;
    this.rotorSubOsc = null;
    this.rotorFilter = null;
    this.rotorGain = null;
    this.rotorLfo = null;
    this.rotorLfoGain = null;
  }

  _hasAudioSupport() {
    return typeof window !== 'undefined' && Boolean(window.AudioContext || window.webkitAudioContext);
  }

  _ensureContext() {
    if (!this._hasAudioSupport()) return false;
    if (!this.ctx) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
        const preComp = this.ctx.createDynamicsCompressor();
        preComp.threshold.value = -10;
        preComp.knee.value = 10;
        preComp.ratio.value = 4;
        preComp.attack.value = 0.004;
        preComp.release.value = 0.14;

        this.makeupGain = this.ctx.createGain();
        this.makeupGain.gain.value = 1.65;

        this.limiter = this.ctx.createDynamicsCompressor();
        this.limiter.threshold.value = -1.5;
        this.limiter.knee.value = 2;
        this.limiter.ratio.value = 20;
        this.limiter.attack.value = 0.001;
        this.limiter.release.value = 0.06;

        this.master = this.ctx.createGain();
        this.master.gain.value = this.masterVolume;

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = this.musicEnabled ? 0.85 : 0;

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = this.sfxEnabled ? 1.0 : 0;

        this.musicGain.connect(preComp);
        this.sfxGain.connect(preComp);
        preComp.connect(this.makeupGain);
        this.makeupGain.connect(this.limiter);
        this.limiter.connect(this.master);
        this.master.connect(this.ctx.destination);

        this.noiseBuffer = this._createNoiseBuffer(1.2);
      } catch {
        this.ctx = null;
        return false;
      }
    }
    return true;
  }

  _createNoiseBuffer(seconds) {
    const length = Math.max(1, Math.floor(this.ctx.sampleRate * seconds));
    const buf = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  unlock() {
    if (!this._ensureContext()) return;
    this.nextNoteTime = this.ctx.currentTime + 0.04;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().then(() => {
        if (this.ctx) {
          this.nextNoteTime = this.ctx.currentTime + 0.04;
        }
        if (this.musicEnabled && this.currentTrack) {
          this._startScheduler();
        }
      }).catch(() => {});
    } else if (this.musicEnabled && this.currentTrack) {
      this._startScheduler();
    }
  }

  setMasterVolume(vol) {
    const clamped = Math.max(0, Math.min(1.5, Number(vol) || 0));
    this.masterVolume = clamped;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.03);
    }
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = Boolean(enabled);
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(this.musicEnabled ? 0.85 : 0, this.ctx.currentTime, 0.04);
    }
    if (!this.musicEnabled) {
      this._stopScheduler();
    } else if (this.currentTrack) {
      this._startScheduler();
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = Boolean(enabled);
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.sfxEnabled ? 1.0 : 0, this.ctx.currentTime, 0.03);
    }
    if (!this.sfxEnabled) {
      this.stopRotor();
    }
  }

  setTension(ratio) {
    this.tension = Math.max(0, Math.min(1, Number(ratio) || 0));
  }

  playMusic(trackName) {
    if (this.currentTrack === trackName && this.schedulerId) return;
    this.currentTrack = trackName;
    this.stepIndex = 0;
    if (this.ctx) {
      this.nextNoteTime = this.ctx.currentTime + 0.04;
    }
    if (this.musicEnabled && this._ensureContext()) {
      this._startScheduler();
    }
  }

  stopMusic() {
    this.currentTrack = null;
    this._stopScheduler();
  }

  _startScheduler() {
    if (!this.ctx || !this.currentTrack) return;
    if (this.schedulerId) return;
    this.nextNoteTime = this.ctx.currentTime + 0.04;
    if (typeof window !== 'undefined') {
      this.schedulerId = window.setInterval(() => this._schedulerTick(), 28);
    }
  }

  _stopScheduler() {
    if (this.schedulerId && typeof window !== 'undefined') {
      window.clearInterval(this.schedulerId);
    }
    this.schedulerId = null;
  }

  _schedulerTick() {
    if (!this.ctx || !this.musicEnabled || !this.currentTrack) return;
    if (this.ctx.state === 'suspended') return;
    if (this.nextNoteTime < this.ctx.currentTime - 0.1) {
      this.nextNoteTime = this.ctx.currentTime + 0.04;
    }
    const lookAhead = 0.12;
    while (this.nextNoteTime < this.ctx.currentTime + lookAhead) {
      this._scheduleStep(this.stepIndex, this.nextNoteTime);
      const baseBpm = this.currentTrack === 'title' ? 124 : 132 + this.tension * 26;
      const stepDur = 60 / baseBpm / 4; // 16th note
      this.nextNoteTime += stepDur;
      const len = this.currentTrack === 'title' ? TITLE_LEAD.length : GAME_LEAD.length;
      this.stepIndex = (this.stepIndex + 1) % len;
    }
  }

  _scheduleStep(step, t) {
    const isTitle = this.currentTrack === 'title';
    const leadArr = isTitle ? TITLE_LEAD : GAME_LEAD;
    const bassArr = isTitle ? TITLE_BASS : GAME_BASS;
    const leadNote = leadArr[step % leadArr.length];
    const bassNote = bassArr[step % bassArr.length];

    if (leadNote > 0) {
      this._playMarimba(midiToFreq(leadNote), t, 0.16, 0.44);
    }
    if (bassNote > 0) {
      this._playPrehistoricBass(midiToFreq(bassNote), t, 0.18, 0.48);
    }
    if (!isTitle) {
      const fluteNote = GAME_FLUTE[step % GAME_FLUTE.length];
      if (fluteNote > 0) {
        this._playPanFlute(midiToFreq(fluteNote), t, 0.26, 0.28);
      }
    }

    // Tribal percussion groove
    const barStep = step % 16;
    if (barStep === 0 || barStep === 6 || barStep === 10) {
      this._playLogDrum(t, barStep === 0 ? 115 : 148, barStep === 0 ? 0.52 : 0.36);
    }
    if (barStep === 4 || barStep === 12) {
      this._playBongo(t, 240, 0.34);
    }
    if (barStep === 7 || barStep === 14 || (this.tension > 0.55 && barStep % 4 === 2)) {
      this._playBongo(t, 310, 0.24);
    }
    if (barStep % 2 === 1) {
      this._playShaker(t, barStep === 3 || barStep === 11 ? 0.16 : 0.10);
    }
    if (!isTitle && this.tension > 0.65 && (barStep === 15 || barStep === 8)) {
      this._playWoodblock(t, 0.24);
    }
  }

  _playMarimba(freq, t, dur, vol) {
    const osc = this.ctx.createOscillator();
    const harm = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    harm.type = 'sine';
    harm.frequency.setValueAtTime(freq * 4, t);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(0.34, t);
    harmGain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(gain);
    harm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(this.musicGain);

    osc.start(t);
    harm.start(t);
    osc.stop(t + dur + 0.02);
    harm.stop(t + dur + 0.02);
  }

  _playPrehistoricBass(freq, t, dur, vol) {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, t);
    filter.frequency.exponentialRampToValueAtTime(220, t + dur);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  _playPanFlute(freq, t, dur, vol) {
    const osc = this.ctx.createOscillator();
    const vib = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    vib.type = 'sine';
    vib.frequency.setValueAtTime(5.5, t);
    vibGain.gain.setValueAtTime(4.5, t);

    vib.connect(vibGain);
    vibGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(gain);
    gain.connect(this.musicGain);

    osc.start(t);
    vib.start(t);
    osc.stop(t + dur + 0.02);
    vib.stop(t + dur + 0.02);
  }

  _playLogDrum(t, startFreq, vol) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, t);
    osc.frequency.exponentialRampToValueAtTime(44, t + 0.13);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(t);
    osc.stop(t + 0.16);
  }

  _playBongo(t, freq, vol) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.56, t + 0.09);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(t);
    osc.stop(t + 0.11);
  }

  _playWoodblock(t, vol) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(920, t);
    osc.frequency.exponentialRampToValueAtTime(760, t + 0.05);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(t);
    osc.stop(t + 0.07);
  }

  _playShaker(t, vol) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(5200, t);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);

    src.connect(hp);
    hp.connect(gain);
    gain.connect(this.musicGain);
    src.start(t);
    src.stop(t + 0.05);
  }

  // Continuous helicopter pedal/rotor sound
  updateRotor(rpmRatio, isPedaling, active) {
    if (!this.ctx || !this.sfxEnabled || !active || this.ctx.state === 'suspended') {
      this.stopRotor();
      return;
    }
    const clampedRpm = Math.max(0, Math.min(1, rpmRatio));
    if (clampedRpm < 0.06 && !isPedaling) {
      if (this.rotorGain) {
        this.rotorGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05);
      }
      return;
    }

    if (!this.rotorRunning) {
      this._initRotorNodes();
    }

    const now = this.ctx.currentTime;
    const baseFreq = 54 + clampedRpm * 34 + (isPedaling ? 10 : 0);
    const chopRate = 7.5 + clampedRpm * 14.5 + (isPedaling ? 3.5 : 0);
    const targetGain = 0.09 + clampedRpm * 0.22 + (isPedaling ? 0.11 : 0);

    this.rotorOsc.frequency.setTargetAtTime(baseFreq, now, 0.05);
    this.rotorSubOsc.frequency.setTargetAtTime(baseFreq * 2.02, now, 0.05);
    this.rotorLfo.frequency.setTargetAtTime(chopRate, now, 0.05);
    this.rotorFilter.frequency.setTargetAtTime(340 + clampedRpm * 580, now, 0.05);
    this.rotorGain.gain.setTargetAtTime(targetGain, now, 0.05);
  }

  _initRotorNodes() {
    if (!this.ctx || this.rotorRunning) return;
    const now = this.ctx.currentTime;
    this.rotorOsc = this.ctx.createOscillator();
    this.rotorSubOsc = this.ctx.createOscillator();
    this.rotorFilter = this.ctx.createBiquadFilter();
    this.rotorGain = this.ctx.createGain();
    this.rotorLfo = this.ctx.createOscillator();
    this.rotorLfoGain = this.ctx.createGain();

    this.rotorOsc.type = 'triangle';
    this.rotorOsc.frequency.setValueAtTime(60, now);

    this.rotorSubOsc.type = 'sawtooth';
    this.rotorSubOsc.frequency.setValueAtTime(120, now);

    this.rotorFilter.type = 'lowpass';
    this.rotorFilter.frequency.setValueAtTime(420, now);
    this.rotorFilter.Q.value = 2.2;

    this.rotorGain.gain.setValueAtTime(0.0001, now);

    this.rotorLfo.type = 'sine';
    this.rotorLfo.frequency.setValueAtTime(12, now);
    this.rotorLfoGain.gain.setValueAtTime(110, now);

    this.rotorLfo.connect(this.rotorLfoGain);
    this.rotorLfoGain.connect(this.rotorFilter.frequency);

    const subMix = this.ctx.createGain();
    subMix.gain.value = 0.40;

    this.rotorOsc.connect(this.rotorFilter);
    this.rotorSubOsc.connect(subMix);
    subMix.connect(this.rotorFilter);
    this.rotorFilter.connect(this.rotorGain);
    this.rotorGain.connect(this.sfxGain);

    this.rotorOsc.start(now);
    this.rotorSubOsc.start(now);
    this.rotorLfo.start(now);
    this.rotorRunning = true;
  }

  stopRotor() {
    if (!this.rotorRunning) return;
    try {
      const now = this.ctx ? this.ctx.currentTime : 0;
      if (this.rotorGain && this.ctx) {
        this.rotorGain.gain.setTargetAtTime(0.0001, now, 0.02);
      }
      if (this.rotorOsc) this.rotorOsc.stop(now + 0.06);
      if (this.rotorSubOsc) this.rotorSubOsc.stop(now + 0.06);
      if (this.rotorLfo) this.rotorLfo.stop(now + 0.06);
    } catch {
      // ignore if already stopped
    }
    this.rotorRunning = false;
    this.rotorOsc = null;
    this.rotorSubOsc = null;
    this.rotorFilter = null;
    this.rotorGain = null;
    this.rotorLfo = null;
    this.rotorLfoGain = null;
  }

  // SFX Helpers
  _canPlaySfx() {
    if (!this.sfxEnabled) return false;
    if (!this._ensureContext()) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx.state === 'running';
  }

  _tone(freqStart, freqEnd, dur, type = 'sine', vol = 0.25, delay = 0) {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freqStart), t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  _noise(dur, filterFreq, filterType = 'bandpass', vol = 0.25, delay = 0) {
    if (!this._canPlaySfx() || !this.noiseBuffer) return;
    const t = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, t);
    filter.Q.value = 1.4;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  playUiClick() {
    this._tone(420, 620, 0.06, 'triangle', 0.34);
  }

  playCaveCall() {
    // Caveman "UGH! HEY!" formant grunt
    this._tone(210, 155, 0.12, 'sawtooth', 0.36, 0);
    this._tone(240, 310, 0.14, 'triangle', 0.32, 0.11);
  }

  playBoard() {
    this._tone(320, 660, 0.09, 'triangle', 0.42, 0);
    this._tone(520, 880, 0.11, 'sine', 0.34, 0.06);
  }

  playDeliver(combo = 1) {
    const base = 523.25 * Math.pow(1.06, Math.min(combo - 1, 5));
    this._tone(base, base, 0.11, 'triangle', 0.44, 0);
    this._tone(base * 1.25, base * 1.25, 0.12, 'triangle', 0.44, 0.07);
    this._tone(base * 1.5, base * 1.5, 0.18, 'sine', 0.48, 0.14);
  }

  playSoftLand() {
    this._tone(135, 68, 0.09, 'sine', 0.38, 0);
  }

  playHardHit() {
    this._tone(180, 55, 0.16, 'sawtooth', 0.55, 0);
    this._noise(0.14, 950, 'bandpass', 0.50, 0);
  }

  playCrash() {
    this._tone(280, 42, 0.36, 'sawtooth', 0.62, 0);
    this._noise(0.35, 700, 'lowpass', 0.68, 0);
    this._tone(480, 190, 0.25, 'triangle', 0.38, 0.12);
  }

  playSplash(big = false) {
    this._noise(big ? 0.36 : 0.20, big ? 800 : 1200, 'bandpass', big ? 0.56 : 0.40, 0);
    this._tone(280, 560, 0.12, 'sine', 0.28, 0.05);
    if (big) {
      this._tone(340, 680, 0.14, 'sine', 0.30, 0.12);
    }
  }

  playStonePickup() {
    this._tone(190, 260, 0.07, 'triangle', 0.38, 0);
  }

  playStoneDrop() {
    this._tone(460, 170, 0.22, 'sine', 0.36, 0);
  }

  playTreeHit() {
    this._noise(0.16, 1800, 'bandpass', 0.42, 0);
    this._tone(350, 520, 0.08, 'triangle', 0.36, 0.04);
  }

  playFruitEat() {
    this._tone(440, 660, 0.09, 'sine', 0.42, 0);
    this._tone(660, 880, 0.09, 'sine', 0.42, 0.06);
    this._tone(880, 1175, 0.15, 'triangle', 0.46, 0.12);
  }

  playDinoBonk() {
    this._tone(260, 580, 0.08, 'triangle', 0.56, 0);
    this._tone(580, 180, 0.18, 'sine', 0.46, 0.05);
    this._tone(740, 920, 0.10, 'sine', 0.30, 0.18);
  }

  playPteroScreech() {
    this._tone(980, 1480, 0.10, 'sawtooth', 0.34, 0);
    this._tone(1480, 820, 0.14, 'sawtooth', 0.30, 0.09);
  }

  playTriceraCharge() {
    this._tone(130, 75, 0.20, 'sawtooth', 0.44, 0);
    this._noise(0.16, 480, 'lowpass', 0.40, 0.02);
  }

  playDinoSneeze() {
    this._tone(220, 520, 0.14, 'sine', 0.30, 0);
    this._noise(0.32, 1600, 'bandpass', 0.58, 0.14);
  }

  playThunder() {
    this._noise(0.65, 220, 'lowpass', 0.62, 0);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this._tone(n, n, 0.16, 'triangle', 0.48, idx * 0.11);
    });
  }

  playGameOver() {
    const notes = [392, 349.23, 311.13, 261.63];
    notes.forEach((n, idx) => {
      this._tone(n, n * 0.94, 0.22, 'sawtooth', 0.38, idx * 0.18);
    });
  }
}
