let ctx: AudioContext | null = null;
let sfxMuted = true;
let noiseBuffer: AudioBuffer | null = null;

function ensureCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
  }
  return ctx;
}

export function unlockSfxAudio(): void {
  ensureCtx();
}

export function setSfxMuted(muted: boolean): void {
  sfxMuted = muted;
}

export function isSfxMuted(): boolean {
  return sfxMuted;
}

export function playSelectTick(): void {
  if (sfxMuted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(1180, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.035);
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(now);
  osc.stop(now + 0.045);
}

export function playConfirmChime(): void {
  if (sfxMuted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const notes = [659.25, 987.77]; // E5 -> B5
  notes.forEach((freq, idx) => {
    const start = now + idx * 0.065;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.11, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(start);
    osc.stop(start + 0.15);
  });
}

export function playBackTone(): void {
  if (sfxMuted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const notes = [739.99, 554.37]; // F#5 -> C#5
  notes.forEach((freq, idx) => {
    const start = now + idx * 0.055;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.09, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.11);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(start);
    osc.stop(start + 0.12);
  });
}

export function playTransitionSwoosh(): void {
  if (sfxMuted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const duration = 0.3;
  if (!noiseBuffer || noiseBuffer.sampleRate !== ac.sampleRate) {
    const length = Math.floor(ac.sampleRate * duration);
    noiseBuffer = ac.createBuffer(1, length, ac.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }
  const now = ac.currentTime;
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer;

  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(1.8, now);
  filter.frequency.setValueAtTime(420, now);
  filter.frequency.exponentialRampToValueAtTime(2400, now + 0.14);
  filter.frequency.exponentialRampToValueAtTime(620, now + duration);

  const gain = ac.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.09, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ac.destination);
  src.start(now);
  src.stop(now + duration);
}
