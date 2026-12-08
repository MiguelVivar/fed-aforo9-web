import {createLogic} from './logic.js';
import {createParking} from './scene.js';
import {createChrono} from './chrono.js';
import {createDemo, DEMO_STEPS} from './demo.js';
import {createCircuitView} from './circuit-view.js';
import {mountDesign} from './design/index.js';
import {INFO, infoHTML} from './info.js';
import {createScenarios, SCENARIOS} from './scenarios.js';
import {createAudio} from './audio.js';
import {createQuality, detectGPU, QUALITY, MODE_LABEL} from './quality.js';
import {createPresenter, deriveEvent} from './presenter.js';

const $ = id => document.getElementById(id);
const logic = createLogic();
const history = [];
let sequence = 0, quiet = false, prevSnap = logic.snapshot(), view = '3d', parking = null, ready = false;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

INFO.engine = ['Fuente lógica', logic.kind === 'circ'
  ? 'Simulación del archivo Control_Aforo_Estacionamiento.circ (re-simulación fiel, no Logisim en ejecución).'
  : 'Modelo de ecuaciones del circuito (src/model.js), contrastado con el modelo Python. La vista Circuito usará el motor del .circ.'];
$('engine-chip').textContent = logic.kind === 'circ' ? '.circ' : 'modelo JS';
$('help-source').textContent = `Fuente lógica de esta compilación: ${logic.source}.`;

/* ── Preferencias de exposición: presentador y alto contraste (clases en <html>, localStorage) ── */
const presenter = createPresenter({banner: $('event-banner'), bannerText: $('event-text'), onChange: () => { if (ready) renderModes(); }});
const audio = createAudio();

/* ── Tooltip contextual ── */
const tipEl = $('tooltip');
const tooltip = {
  show(html, x, y) {
    if (!html) { tooltip.hide(); return; }
    tipEl.innerHTML = html; tipEl.hidden = false;
    const r = tipEl.getBoundingClientRect(), pad = 14;
    let left = x + 18, top = y + 18;
    if (left + r.width > innerWidth - pad) left = x - r.width - 18;
    if (top + r.height > innerHeight - pad) top = y - r.height - 18;
    tipEl.style.left = `${Math.max(pad, left)}px`; tipEl.style.top = `${Math.max(pad, top)}px`;
  },
  hide() { tipEl.hidden = true; },
};
document.addEventListener('pointerover', e => {
  const el = e.target.closest?.('[data-info]'); if (!el || el.closest('#view-3d canvas')) return;
  tooltip.show(infoHTML(el.dataset.info), e.clientX, e.clientY);
});
document.addEventListener('pointermove', e => { if (!tipEl.hidden && e.target.closest?.('[data-info]')) tooltip.show(tipEl.innerHTML, e.clientX, e.clientY); });
document.addEventListener('pointerout', e => { const el = e.target.closest?.('[data-info]'); if (el && !el.contains(e.relatedTarget)) tooltip.hide(); });
document.addEventListener('focusin', e => { const el = e.target.closest?.('[data-info]'); if (el && el.matches(':focus-visible')) { const r = el.getBoundingClientRect(); tooltip.show(infoHTML(el.dataset.info), r.left, r.bottom); } });
document.addEventListener('focusout', () => tooltip.hide());

/* ── Escena 3D ── */
try {
  parking = createParking($('scene'), {
    onHover: h => (h ? tooltip.show(infoHTML(h.key), h.x, h.y) : tooltip.hide()),
    onFollow: on => { $('follow-badge').hidden = !on; document.body.classList.toggle('following', on); },
  });
} catch (e) { $('scene-error').hidden = false; console.error(e); }

/* ── Mensajes ── */
const feedback = text => { $('feedback').textContent = text; };

/* ── Calidad gráfica: Automática · Alta · Media · Baja (src/quality.js) ── */
let quality = null;
function renderQuality(st) {
  for (const b of document.querySelectorAll('[data-quality]')) { b.setAttribute('aria-pressed', String(st?.mode === b.dataset.quality)); b.disabled = !st; }
  const auto = st?.mode === 'auto', why = st && auto ? (st.gpu.software ? 'GPU de software' : st.reason.includes('fps') ? 'fps bajos' : 'GPU acelerada') : '';
  if (ready) renderSummaries();
  for (const p of document.querySelectorAll('[data-quality-effective]')) {
    p.textContent = !st ? 'Calidad: sin WebGL' : p.closest('.modal')
      ? `Calidad efectiva: ${st.label}. ${st.reason}.`
      : `Efectiva: ${st.label}${auto ? ` (auto · ${why})` : ''}`;
  }
}
if (parking) {
  quality = createQuality({
    gpu: detectGPU(parking.glContext()),
    apply: level => parking.setQuality(level, QUALITY[level]),
    sample: () => ({frames: parking.frameCount(), active: parking.isActive()}),
    onChange: renderQuality,
  });
} else renderQuality(null);
for (const b of document.querySelectorAll('[data-quality]')) b.addEventListener('click', () => {
  quality?.setMode(b.dataset.quality);
  const st = quality?.state(); if (st) feedback(`Calidad gráfica: ${MODE_LABEL[st.mode]} → efectiva ${st.label}.`);
});

