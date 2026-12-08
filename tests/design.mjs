// Prueba en navegador real (Edge headless) de la vista Diseño y del resaltado del camino activo.
// Ejecutar: node tests/design.mjs   → tests/results/design-browser.json
// Construye una página de prueba propia (no toca index.html/app.js) que monta mountDesign + createCircuitView
// sobre createLogic(), la sirve por HTTP con las MISMAS cabeceras de vercel.json (CSP incluida) y también
// la abre por file://. Ejecuta acciones reales (pulse/cycle/reset) y comprueba que la fila activa de Control
// y JK, la celda activa del K-map y la arista iluminada del diagrama corresponden al estado de la simulación.
// Capturas: DESIGN_OUT/shots (por defecto en la carpeta temporal del sistema).
import {createRequire} from 'node:module';
import {mkdirSync, writeFileSync, readFileSync, copyFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, extname, resolve} from 'node:path';
import http from 'node:http';
import {fileURLToPath, pathToFileURL} from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const require = createRequire(ROOT + 'package.json');
const esbuild = require('esbuild');
const {chromium} = require('playwright-core');
const OUT = resolve(process.env.DESIGN_OUT || join(tmpdir(), 'aforo9-design'));
const SHOTS = join(OUT, 'shots');
const EDGE = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const posix = p => p.replace(/\\/g, '/');
rmSync(SHOTS, {recursive: true, force: true});
mkdirSync(SHOTS, {recursive: true});

/* ───────────── página de prueba ───────────── */
writeFileSync(join(OUT, 'entry.js'), `
import {createLogic} from '${posix(ROOT)}src/logic.js';
import {mountDesign} from '${posix(ROOT)}src/design/index.js';
import {createCircuitView} from '${posix(ROOT)}src/circuit-view.js';
const $ = id => document.getElementById(id);
const logic = createLogic();
const tipEl = $('tooltip');
const tooltip = {
  show(html, x, y) { if (!html) { tooltip.hide(); return; } tipEl.innerHTML = html; tipEl.hidden = false;
    const r = tipEl.getBoundingClientRect(), pad = 14; let left = x + 18, top = y + 18;
    if (left + r.width > innerWidth - pad) left = x - r.width - 18; if (top + r.height > innerHeight - pad) top = y - r.height - 18;
    tipEl.style.left = Math.max(pad, left) + 'px'; tipEl.style.top = Math.max(pad, top) + 'px'; },
  hide() { tipEl.hidden = true; },
};
const design = mountDesign($('design-root'), logic, {tooltip});
const circuit = createCircuitView({logic, tooltip, els: {root: $('view-circ'), svg: $('circ-svg'), tree: $('circ-tree'), values: $('circ-values'), crumbs: $('circ-crumbs'),
  help: $('circ-help'), source: $('circ-source'), empty: $('circ-empty'), zoomIn: $('circ-zoom-in'), zoomOut: $('circ-zoom-out'), fit: $('circ-fit')}});
logic.onChange(s => { design.update(s); circuit.update(s); });
function show(v) {
  for (const [id, name] of [['view-design', 'design'], ['view-circ', 'circ']]) $(id).hidden = name !== v;
  design.setActive(v === 'design'); circuit.setActive(v === 'circ');
}
show('design'); circuit.update(logic.snapshot());
window.T = {logic, design, circuit, show, tooltip};
document.title = 'ok';
`);
writeFileSync(join(OUT, 'index.html'), `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>…</title>
<link rel="icon" href="data:,"><link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="design.css"><link rel="stylesheet" href="harness.css">
<script defer src="bundle.js"></script></head><body><div class="app">
<header class="topbar"><div class="brand-block"><div class="brandmark">P<span>9</span></div><div class="brand-name">Aforo9 <small>PÁGINA DE PRUEBA · VISTA DISEÑO</small></div></div></header>
<main class="stage" id="stage">
<section id="view-design" class="view view-design"><div id="design-root" class="design-root"></div></section>
<section id="view-circ" class="view view-circ" hidden>
  <aside class="circ-side"><h2>Subcircuitos</h2><ul id="circ-tree" class="circ-tree"></ul><h2>Valores en vivo</h2><dl id="circ-values" class="circ-values"></dl></aside>
  <div class="circ-main"><div class="circ-bar"><nav id="circ-crumbs" class="crumbs" aria-label="Ruta"></nav>
  <div class="tool-group"><button type="button" id="circ-zoom-out" class="icon" aria-label="Alejar">−</button><button type="button" id="circ-zoom-in" class="icon" aria-label="Acercar">+</button><button type="button" id="circ-fit">Ajustar</button></div></div>
  <div class="circ-canvas"><svg id="circ-svg" class="circ-svg" role="img" aria-label="Circuito"></svg><div class="circ-empty" id="circ-empty" hidden></div></div>
  <p class="circ-help" id="circ-help"></p><p class="circ-source" id="circ-source"></p></div>
</section></main></div>
<div id="tooltip" class="tooltip" role="tooltip" hidden></div></body></html>`);
copyFileSync(join(ROOT, 'styles.css'), join(OUT, 'styles.css'));
copyFileSync(join(ROOT, 'design.css'), join(OUT, 'design.css'));
const stylesHavePresenter = /html\.presenter\s*\{[^}]*font-size/.test(readFileSync(join(ROOT, 'styles.css'), 'utf8'));
// Si styles.css aún no define el modo presentador, se emula sólo aquí (fuente raíz mayor).
writeFileSync(join(OUT, 'harness.css'), stylesHavePresenter ? '/* presentador: el de styles.css */\n' : 'html.presenter{font-size:clamp(18px,.5vw + 11.5px,22px)}\n');
await esbuild.build({entryPoints: [join(OUT, 'entry.js')], bundle: true, format: 'iife', target: ['es2022'], outfile: join(OUT, 'bundle.js'), loader: {'.circ': 'text'}, logLevel: 'warning'});

