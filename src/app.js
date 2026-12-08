import {createLogic} from './logic.js';
import {createParking} from './scene.js';
import {createChrono} from './chrono.js';
import {createDemo, DEMO_STEPS} from './demo.js';
import {createCircuitView} from './circuit-view.js';
import {INFO, infoHTML} from './info.js';

const $ = id => document.getElementById(id);
const logic = createLogic();
const history = [];
let sequence = 0, quiet = false, prevSnap = logic.snapshot(), view = '3d', parking = null;

INFO.engine = ['Fuente lógica', logic.kind === 'circ'
  ? 'Simulación del archivo Control_Aforo_Estacionamiento.circ (re-simulación fiel, no Logisim en ejecución).'
  : 'Modelo de ecuaciones del circuito (src/model.js), contrastado con el modelo Python. La vista Circuito usará el motor del .circ.'];
$('engine-chip').textContent = logic.kind === 'circ' ? '.circ' : 'modelo JS';
$('help-source').textContent = `Fuente lógica de esta compilación: ${logic.source}.`;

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

/* ── Panel: display, chips y LEDs ── */
const segmentPaths = {a: '20,8 80,8 88,16 80,24 20,24 12,16', b: '82,26 90,18 96,26 96,70 88,78 80,70', c: '82,90 90,82 96,90 96,134 88,142 80,134', d: '20,136 80,136 88,144 80,152 20,152 12,144', e: '4,90 12,82 20,90 20,134 12,142 4,134', f: '4,26 12,18 20,26 20,70 12,78 4,70', g: '20,72 80,72 88,80 80,88 20,88 12,80'};
$('segments').innerHTML = Object.entries(segmentPaths).map(([s, p]) => `<polygon id="seg-${s}" class="seg" points="${p}"/>`).join('');
const CHIPS = ['LE', 'LS', 'UP', 'DN', 'CLK', 'RESET'];
$('chips').innerHTML = CHIPS.map(k => `<span class="chip" id="chip-${k}" data-info="${k}">${k}<b>0</b></span>`).join('');
const LEDS = [['VACIO', 'VACÍO', 'green'], ['LLENO', 'LLENO', 'red'], ['CONFLICTO', 'CONFLICTO', 'amber'], ['RECHAZO', 'RECHAZO', 'orange']];
$('leds').innerHTML = LEDS.map(([k, label, c]) => `<span class="led ${c}" id="led-${k}" data-info="${k}"><i></i>${label}<b>0</b></span>`).join('');

/* ── Cronograma y vista Circuito ── */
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

/* ── Mensajes y traza ── */
const feedback = text => { $('feedback').textContent = text; };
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
  if (s.RESET === 1 && p.RESET !== 1) {
    record('RESET', p.q, s); parking?.reset();
    feedback('RESET asíncrono: Q = 0000; LE, LS, CONFLICTO y RECHAZO borrados.');
    return;
  }
  if (s.CLK === 1 && p.CLK !== 1 && s.RESET !== 1) {
    clockState.edges++;
    const result = record(clockState.auto ? 'CLK ↑ (auto)' : 'CLK ↑', p.q, s, {LE: p.LE, LS: p.LS});
    if (p.q != null && s.q != null && Math.abs(s.q - p.q) === 1) parking?.accepted(p.q, s.q);
    if (!clockState.auto || result !== 'RETENCIÓN') feedback(EXPLAIN[result](p.q, s.q));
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
  startTimers();
  feedback(auto ? `Reloj automático a ${clockState.hz} Hz: cada flanco de subida aplica las solicitudes capturadas.` : 'Reloj manual: usa CLK ↑↓ o la tecla C.');
}
function toggleClockPause() {
  if (!clockState.auto) return;
  clockState.paused = !clockState.paused;
  $('clk-pause').setAttribute('aria-pressed', String(clockState.paused)); $('clk-pause').textContent = clockState.paused ? 'Continuar' : 'Pausa';
  startTimers();
  feedback(clockState.paused ? 'Reloj automático en pausa.' : 'Reloj automático en marcha.');
}
$('clk-manual').onclick = () => setClockMode(false);
$('clk-auto').onclick = () => setClockMode(true);
$('clk-pause').onclick = toggleClockPause;
$('clk-speed').oninput = () => { clockState.hz = Number($('clk-speed').value); $('clk-speed-out').textContent = `${String(clockState.hz).replace('.', ',')} Hz`; startTimers(); };
setClockMode(false);

