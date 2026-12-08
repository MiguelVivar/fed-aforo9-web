/**
 * Sonidos opcionales sintetizados con WebAudio (sin archivos ni red).
 * Desactivados por defecto. El AudioContext se crea SOLO tras un gesto del usuario
 * (clic o tecla); si la preferencia guardada es «activado», se espera al primer gesto.
 */
const KEY = 'aforo9.sound';
const VOLUME = 0.16; // volumen moderado

export function createAudio({storage = globalThis.localStorage} = {}) {
  let enabled = false, ctx = null, master = null, error = null;
  const played = {click: 0, barrier: 0, alert: 0};
  try { enabled = storage?.getItem(KEY) === '1'; } catch { enabled = false; }

  function ensure() {
    if (ctx || !enabled) return ctx;
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) { error = 'WebAudio no disponible'; return null; }
    try {
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = VOLUME; master.connect(ctx.destination);
    } catch (e) { error = String(e?.message || e); ctx = null; }
    return ctx;
  }
  // Primer gesto real del usuario: crea/reanuda el contexto si el sonido está activado.
  const onGesture = () => { if (!enabled) return; ensure(); if (ctx?.state === 'suspended') ctx.resume().catch(() => {}); };
  addEventListener('pointerdown', onGesture, true);
  addEventListener('keydown', onGesture, true);

  function tone({type = 'sine', f0, f1 = f0, t = 0, dur = 0.1, gain = 0.6, filter = null}) {
    const now = ctx.currentTime + t;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(f0, now);
    if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(f1, now + dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + Math.min(0.012, dur / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    let node = osc;
    if (filter) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filter; osc.connect(f); node = f; }
    node.connect(g); g.connect(master);
    osc.start(now); osc.stop(now + dur + 0.02);
    osc.onended = () => { osc.disconnect(); g.disconnect(); if (node !== osc) node.disconnect(); };
  }
  const SOUNDS = {
    // Clic de reloj: tic corto y seco.
    click: () => tone({type: 'square', f0: 1800, f1: 1200, dur: 0.035, gain: 0.35, filter: 4000}),
    // Barrera: motor que sube y un golpe suave al final.
    barrier: () => { tone({type: 'sawtooth', f0: 110, f1: 230, dur: 0.55, gain: 0.32, filter: 900}); tone({type: 'triangle', f0: 180, f1: 90, t: 0.55, dur: 0.12, gain: 0.5}); },
    // Alerta de RECHAZO / CONFLICTO: dos tonos descendentes, dos veces.
    alert: () => { for (const [i, f] of [[0, 880], [1, 660], [2, 880], [3, 660]]) tone({type: 'square', f0: f, t: i * 0.13, dur: 0.11, gain: 0.3, filter: 2400}); },
  };

  return {
    enabled: () => enabled,
    /** fromGesture = true cuando lo pide un clic/tecla del usuario (permite crear el contexto). */
    setEnabled(on, fromGesture = false) {
      enabled = Boolean(on);
      try { storage?.setItem(KEY, enabled ? '1' : '0'); } catch { /* sin almacenamiento */ }
      if (enabled && fromGesture) { ensure(); ctx?.resume?.().catch(() => {}); }
      else if (!enabled && ctx?.state === 'running') ctx.suspend().catch(() => {});
    },
    play(kind) {
      if (!enabled || !ctx || !SOUNDS[kind]) return false;
      try { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); SOUNDS[kind](); played[kind]++; return true; }
      catch (e) { error = String(e?.message || e); return false; }
    },
    state: () => ({enabled, context: ctx ? ctx.state : 'none', played: {...played}, error}),
    dispose() { removeEventListener('pointerdown', onGesture, true); removeEventListener('keydown', onGesture, true); ctx?.close?.().catch(() => {}); ctx = null; },
  };
}