/* ───────────── servidor con las cabeceras de producción ───────────── */
const vercel = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));
const headers = Object.fromEntries(vercel.headers[0].headers.map(h => [h.key, h.value]));
const types = {'.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript'};
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/$/, '/index.html');
  const file = join(OUT, rel);
  if (!file.startsWith(OUT)) { res.writeHead(403).end(); return; }
  let body; try { body = readFileSync(file); } catch { res.writeHead(404, headers).end(); return; }
  res.writeHead(200, {...headers, 'Content-Type': types[extname(file)] || 'application/octet-stream'}).end(body);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL_HTTP = `http://127.0.0.1:${server.address().port}/`;
const URL_FILE = pathToFileURL(join(OUT, 'index.html')).href;

const results = {fecha: new Date().toISOString(), csp: headers['Content-Security-Policy'], presentador: stylesHavePresenter ? 'styles.css' : 'emulado en la página de prueba',
  escenario: [], circuito: {}, legibilidad: {}, capturas: [], errores: [], fallos: []};
const fail = m => { results.fallos.push(m); console.error('FALLO:', m); };
process.on('exit', () => { writeFileSync(join(ROOT, 'tests/results/design-browser.json'), JSON.stringify(results, null, 2)); });

const browser = await chromium.launch({executablePath: EDGE, headless: true, args: ['--enable-unsafe-swiftshader']});
async function open(url, viewport, extra = {}) {
  const ctx = await browser.newContext({viewport, deviceScaleFactor: 1, ...extra});
  await ctx.addInitScript(() => { window.__csp = []; document.addEventListener('securitypolicyviolation', e => window.__csp.push(`${e.violatedDirective} ${e.blockedURI} ${e.sourceFile}:${e.lineNumber}`)); });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning' || /Content Security Policy/i.test(m.text())) errs.push(`${m.type()}: ${m.text()}`); });
  await page.goto(url);
  await page.waitForFunction(() => document.title === 'ok' && window.T, null, {timeout: 20000});
  return {ctx, page, errs};
}