/* ── Demo guiada ── */
const demo = createDemo({actions, logic, onState: renderDemo});
$('demo-steps').innerHTML = DEMO_STEPS.map((s, i) => `<span data-i="${i}" title="${s.title}"></span>`).join('');
let dwellRaf = 0;
function renderDemo(st) {
  $('demo').hidden = !st.active; document.body.classList.toggle('demo-on', st.active);
  $('btn-demo').textContent = st.active ? '■ Salir de la demo' : '▶ Demo guiada';
  if (!st.active) { cancelAnimationFrame(dwellRaf); layout(); return; }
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
$('entry').onclick = actions.entry; $('exit').onclick = actions.exit; $('both').onclick = actions.both;
$('clock').onclick = actions.clock; $('reset').onclick = actions.reset;
function setNight(on) {
  parking?.setNight(on);
  $('day').setAttribute('aria-pressed', String(!on)); $('night').setAttribute('aria-pressed', String(on));
  document.body.classList.toggle('night', on);
}
$('day').onclick = () => setNight(false); $('night').onclick = () => setNight(true);
for (const b of document.querySelectorAll('[data-cam]')) b.onclick = () => {
  parking?.setPreset(b.dataset.cam);
  for (const o of document.querySelectorAll('[data-cam]')) o.setAttribute('aria-pressed', String(o === b));
};
$('cinematic').onchange = () => { parking?.setCinematic($('cinematic').checked); feedback($('cinematic').checked ? 'Cámara cinematográfica: seguirá al próximo auto que entre o salga y luego volverá.' : 'Cámara cinematográfica desactivada.'); };

/* ── Panel plegable y distribución ── */
let panelOpen = true;
// Preferencia por vista: en Circuito el panel arranca plegado para dar todo el ancho al esquema.
const panelPref = {'3d': true, circ: false, chrono: true};
function layout() {
  const wide = matchMedia('(min-width: 900px)').matches;
  const p = $('panel').getBoundingClientRect(), stage = $('stage').getBoundingClientRect();
  const space = wide && panelOpen ? Math.round(stage.right - p.left) : 0;
  document.documentElement.style.setProperty('--panel-space', `${space}px`);
  // Con el panel plegado, la pastilla ocupa la esquina: las barras de herramientas le dejan sitio.
  const pill = $('panel-pill').getBoundingClientRect();
  document.documentElement.style.setProperty('--pill-space', wide && !panelOpen && pill.width ? `${Math.round(stage.right - pill.left + 8)}px` : '0px');
  const demoEl = $('demo'), bottom = wide && !demoEl.hidden ? Math.round(stage.bottom - demoEl.getBoundingClientRect().top) : 0;
  parking?.setInset(view === '3d' ? space : 0, view === '3d' ? bottom : 0);
}
function setPanel(open, focus = true) {
  panelOpen = open; panelPref[view] = open;
  $('panel').classList.toggle('collapsed', !open);
  $('panel-body').hidden = !open; $('panel-pill').hidden = open;
  $('panel-toggle').hidden = !open;
  $('panel-toggle').setAttribute('aria-expanded', String(open)); $('panel-pill').setAttribute('aria-expanded', String(open));
  layout();
  if (focus) (open ? $('panel-toggle') : $('panel-pill')).focus({preventScroll: true});
}
$('panel-toggle').onclick = () => setPanel(false);
$('panel-pill').onclick = () => setPanel(true);
new ResizeObserver(layout).observe($('panel'));
new ResizeObserver(layout).observe($('demo'));
addEventListener('resize', layout);

/* ── Vistas ── */
const VIEWS = {'3d': 'view-3d', circ: 'view-circ', chrono: 'view-chrono'};
function setView(v, focusTab = false) {
  view = v;
  for (const [k, id] of Object.entries(VIEWS)) {
    $(id).hidden = k !== v;
    const tab = document.querySelector(`.tabs [data-view="${k}"]`);
    tab.setAttribute('aria-selected', String(k === v)); tab.tabIndex = k === v ? 0 : -1;
    if (k === v && focusTab) tab.focus();
  }
  parking?.setActive(v === '3d' && !document.hidden);
  chrono.setVisible(v === 'chrono'); circuit.setActive(v === 'circ');
  document.body.dataset.activeView = v;
  if (panelPref[v] !== panelOpen) setPanel(panelPref[v], false);
  tooltip.hide(); layout();
}
for (const tab of document.querySelectorAll('[role=tab]')) {
  tab.onclick = () => setView(tab.dataset.view);
  tab.onkeydown = e => {
    const keys = Object.keys(VIEWS), i = keys.indexOf(tab.dataset.view);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setView(keys[(i + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) % keys.length], true); }
  };
}
document.addEventListener('visibilitychange', () => parking?.setActive(view === '3d' && !document.hidden));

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
  const f = [...$('help').querySelectorAll('button')]; if (!f.length) return;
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
    if (helpOpen) setHelp(false); else if (!$('trace').hidden) setTrace(false); else if (demo.state().active) demo.exit();
    return;
  }
  if (e.key === '?') { e.preventDefault(); setHelp(!helpOpen); return; }
  if (helpOpen) return;
  if (e.key === ' ') {
    if (demo.state().active) { e.preventDefault(); demo.toggle(); }
    else if (clockState.auto && !t.closest?.('button,input')) { e.preventDefault(); toggleClockPause(); }
    return;
  }
  if (e.repeat) return; // mantener una tecla no genera pulsos repetidos
  const k = e.key.toLowerCase();
  const map = {e: actions.entry, s: actions.exit, c: actions.clock, r: actions.reset, f: toggleFullscreen,
    1: () => setView('3d'), 2: () => setView('circ'), 3: () => setView('chrono'),
    n: () => (demo.state().active ? demo.next() : demo.start()), a: () => demo.state().active && demo.prev(),
    l: () => setNight($('night').getAttribute('aria-pressed') !== 'true'), p: () => setPanel(!panelOpen), t: () => setTrace($('trace').hidden)};
  if (map[k]) { e.preventDefault(); map[k](); }
});
// Espacio sobre un botón enfocado no debe «pulsarlo» mientras controla la demo.
document.addEventListener('keyup', e => { if (e.key === ' ' && demo.state().active && e.target.closest?.('button')) e.preventDefault(); }, true);

render(prevSnap);
setView(({'#circuito': 'circ', '#cronograma': 'chrono'})[location.hash] || '3d');
layout();

// Diagnóstico de sólo lectura para las pruebas de navegador: sin setters de estado.
window.aforo9 = Object.freeze({
  snapshot: () => {
    const s = logic.snapshot();
    return {q: s.q, LE: s.LE, LS: s.LS, CLK: s.CLK, RESET: s.RESET, CONF: s.CONFLICTO, RECH: s.RECHAZO, signals: {...s}, engine: logic.kind,
      scene: parking?.stats() ?? null, history: history.map(r => ({...r})), view, panelOpen,
      demo: (({step, ...rest}) => ({...rest, title: step?.title ?? null, verified: rest.active ? demo.verify() : null}))(demo.state()),
      clock: {auto: clockState.auto, hz: clockState.hz, paused: clockState.paused, edges: clockState.edges},
      chrono: chrono.state()};
  },
  chronoSamples: () => chrono.samples().map(r => ({...r})),
  demoSteps: () => DEMO_STEPS.map(s => ({title: s.title, expect: {...s.expect}})),
});
window.addEventListener('pagehide', () => parking?.dispose(), {once: true});