/* ── Panel: display, chips y LEDs ── */
const segmentPaths = {a: '20,8 80,8 88,16 80,24 20,24 12,16', b: '82,26 90,18 96,26 96,70 88,78 80,70', c: '82,90 90,82 96,90 96,134 88,142 80,134', d: '20,136 80,136 88,144 80,152 20,152 12,144', e: '4,90 12,82 20,90 20,134 12,142 4,134', f: '4,26 12,18 20,26 20,70 12,78 4,70', g: '20,72 80,72 88,80 80,88 20,88 12,80'};
$('segments').innerHTML = Object.entries(segmentPaths).map(([s, p]) => `<polygon id="seg-${s}" class="seg" points="${p}"/>`).join('');
const CHIPS = ['LE', 'LS', 'UP', 'DN', 'CLK', 'RESET'];
$('chips').innerHTML = CHIPS.map(k => `<span class="chip" id="chip-${k}" data-info="${k}">${k}<b>0</b></span>`).join('');
const LEDS = [['VACIO', 'VACÍO', 'green'], ['LLENO', 'LLENO', 'red'], ['CONFLICTO', 'CONFLICTO', 'amber'], ['RECHAZO', 'RECHAZO', 'orange']];
$('leds').innerHTML = LEDS.map(([k, label, c]) => `<span class="led ${c}" id="led-${k}" data-info="${k}"><i></i>${label}<b>0</b></span>`).join('');

/* ── Cronograma, vista Circuito y vista Diseño ── */
const chrono = createChrono($('chrono'), {
  onCursor: st => {
    $('ch-info').textContent = `${st.total} muestras${st.cursor != null ? ` · cursor en paso ${chrono.samples()[st.cursor]?.step}` : ''}`;
    $('ch-live').setAttribute('aria-pressed', String(st.follow));
    $('ch-scroll').value = st.maxStart ? Math.round((st.start / st.maxStart) * 1000) : 1000;
  },
});
chrono.record(prevSnap);
const circuit = createCircuitView({logic, tooltip, els: {root: $('view-circ'), svg: $('circ-svg'), tree: $('circ-tree'), values: $('circ-values'), crumbs: $('circ-crumbs'),
  zoomIn: $('circ-zoom-in'), zoomOut: $('circ-zoom-out'), fit: $('circ-fit'), empty: $('circ-empty'), help: $('circ-help'), source: $('circ-source')}});
let design = null;
try { design = mountDesign($('design-root'), logic, {tooltip}); } catch (e) { console.error('Vista Diseño no disponible.', e); }

/* ── Traza ── */
function record(action, before, s, sampled) {
  const result = action === 'RESET' ? 'RESET' : s.CONFLICTO ? 'CONFLICTO' : s.RECHAZO ? 'RECHAZO' : s.q > before ? 'ENTRADA' : s.q < before ? 'SALIDA' : 'RETENCIÓN';
  history.unshift({step: ++sequence, action, before, after: s.q, LE: sampled?.LE ?? 0, LS: sampled?.LS ?? 0, result});
  history.splice(100);
  $('trace-empty').hidden = true;
  $('trace-body').innerHTML = history.map(r => `<tr class="r-${r.result.toLowerCase().replace('ó', 'o')}"><td>${String(r.step).padStart(2, '0')}</td><td>${r.action}</td><td>${r.before ?? 'x'} → ${r.after ?? 'x'}</td><td>${r.LE} / ${r.LS}</td><td>${r.result}</td></tr>`).join('');
  return result;
}
const EXPLAIN = {
  ENTRADA: (b, a) => `Flanco ↑: ENTRADA aceptada, ${b} → ${a}. UP sumó uno y la solicitud se consumió.`,
  SALIDA: (b, a) => `Flanco ↑: SALIDA aceptada, ${b} → ${a}. DN restó uno y la solicitud se consumió.`,
  CONFLICTO: b => `Flanco ↑: CONFLICTO (LE = LS = 1). El aforo se mantiene en ${b}.`,
  RECHAZO: b => `Flanco ↑: RECHAZO (${b === 9 ? 'entrada con LLENO' : 'salida con VACÍO'}). El aforo se mantiene en ${b}.`,
  'RETENCIÓN': b => `Flanco ↑ sin solicitudes: el aforo se mantiene en ${b}.`,
};