/* ───────────── comprobaciones dentro de la página ───────────── */
// Devuelve hechos: qué marca la vista y qué dice la simulación (motor principal, instancias reales).
const PROBE = () => {
  const {logic, design} = window.T, s = logic.snapshot(), q = s.q;
  const out = {q, LE: s.LE, LS: s.LS, UP: s.UP, DN: s.DN, CONF_REG: s.CONFLICTO, RECH_REG: s.RECHAZO, checks: {}};
  const rd = (p, l) => logic.read(p, l);
  // Control
  design.selectTab('control');
  const rows = [...document.querySelectorAll('.dz-ctl tr.is-active')];
  const m = s.LE * 8 + s.LS * 4 + s.LLENO * 2 + s.VACIO;
  const cells = rows[0] ? [...rows[0].querySelectorAll('.c-out')].map(td => Number(td.textContent)) : [];
  const live = ['UP', 'DN', 'CONF', 'RECH'].map(k => rd(['control'], k));
  out.checks.control = {filas: rows.length, m: rows[0]?.dataset.m, esperado: m, tabla: cells.join(''), simPrincipal: live.join(''),
    ok: rows.length === 1 && Number(rows[0].dataset.m) === m && cells.join('') === live.join('')};
  // JK (modo automático)
  design.selectTab('jk');
  const mode = s.UP ? 'up' : s.DN ? 'dn' : 'none';
  const vis = [...document.querySelectorAll('.dz-jk tbody')].filter(tb => !tb.hidden).map(tb => tb.dataset.tb);
  const jr = [...document.querySelectorAll('.dz-jk tr.is-active')];
  const jkT = jr[0] ? [...jr[0].querySelectorAll('.c-jk')].map(td => Number(td.textContent)).join('') : '';
  const jkS = [3, 2, 1, 0].map(i => `${s['J' + i]}${s['K' + i]}`).join('');
  out.checks.jk = {tbody: vis.join(','), esperado: mode, filas: jr.length, q: jr[0]?.dataset.q, tabla: jkT, simPrincipal: jkS,
    qn: jr[0]?.querySelector('.c-qn')?.textContent, ok: vis.length === 1 && vis[0] === mode && jr.length === 1 && Number(jr[0].dataset.q) === q && jkT === jkS};
  // K-map: celda activa y su valor frente a la señal viva del circuito principal
  design.selectTab('kmap');
  const kres = [];
  const sig = {'ctl-UP': () => s.UP, 'ctl-DN': () => s.DN, 'ctl-RECH': () => rd(['control'], 'RECH'), 'est-LLENO': () => s.LLENO, 'est-VACIO': () => s.VACIO,
    'up-J0': () => (mode === 'up' ? s.J0 : null), 'dn-K1': () => (mode === 'dn' ? s.K1 : null), 'seg-a': () => Number(s.segments.includes('a')), 'seg-g': () => Number(s.segments.includes('g'))};
  for (const [id, f] of Object.entries(sig)) {
    design.showMap(id);
    const cellsLive = [...document.querySelectorAll('.km-cell.is-live')];
    const idx = id.startsWith('ctl') ? m : q;
    const val = cellsLive[0]?.querySelector('.km-val')?.textContent;
    const want = f();
    const ok = cellsLive.length === 1 && Number(cellsLive[0].dataset.m) === idx && (want === null || val === 'X' || Number(val) === want);
    kres.push({id, celda: cellsLive[0]?.dataset.m, esperado: idx, valor: val, sim: want, ok});
  }
  design.showMap('ctl-UP');
  out.checks.kmap = {mapas: kres, ok: kres.every(k => k.ok)};
  // Estados
  design.selectTab('states');
  const cur = [...document.querySelectorAll('.st-node.is-cur, .st-inode.is-cur')].map(n => Number(n.dataset.q));
  const last = [...document.querySelectorAll('.st-edge.is-last')].map(g => `${g.dataset.kind}:${g.dataset.from}->${g.dataset.to}${g.classList.contains('is-conf') ? ':conf' : ''}`);
  const next = [...document.querySelectorAll('.st-edge.is-next')].map(g => `${g.dataset.kind}:${g.dataset.from}->${g.dataset.to}`);
  out.checks.states = {actual: cur, ultima: last, proxima: next, info: design.info().lastTransition, ok: cur.length === 1 && cur[0] === q};
  out.dzStyleAttrs = document.querySelectorAll('.dz [style]').length;
  return out;
};

