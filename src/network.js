// Co-op Networking Manager: Same-Network (WebRTC P2P) + Web Bluetooth (BLE)
export const BT_SERVICE_UUID = '0000ffe0-0000-1000-8000-00805f9b34fb';
export const BT_CHAR_UUID = '0000ffe1-0000-1000-8000-00805f9b34fb';

export function encodeInputMask(input) {
  let mask = 0;
  if (input && input.up) mask |= 1;
  if (input && input.down) mask |= 2;
  if (input && input.left) mask |= 4;
  if (input && input.right) mask |= 8;
  if (input && input.action) mask |= 16;
  return mask;
}

export function decodeInputMask(mask) {
  const m = Number(mask) || 0;
  return {
    up: Boolean(m & 1),
    down: Boolean(m & 2),
    left: Boolean(m & 4),
    right: Boolean(m & 8),
    action: Boolean(m & 16)
  };
}

function utf8ToBase64(str) {
  if (typeof TextEncoder !== 'undefined' && typeof btoa === 'function') {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin);
  }
  return Buffer.from(str, 'utf8').toString('base64');
}

function base64ToUtf8(b64) {
  if (typeof TextDecoder !== 'undefined' && typeof atob === 'function') {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }
  return Buffer.from(b64, 'base64').toString('utf8');
}

export function packSignal(desc) {
  if (!desc || (desc.type !== 'offer' && desc.type !== 'answer') || typeof desc.sdp !== 'string') {
    throw new Error('Invalid signal descriptor');
  }
  if (desc.sdp.length > 65536) {
    throw new Error('Signal payload too large');
  }
  return utf8ToBase64(JSON.stringify({ t: desc.type, s: desc.sdp }));
}

export function unpackSignal(code) {
  const clean = String(code || '').trim();
  if (!clean) throw new Error('Empty signal code');
  if (clean.length > 98304) throw new Error('Signal code too large');
  const json = base64ToUtf8(clean);
  const parsed = JSON.parse(json);
  if (
    !parsed ||
    (parsed.t !== 'offer' && parsed.t !== 'answer') ||
    typeof parsed.s !== 'string' ||
    parsed.s.length === 0 ||
    parsed.s.length > 65536
  ) {
    throw new Error('Invalid signal payload');
  }
  return { type: parsed.t, sdp: parsed.s };
}

export function createStateSnapshot(engine) {
  return {
    type: 'state',
    levelId: engine.level.id,
    state: engine.state,
    waterY: Math.round(engine.waterY * 10) / 10,
    score: engine.score,
    combo: engine.combo,
    cameraX: Math.round((engine.cameraX || 0) * 10) / 10,
    choppers: engine.choppers.map((h) => ({
      x: Math.round(h.x * 10) / 10,
      y: Math.round(h.y * 10) / 10,
      vx: Math.round(h.vx),
      vy: Math.round(h.vy),
      f: h.facing,
      t: Math.round(h.tilt * 100) / 100,
      r: Math.round(h.rotorAngle * 10) / 10,
      rpm: Math.round(h.rotorRpm * 100) / 100,
      p: Math.round(h.pedalPhase * 10) / 10,
      h: h.hull,
      st: Math.round(h.stamina),
      a: h.alive ? 1 : 0,
      l: h.landed ? 1 : 0,
      cs: h.carryingStone ? 1 : 0,
      rp: Math.round(h.rescueRopeLen),
      sb: h.staminaBoostTimer > 0 ? 1 : 0
    })),
    passengers: engine.passengers.map((p) => ({
      x: Math.round(p.x),
      y: Math.round(p.y),
      s: p.state,
      pn: p.panic ? 1 : 0
    })),
    boosts: (engine.boosts || [])
      .filter((b) => b.active)
      .map((b) => ({
        x: Math.round(b.x),
        y: Math.round(b.y),
        t: b.type
      }))
  };
}

