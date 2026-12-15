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

// Title theme (64 steps = 4 relaxed bars in warm D Dorian midrange)
const TITLE_LEAD = [
  D4, REST, REST, F4,  A4, REST, G4, REST,  F4, REST, D4, REST,  C4, REST, REST, REST,
  D4, REST, REST, F4,  G4, REST, A4, REST,  G4, REST, E4, REST,  D4, REST, REST, REST,
  F4, REST, REST, A4,  C5, REST, A4, REST,  G4, REST, F4, REST,  E4, REST, C4, REST,
  D4, REST, F4, REST,  A4, REST, G4, REST,  E4, REST, C4, REST,  D4, REST, REST, REST
];

const TITLE_BASS = [
  D3, REST, REST, REST,  A3, REST, REST, REST,  C3, REST, REST, REST,  G3, REST, REST, REST,
  D3, REST, REST, REST,  Bb2, REST, REST, REST, C3, REST, REST, REST,  D3, REST, REST, REST,
  F3, REST, REST, REST,  C3, REST, REST, REST,  G3, REST, REST, REST,  C3, REST, REST, REST,
  Bb2, REST, REST, REST, G2, REST, REST, REST,  A2, REST, REST, REST,  D3, REST, REST, REST
];

const TITLE_CHORDS = {
  0: [D3, F3, A3, C4],
  16: [D3, F3, A3],
  24: [Bb2, D3, F3, A3],
  32: [F3, A3, C4],
  40: [G3, Bb3, D4],
  48: [Bb2, D3, F3],
  56: [A2, C3, E3, G3],
  60: [D3, F3, A3]
};

// Gameplay theme (128 steps = 8 relaxed, lyrical tropical groove bars with open space)
const GAME_LEAD = [
  // Bar 1
  D4, REST, F4, REST,  A4, REST, REST, G4,  F4, REST, D4, REST,  REST, REST, C4, REST,
  // Bar 2
  D4, REST, F4, REST,  G4, REST, A4, REST,  G4, REST, REST, REST, REST, REST, REST, REST,
  // Bar 3
  A4, REST, C5, REST,  D5, REST, C5, REST,  A4, REST, G4, REST,  F4, REST, REST, REST,
  // Bar 4
  G4, REST, A4, REST,  F4, REST, D4, REST,  E4, REST, REST, C4,  D4, REST, REST, REST,
  // Bar 5 (B - gentle sunlit bridge)
  F4, REST, A4, REST,  C5, REST, REST, A4,  G4, REST, E4, REST,  C4, REST, REST, REST,
  // Bar 6
  D4, REST, F4, REST,  Bb4, REST, A4, REST, G4, REST, E4, REST,  REST, REST, REST, REST,
  // Bar 7
  A4, REST, G4, REST,  F4, REST, E4, REST,  D4, REST, F4, REST,  G4, REST, A4, REST,
  // Bar 8
  F4, REST, D4, REST,  E4, REST, C4, REST,  D4, REST, REST, REST, REST, REST, REST, REST
];

const GAME_BASS = [
  D3, REST, REST, REST,  A3, REST, REST, REST,  C3, REST, REST, REST,  A2, REST, REST, REST,
  D3, REST, REST, REST,  Bb2, REST, REST, REST, G2, REST, REST, REST,  A2, REST, REST, REST,
  F3, REST, REST, REST,  C3, REST, REST, REST,  D3, REST, REST, REST,  Bb2, REST, REST, REST,
  G2, REST, REST, REST,  Bb2, REST, REST, REST, A2, REST, REST, REST,  D3, REST, REST, REST,
  F3, REST, REST, REST,  C3, REST, REST, REST,  E3, REST, REST, REST,  C3, REST, REST, REST,
  D3, REST, REST, REST,  Bb2, REST, REST, REST, C3, REST, REST, REST,  A2, REST, REST, REST,
  D3, REST, REST, REST,  F3, REST, REST, REST,  Bb2, REST, REST, REST, G2, REST, REST, REST,
  D3, REST, REST, REST,  A2, REST, REST, REST,  D3, REST, REST, REST,  A2, REST, REST, REST
];