const stepsDone = [];
async function act(page, label, fn, expect) {
  await page.evaluate(fn);
  const r = await page.evaluate(PROBE);
  const e = expect(r);
  r.accion = label; r.esperado = e.desc; r.okEscenario = e.ok;
  results.escenario.push(r);
  stepsDone.push(label);
  for (const [k, c] of Object.entries(r.checks)) if (!c.ok) fail(`${label}: ${k} → ${JSON.stringify(c)}`);
  if (!e.ok) fail(`${label}: ${e.desc} → q=${r.q} última=${r.checks.states.ultima} próxima=${r.checks.states.proxima}`);
  if (r.dzStyleAttrs) fail(`${label}: ${r.dzStyleAttrs} atributos style dentro de .dz`);
  return r;
}
const lastIs = (r, want) => r.checks.states.ultima.length === 1 && r.checks.states.ultima[0] === want;
const nextIs = (r, want) => r.checks.states.proxima.length === (want ? 1 : 0) && (!want || r.checks.states.proxima[0] === want);

/* ───────────── 1) escenario funcional (HTTP + CSP, 1366×768) ───────────── */
try {
  const {ctx, page, errs} = await open(URL_HTTP, {width: 1366, height: 768});
  results.fuente = await page.evaluate(() => ({source: T.design.info().source, coherente: T.design.info().coherent, mapas: T.design.info().maps, linea: document.querySelector('.dz-source').textContent}));
  if (results.fuente.source !== 'circ') fail('la vista no usa las tablas simuladas del .circ');
  if (!/Tablas obtenidas simulando los subcircuitos del \.circ; coinciden con el analizador de Logisim/.test(results.fuente.linea)) fail('falta la línea de fuente');
  await act(page, 'reset', () => T.logic.reset(), r => ({desc: 'q=0, sin arista (RESET)', ok: r.q === 0 && r.checks.states.ultima.length === 0}));
  await act(page, 'ENTRADA (pulse 1,0)', () => T.logic.pulse(1, 0), r => ({desc: 'LE=1, próxima up 0→1', ok: r.LE === 1 && r.UP === 1 && nextIs(r, 'up:0->1')}));
  await act(page, 'CLK', () => T.logic.cycle(), r => ({desc: 'q=1, última up 0→1', ok: r.q === 1 && lastIs(r, 'up:0->1') && nextIs(r, 'ret:1->1')}));
  await act(page, 'ENTRADA+CLK', () => { T.logic.pulse(1, 0); T.logic.cycle(); }, r => ({desc: 'q=2, última up 1→2', ok: r.q === 2 && lastIs(r, 'up:1->2')}));
  await act(page, 'SALIDA', () => T.logic.pulse(0, 1), r => ({desc: 'LS=1, DN=1, próxima dn 2→1', ok: r.DN === 1 && nextIs(r, 'dn:2->1')}));
  await act(page, 'CLK', () => T.logic.cycle(), r => ({desc: 'q=1, última dn 2→1', ok: r.q === 1 && lastIs(r, 'dn:2->1')}));
  await act(page, 'ENTRADA y SALIDA', () => T.logic.pulse(1, 1), r => ({desc: 'LE=LS=1, próxima bucle 1 (CONFLICTO)', ok: r.LE === 1 && r.LS === 1 && nextIs(r, 'ret:1->1')}));
  await act(page, 'CLK (conflicto)', () => T.logic.cycle(), r => ({desc: 'q=1, CONFLICTO=1, bucle 1 marcado conf', ok: r.q === 1 && r.CONF_REG === 1 && lastIs(r, 'ret:1->1:conf')}));
  await act(page, 'SALIDA+CLK', () => { T.logic.pulse(0, 1); T.logic.cycle(); }, r => ({desc: 'q=0, última dn 1→0', ok: r.q === 0 && lastIs(r, 'dn:1->0')}));
  await act(page, 'SALIDA en 0', () => T.logic.pulse(0, 1), r => ({desc: 'próxima RECHAZO en 0', ok: nextIs(r, 'rech:0->0')}));
  await act(page, 'CLK (rechazo en 0)', () => T.logic.cycle(), r => ({desc: 'q=0, RECHAZO=1, bucle rech-0', ok: r.q === 0 && r.RECH_REG === 1 && lastIs(r, 'rech:0->0')}));
  await act(page, '9×(ENTRADA+CLK)', () => { for (let i = 0; i < 9; i++) { T.logic.pulse(1, 0); T.logic.cycle(); } }, r => ({desc: 'q=9, última up 8→9', ok: r.q === 9 && lastIs(r, 'up:8->9')}));
  await act(page, 'ENTRADA en 9', () => T.logic.pulse(1, 0), r => ({desc: 'UP=0, próxima RECHAZO en 9', ok: r.UP === 0 && nextIs(r, 'rech:9->9')}));
  await act(page, 'CLK (rechazo en 9)', () => T.logic.cycle(), r => ({desc: 'q=9, RECHAZO=1, bucle rech-9', ok: r.q === 9 && r.RECH_REG === 1 && lastIs(r, 'rech:9->9')}));
  await act(page, 'CLK sin solicitudes', () => T.logic.cycle(), r => ({desc: 'q=9, retención', ok: r.q === 9 && lastIs(r, 'ret:9->9')}));
  // Estado no válido (inyección de fallo SÓLO de prueba): se fuerzan los J-K del contador a 1100 = 12.
  await act(page, 'forzar 1100 (prueba)', () => {
    const sim = T.logic.engine.sim, bits = {FF3: 1, FF2: 1, FF1: 0, FF0: 0};
    for (const c of sim.comps) if (c.t === 1 && c.path.join('/') === 'contador_JK' && c.label in bits) c.q = bits[c.label];
    sim._dirty = sim.comps.map((_, i) => i); sim._mark.fill(1); sim.propagate();
  }, r => ({desc: 'q=12, nodo 12 marcado, próxima inv→0', ok: r.q === 12 && r.checks.states.actual[0] === 12 && nextIs(r, 'inv:inv->0')}));
  await act(page, 'CLK (recuperación)', () => T.logic.cycle(), r => ({desc: 'q=0 desde 12, arista inv', ok: r.q === 0 && lastIs(r, 'inv:inv->0')}));
  results.consola = {http: [...errs]};
  results.cspViolaciones = await page.evaluate(() => window.__csp);
  if (errs.length) fail(`errores de consola (HTTP+CSP): ${errs.slice(0, 5).join(' | ')}`);
  if (results.cspViolaciones.length) fail(`violaciones CSP: ${results.cspViolaciones.slice(0, 5).join(' | ')}`);

  // tooltip real con el ratón sobre una fila
  await page.evaluate(() => { T.logic.reset(); T.design.selectTab('control'); });
  const row = await page.locator('.dz-ctl tr[data-m="9"]').boundingBox();
  await page.mouse.move(row.x + 40, row.y + row.height / 2);
  results.tooltip = await page.evaluate(() => ({visible: !document.getElementById('tooltip').hidden, texto: document.getElementById('tooltip').textContent}));
  if (!results.tooltip.visible || !/m9/.test(results.tooltip.texto)) fail('el tooltip de la fila no aparece');
  await page.mouse.move(5, 5);
  await ctx.close();
} catch (e) { fail('escenario: ' + (e.stack || e)); }