/* ── Reacción a cada cambio lógico ── */
function handleTransition(p, s) {
  // Aviso del presentador y sonidos: derivados de logic.snapshot() antes/después del cambio.
  const ev = deriveEvent(p, s, {auto: clockState.auto});
  if (ev) presenter.show(ev);
  if (s.CLK === 1 && p.CLK !== 1 && s.RESET !== 1) audio.play('click');
  if (ev && (ev.kind === 'entrada' || ev.kind === 'salida')) audio.play('barrier');
  if (ev && (ev.kind === 'conflicto' || ev.kind.startsWith('rechazo'))) audio.play('alert');
  if (s.RESET === 1 && p.RESET !== 1) {
    record('RESET', p.q, s); parking?.reset();
    if (!scenarios.active()) feedback('RESET asíncrono: Q = 0000; LE, LS, CONFLICTO y RECHAZO borrados.');
    return;
  }
  if (s.CLK === 1 && p.CLK !== 1 && s.RESET !== 1) {
    clockState.edges++;
    const result = record(clockState.auto ? 'CLK ↑ (auto)' : 'CLK ↑', p.q, s, {LE: p.LE, LS: p.LS});
    if (p.q != null && s.q != null && Math.abs(s.q - p.q) === 1) parking?.accepted(p.q, s.q);
    if (!scenarios.active() && (!clockState.auto || result !== 'RETENCIÓN')) feedback(EXPLAIN[result](p.q, s.q));
  }
}
function render(s) {
  const q = s.q, valid = q != null && q <= 9;
  parking?.update(s);
  $('count').textContent = valid ? q : 'x';
  $('aforo-count').textContent = valid ? q : 'x'; $('pill-q').textContent = valid ? q : 'x';
  $('aforo-free').textContent = !valid ? '—' : q === 9 ? 'LLENO' : `${9 - q} libres`;
  $('aforo-pill').classList.toggle('full', q === 9); $('aforo-pill').classList.toggle('empty', q === 0);
  const live = `Aforo ${valid ? q : 'indefinido'} de 9.`;
  if ($('aforo-live').textContent !== live) $('aforo-live').textContent = live;
  $('bcd').textContent = [s.Q3, s.Q2, s.Q1, s.Q0].join(' ');
  $('display').setAttribute('aria-label', `Display: ${valid ? q : 'indefinido'}`);
  for (const seg of 'abcdefg') $('seg-' + seg).classList.toggle('on', s.segments.includes(seg));
  for (const k of CHIPS) { const el = $('chip-' + k); el.classList.toggle('on', s[k] === 1); el.querySelector('b').textContent = s[k]; }
  for (const [k] of LEDS) { const el = $('led-' + k); el.classList.toggle('on', s[k] === 1); el.querySelector('b').textContent = s[k]; }
  $('clock-state').textContent = `CLK ${s.CLK} · ${s.RESET ? 'RESET activo' : s.CLK ? 'captura bloqueada' : 'captura habilitada'}`;
  circuit.update(s);
  try { design?.update(s); } catch (e) { console.error('Vista Diseño: error al actualizar.', e); }
  chrono.record(s);
}
logic.onChange(s => {
  const p = prevSnap; prevSnap = s;
  if (quiet) return;
  handleTransition(p, s);
  render(s);
});

/* ── Acciones (las mismas para botones, teclado, reloj automático y demo) ── */
let pending = null;
function request(E, S) {
  if (logic.get('RESET') === 1) { feedback('Solicitud ignorada: RESET está activo.'); return; }
  if (logic.get('CLK') === 1) {
    // Reloj automático en alto: la solicitud se envía como pulso al bajar CLK (nunca se sostiene).
    pending = {E: (pending?.E || 0) | E, S: (pending?.S || 0) | S};
    feedback('CLK está en 1: la solicitud se enviará como pulso en cuanto baje el reloj.');
    return;
  }
  logic.pulse(E, S);
  const s = logic.snapshot();
  if (!quiet) feedback(E && S ? `Solicitudes simultáneas retenidas: LE = ${s.LE}, LS = ${s.LS}. En el flanco habrá CONFLICTO.`
    : `Solicitud retenida: ${E ? 'LE' : 'LS'} = 1. El conteo sigue en ${s.q} hasta el flanco de reloj.`);
}
function flushPending() { if (pending && logic.get('CLK') === 0) { const p = pending; pending = null; request(p.E, p.S); } }
const actions = {
  entry: () => request(1, 0),
  exit: () => request(0, 1),
  both: () => request(1, 1),
  clock: () => { logic.cycle(); flushPending(); },
  reset: () => { pending = null; logic.reset(); },
  quiet(on) {
    quiet = on;
    if (!on) { const s = logic.snapshot(); parking?.sync(s.q); render(s); }
  },
};
// Una acción del usuario detiene el escenario en curso antes de actuar (no se solapan).
const byUser = fn => (...args) => { scenarios.cancel('user'); return fn(...args); };
const userActions = {entry: byUser(actions.entry), exit: byUser(actions.exit), both: byUser(actions.both), clock: byUser(actions.clock), reset: byUser(actions.reset)};