const GAME_FLUTE = [
  REST, REST, REST, REST, REST, REST, REST, REST, REST, REST, REST, REST, A4, REST, G4, REST,
  REST, REST, REST, REST, REST, REST, REST, REST, C5, REST, A4, REST,   D4, REST, REST, REST,
  REST, REST, REST, REST, REST, REST, REST, REST, D4, REST, F4, REST,   A4, REST, REST, REST,
  REST, REST, REST, REST, REST, REST, REST, REST, G4, REST, E4, REST,   D4, REST, REST, REST,
  REST, REST, REST, REST, REST, REST, REST, REST, C5, REST, A4, REST,   G4, REST, REST, REST,
  REST, REST, REST, REST, REST, REST, REST, REST, D4, REST, G4, REST,   E4, REST, REST, REST,
  REST, REST, REST, REST, REST, REST, REST, REST, A4, REST, C5, REST,   A4, REST, REST, REST,
  REST, REST, REST, REST, REST, REST, REST, REST, A4, REST, G4, REST,   D4, REST, REST, REST
];

const GAME_CHORDS = {
  0: [D3, F3, A3],
  16: [G3, Bb3, D4],
  32: [F3, A3, C4],
  48: [G3, Bb3, D4],
  64: [F3, A3, C4],
  80: [Bb2, D3, F3],
  96: [D3, F3, A3],
  112: [A2, C3, E3]
};

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.makeupGain = null;
    this.limiter = null;
    this.musicGain = null;
    this.musicBus = null;
    this.musicFilter = null;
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
        this.makeupGain.gain.value = 1.55;

        this.limiter = this.ctx.createDynamicsCompressor();
        this.limiter.threshold.value = -1.5;
        this.limiter.knee.value = 2;
        this.limiter.ratio.value = 20;
        this.limiter.attack.value = 0.001;
        this.limiter.release.value = 0.06;

        this.master = this.ctx.createGain();
        this.master.gain.value = this.masterVolume;

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = this.musicEnabled ? 0.78 : 0;

        if (typeof this.ctx.createBiquadFilter === 'function') {
          this.musicFilter = this.ctx.createBiquadFilter();
          this.musicFilter.type = 'lowpass';
          this.musicFilter.frequency.value = 1850;
          this.musicFilter.Q.value = 0.6;
          this.musicFilter.connect(this.musicGain);
          this.musicBus = this.musicFilter;
        } else {
          this.musicBus = this.musicGain;
        }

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
      this.musicGain.gain.setTargetAtTime(this.musicEnabled ? 0.78 : 0, this.ctx.currentTime, 0.04);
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
      const baseBpm = this.currentTrack === 'title' ? 94 : 104 + this.tension * 12;
      const stepDur = 60 / baseBpm / 4; // relaxed 16th groove
      this.nextNoteTime += stepDur;
      const len = this.currentTrack === 'title' ? TITLE_LEAD.length : GAME_LEAD.length;
      this.stepIndex = (this.stepIndex + 1) % len;
    }
  }

  _scheduleStep(step, t) {
    const isTitle = this.currentTrack === 'title';
    const leadArr = isTitle ? TITLE_LEAD : GAME_LEAD;
    const bassArr = isTitle ? TITLE_BASS : GAME_BASS;
    const chords = isTitle ? TITLE_CHORDS : GAME_CHORDS;
    const sIdx = step % leadArr.length;
    const leadNote = leadArr[sIdx];
    const bassNote = bassArr[step % bassArr.length];

    if (chords[sIdx]) {
      this._playWarmPad(chords[sIdx], t, isTitle ? 0.95 : 0.85, 0.055);
    }
    if (leadNote > 0) {
      this._playMarimba(midiToFreq(leadNote), t, 0.28, 0.18);
    }
    if (bassNote > 0) {
      this._playPrehistoricBass(midiToFreq(bassNote), t, 0.34, 0.22);
    }
    if (!isTitle) {
      const fluteNote = GAME_FLUTE[step % GAME_FLUTE.length];
      if (fluteNote > 0) {
        this._playPanFlute(midiToFreq(fluteNote), t, 0.38, 0.11);
      }
    }

    // Gentle organic wooden groove (no harsh piercing hits)
    const barStep = step % 16;
    if (barStep === 0 || barStep === 10) {
      this._playLogDrum(t, barStep === 0 ? 92 : 108, barStep === 0 ? 0.22 : 0.14);
    }
    if (barStep === 4 || barStep === 12) {
      this._playBongo(t, 168, 0.11);
    }
    if (barStep === 3 || barStep === 7 || barStep === 11 || barStep === 15) {
      this._playShaker(t, 0.028);
    }
  }

  _playWarmPad(midiNotes, t, dur, vol) {
    const out = this.musicBus || this.musicGain;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(750, t);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.11);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    lp.connect(gain);
    gain.connect(out);

    for (const m of midiNotes) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToFreq(m), t);
      osc.connect(lp);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    }
  }

  _playMarimba(freq, t, dur, vol) {
    const out = this.musicBus || this.musicGain;
    const osc = this.ctx.createOscillator();
    const harm = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    harm.type = 'sine';
    harm.frequency.setValueAtTime(freq * 2, t);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(0.14, t);
    harmGain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(gain);
    harm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(out);

    osc.start(t);
    harm.start(t);
    osc.stop(t + dur + 0.02);
    harm.stop(t + dur + 0.02);
  }

  _playPrehistoricBass(freq, t, dur, vol) {
    const out = this.musicBus || this.musicGain;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, t);
    filter.frequency.exponentialRampToValueAtTime(160, t + dur);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);

    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  _playPanFlute(freq, t, dur, vol) {
    const out = this.musicBus || this.musicGain;
    const osc = this.ctx.createOscillator();
    const vib = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    vib.type = 'sine';
    vib.frequency.setValueAtTime(4.2, t);
    vibGain.gain.setValueAtTime(1.8, t);

    vib.connect(vibGain);
    vibGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(gain);
    gain.connect(out);

    osc.start(t);
    vib.start(t);
    osc.stop(t + dur + 0.02);
    vib.stop(t + dur + 0.02);
  }

  _playLogDrum(t, startFreq, vol) {
    const out = this.musicBus || this.musicGain;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, t);
    osc.frequency.exponentialRampToValueAtTime(44, t + 0.14);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);

    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.17);
  }

  _playBongo(t, freq, vol) {
    const out = this.musicBus || this.musicGain;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.62, t + 0.09);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);

    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  _playShaker(t, vol) {
    if (!this.noiseBuffer) return;
    const out = this.musicBus || this.musicGain;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2600, t);
    bp.Q.value = 0.8;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

    src.connect(bp);
    bp.connect(gain);
    gain.connect(out);
    src.start(t);
    src.stop(t + 0.06);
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

  playRopeLatch() {
    this._tone(340, 520, 0.08, 'triangle', 0.36, 0);
    this._tone(520, 680, 0.09, 'sine', 0.30, 0.05);
  }

  playBoostHealth() {
    this._tone(523.25, 659.25, 0.10, 'sine', 0.38, 0);
    this._tone(659.25, 783.99, 0.10, 'sine', 0.38, 0.07);
    this._tone(783.99, 1046.5, 0.18, 'triangle', 0.42, 0.14);
  }

  playBoostStamina() {
    this._tone(392.0, 587.33, 0.08, 'triangle', 0.36, 0);
    this._tone(587.33, 783.99, 0.08, 'triangle', 0.36, 0.05);
    this._tone(783.99, 1174.66, 0.16, 'sine', 0.40, 0.10);
  }

  playDinoBonk() {
    this._tone(260, 580, 0.08, 'triangle', 0.56, 0);
    this._tone(580, 180, 0.18, 'sine', 0.46, 0.05);
    this._tone(740, 920, 0.10, 'sine', 0.30, 0.18);
  }

  playPteroScreech() {
    this._tone(680, 960, 0.10, 'triangle', 0.22, 0);
    this._tone(960, 580, 0.13, 'triangle', 0.20, 0.09);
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