export function applyStateSnapshot(engine, snap) {
  if (!snap || snap.type !== 'state') return;
  if (engine.level.id !== snap.levelId && snap.state === 'playing') {
    engine.startGame(snap.levelId, 2);
  }
  engine.waterY = snap.waterY;
  engine.score = snap.score;
  engine.combo = snap.combo;
  engine.cameraX = snap.cameraX || 0;

  if (Array.isArray(snap.choppers)) {
    for (let i = 0; i < snap.choppers.length && i < engine.choppers.length; i++) {
      const s = snap.choppers[i];
      const h = engine.choppers[i];
      h.x = s.x;
      h.y = s.y;
      h.vx = s.vx;
      h.vy = s.vy;
      h.facing = s.f;
      h.tilt = s.t;
      h.rotorAngle = s.r;
      h.rotorRpm = s.rpm;
      h.pedalPhase = s.p;
      h.hull = s.h;
      h.stamina = s.st;
      h.alive = Boolean(s.a);
      h.landed = Boolean(s.l);
      h.carryingStone = Boolean(s.cs);
      h.rescueRopeLen = s.rp;
      if (s.sb !== undefined) h.staminaBoostTimer = s.sb ? 1 : 0;
    }
  }

  if (Array.isArray(snap.passengers)) {
    for (let i = 0; i < snap.passengers.length && i < engine.passengers.length; i++) {
      const sp = snap.passengers[i];
      const p = engine.passengers[i];
      p.x = sp.x;
      p.y = sp.y;
      p.state = sp.s;
      p.panic = Boolean(sp.pn);
    }
  }

  if (Array.isArray(snap.boosts) && Array.isArray(engine.boosts)) {
    engine.boosts = snap.boosts.map((sb) => ({
      x: sb.x,
      y: sb.y,
      baseY: sb.y,
      type: sb.t,
      r: 14,
      active: true,
      bobPhase: 0,
      life: 28,
      permanent: true
    }));
  }
}

export class CoopNetworkManager {
  constructor(callbacks = {}) {
    this.onStatus = callbacks.onStatus || (() => {});
    this.onRemoteInput = callbacks.onRemoteInput || (() => {});
    this.onStateSnapshot = callbacks.onStateSnapshot || (() => {});

    this.role = 'none'; // 'none' | 'host' | 'guest'
    this.transport = 'none'; // 'none' | 'lan' | 'bluetooth'
    this.connected = false;
    this.remoteInput = decodeInputMask(0);

    // WebRTC (Same-Network LAN P2P)
    this.pc = null;
    this.dc = null;

    // Web Bluetooth (BLE)
    this.btDevice = null;
    this.btChar = null;
  }

  _setStatus(msg) {
    this.onStatus(msg, this.connected, this.role, this.transport);
  }

  _waitIceGathering(pc, timeoutMs = 2500) {
    return new Promise((resolve) => {
      if (pc.iceGatheringState === 'complete') {
        resolve();
        return;
      }
      const timer = setTimeout(resolve, timeoutMs);
      const onState = () => {
        if (pc.iceGatheringState === 'complete') {
          clearTimeout(timer);
          pc.removeEventListener('icegatheringstatechange', onState);
          resolve();
        }
      };
      pc.addEventListener('icegatheringstatechange', onState);
    });
  }

  _wireDataChannel(dc) {
    this.dc = dc;
    dc.onopen = () => {
      this.connected = true;
      this._setStatus(this.role === 'host' ? 'Ligado (Anfitrião J1)' : 'Ligado (Convidado J2)');
    };
    dc.onclose = () => {
      this.connected = false;
      this.remoteInput = decodeInputMask(0);
      this._setStatus('Desligado');
    };
    dc.onmessage = (ev) => {
      try {
        const data = JSON.parse(ev.data);
        if (data.type === 'input') {
          this.remoteInput = decodeInputMask(data.m);
          this.onRemoteInput(this.remoteInput);
        } else if (data.type === 'state') {
          this.onStateSnapshot(data);
        }
      } catch {
        // ignore malformed packet
      }
    };
  }

  async createLanHostOffer() {
    if (typeof RTCPeerConnection === 'undefined') {
      throw new Error('WebRTC não suportado neste navegador.');
    }
    this.disconnect();
    this.role = 'host';
    this.transport = 'lan';

    // Empty iceServers works directly over local Wi-Fi / LAN without internet
    this.pc = new RTCPeerConnection({ iceServers: [] });
    const dc = this.pc.createDataChannel('ugh-coop', { ordered: false, maxRetransmits: 0 });
    this._wireDataChannel(dc);

    const offer = await this.pc.createOffer();
    await this.pc.setLocalDescription(offer);
    await this._waitIceGathering(this.pc);
    this._setStatus('A aguardar resposta do Jogador 2...');
    return packSignal(this.pc.localDescription);
  }