/* ── Reloj automático: flancos reales vía logic.js ── */
const clockState = {auto: false, hz: 1, paused: false, edges: 0, timer: null, fallTimer: null};
function stopTimers() { clearInterval(clockState.timer); clearTimeout(clockState.fallTimer); clockState.timer = null; if (logic.get('CLK') === 1) { logic.fall(); flushPending(); } }
function startTimers() {
  stopTimers();
  if (!clockState.auto || clockState.paused) return;
  const period = 1000 / clockState.hz;
  clockState.timer = setInterval(() => {
    if (logic.get('CLK') === 1) return;
    logic.rise();
    clockState.fallTimer = setTimeout(() => { logic.fall(); flushPending(); }, Math.min(period / 2, 300));
  }, period);
}
function setClockMode(auto) {
  clockState.auto = auto; clockState.paused = false;
  $('clk-manual').setAttribute('aria-pressed', String(!auto)); $('clk-auto').setAttribute('aria-pressed', String(auto));
  $('auto-row').classList.toggle('enabled', auto); $('clk-pause').disabled = !auto; $('clk-speed').disabled = !auto;
  $('clk-pause').setAttribute('aria-pressed', 'false'); $('clk-pause').textContent = 'Pausa';
  startTimers(); renderSummaries();
  feedback(auto ? `Reloj automático a ${clockState.hz} Hz: cada flanco de subida aplica las solicitudes capturadas.` : 'Reloj manual: usa CLK ↑↓ o la tecla C.');
}
function setClockPaused(paused, quietly = false) {
  if (!clockState.auto || clockState.paused === paused) return;
  clockState.paused = paused;
  $('clk-pause').setAttribute('aria-pressed', String(paused)); $('clk-pause').textContent = paused ? 'Continuar' : 'Pausa';
  startTimers(); renderSummaries();
  if (!quietly) feedback(paused ? 'Reloj automático en pausa.' : 'Reloj automático en marcha.');
}
const toggleClockPause = () => setClockPaused(!clockState.paused);

/* ── Escenarios rápidos (src/scenarios.js): sólo logic.pulse/cycle/reset ── */
let resumeClock = false;
const scenarios = createScenarios({logic, onState: st => renderScenario(st), speed: () => (reducedMotion.matches ? 0.3 : 1)});

$('clk-manual').onclick = () => { scenarios.cancel('user'); setClockMode(false); };
$('clk-auto').onclick = () => { scenarios.cancel('user'); setClockMode(true); };
$('clk-pause').onclick = () => { scenarios.cancel('user'); toggleClockPause(); };
$('clk-speed').oninput = () => { clockState.hz = Number($('clk-speed').value); $('clk-speed-out').textContent = `${String(clockState.hz).replace('.', ',')} Hz`; startTimers(); renderSummaries(); };
setClockMode(false);

function renderScenario(st) {
  document.body.classList.toggle('scen-on', st.active);
  $('scen-badge').hidden = !st.active;
  $('btn-scen').classList.toggle('running', st.active);
  $('btn-scen').setAttribute('aria-haspopup', st.active ? 'false' : 'menu');
  $('scen-btn-label').textContent = st.active ? `■ Detener: ${st.title}` : 'Escenarios rápidos';
  if (st.active) {
    $('scen-badge-text').textContent = `${st.title} · ${st.step}`;
    feedback(`Escenario «${st.title}», paso ${st.steps}: ${st.step}.`);
    return;
  }
  if (st.last) {
    const s = logic.snapshot();
    feedback(st.last.cancelled ? `Escenario «${st.last.title}» detenido. El aforo quedó en ${s.q ?? 'x'}.`
      : st.last.ok ? `Escenario «${st.last.title}» terminado: aforo ${s.q}, señales verificadas con la simulación del .circ.`
        : `Escenario «${st.last.title}» terminado, pero el estado no coincide con lo esperado (aforo ${s.q ?? 'x'}).`);
  }
  if (resumeClock) { resumeClock = false; setClockPaused(false, true); }
}
function startScenario(id) {
  const sc = SCENARIOS.find(s => s.id === id); if (!sc) return;
  closeScenMenu(false);
  if (demo.state().active) demo.exit();
  scenarios.cancel('replaced');
  pending = null;
  // El reloj automático se pausa durante el escenario (y se reanuda al terminar).
  if (clockState.auto && !clockState.paused) { setClockPaused(true, true); resumeClock = true; } else stopTimers();
  scenarios.run(id).catch(e => console.error(e));
}
$('scen-menu').innerHTML = SCENARIOS.map(s => `<button type="button" role="menuitem" tabindex="-1" data-scen="${s.id}"><span class="sm-title">${s.title}</span><span class="sm-desc">${s.short}</span><kbd>⇧${s.key}</kbd></button>`).join('');
function openScenMenu() {
  const menu = $('scen-menu'), btn = $('btn-scen');
  menu.hidden = false; btn.setAttribute('aria-expanded', 'true');
  const r = btn.getBoundingClientRect(), m = menu.getBoundingClientRect(), wide = matchMedia('(min-width: 900px)').matches;
  // Posición calculada con CSSOM (la CSP prohíbe atributos style en línea, no el CSSOM).
  const panel = $('panel').getBoundingClientRect();
  let left = wide ? panel.left - m.width - 10 : r.left, top = wide ? r.top : r.bottom + 6;
  top = Math.max(8, Math.min(top, innerHeight - m.height - 8)); left = Math.max(8, left);
  menu.style.left = `${Math.round(left)}px`; menu.style.top = `${Math.round(top)}px`;
  menu.querySelector('[role=menuitem]').focus();
}
function closeScenMenu(focus = true) {
  if ($('scen-menu').hidden) return;
  $('scen-menu').hidden = true; $('btn-scen').setAttribute('aria-expanded', 'false');
  if (focus) $('btn-scen').focus({preventScroll: true});
}
$('btn-scen').onclick = () => {
  if (scenarios.active()) { scenarios.cancel('user'); return; }
  if ($('scen-menu').hidden) openScenMenu(); else closeScenMenu();
};
$('scen-menu').addEventListener('click', e => { const b = e.target.closest('[data-scen]'); if (b) startScenario(b.dataset.scen); });
$('scen-menu').addEventListener('keydown', e => {
  const items = [...$('scen-menu').querySelectorAll('[role=menuitem]')], i = items.indexOf(document.activeElement);
  const go = j => { e.preventDefault(); items[(j + items.length) % items.length].focus(); };
  if (e.key === 'ArrowDown') go(i + 1); else if (e.key === 'ArrowUp') go(i - 1);
  else if (e.key === 'Home') go(0); else if (e.key === 'End') go(items.length - 1);
  else if (e.key === 'Tab') closeScenMenu(false);
});
document.addEventListener('pointerdown', e => { if (!$('scen-menu').hidden && !e.target.closest('#scen-menu,#btn-scen')) closeScenMenu(false); });