/* ───────────── 2) resaltado del camino activo en Circuito ───────────── */
async function circuitCheck(reduced) {
  const {ctx, page, errs} = await open(URL_HTTP, {width: 1366, height: 768}, {reducedMotion: reduced ? 'reduce' : 'no-preference'});
  await page.evaluate(() => { T.show('circ'); T.logic.reset(); });
  await page.waitForTimeout(1500);
  const before = await page.evaluate(() => document.querySelectorAll('.circ-halo-line.chg-a, .circ-halo-line.chg-b').length);
  await page.evaluate(() => { T.logic.pulse(1, 0); T.logic.cycle(); });
  const t0 = await page.evaluate(() => {
    const ch = T.circuit.changed(), lit = [...document.querySelectorAll('.circ-halo-line.chg-a, .circ-halo-line.chg-b')];
    const subs = [...document.querySelectorAll('.circ-sub-halo.chg-a, .circ-sub-halo.chg-b')].map(e => e.dataset.instance);
    return {cambios: ch, halos: lit.length, subs, opacidad: lit.length ? Number(getComputedStyle(lit[0]).opacity) : 0};
  });
  await page.waitForTimeout(1700);
  const t1 = await page.evaluate(() => { const lit = [...document.querySelectorAll('.circ-halo-line.chg-a, .circ-halo-line.chg-b')]; return {halos: lit.length, opacidad: lit.length ? Number(getComputedStyle(lit[0]).opacity) : 0}; });
  // acción sin cambios en main (RESET con q=1 sí cambia; un CLK con q estable cambia CLK) → los halos se renuevan
  await page.evaluate(() => T.logic.cycle());
  const t2 = await page.evaluate(() => T.circuit.changed());
  const res = {reducido: reduced, antes: before, inmediato: t0, tras1700ms: t1, cicloSinSolicitud: t2, errores: errs};
  const need = ['captura', 'control', 'contador_JK', 'estado', 'bcd_7seg'];
  if (!(t0.halos > 0 && t0.opacidad > 0.5)) fail(`halo no visible tras la acción (${JSON.stringify(t0)})`);
  for (const n of need) if (!t0.subs.includes(n)) fail(`instancia ${n} no marcada tras ENTRADA+CLK`);
  if (reduced ? !(t1.opacidad > 0.5) : !(t1.opacidad < 0.05)) fail(`opacidad tras 1,7 s inesperada (${reduced ? 'reducido' : 'animado'}): ${t1.opacidad}`);
  if (!t2.subs.includes('contador_JK')) fail(`ciclo sin solicitud: contador_JK no marcado (${JSON.stringify(t2)})`);
  if (errs.length) fail(`errores de consola en Circuito: ${errs.slice(0, 3).join(' | ')}`);
  await ctx.close();
  return res;
}
try { results.circuito.animado = await circuitCheck(false); results.circuito.reducido = await circuitCheck(true); } catch (e) { fail('circuito: ' + (e.stack || e)); }

