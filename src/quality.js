/**
 * Calidad gráfica de la maqueta 3D: Automática · Alta · Media · Baja.
 * - Alta: sombras 2048, pixelRatio hasta 2, farolas con luz real.
 * - Media: sombras 1024, pixelRatio hasta 1,5.
 * - Baja: sin sombras, pixelRatio 1, sin luces de farola ni vegetación decorativa.
 * Automática: GPU de software (SwiftShader, llvmpipe, Microsoft Basic Render…) → Baja;
 * si no, parte de Alta y mide los fps en los primeros segundos: baja un nivel si se
 * sostienen por debajo de 30 fps. La elección se recuerda en localStorage.
 */
export const QUALITY_LEVELS = ['alta', 'media', 'baja'];
export const QUALITY = {
  alta: {label: 'Alta', shadows: true, shadowMapSize: 2048, maxPixelRatio: 2, lampLights: true, decor: true},
  media: {label: 'Media', shadows: true, shadowMapSize: 1024, maxPixelRatio: 1.5, lampLights: false, decor: true},
  baja: {label: 'Baja', shadows: false, shadowMapSize: 512, maxPixelRatio: 1, lampLights: false, decor: false},
};
export const MODES = ['auto', ...QUALITY_LEVELS];
export const MODE_LABEL = {auto: 'Automática', alta: 'Alta', media: 'Media', baja: 'Baja'};

const SOFTWARE = /swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic|mesa offscreen/i;
export const isSoftwareRenderer = name => SOFTWARE.test(String(name || ''));

/** Nombre del renderizador WebGL (desenmascarado si el navegador lo permite). */
export function detectGPU(gl) {
  let name = '';
  try {
    const ext = gl?.getExtension?.('WEBGL_debug_renderer_info');
    name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl?.getParameter?.(gl.RENDERER);
  } catch { name = ''; }
  return {renderer: String(name || 'desconocido'), software: isSoftwareRenderer(name)};
}

/** Política de fps: con dos ventanas seguidas < 30 fps se baja un nivel. Pura (se prueba en Node). */
export const FPS_MIN = 30;
export function fpsDecision(level, windows) {
  const i = QUALITY_LEVELS.indexOf(level);
  if (i < 0 || i === QUALITY_LEVELS.length - 1) return level;
  const lastTwo = windows.slice(-2);
  return lastTwo.length === 2 && lastTwo.every(f => f < FPS_MIN) ? QUALITY_LEVELS[i + 1] : level;
}

/**
 * @param {object} o
 * @param {(level: string) => void} o.apply  aplica un nivel a la escena
 * @param {{renderer: string, software: boolean}} o.gpu
 * @param {() => {frames: number, active: boolean}} o.sample  contador de cuadros renderizados
 */
export function createQuality({apply, gpu, sample, storage = globalThis.localStorage, onChange, windowMs = 2000, warmupMs = 1500, budgetMs = 14000}) {
  let mode = 'auto';
  try { const saved = storage?.getItem('aforo9.quality'); if (MODES.includes(saved)) mode = saved; } catch { /* sin almacenamiento */ }
  let effective = null, reason = '', windows = [], timer = null, measured = 0, lastFrames = 0, lastT = 0, warm = 0;

  function set(level, why) {
    reason = why;
    if (level !== effective) { effective = level; apply(level); }
    onChange?.(state());
  }
  function stopMeasuring() { clearInterval(timer); timer = null; }
  function startMeasuring() {
    stopMeasuring(); windows = []; measured = 0; warm = 0; lastT = 0;
    timer = setInterval(() => {
      const now = performance.now(), s = sample();
      if (!s.active || document.hidden) { lastT = 0; return; } // sólo cuenta con la vista 3D a la vista
      if (!lastT) { lastT = now; lastFrames = s.frames; return; }
      const dt = now - lastT; if (dt < windowMs) return;
      const fps = ((s.frames - lastFrames) * 1000) / dt; lastT = now; lastFrames = s.frames;
      if (warm < warmupMs) { warm += dt; return; }
      windows.push(Math.round(fps * 10) / 10); measured += dt;
      const next = fpsDecision(effective, windows);
      if (next !== effective) { windows = []; set(next, `Automática: ${Math.round(fps)} fps sostenidos < ${FPS_MIN} → ${QUALITY[next].label}`); }
      if (measured >= budgetMs || effective === 'baja') stopMeasuring();
    }, 500);
  }
  function setMode(m) {
    if (!MODES.includes(m)) return;
    mode = m;
    try { storage?.setItem('aforo9.quality', m); } catch { /* sin almacenamiento */ }
    stopMeasuring();
    if (m !== 'auto') { set(m, `Elegida manualmente: ${QUALITY[m].label}`); return; }
    if (gpu.software) { set('baja', `Automática: GPU de software detectada (${gpu.renderer}) → Baja`); return; }
    set('alta', 'Automática: GPU con aceleración → Alta; se mide el rendimiento los primeros segundos');
    startMeasuring();
  }
  function state() { return {mode, effective, label: effective ? QUALITY[effective].label : '', reason, gpu: {...gpu}, measuring: Boolean(timer), fpsWindows: [...windows]}; }
  setMode(mode);
  return {setMode, state, dispose: stopMeasuring};
}