/* ── Demo guiada ── */
const demo = createDemo({actions, logic, onState: st => renderDemo(st)});
$('demo-steps').innerHTML = DEMO_STEPS.map((s, i) => `<span data-i="${i}" title="${s.title}"></span>`).join('');
let dwellRaf = 0;
function renderDemo(st) {
  $('demo').hidden = !st.active; document.body.classList.toggle('demo-on', st.active);
  $('btn-demo').innerHTML = st.active ? '■ Salir<span class="lbl-long"> de la demo</span>' : '▶ Demo<span class="lbl-long"> guiada</span>';
  if (!st.active) { cancelAnimationFrame(dwellRaf); layout(); return; }
  scenarios.cancel('demo'); // la demo y los escenarios no se solapan
  if (clockState.auto) setClockMode(false);
  $('demo-kicker').textContent = `Demo guiada · paso ${st.index + 1} de ${st.total}${st.playing ? '' : ' · en pausa'}`;
  $('demo-title').textContent = st.step.title; $('demo-body').textContent = st.step.text;
  $('demo-play').textContent = st.playing ? '❚❚ Pausa' : '▶ Continuar';
  $('demo-play').setAttribute('aria-label', st.playing ? 'Pausar demo (Espacio)' : 'Continuar demo (Espacio)');
  $('demo-prev').disabled = st.index === 0;
  $('demo-next').textContent = st.index === st.total - 1 ? 'Terminar ✓' : 'Siguiente ▶';
  [...$('demo-steps').children].forEach((el, i) => { el.className = i < st.index ? 'done' : i === st.index ? 'current' : ''; });
  cancelAnimationFrame(dwellRaf);
  const bar = $('demo-dwell');
  const tick = () => {
    const now = demo.state();
    const frac = now.running || !now.playing ? 0 : Math.min(1, (performance.now() - now.finishedAt) / now.dwell);
    bar.style.transform = `scaleX(${frac})`;
    if (now.active) dwellRaf = requestAnimationFrame(tick);
  };
  tick(); layout();
}
$('btn-demo').onclick = () => (demo.state().active ? demo.exit() : demo.start());
$('demo-prev').onclick = () => demo.prev();
$('demo-next').onclick = () => demo.next();
$('demo-play').onclick = () => demo.toggle();
$('demo-exit').onclick = () => demo.exit();

/* ── Botones del panel ── */
$('entry').onclick = userActions.entry; $('exit').onclick = userActions.exit; $('both').onclick = userActions.both;
$('clock').onclick = userActions.clock; $('reset').onclick = userActions.reset;
function setNight(on) {
  parking?.setNight(on);
  $('day').setAttribute('aria-pressed', String(!on)); $('night').setAttribute('aria-pressed', String(on));
  document.body.classList.toggle('night', on);
  renderSummaries();
}
$('day').onclick = () => setNight(false); $('night').onclick = () => setNight(true);
for (const b of document.querySelectorAll('[data-cam]')) b.onclick = () => {
  parking?.setPreset(b.dataset.cam);
  for (const o of document.querySelectorAll('[data-cam]')) o.setAttribute('aria-pressed', String(o === b));
  renderSummaries();
};

