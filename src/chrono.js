/**
 * Cronograma en vivo: un muestreo por cada cambio lógico (escala de pasos, no tiempo físico).
 */
export const CHRONO_ROWS = [
  ['CLK', '#ff8f5e'], ['ENTRADA', '#f1c84a'], ['SALIDA', '#6fcff5'], ['LE', '#f1c84a'], ['LS', '#6fcff5'],
  ['UP', '#9be27a'], ['DN', '#ff9f9f'], ['Q3', '#e9e6cf'], ['Q2', '#e9e6cf'], ['Q1', '#e9e6cf'], ['Q0', '#e9e6cf'],
  ['Q', '#e4c251', 'bus'], ['LLENO', '#ff5a4e'], ['VACIO', '#3ee06a'], ['CONFLICTO', '#ffb020'], ['RECHAZO', '#ff7a1a'],
];
const LABEL = {VACIO: 'VACÍO', Q: 'Q (dec)'};
const MAX = 4000;

export function createChrono(canvas, {onCursor} = {}) {
  const samples = [];
  let pxPerStep = 30, start = 0, follow = true, cursor = null, dirty = true, visible = false, drag = null;
  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  // Colores y escala desde variables CSS: el alto contraste y el modo presentador cambian el lienzo.
  const theme = () => ({
    bg: css('--chrono-bg') || '#141815', fg: css('--chrono-fg') || '#e9e6cf', dim: css('--chrono-dim') || '#9aa294',
    zero: css('--chrono-zero') || '#7d857a', grid: css('--chrono-grid') || 'rgba(233,230,207,0.12)', gridSoft: css('--chrono-grid-soft') || 'rgba(233,230,207,0.04)',
    stripe: css('--chrono-stripe') || 'rgba(255,255,255,0.025)', rule: css('--chrono-rule') || 'rgba(233,230,207,0.08)', sep: css('--chrono-sep') || 'rgba(228,194,81,0.5)',
    busText: css('--chrono-bus-text') || '#f4efcf', line: parseFloat(css('--chrono-line')) || 2.2, scale: parseFloat(css('--chrono-scale')) || 1,
  });
  const measure = canvas.getContext('2d');

  function record(s) {
    const row = {step: samples.length ? samples.at(-1).step + 1 : 0, t: performance.now()};
    for (const [k] of CHRONO_ROWS) row[k] = k === 'Q' ? s.q : s[k];
    const prevRow = samples.at(-1);
    if (prevRow && CHRONO_ROWS.every(([k]) => prevRow[k] === row[k])) return false;
    samples.push(row);
    if (samples.length > MAX) samples.splice(0, samples.length - MAX);
    dirty = true; return true;
  }
  function geometry() {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    const t = theme(), top = Math.round(34 * t.scale), bottom = 8;
    const rowH = (h - top - bottom) / CHRONO_ROWS.length;
    const fontPx = Math.round(Math.max(13, Math.min(17 * t.scale, rowH * 0.42 * t.scale)));
    // Columna de etiquetas medida con el texto real (CONFLICTO + valor): nunca se solapan.
    measure.font = `700 ${fontPx}px "Segoe UI", Arial, sans-serif`;
    const labelW = Math.ceil(Math.max(118, measure.measureText('CONFLICTO').width + fontPx * 2.4 + 22));
    const plotW = w - labelW - 14, visibleSteps = Math.max(1, Math.floor(plotW / pxPerStep));
    return {dpr, w, h, labelW, top, rowH, plotW, visibleSteps, fontPx, t};
  }
  function clampStart(g) {
    const maxStart = Math.max(0, samples.length - g.visibleSteps);
    if (follow) start = maxStart;
    start = Math.max(0, Math.min(start, maxStart));
    return maxStart;
  }
  function draw() {
    const g = geometry(), ctx = canvas.getContext('2d');
    ctx.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
    const maxStart = clampStart(g);
    const t = g.t, fontPx = g.fontPx;
    ctx.fillStyle = t.bg; ctx.fillRect(0, 0, g.w, g.h);
    // Rejilla de pasos
    ctx.font = `600 ${Math.max(11, fontPx - 3)}px Consolas, "Cascadia Code", monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const every = Math.max(1, Math.ceil(56 / pxPerStep));
    for (let i = 0; i <= g.visibleSteps; i++) {
      const idx = start + i, x = g.labelW + i * pxPerStep;
      if (idx > samples.length) break;
      ctx.strokeStyle = idx % every === 0 ? t.grid : t.gridSoft;
      ctx.beginPath(); ctx.moveTo(x + 0.5, g.top - 6); ctx.lineTo(x + 0.5, g.h - 6); ctx.stroke();
      if (idx % every === 0 && idx < samples.length) { ctx.fillStyle = t.dim; ctx.fillText(String(samples[idx].step), x + pxPerStep / 2, g.top / 2 - 2); }
    }
    ctx.textAlign = 'left'; ctx.fillStyle = t.dim; ctx.fillText('paso', 10, g.top / 2 - 2);
    const cur = cursor != null && samples[cursor] ? samples[cursor] : samples.at(-1);
    CHRONO_ROWS.forEach(([k, color, kind], r) => {
      const y0 = g.top + r * g.rowH, hi = y0 + g.rowH * 0.2, lo = y0 + g.rowH * 0.8;
      if (r % 2 === 0) { ctx.fillStyle = t.stripe; ctx.fillRect(0, y0, g.w, g.rowH); }
      ctx.fillStyle = t.fg; ctx.font = `700 ${fontPx}px "Segoe UI", Arial, sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(LABEL[k] || k, 10, y0 + g.rowH / 2);
      if (cur) {
        const v = cur[k];
        ctx.font = `700 ${fontPx}px Consolas, "Cascadia Code", monospace`; ctx.textAlign = 'right';
        ctx.fillStyle = v === 1 || (kind === 'bus' && v != null) ? color : t.zero;
        ctx.fillText(v == null ? 'x' : String(v), g.labelW - 10, y0 + g.rowH / 2);
      }
      ctx.save(); ctx.beginPath(); ctx.rect(g.labelW, y0, g.plotW, g.rowH); ctx.clip();
      if (kind === 'bus') {
        let segStart = start;
        for (let i = start; i <= Math.min(samples.length, start + g.visibleSteps + 1); i++) {
          const end = i === samples.length || i === start + g.visibleSteps + 1 || samples[i][k] !== samples[segStart][k];
          if (!end) continue;
          if (i > segStart) {
            const xa = g.labelW + (segStart - start) * pxPerStep + 1, xb = g.labelW + (i - start) * pxPerStep - 1, ym = (hi + lo) / 2, d = Math.min(5, (xb - xa) / 3);
            ctx.beginPath(); ctx.moveTo(xa, ym); ctx.lineTo(xa + d, hi); ctx.lineTo(xb - d, hi); ctx.lineTo(xb, ym); ctx.lineTo(xb - d, lo); ctx.lineTo(xa + d, lo); ctx.closePath();
            ctx.fillStyle = 'rgba(228,194,81,0.16)'; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
            if (xb - xa > fontPx * 0.9) { ctx.fillStyle = t.busText; ctx.textAlign = 'center'; ctx.font = `700 ${fontPx}px Consolas, monospace`; ctx.fillText(samples[segStart][k] == null ? 'x' : String(samples[segStart][k]), (xa + xb) / 2, ym + 1); }
          }
          segStart = i;
        }
      } else {
        ctx.beginPath(); let prevY = null;
        for (let i = start; i < Math.min(samples.length, start + g.visibleSteps + 1); i++) {
          const v = samples[i][k], y = v === 1 ? hi : lo, xa = g.labelW + (i - start) * pxPerStep, xb = xa + pxPerStep;
          if (v === 1) { ctx.fillStyle = color + '2e'; ctx.fillRect(xa, hi, pxPerStep, lo - hi); }
          if (prevY == null) ctx.moveTo(xa, y); else if (prevY !== y) ctx.lineTo(xa, y);
          ctx.lineTo(xb, y); prevY = y;
        }
        ctx.strokeStyle = color; ctx.lineWidth = t.line; ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = t.rule; ctx.beginPath(); ctx.moveTo(0, y0 + g.rowH + 0.5); ctx.lineTo(g.w, y0 + g.rowH + 0.5); ctx.stroke();
    });
    ctx.strokeStyle = t.sep; ctx.beginPath(); ctx.moveTo(g.labelW + 0.5, 0); ctx.lineTo(g.labelW + 0.5, g.h); ctx.stroke();
    if (cursor != null && cursor >= start && cursor < start + g.visibleSteps + 1) {
      const x = g.labelW + (cursor - start + 0.5) * pxPerStep;
      ctx.strokeStyle = t.fg; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, g.top - 8); ctx.lineTo(x, g.h); ctx.stroke(); ctx.setLineDash([]);
    }
    if (!samples.length) {
      ctx.fillStyle = t.dim; ctx.textAlign = 'center'; ctx.font = `600 ${fontPx + 2}px "Segoe UI", sans-serif`;
      ctx.fillText('Sin muestras todavía: usa ENTRADA, SALIDA o CLK.', g.labelW + g.plotW / 2, g.h / 2);
    }
    dirty = false;
    return {maxStart, visibleSteps: g.visibleSteps};
  }
  function loop() { if (visible && dirty) { const info = draw(); onCursor?.({cursor, start, total: samples.length, follow, ...info, px: pxPerStep}); } requestAnimationFrame(loop); }
  requestAnimationFrame(loop);
  new ResizeObserver(() => { dirty = true; }).observe(canvas);

  const indexAt = e => {
    const g = geometry(), r = canvas.getBoundingClientRect(), x = e.clientX - r.left;
    if (x < g.labelW) return null;
    const i = start + Math.floor((x - g.labelW) / pxPerStep);
    return i < samples.length ? i : null;
  };
  canvas.addEventListener('pointermove', e => {
    if (drag) { const d = Math.round((drag.x - e.clientX) / pxPerStep); follow = false; start = Math.max(0, drag.start + d); dirty = true; return; }
    const i = indexAt(e); if (i !== cursor) { cursor = i; dirty = true; }
  });
  canvas.addEventListener('pointerleave', () => { cursor = null; drag = null; dirty = true; });
  canvas.addEventListener('pointerdown', e => { drag = {x: e.clientX, start}; canvas.setPointerCapture?.(e.pointerId); });
  canvas.addEventListener('pointerup', () => { drag = null; });
  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) api.zoom(e.deltaY < 0 ? 1.25 : 0.8);
    else { follow = false; start = Math.max(0, start + Math.sign(e.deltaY || e.deltaX) * Math.max(1, Math.round(6 * 30 / pxPerStep))); dirty = true; }
  }, {passive: false});

  const api = {
    record,
    samples: () => samples,
    count: () => samples.length,
    setVisible(v) { visible = v; dirty = true; },
    zoom(f) { pxPerStep = Math.max(6, Math.min(120, pxPerStep * f)); dirty = true; },
    fit() { const g = geometry(); pxPerStep = Math.max(4, Math.min(120, g.plotW / Math.max(1, samples.length))); follow = true; dirty = true; },
    scrollTo(frac) { const g = geometry(); follow = frac >= 0.999; start = Math.round(frac * Math.max(0, samples.length - g.visibleSteps)); dirty = true; },
    follow() { follow = true; dirty = true; },
    clear(seed) { samples.length = 0; cursor = null; start = 0; follow = true; if (seed) record(seed); dirty = true; },
    state: () => ({count: samples.length, pxPerStep, start, follow, cursor}),
    redraw() { dirty = true; },
    csv() {
      const head = ['paso', ...CHRONO_ROWS.map(([k]) => (k === 'Q' ? 'Q_dec' : k))];
      return [head.join(','), ...samples.map(s => [s.step, ...CHRONO_ROWS.map(([k]) => (s[k] == null ? 'x' : s[k]))].join(','))].join('\r\n');
    },
    png() { draw(); return canvas.toDataURL('image/png'); },
  };
  return api;
}