/* ───────────── 3) file:// sin red (humo) ───────────── */
try {
  const {ctx, page, errs} = await open(URL_FILE, {width: 1366, height: 768});
  await page.evaluate(() => { T.logic.pulse(1, 0); T.logic.cycle(); for (const t of ['control', 'jk', 'kmap', 'states']) T.design.selectTab(t); });
  results.file = {source: await page.evaluate(() => T.design.info().source), q: await page.evaluate(() => T.logic.q()), errores: errs};
  if (results.file.source !== 'circ' || results.file.q !== 1 || errs.length) fail(`file:// ${JSON.stringify(results.file)}`);
  await ctx.close();
} catch (e) { fail('file: ' + (e.stack || e)); }

/* ───────────── 4) capturas y legibilidad ───────────── */
const SIZE = () => {
  // tamaño de letra mínimo realmente pintado en la vista visible (HTML y SVG escalado)
  const scope = document.getElementById('view-design').hidden ? document.getElementById('view-circ') : document.querySelector('#view-design .dz');
  let min = Infinity, where = '';
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode; if (!t.textContent.trim()) continue;
    const el = t.parentElement; if (!el || el.closest('[hidden]') || el.closest('.sr-only')) continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    let px = parseFloat(getComputedStyle(el).fontSize);
    if (el instanceof SVGElement) { const m = el.getScreenCTM(); if (m) px *= Math.hypot(m.a, m.b); }
    if (px < min) { min = px; where = `${el.className?.baseVal ?? el.className} «${t.textContent.trim().slice(0, 20)}»`; }
  }
  const de = document.documentElement;
  return {minPx: Math.round(min * 10) / 10, donde: where, desbordePagina: de.scrollWidth > de.clientWidth || de.scrollHeight > de.clientHeight};
};
async function shots(viewport, mode) {
  const {ctx, page, errs} = await open(URL_HTTP, viewport);
  await page.evaluate(m => { document.documentElement.classList.toggle('presenter', m === 'presenter'); document.documentElement.classList.toggle('contrast', m === 'contrast'); }, mode);
  // estado de demostración: 3 autos, entrada pendiente (fila activa y próxima transición visibles)
  await page.evaluate(() => { T.logic.reset(); for (let i = 0; i < 3; i++) { T.logic.pulse(1, 0); T.logic.cycle(); } T.logic.pulse(1, 0); });
  const tag = `${viewport.width}x${viewport.height}${mode ? '-' + mode : ''}`;
  for (const [tab, map] of [['control'], ['jk'], ['kmap', 'seg-d'], ['kmap', 'dn-J1'], ['states']]) {
    if (mode && map === 'dn-J1') continue;
    await page.evaluate(([t, m]) => { T.design.selectTab(t); if (m) T.design.showMap(m); }, [tab, map]);
    await page.waitForTimeout(150);
    const name = `design-${tag}-${tab}${map ? '-' + map : ''}.png`;
    await page.screenshot({path: join(SHOTS, name)});
    results.capturas.push(name);
    const sz = await page.evaluate(SIZE);
    results.legibilidad[name] = sz;
    const minAllowed = viewport.width <= 1366 ? 13.5 : 14;
    if (sz.minPx < minAllowed) fail(`${name}: texto de ${sz.minPx}px (${sz.donde})`);
    if (sz.desbordePagina) fail(`${name}: la página desborda`);
  }
  if (!mode) {
    await page.evaluate(() => { T.show('circ'); });
    await page.waitForTimeout(400);
    await page.evaluate(() => { T.logic.pulse(1, 0); T.logic.cycle(); });
    await page.waitForTimeout(120);
    const name = `design-${tag}-circuito-entrada-clk.png`;
    await page.screenshot({path: join(SHOTS, name)});
    results.capturas.push(name);
    // dentro del contador tras otra acción
    await page.evaluate(() => document.querySelector(".tree-item[data-path='[\"contador_JK\"]']").click());
    await page.waitForTimeout(400);
    await page.evaluate(() => { T.logic.pulse(1, 0); T.logic.cycle(); });
    await page.waitForTimeout(120);
    const name2 = `design-${tag}-circuito-contador.png`;
    await page.screenshot({path: join(SHOTS, name2)});
    results.capturas.push(name2);
  }
  if (errs.length) fail(`${tag}: errores de consola ${errs.slice(0, 3).join(' | ')}`);
  const csp = await page.evaluate(() => window.__csp);
  if (csp.length) fail(`${tag}: CSP ${csp.slice(0, 3).join(' | ')}`);
  await ctx.close();
}
try {
  for (const vp of [{width: 1920, height: 1080}, {width: 1366, height: 768}]) for (const mode of ['', 'presenter', 'contrast']) await shots(vp, mode);
} catch (e) { fail('capturas: ' + (e.stack || e)); }

await browser.close();
server.close();
results.pasos = stepsDone.length;
results.passed = results.fallos.length === 0;
console.log(JSON.stringify({passed: results.passed, pasos: results.pasos, fallos: results.fallos.length, capturas: results.capturas.length, shots: SHOTS}));
if (!results.passed) process.exitCode = 1;