/* ── Grupos plegables del panel (Reloj, Escena y gráficos): resumen visible aunque estén cerrados ── */
function renderSummaries() {
  const hz = `${String(clockState.hz).replace('.', ',')} Hz`;
  $('sum-clock').textContent = !clockState.auto ? 'manual' : clockState.paused ? `auto · en pausa` : `auto · ${hz}`;
  const cam = document.querySelector('[data-cam][aria-pressed=true]')?.textContent ?? '';
  const q = quality?.state();
  $('sum-scene').textContent = [$('night').getAttribute('aria-pressed') === 'true' ? 'noche' : 'día', cam.toLowerCase(), q ? `calidad ${q.label.toLowerCase()}` : ''].filter(Boolean).join(' · ');
}
// Por defecto se abren; si el panel no cabe sin scroll (pantalla baja o modo presentador) se pliega
// primero «Escena» y luego «Reloj». Sólo al iniciar y al cambiar de modo: luego decide el usuario.
let foldsApplied = false;
function applyFolds() {
  $('grp-scene').open = true; $('grp-clock').open = true;
  if (!panelOpen || !matchMedia('(min-width: 900px)').matches) return;
  foldsApplied = true;
  fitPanel();
}
/** Sólo pliega (nunca despliega): al achicar la ventana el panel sigue cabiendo sin scroll interno. */
function fitPanel() {
  const panel = $('panel'), overflow = () => panel.scrollHeight > panel.clientHeight + 1;
  if (!panelOpen || !matchMedia('(min-width: 900px)').matches) return;
  if (overflow()) $('grp-scene').open = false;
  if (overflow()) $('grp-clock').open = false;
}
$('cinematic').onchange = () => { parking?.setCinematic($('cinematic').checked); feedback($('cinematic').checked ? 'Cámara cinematográfica: seguirá al próximo auto que entre o salga y luego volverá.' : 'Cámara cinematográfica desactivada.'); };

/* ── Modo presentador (M), alto contraste (K) y sonidos (U) ── */
function renderModes() {
  const st = presenter.state(), sound = audio.enabled();
  const set = (id, on) => $(id).setAttribute('aria-pressed', String(on));
  set('btn-presenter', st.presenter); set('btn-contrast', st.contrast); set('btn-sound', sound);
  for (const b of document.querySelectorAll('[data-pref]')) b.setAttribute('aria-pressed', String({presenter: st.presenter, contrast: st.contrast, sound}[b.dataset.pref]));
  chrono.redraw();
  requestAnimationFrame(layout);
}
function togglePresenter() {
  presenter.setPresenter(!presenter.state().presenter); applyFolds();
  feedback(presenter.state().presenter ? 'Modo presentador: texto grande y aviso del último evento (tecla M para salir).' : 'Modo presentador desactivado.');
}
function toggleContrast() {
  presenter.setContrast(!presenter.state().contrast);
  feedback(presenter.state().contrast ? 'Alto contraste activado (tecla K para volver).' : 'Alto contraste desactivado.');
}
function toggleSound() {
  audio.setEnabled(!audio.enabled(), true); renderModes();
  feedback(audio.enabled() ? 'Sonidos activados: barrera al aceptar, clic de reloj y alerta de RECHAZO o CONFLICTO.' : 'Sonidos desactivados.');
}
$('btn-presenter').onclick = togglePresenter; $('btn-contrast').onclick = toggleContrast; $('btn-sound').onclick = toggleSound;
for (const b of document.querySelectorAll('[data-pref]')) b.onclick = () => ({presenter: togglePresenter, contrast: toggleContrast, sound: toggleSound})[b.dataset.pref]();
presenter.show({kind: 'inicio', tone: 'muted', text: `Listo: aforo ${prevSnap.q ?? 'x'} de 9`});

/* ── Panel plegable y distribución ── */
let panelOpen = true;
// Preferencia por vista: en Circuito, Diseño y Dividida el panel arranca plegado para dar ancho al contenido.
const panelPref = {'3d': true, circ: false, chrono: true, design: false, split: false};
function layout() {
  const wide = matchMedia('(min-width: 900px)').matches;
  const p = $('panel').getBoundingClientRect(), stage = $('stage').getBoundingClientRect();
  const space = wide && panelOpen ? Math.round(stage.right - p.left) : 0;
  const root = document.documentElement.style;
  root.setProperty('--panel-space', `${space}px`);
  // Con el panel plegado, la pastilla ocupa la esquina: las barras de herramientas le dejan sitio.
  const pill = $('panel-pill').getBoundingClientRect();
  root.setProperty('--pill-space', wide && !panelOpen && pill.width ? `${Math.round(stage.right - pill.left + 8)}px` : '0px');
  const demoEl = $('demo'), bottom = wide && !demoEl.hidden ? Math.round(stage.bottom - demoEl.getBoundingClientRect().top) : 0;
  root.setProperty('--demo-space', `${bottom}px`);
  const eventHeight = presenter.state().presenter ? Math.ceil($('event-banner').getBoundingClientRect().height) + 20 : 0;
  root.setProperty('--event-space', `${eventHeight}px`);
  parking?.setInset(view === '3d' ? space : 0, view === '3d' || view === 'split' ? bottom : 0);
}
function setPanel(open, focus = true) {
  panelOpen = open; panelPref[view] = open;
  $('panel').classList.toggle('collapsed', !open);
  $('panel-body').hidden = !open; $('panel-pill').hidden = open;
  $('panel-toggle').hidden = !open;
  $('panel-toggle').setAttribute('aria-expanded', String(open)); $('panel-pill').setAttribute('aria-expanded', String(open));
  if (!open) closeScenMenu(false);
  if (open && !foldsApplied && ready) applyFolds();
  layout();
  if (focus) (open ? $('panel-toggle') : $('panel-pill')).focus({preventScroll: true});
}
$('panel-toggle').onclick = () => setPanel(false);
$('panel-pill').onclick = () => setPanel(true);
new ResizeObserver(layout).observe($('panel'));
new ResizeObserver(layout).observe($('demo'));
new ResizeObserver(layout).observe($('event-banner'));
addEventListener('resize', () => { closeScenMenu(false); fitPanel(); layout(); });