  async acceptLanHostAnswer(answerCode) {
    if (!this.pc || this.role !== 'host') {
      throw new Error('Cria primeiro uma sala como Anfitrião.');
    }
    const desc = unpackSignal(answerCode);
    await this.pc.setRemoteDescription(desc);
  }

  async joinLanAsGuest(offerCode) {
    if (typeof RTCPeerConnection === 'undefined') {
      throw new Error('WebRTC não suportado neste navegador.');
    }
    this.disconnect();
    this.role = 'guest';
    this.transport = 'lan';

    this.pc = new RTCPeerConnection({ iceServers: [] });
    this.pc.ondatachannel = (ev) => this._wireDataChannel(ev.channel);

    const offerDesc = unpackSignal(offerCode);
    await this.pc.setRemoteDescription(offerDesc);
    const answer = await this.pc.createAnswer();
    await this.pc.setLocalDescription(answer);
    await this._waitIceGathering(this.pc);
    this._setStatus('Envia o código de resposta ao Anfitrião...');
    return packSignal(this.pc.localDescription);
  }

  async connectBluetooth(role = 'guest') {
    if (typeof navigator === 'undefined' || !navigator.bluetooth) {
      throw new Error('Bluetooth Web não disponível neste dispositivo. Usa a ligação na Mesma Rede (Wi-Fi).');
    }
    this.disconnect();
    this.role = role;
    this.transport = 'bluetooth';
    this._setStatus('A procurar dispositivos Bluetooth...');

    const device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: [BT_SERVICE_UUID]
    });
    this.btDevice = device;
    device.addEventListener('gattserverdisconnected', () => {
      this.connected = false;
      this.remoteInput = decodeInputMask(0);
      this._setStatus('Bluetooth desligado');
    });

    const server = await device.gatt.connect();
    const service = await server.getPrimaryService(BT_SERVICE_UUID);
    const char = await service.getCharacteristic(BT_CHAR_UUID);
    this.btChar = char;

    if (char.properties.notify) {
      await char.startNotifications();
      char.addEventListener('characteristicvaluechanged', (ev) => {
        const val = ev.target.value;
        if (val && val.byteLength >= 1) {
          this.remoteInput = decodeInputMask(val.getUint8(0));
          this.onRemoteInput(this.remoteInput);
        }
      });
    }

    this.connected = true;
    this._setStatus(`Bluetooth ligado (${device.name || 'UGH! Peer'})`);
  }

  sendInput(inputObj) {
    if (!this.connected) return;
    const mask = encodeInputMask(inputObj);
    if (this.transport === 'lan' && this.dc && this.dc.readyState === 'open') {
      try {
        this.dc.send(JSON.stringify({ type: 'input', m: mask }));
      } catch {
        // ignore transient drop
      }
    } else if (this.transport === 'bluetooth' && this.btChar) {
      try {
        const buf = new Uint8Array([mask]);
        if (this.btChar.writeValueWithoutResponse) {
          this.btChar.writeValueWithoutResponse(buf).catch(() => {});
        } else if (this.btChar.writeValue) {
          this.btChar.writeValue(buf).catch(() => {});
        }
      } catch {
        // ignore transient drop
      }
    }
  }

  sendState(engine) {
    if (!this.connected || this.role !== 'host') return;
    if (this.transport === 'lan' && this.dc && this.dc.readyState === 'open') {
      try {
        this.dc.send(JSON.stringify(createStateSnapshot(engine)));
      } catch {
        // ignore transient drop
      }
    }
  }

  disconnect() {
    this.connected = false;
    this.role = 'none';
    this.transport = 'none';
    this.remoteInput = decodeInputMask(0);
    if (this.dc) {
      try { this.dc.close(); } catch {}
      this.dc = null;
    }
    if (this.pc) {
      try { this.pc.close(); } catch {}
      this.pc = null;
    }
    if (this.btDevice && this.btDevice.gatt && this.btDevice.gatt.connected) {
      try { this.btDevice.gatt.disconnect(); } catch {}
    }
    this.btDevice = null;
    this.btChar = null;
    this._setStatus('Desligado');
  }
}