/* ── Vistas: 3D · Circuito · Cronograma · Diseño · Dividida (3D + Circuito a la vez) ── */
const VIEWS = {'3d': ['view-3d'], circ: ['view-circ'], chrono: ['view-chrono'], design: ['view-design'], split: ['view-3d', 'view-circ']};
const SECTIONS = ['view-3d', 'view-circ', 'view-chrono', 'view-design'];
const shows3d = v => v === '3d' || v === 'split';
function setView(v, focusTab = false) {
  if (!VIEWS[v]) return;
  view = v;
  for (const id of SECTIONS) $(id).hidden = !VIEWS[v].includes(id);
  for (const k of Object.keys(VIEWS)) {
    const tab = document.querySelector(`.tabs [data-view="${k}"]`);
    tab.setAttribute('aria-selected', String(k === v)); tab.tabIndex = k === v ? 0 : -1;
    if (k === v && focusTab) tab.focus();
  }
  document.body.dataset.activeView = v;
  parking?.setActive(shows3d(v) && !document.hidden);
  chrono.setVisible(v === 'chrono'); circuit.setActive(v === 'circ' || v === 'split');
  try { design?.setActive(v === 'design'); } catch (e) { console.error('Vista Diseño: error al activar.', e); }
  if (panelPref[v] !== panelOpen) setPanel(panelPref[v], false);
  tooltip.hide(); layout();
}
// Sólo las pestañas de la barra superior: la vista Diseño tiene sus propias pestañas internas.
for (const tab of document.querySelectorAll('.tabs [role=tab]')) {
  tab.onclick = () => setView(tab.dataset.view);
  tab.onkeydown = e => {
    const keys = Object.keys(VIEWS), i = keys.indexOf(tab.dataset.view);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setView(keys[(i + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) % keys.length], true); }
  };
}
document.addEventListener('visibilitychange', () => parking?.setActive(shows3d(view) && !document.hidden));

/* ── Cronograma: herramientas ── */
const download = (name, href) => { const a = document.createElement('a'); a.href = href; a.download = name; document.body.append(a); a.click(); a.remove(); };
const csvUrl = text => URL.createObjectURL(new Blob(['\ufeff' + text], {type: 'text/csv;charset=utf-8'}));
$('ch-zoom-in').onclick = () => chrono.zoom(1.4);
$('ch-zoom-out').onclick = () => chrono.zoom(1 / 1.4);
$('ch-fit').onclick = () => chrono.fit();
$('ch-live').onclick = () => chrono.follow();
$('ch-clear').onclick = () => { chrono.clear(logic.snapshot()); feedback('Cronograma limpio: se conserva el estado actual como primera muestra.'); };
$('ch-scroll').oninput = () => chrono.scrollTo(Number($('ch-scroll').value) / 1000);
$('ch-csv').onclick = () => { const url = csvUrl(chrono.csv()); download('aforo9-cronograma.csv', url); setTimeout(() => URL.revokeObjectURL(url), 1000); };
$('ch-png').onclick = () => download('aforo9-cronograma.png', chrono.png());

/* ── Traza ── */
function setTrace(open) {
  $('trace').hidden = !open; $('btn-trace').setAttribute('aria-expanded', String(open));
  if (open) $('trace-close').focus(); else $('btn-trace').focus({preventScroll: true});
}
$('btn-trace').onclick = () => setTrace($('trace').hidden);
$('trace-close').onclick = () => setTrace(false);
$('download').onclick = () => {
  const csv = ['paso,accion,q_antes,q_despues,LE,LS,resultado', ...history.slice().reverse().map(r => [r.step, r.action, r.before, r.after, r.LE, r.LS, r.result].join(','))].join('\r\n');
  const url = csvUrl(csv); download('aforo9-traza.csv', url); setTimeout(() => URL.revokeObjectURL(url), 1000);
};

/* ── Ayuda ── */
let helpReturn = null;
function setHelp(open) {
  $('help').hidden = !open;
  if (open) { helpReturn = document.activeElement; $('help-close').focus(); } else helpReturn?.focus?.({preventScroll: true});
}
$('btn-help').onclick = () => setHelp(true);
$('help-close').onclick = () => setHelp(false);
$('help').addEventListener('click', e => { if (e.target === $('help')) setHelp(false); });
$('help').addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const f = [...$('help').querySelectorAll('button:not(:disabled)')]; if (!f.length) return;
  if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
  else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
});

/* ── Pantalla completa (Fullscreen API con alternativa) ── */
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen({navigationUI: 'hide'});
    else throw Error('sin API');
  } catch {
    document.body.classList.toggle('pseudo-fs');
    feedback('El navegador no permitió la pantalla completa. Usa F11 (o el menú del navegador).');
  }
}
document.addEventListener('fullscreenchange', () => $('btn-fs').setAttribute('aria-pressed', String(Boolean(document.fullscreenElement))));
$('btn-fs').onclick = toggleFullscreen;

/* ── Atajos de teclado ── */
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target, typing = t.closest?.('input[type=text],input[type=number],textarea,select,[contenteditable=true]');
  if (typing) return;
  const helpOpen = !$('help').hidden;
  if (e.key === 'Escape') {
    if (helpOpen) setHelp(false); else if (!$('trace').hidden) setTrace(false);
    else if (!$('scen-menu').hidden) closeScenMenu();
    else if (scenarios.active()) scenarios.cancel('esc');
    else if (demo.state().active) demo.exit();
    return;
  }
  if (e.key === '?') { e.preventDefault(); setHelp(!helpOpen); return; }
  if (helpOpen) return;
  if (e.key === ' ') {
    if (demo.state().active) { e.preventDefault(); demo.toggle(); }
    else if (clockState.auto && !t.closest?.('button,input,summary')) { e.preventDefault(); scenarios.cancel('user'); toggleClockPause(); }
    return;
  }
  if (e.repeat) return; // mantener una tecla no genera pulsos repetidos
  // Mayús + 1…5: escenarios rápidos (por código de tecla: independiente de la distribución del teclado).
  const digit = /^Digit([1-5])$/.exec(e.code || '');
  if (e.shiftKey && digit) { e.preventDefault(); const sc = SCENARIOS.find(s => s.key === digit[1]); if (sc) startScenario(sc.id); return; }
  const k = e.key.toLowerCase();
  const map = {e: userActions.entry, s: userActions.exit, c: userActions.clock, r: userActions.reset, f: toggleFullscreen,
    1: () => setView('3d'), 2: () => setView('circ'), 3: () => setView('chrono'), 4: () => setView('design'), 5: () => setView('split'),
    n: () => (demo.state().active ? demo.next() : demo.start()), a: () => demo.state().active && demo.prev(),
    l: () => setNight($('night').getAttribute('aria-pressed') !== 'true'), p: () => setPanel(!panelOpen), t: () => setTrace($('trace').hidden),
    m: togglePresenter, k: toggleContrast, u: toggleSound};
  if (map[k]) { e.preventDefault(); map[k](); }
});
// Espacio sobre un botón enfocado no debe «pulsarlo» mientras controla la demo.
document.addEventListener('keyup', e => { if (e.key === ' ' && demo.state().active && e.target.closest?.('button')) e.preventDefault(); }, true);

ready = true;
applyFolds(); renderSummaries();
render(prevSnap);
renderModes();
setView(({'#circuito': 'circ', '#cronograma': 'chrono', '#diseno': 'design', '#dividida': 'split'})[location.hash] || '3d');
layout();

// Diagnóstico de sólo lectura para las pruebas de navegador: sin setters de estado.
window.aforo9 = Object.freeze({
  snapshot: () => {
    const s = logic.snapshot();
    return {q: s.q, LE: s.LE, LS: s.LS, CLK: s.CLK, RESET: s.RESET, CONF: s.CONFLICTO, RECH: s.RECHAZO, signals: {...s}, engine: logic.kind,
      scene: parking?.stats() ?? null, history: history.map(r => ({...r})), view, panelOpen,
      demo: (({step, ...rest}) => ({...rest, title: step?.title ?? null, verified: rest.active ? demo.verify() : null}))(demo.state()),
      clock: {auto: clockState.auto, hz: clockState.hz, paused: clockState.paused, edges: clockState.edges},
      chrono: chrono.state(), scenario: scenarios.state(), presenter: presenter.state(), audio: audio.state(),
      quality: quality?.state() ?? null, design: {mounted: Boolean(design)}};
  },
  chronoSamples: () => chrono.samples().map(r => ({...r})),
  demoSteps: () => DEMO_STEPS.map(s => ({title: s.title, expect: {...s.expect}})),
  scenarios: () => SCENARIOS.map(s => ({id: s.id, key: s.key, title: s.title, expect: {...s.expect}})),
});
window.addEventListener('pagehide', () => { parking?.dispose(); quality?.dispose(); audio.dispose(); try { design?.destroy(); } catch { /* vista ya desmontada */ } }, {once: true});
