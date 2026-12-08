// Pruebas de navegador v2 + v3: Edge real, file:// sin red, interfaz de aplicación a pantalla completa.
import {chromium} from 'playwright-core';
import {pathToFileURL, fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const prod = Boolean(process.env.AFORO_URL);
const scratch = path.join(process.env.TMPDIR || root, 'aforo9-browser'); await fs.mkdir(scratch, {recursive: true});
process.env.TEMP = scratch; process.env.TMP = scratch;
const browser = await chromium.launch({executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--enable-unsafe-swiftshader']});
const report = {artifact: process.env.AFORO_URL || pathToFileURL(path.join(root, 'index.html')).href, browser: browser.version(), checks: [], viewports: [], errors: [], consoleErrors: [], network: []};
const check = (name, actual, expected) => { assert.deepEqual(actual, expected, name); report.checks.push(name); };
const ok = (name, cond, detail) => { assert.ok(cond, `${name}${detail ? ' ' + JSON.stringify(detail) : ''}`); report.checks.push(name); };

async function openPage(context) {
  const page = await context.newPage();
  page.on('pageerror', e => report.errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') report.consoleErrors.push(m.text()); });
  page.on('request', r => { if (/^https?:/.test(r.url())) report.network.push(r.url()); });
  await page.goto(report.artifact);
  await page.waitForFunction(() => window.aforo9?.snapshot().scene?.drawCalls > 0, {}, {timeout: 30000});
  return page;
}

try {
  const context = await browser.newContext({viewport: {width: 1920, height: 1080}, acceptDownloads: true});
  if (!prod) await context.setOffline(true);
  const page = await openPage(context);
  const snap = () => page.evaluate(() => window.aforo9.snapshot());
  const key = async (...keys) => { for (const k of keys) await page.keyboard.press(k); };
  const settle = () => page.waitForFunction(() => aforo9.snapshot().scene.movingCars === 0, {}, {timeout: 15000});

  /* ── Estado inicial y lógica por botones ── */
  check('estado inicial vacío', [(await snap()).q, (await snap()).signals.VACIO], [0, 1]);
  await page.click('#entry'); check('captura persiste tras soltar el pulso', [(await snap()).q, (await snap()).LE], [0, 1]);
  await page.click('#clock'); check('el flanco consume la solicitud', [(await snap()).q, (await snap()).LE], [1, 0]);
  await page.click('#both'); await page.click('#clock'); check('E+S simultáneas → CONFLICTO', [(await snap()).q, (await snap()).CONF], [1, 1]);
  await page.click('#reset'); check('RESET asíncrono', [(await snap()).q, (await snap()).LE, (await snap()).CONF], [0, 0, 0]);
  await page.click('#exit'); await page.click('#clock'); check('salida en 0 → RECHAZO', [(await snap()).q, (await snap()).RECH], [0, 1]);
  for (let i = 0; i < 10; i++) { await page.click('#entry'); await page.click('#clock'); }
  check('satura en 9 y rechaza', [(await snap()).q, (await snap()).RECH, (await snap()).signals.LLENO], [9, 1, 1]);
  await settle(); check('nueve autos reales visibles', (await snap()).scene.visibleCars, 9);
  const s9 = await snap();
  check('tótem: display y LEDs conectados a señales reales', [s9.scene.segments.split('').sort().join(''), s9.scene.leds.LLENO, s9.scene.leds.RECHAZO], [s9.signals.segments.split('').sort().join(''), 1, 1]);

  /* ── Atajos de teclado ── */
  await key('r'); check('tecla R = RESET', (await snap()).q, 0);
  await key('e'); check('tecla E = pulso de entrada', [(await snap()).q, (await snap()).LE], [0, 1]);
  await key('c'); check('tecla C = ciclo de reloj', [(await snap()).q, (await snap()).CLK], [1, 0]);
  await key('s'); check('tecla S = pulso de salida', (await snap()).LS, 1);
  await key('c'); check('salida aceptada por teclado', (await snap()).q, 0);
  await page.keyboard.down('e'); await page.keyboard.down('e'); await page.keyboard.down('e'); await page.keyboard.up('e');
  await key('c'); await key('c');
  check('mantener E (autorepetición) no genera entradas extra', (await snap()).q, 1);
  await key('r');
  await key('2'); check('tecla 2 → vista Circuito', (await snap()).view, 'circ');
  await key('3'); check('tecla 3 → vista Cronograma', (await snap()).view, 'chrono');
  const framesHidden = (await snap()).scene.frames; await page.waitForTimeout(500);
  check('render 3D en pausa fuera de la vista 3D', [(await snap()).scene.active, (await snap()).scene.frames], [false, framesHidden]);
  await key('1'); check('tecla 1 → vista 3D', [(await snap()).view, (await snap()).scene.active], ['3d', true]);
  await page.waitForTimeout(300); ok('render 3D se reanuda', (await snap()).scene.frames > framesHidden);
  const tabs = await page.$$eval('.tabs [role=tab]', ts => ts.map(t => [t.dataset.view, t.getAttribute('aria-selected')]));
  check('una sola pestaña seleccionada', tabs.filter(([, v]) => v === 'true').map(([k]) => k), ['3d']);
  await key('?'); check('tecla ? abre la ayuda', await page.isVisible('#help'), true);
  await key('Escape'); check('Esc cierra la ayuda', await page.isVisible('#help'), false);
  await key('t'); check('tecla T abre la traza', await page.isVisible('#trace'), true);
  ok('la traza registra flancos', (await page.$$('#trace-body tr')).length > 10);
  await key('Escape'); check('Esc cierra la traza', await page.isVisible('#trace'), false);
  await key('f'); await page.waitForTimeout(300);
  ok('tecla F: pantalla completa o alternativa', await page.evaluate(() => Boolean(document.fullscreenElement) || document.body.classList.contains('pseudo-fs')));
  if (await page.evaluate(() => Boolean(document.fullscreenElement))) { await page.evaluate(() => document.exitFullscreen()); await page.waitForTimeout(200); }

  /* ── Panel plegable ── */
  await key('p'); await page.waitForTimeout(250);
  check('panel plegado a pastilla', [await page.isVisible('#panel-body'), await page.isVisible('#panel-pill'), (await snap()).panelOpen], [false, true, false]);
  check('sin panel no se reserva espacio', await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--panel-space').trim()), '0px');
  await page.click('#panel-pill'); await page.waitForTimeout(250);
  check('panel desplegado', [await page.isVisible('#panel-body'), (await snap()).panelOpen], [true, true]);

  /* ── Día / noche y cámara ── */
  await page.click('#night'); await page.waitForTimeout(1200);
  check('modo noche aplicado', [(await snap()).scene.night, (await snap()).scene.nightLevel], [true, 1]);
  await key('l'); await page.waitForTimeout(1200); check('tecla L vuelve a día', [(await snap()).scene.night, (await snap()).scene.nightLevel], [false, 0]);
  for (const cam of ['planta', 'caseta', 'totem', 'perspectiva']) { await page.click(`[data-cam=${cam}]`); check(`cámara ${cam}`, (await snap()).scene.preset, cam); }

  /* ── Pulsos de cables sólo cuando cambian las señales ── */
  const p0 = (await snap()).scene.pulses;
  await key('e'); const p1 = (await snap()).scene.pulses;
  check('pulso en cable E y LE al capturar', [p1['cable-E'] - p0['cable-E'], p1['cable-LE'] - p0['cable-LE'], p1['cable-Q'] - p0['cable-Q']], [1, 1, 0]);
  await key('e'); const p2 = (await snap()).scene.pulses;
  check('LE ya en 1: sin pulso nuevo en cable LE', p2['cable-LE'] - p1['cable-LE'], 0);
  await key('c'); const p3 = (await snap()).scene.pulses;
  ok('flanco: pulsos en CLK, Q y segmentos', p3['cable-CLK'] > p2['cable-CLK'] && p3['cable-Q'] > p2['cable-Q'] && p3['cable-SEG'] > p2['cable-SEG']);
  await key('r', 's', 'c'); const p4 = (await snap()).scene.pulses; await key('s', 'c'); const p5 = (await snap()).scene.pulses;
  check('rechazo: Q no cambia, sin pulso en cable Q', p5['cable-Q'] - p4['cable-Q'], 0);
  await key('r');

  /* ── Ayuda contextual (tooltip) ── */
  await page.hover('#chip-LE'); await page.waitForTimeout(100);
  ok('tooltip sobre indicador LE', (await page.textContent('#tooltip')).includes('Latch de entrada') && await page.isVisible('#tooltip'));
  await page.mouse.move(5, 300);
  const canvasBox = await page.locator('#scene canvas').boundingBox();
  let tip3d = null;
  for (let y = 0.55; y < 0.95 && !tip3d; y += 0.03) for (let x = 0.05; x < 0.75 && !tip3d; x += 0.03) {
    await page.mouse.move(canvasBox.x + canvasBox.width * x, canvasBox.y + canvasBox.height * y); await page.waitForTimeout(35);
    const t = await page.evaluate(() => !document.getElementById('tooltip').hidden ? document.getElementById('tooltip').textContent : null);
    if (t && /captura|control|contador_JK|bcd_7seg/.test(t)) tip3d = t;
  }
  ok('tooltip 3D por raycast sobre un bloque', Boolean(tip3d), tip3d);
  await page.mouse.move(5, 300);

  /* ── Reloj automático ── */
  await key('r');
  await page.click('#clk-auto'); await page.focus('#clk-speed'); await key('End');
  check('reloj automático a 4 Hz', [(await snap()).clock.auto, (await snap()).clock.hz], [true, 4]);
  const e0 = (await snap()).clock.edges;
  await page.waitForTimeout(1600);
  const autoA = await snap();
  ok('el reloj automático genera flancos reales', autoA.clock.edges - e0 >= 4, autoA.clock);
  check('sin solicitudes el aforo no cambia', autoA.q, 0);
  await key('e'); await page.waitForTimeout(1300);
  const autoB = await snap();
  check('una entrada con reloj automático cuenta exactamente una vez', [autoB.q, autoB.LE], [1, 0]);
  check('traza: una sola ENTRADA aceptada', autoB.history.filter(r => r.result === 'ENTRADA' && r.step > autoA.history[0]?.step).length, 1);
  await page.click('#clk-pause'); const eP = (await snap()).clock.edges; await page.waitForTimeout(800);
  check('pausa detiene los flancos', (await snap()).clock.edges, eP);
  await page.click('#clk-manual'); check('vuelve a reloj manual con CLK = 0', [(await snap()).clock.auto, (await snap()).CLK], [false, 0]);

  /* ── Cronograma ── */
  await key('3', 'r');
  const c0 = (await snap()).chrono.count;
  await key('e', 'c');
  const samples = await page.evaluate(() => aforo9.chronoSamples());
  const tail = samples.slice(-5);
  ok('el cronograma registra cada cambio lógico', (await snap()).chrono.count - c0 >= 4, {c0, c1: (await snap()).chrono.count});
  check('transiciones registradas: ENTRADA 1→0, CLK 1→0, Q 0→1', [tail.some(s => s.ENTRADA === 1), tail.some(s => s.CLK === 1), tail.at(-1).Q, tail.at(-1).CLK], [true, true, 1, 0]);
  const dlCsv = page.waitForEvent('download'); await page.click('#ch-csv'); const csv = await dlCsv;
  const csvPath = path.join(root, 'tests/results/cronograma.csv'); await csv.saveAs(csvPath);
  const csvText = await fs.readFile(csvPath, 'utf8');
  ok('CSV del cronograma con cabecera y filas', csvText.includes('paso,CLK,ENTRADA,SALIDA,LE,LS,UP,DN,Q3,Q2,Q1,Q0,Q_dec,LLENO,VACIO,CONFLICTO,RECHAZO') && csvText.trim().split(/\r?\n/).length > 5);
  const dlPng = page.waitForEvent('download'); await page.click('#ch-png'); const png = await dlPng;
  const pngPath = path.join(root, 'tests/results/cronograma.png'); await png.saveAs(pngPath);
  check('PNG del cronograma', (await fs.readFile(pngPath)).subarray(1, 4).toString(), 'PNG');
  await page.click('#ch-zoom-in'); await page.click('#ch-fit');
  await page.click('#ch-clear'); check('limpiar deja una muestra (estado actual)', (await snap()).chrono.count, 1);

  /* ── Vista Circuito: estado vacío honesto mientras no haya motor ── */
  await key('2');
  const circ = await page.evaluate(() => ({engine: aforo9.snapshot().engine, empty: !document.getElementById('circ-empty').hidden, text: document.getElementById('circ-empty').textContent, svgChildren: document.getElementById('circ-svg').childElementCount, values: document.querySelectorAll('#circ-values .val').length}));
  if (circ.engine === 'model') check('vista Circuito: estado vacío honesto, sin circuito falso', [circ.empty, /Cargando motor del circuito/.test(circ.text), circ.svgChildren], [true, true, 0]);
  else ok('vista Circuito dibuja el .circ con el motor', !circ.empty && circ.svgChildren > 0);
  check('vista Circuito: panel de valores en vivo', circ.values, 14);
  await key('1');

  /* ── Demo guiada completa (opera sólo con acciones públicas → logic.js) ── */
  await key('r');
  const steps = await page.evaluate(() => aforo9.demoSteps());
  await page.click('#btn-demo'); await key(' ');
  for (let i = 0; i < steps.length; i++) {
    await page.waitForFunction(i => { const d = aforo9.snapshot().demo; return d.index === i && !d.running; }, i, {timeout: 20000});
    const d = await snap();
    const subtitle = await page.textContent('#demo-title');
    ok(`demo paso ${i + 1} «${steps[i].title}»: aforo y señales esperadas`, d.demo.verified && d.q === steps[i].expect.q && subtitle === steps[i].title, {q: d.q, exp: steps[i].expect});
    if (i === 3) { // anterior: reconstruye el paso 3 con las mismas acciones
      await key('a'); await page.waitForFunction(() => { const d = aforo9.snapshot().demo; return d.index === 2 && !d.running; });
      ok('demo: anterior reconstruye el estado', (await snap()).demo.verified && (await snap()).q === steps[2].expect.q);
      await key('n'); await page.waitForFunction(() => { const d = aforo9.snapshot().demo; return d.index === 3 && !d.running; });
    }
    if (i === 1) {
      const fs1 = await page.evaluate(() => parseFloat(getComputedStyle(document.getElementById('demo-body')).fontSize));
      ok('subtítulo grande (≥ 20 px a 1920)', fs1 >= 20, fs1);
    }
    await key('n');
  }
  check('la demo termina y se cierra', (await snap()).demo.active, false);
  check('la demo deja el sistema en 0', (await snap()).q, 0);

  /* ══════════════ v3 ══════════════ */
  ok('la demo incluye el paso «3 entran y 1 sale» con su expect', steps.some(st => st.title === '3 entran y 1 sale' && st.expect.q === 3));

  /* ── Pestañas 4 (Diseño) y 5 (Dividida) ── */
  const selected = () => page.$$eval('.tabs [role=tab]', ts => ts.filter(t => t.getAttribute('aria-selected') === 'true').map(t => t.dataset.view));
  await key('4');
  check('tecla 4 → vista Diseño con exactamente una pestaña seleccionada', [(await snap()).view, await selected()], ['design', ['design']]);
  const des = await page.evaluate(() => ({visible: !document.getElementById('view-design').hidden && document.getElementById('design-root').getBoundingClientRect().width > 0,
    children: document.getElementById('design-root').childElementCount, mounted: aforo9.snapshot().design.mounted}));
  ok('vista Diseño montada con mountDesign', des.visible && des.children > 0 && des.mounted, des);
  check('render 3D en pausa en la vista Diseño', (await snap()).scene.active, false);
  await key('5'); await page.waitForTimeout(400);
  check('tecla 5 → vista Dividida con exactamente una pestaña seleccionada', [(await snap()).view, await selected()], ['split', ['split']]);
  const splitGeo = () => page.evaluate(() => {
    const c = document.querySelector('#scene canvas').getBoundingClientRect(), s = document.getElementById('circ-svg').getBoundingClientRect();
    return {c: [Math.round(c.left), Math.round(c.right), Math.round(c.width), Math.round(c.height)], s: [Math.round(s.left), Math.round(s.right), Math.round(s.width), Math.round(s.height)],
      v3d: !document.getElementById('view-3d').hidden, vc: !document.getElementById('view-circ').hidden};
  });
  const g5 = await splitGeo();
  ok('dividida: canvas 3D a la izquierda y SVG del circuito a la derecha, a la vez', g5.v3d && g5.vc && g5.c[2] > 300 && g5.c[3] > 300 && g5.s[2] > 300 && g5.s[3] > 200 && g5.c[1] <= g5.s[0] + 1, g5);
  const px5 = (await snap()).scene;
  ok('dividida: el renderer usa el ancho de su mitad (ResizeObserver)', Math.abs(px5.canvas.w - g5.c[2] * px5.pixelRatio) <= 2, {canvas: px5.canvas, pr: px5.pixelRatio, g5});
  const f5 = (await snap()).scene.frames; await page.waitForTimeout(400);
  ok('dividida: el render 3D sigue activo', (await snap()).scene.active && (await snap()).scene.frames > f5);
  const svgBefore = await page.evaluate(() => document.getElementById('circ-svg').innerHTML), valsBefore = await page.textContent('#circ-values'), sb = await snap();
  await key('e', 'c'); await page.waitForTimeout(300);
  const sa = await snap(), svgAfter = await page.evaluate(() => document.getElementById('circ-svg').innerHTML);
  ok('dividida: una acción actualiza a la vez el 3D y el SVG del circuito', sa.q === sb.q + 1 && sa.scene.targetCars === sa.q && sa.scene.visibleCars > sb.scene.visibleCars
    && sa.scene.segments.split('').sort().join('') === sa.signals.segments.split('').sort().join('') && svgAfter !== svgBefore && (await page.textContent('#circ-values')) !== valsBefore, {q0: sb.q, q1: sa.q});
  await key('p'); await page.waitForTimeout(500); const g5b = await splitGeo();
  ok('dividida: canvas y SVG se redimensionan al desplegar el panel', g5b.c[2] < g5.c[2] - 20 && g5b.s[2] < g5.s[2] - 20 && Math.abs((await snap()).scene.canvas.w - g5b.c[2] * px5.pixelRatio) <= 2, {g5, g5b});
  await key('p'); await page.waitForTimeout(200);
  await settle(); await key('r', '1');

  /* ── Escenarios rápidos ── */
  const scList = await page.evaluate(() => aforo9.scenarios());
  check('cinco escenarios rápidos', scList.map(x => x.title), ['3 entran y 1 sale', 'Llenar hasta 9', 'Conflicto en 5', 'Rechazo en 0', 'Rechazo en 9']);
  report.scenarioMs = {};
  async function runScenario(sc, how) {
    const t0 = Date.now();
    if (how === 'menu') { await page.click('#btn-scen'); await page.click(`#scen-menu [data-scen="${sc.id}"]`); } else await page.keyboard.press(`Shift+Digit${sc.key}`);
    await page.waitForFunction(() => aforo9.snapshot().scenario.active, {}, {timeout: 3000});
    await page.waitForFunction(() => !aforo9.snapshot().scenario.active, {}, {timeout: 40000});
    return Date.now() - t0;
  }
  for (const [i, sc] of scList.entries()) {
    const lastStep = (await snap()).history[0]?.step ?? 0;
    const ms = await runScenario(sc, i % 2 ? 'menu' : 'key');
    const st = await snap(), mismatch = Object.entries(sc.expect).filter(([k, v]) => st.signals[k] !== v);
    report.scenarioMs[sc.id] = ms;
    ok(`escenario «${sc.title}» termina en el estado esperado (logic.snapshot)`, st.scenario.last?.id === sc.id && st.scenario.last.ok && !st.scenario.last.cancelled && mismatch.length === 0, {mismatch, last: st.scenario.last, ms});
    if (sc.id === 'tres-uno') check('«3 entran y 1 sale»: RESET y cuatro flancos, uno por vehículo', st.history.filter(r => r.step > lastStep).map(r => r.result).reverse(), ['RESET', 'ENTRADA', 'ENTRADA', 'ENTRADA', 'SALIDA']);
  }
  ok('escenarios paso a paso con pausas (≈ 0,7–1,2 s por acción)', report.scenarioMs['tres-uno'] >= 8 * 700 && report.scenarioMs['tres-uno'] <= 8 * 1400, report.scenarioMs);
  await settle();
  const startAndWait = async (n, steps) => { await page.keyboard.press(`Shift+Digit${n}`); await page.waitForFunction(k => aforo9.snapshot().scenario.steps >= k, steps, {timeout: 15000}); };
  await key('r');
  await startAndWait('2', 3); await key('Escape');
  let sc = await snap(); const qEsc = sc.q; await page.waitForTimeout(1600);
  ok('Esc cancela el escenario y nada sigue ejecutándose', sc.scenario.last.cancelled && sc.scenario.last.reason === 'esc' && !sc.scenario.active && (await snap()).q === qEsc && qEsc < 9, {qEsc, last: sc.scenario.last});
  await startAndWait('5', 3); await key('r'); await page.waitForTimeout(1600);
  sc = await snap(); ok('RESET cancela el escenario y el aforo queda en 0', sc.scenario.last.cancelled && sc.q === 0 && !sc.scenario.active, sc.scenario);
  await startAndWait('1', 2); await key('e'); await page.waitForTimeout(1600);
  sc = await snap(); ok('otra acción del usuario (E) cancela el escenario', sc.scenario.last.cancelled && sc.LE === 1 && !sc.scenario.active, sc.scenario);
  await startAndWait('2', 2); await page.click('#btn-scen');
  sc = await snap(); ok('el botón «Detener» del panel cancela el escenario', sc.scenario.last.cancelled && !sc.scenario.active);
  await startAndWait('2', 2); await page.click('#btn-demo'); await page.waitForTimeout(300);
  sc = await snap(); ok('iniciar la demo cancela el escenario (no se solapan)', sc.scenario.last.cancelled && sc.scenario.last.reason === 'demo' && sc.demo.active, sc.scenario);
  await key('Escape'); await page.waitForTimeout(200); check('Esc sale de la demo', (await snap()).demo.active, false);
  await key('r'); await page.click('#clk-auto');
  await page.keyboard.press('Shift+Digit4'); await page.waitForFunction(() => aforo9.snapshot().scenario.active);
  sc = await snap(); ok('el reloj automático se pausa durante el escenario', sc.clock.auto && sc.clock.paused, sc.clock);
  await page.waitForFunction(() => !aforo9.snapshot().scenario.active, {}, {timeout: 20000});
  sc = await snap(); ok('…y se reanuda al terminar, con el escenario verificado', sc.clock.auto && !sc.clock.paused && sc.scenario.last.ok, {clock: sc.clock, last: sc.scenario.last});
  await page.click('#clk-manual');
  await page.emulateMedia({reducedMotion: 'reduce'}); await page.waitForFunction(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const msReduced = await runScenario(scList[3], 'key');
  await page.emulateMedia({reducedMotion: 'no-preference'});
  ok('movimiento reducido acelera los escenarios y siguen verificados', msReduced < report.scenarioMs.rechazo0 * 0.6 && (await snap()).scenario.last.ok, {msReduced, normal: report.scenarioMs.rechazo0});
  await settle(); await key('r');

  /* ── Modo presentador: tipografía mayor y aviso del último evento ── */
  const rootFs = () => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  const fs0 = await rootFs(), count0 = await page.evaluate(() => parseFloat(getComputedStyle(document.getElementById('count')).fontSize));
  await key('m'); await page.waitForTimeout(200);
  const pres = await page.evaluate(() => ({cls: document.documentElement.classList.contains('presenter'), display: getComputedStyle(document.getElementById('event-banner')).display,
    live: document.getElementById('event-banner').getAttribute('aria-live'), pressed: document.getElementById('btn-presenter').getAttribute('aria-pressed'),
    count: parseFloat(getComputedStyle(document.getElementById('count')).fontSize), btn: parseFloat(getComputedStyle(document.getElementById('entry')).fontSize),
    banner: document.getElementById('event-banner').getBoundingClientRect().toJSON(), panel: document.getElementById('panel').getBoundingClientRect().toJSON()}));
  ok('tecla M: modo presentador agranda tipografía, indicadores y botones', pres.cls && pres.pressed === 'true' && (await rootFs()) >= fs0 * 1.15 && pres.count > count0 * 1.15, {fs0, pres});
  ok('modo presentador: aviso grande visible (aria-live) sin tapar el panel', pres.display === 'flex' && pres.live === 'polite' && pres.banner.right <= pres.panel.left && pres.banner.height > 40, pres);
  const banner = async () => (await page.textContent('#event-text')).trim();
  await key('r'); check('aviso: RESET', await banner(), 'RESET → 0');
  await key('e'); check('aviso: solicitud de entrada', await banner(), 'Solicitud de entrada registrada (LE=1)');
  await key('c'); check('aviso: entrada', await banner(), 'Entró un auto → 1');
  await key('s'); check('aviso: solicitud de salida', await banner(), 'Solicitud de salida registrada (LS=1)');
  await key('c'); check('aviso: salida', await banner(), 'Salió un auto → 0');
  await key('s', 'c'); check('aviso: rechazo en 0', [await banner(), await page.getAttribute('#event-banner', 'data-tone')], ['RECHAZO: no hay autos', 'bad']);
  await page.evaluate(() => { for (let i = 0; i < 9; i++) { document.querySelector('#entry').click(); document.querySelector('#clock').click(); } });
  check('aviso tras llenar', await banner(), 'Entró un auto → 9');
  await key('e', 'c'); check('aviso: rechazo en 9', await banner(), 'RECHAZO: estacionamiento lleno');
  await page.click('#both'); await key('c'); check('aviso: conflicto', [await banner(), await page.getAttribute('#event-banner', 'data-tone')], ['CONFLICTO: entrada y salida a la vez', 'warn']);
  await key('r'); check('aviso: reset', await banner(), 'RESET → 0');
  await settle();

  /* ── Alto contraste ── */
  const colors = () => page.evaluate(() => {
    const g = (sel, prop) => getComputedStyle(document.querySelector(sel))[prop];
    return {html: document.documentElement.className, body: g('body', 'backgroundColor'), panel: g('#panel', 'backgroundColor'), tab: g('.tabs [role=tab][aria-selected=false]', 'color'),
      chip: g('.chip', 'backgroundColor'), led: g('.led', 'borderColor'), muted: g('.clock-state', 'color'), button: g('#both', 'backgroundColor')};
  });
  const col0 = await colors(); await key('k'); await page.waitForTimeout(150); const col1 = await colors();
  const changed = Object.keys(col0).filter(k => k !== 'html' && col0[k] !== col1[k]);
  ok('tecla K: alto contraste cambia los colores computados', col1.html.includes('contrast') && changed.length >= 6, {col0, col1});
  const ratios = await page.evaluate(() => {
    const parse = c => (c.match(/[\d.]+/g) || []).map(Number);
    const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length >= 3 && (c[3] ?? 1) > 0.5) return c; } return [0, 0, 0]; };
    const sels = ['#feedback', '.tabs [role=tab][aria-selected=false]', '.tabs [role=tab][aria-selected=true]', '.chip', '.led', '.clock-state', '.bcd span', '.group-label', '.sum-state', '.engine-chip', '#entry', '#exit', '#both', '#btn-scen', '.aforo-pill .pill-label', '.panel-head h2', '#event-text', '.eb-kicker'];
    return Object.fromEntries(sels.map(sel => { const el = document.querySelector(sel); const a = lum(parse(getComputedStyle(el).color)), b = lum(bgOf(el)); return [sel, +((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2)]; }));
  });
  report.contrastRatios = ratios;
  ok('alto contraste: todos los textos medidos cumplen WCAG AA (≥ 4,5:1)', Object.values(ratios).every(r => r >= 4.5), ratios);
  await key('3'); await page.waitForTimeout(300);
  const chronoPx = () => page.evaluate(() => Array.from(document.getElementById('chrono').getContext('2d').getImageData(3, 3, 1, 1).data));
  const pxC = await chronoPx(); await key('k'); await page.waitForTimeout(300); const pxN = await chronoPx();
  ok('alto contraste: el cronograma se redibuja con su paleta (fondo negro → normal)', pxC.slice(0, 3).join() === '0,0,0' && pxN.slice(0, 3).join() !== '0,0,0', {pxC, pxN});
  await key('1');

  /* ── Calidad gráfica ── */
  const q0 = (await snap()).quality;
  ok('calidad: Automática por defecto, con nivel efectivo y GPU detectada', q0.mode === 'auto' && ['alta', 'media', 'baja'].includes(q0.effective) && q0.effective === (await snap()).scene.quality && q0.gpu.renderer.length > 3
    && (await page.textContent('.panel [data-quality-effective]')).includes(q0.label), q0);
  if (q0.gpu.software) check('calidad automática: GPU de software → Baja', q0.effective, 'baja');
  report.gpu = q0.gpu;
  if (!(await page.evaluate(() => document.getElementById('grp-scene').open))) await page.click('#grp-scene > summary');
  await page.click('.panel [data-quality=baja]'); await page.waitForTimeout(300);
  let sq = (await snap()).scene;
  ok('calidad Baja: shadowMap.enabled = false, pixelRatio 1, sin luces de farola ni vegetación', !sq.shadows && !sq.sunCastShadow && sq.pixelRatio === 1 && sq.lampLights === 0 && !sq.decor && sq.quality === 'baja', sq);
  const fq = sq.frames; await page.waitForTimeout(300);
  await page.click('.panel [data-quality=alta]'); await page.waitForTimeout(400);
  sq = (await snap()).scene;
  ok('calidad Alta: shadowMap.enabled = true, sombras 2048, farolas con luz, sigue renderizando', sq.shadows && sq.sunCastShadow && sq.shadowMapSize === 2048 && sq.lampLights === 5 && sq.decor && sq.frames > fq, sq);
  await page.click('.panel [data-quality=media]'); await page.waitForTimeout(300);
  sq = (await snap()).scene; ok('calidad Media: sombras 1024 sin luces de farola', sq.shadows && sq.shadowMapSize === 1024 && sq.lampLights === 0, sq);
  {
    const hi = await browser.newContext({viewport: {width: 1280, height: 720}, deviceScaleFactor: 2});
    if (!prod) await hi.setOffline(true);
    const hp = await openPage(hi);
    const pr = {};
    for (const level of ['baja', 'media', 'alta']) {
      await hp.evaluate(l => { document.getElementById('grp-scene').open = true; document.querySelector(`.panel [data-quality=${l}]`).click(); }, level);
      await hp.waitForTimeout(400);
      const st = await hp.evaluate(() => { const s = aforo9.snapshot().scene, c = document.querySelector('#scene canvas'); return {pr: s.pixelRatio, w: s.canvas.w, cw: c.clientWidth, shadows: s.shadows}; });
      pr[level] = st;
    }
    report.pixelRatioDpr2 = pr;
    ok('pixelRatio real del renderer con DPR 2: Baja 1 · Media 1,5 · Alta 2 (canvas acorde)', pr.baja.pr === 1 && pr.media.pr === 1.5 && pr.alta.pr === 2
      && ['baja', 'media', 'alta'].every(l => Math.abs(pr[l].w - pr[l].cw * pr[l].pr) <= 2) && !pr.baja.shadows && pr.alta.shadows, pr);
    await hp.reload(); await hp.waitForFunction(() => window.aforo9?.snapshot().scene?.drawCalls > 0, {}, {timeout: 30000});
    check('la calidad elegida se recuerda (localStorage)', await hp.evaluate(() => [aforo9.snapshot().quality.mode, aforo9.snapshot().scene.pixelRatio]), ['alta', 2]);
    await hi.close();
  }

  /* ── Sonidos opcionales ── */
  let au = (await snap()).audio;
  check('sonidos desactivados por defecto, sin AudioContext', [au.enabled, au.context], [false, 'none']);
  await key('e', 'c', 'r'); check('desactivados: no se reproduce nada', (await snap()).audio.played, {click: 0, barrier: 0, alert: 0});
  await key('u'); au = (await snap()).audio;
  ok('tecla U activa los sonidos y crea el AudioContext tras el gesto', au.enabled && au.context !== 'none' && !au.error && await page.getAttribute('#btn-sound', 'aria-pressed') === 'true', au);
  await key('e', 'c', 's', 'c', 's', 'c'); await page.click('#both'); await key('c');
  au = (await snap()).audio;
  ok('suenan barrera, clic de reloj y alerta (RECHAZO y CONFLICTO) sin errores', au.played.click >= 4 && au.played.barrier >= 2 && au.played.alert >= 2 && !au.error, au);
  await page.waitForTimeout(900);

  /* ── Preferencias recordadas: presentador, contraste, sonido y calidad ── */
  // Aquí el presentador y el sonido siguen activos; se activa también el contraste.
  check('estado previo: presentador y sonido activos, contraste no', await page.evaluate(() => [document.documentElement.classList.contains('presenter'), document.documentElement.classList.contains('contrast'), aforo9.snapshot().audio.enabled]), [true, false, true]);
  await page.click('.panel [data-quality=alta]'); await key('k');
  await page.reload(); await page.waitForFunction(() => window.aforo9?.snapshot().scene?.drawCalls > 0, {}, {timeout: 30000});
  const kept = await page.evaluate(() => ({cls: [...document.documentElement.classList].sort(), audio: aforo9.snapshot().audio, quality: aforo9.snapshot().quality.mode}));
  ok('tras recargar se recuerdan presentador, contraste, sonido y calidad', kept.cls.includes('presenter') && kept.cls.includes('contrast') && kept.audio.enabled && kept.quality === 'alta', kept);
  check('sonido recordado: el AudioContext no existe hasta un gesto', kept.audio.context, 'none');
  await key('r'); ok('el primer gesto crea el AudioContext', (await snap()).audio.context !== 'none');
  await key('m', 'k', 'u');
  await page.evaluate(() => { document.getElementById('grp-scene').open = true; document.querySelector('.panel [data-quality=auto]').click(); });
  const cleared = await page.evaluate(() => ({cls: document.documentElement.className, audio: aforo9.snapshot().audio.enabled, q: aforo9.snapshot().quality.mode}));
  check('M, K y U vuelven a desactivar los modos', [cleared.cls.includes('presenter'), cleared.cls.includes('contrast'), cleared.audio, cleared.q], [false, false, false, 'auto']);
  await page.reload(); await page.waitForFunction(() => window.aforo9?.snapshot().scene?.drawCalls > 0, {}, {timeout: 30000});

  /* ── Ayuda con los atajos nuevos ── */
  await key('?');
  const helpText = await page.textContent('#help');
  ok('la ayuda documenta 4, 5, M, K, U, escenarios y calidad', ['Vista Diseño', 'Dividida', 'Modo presentador', 'Alto contraste', 'Sonidos', 'Escenarios rápidos', 'Calidad gráfica'].every(t => helpText.includes(t))
    && await page.$$eval('#help kbd', ks => ['4', '5', 'M', 'K', 'U', '⇧'].every(k => ks.some(x => x.textContent.trim() === k))));
  await key('Escape');

  /* ── Geometría: escena ≥ 85 % del área útil, sin scroll ── */
  const geo = await page.evaluate(() => {
    const c = document.querySelector('#scene canvas').getBoundingClientRect(), top = document.querySelector('.topbar').getBoundingClientRect();
    return {canvas: c.width * c.height, useful: innerWidth * (innerHeight - top.height), scrollH: document.documentElement.scrollHeight, clientH: document.documentElement.clientHeight};
  });
  ok('la escena 3D ocupa ≥ 85 % del área útil a 1920×1080', geo.canvas / geo.useful >= 0.85, geo);
  report.sceneAreaRatio = +(geo.canvas / geo.useful).toFixed(3);

  const dl = page.waitForEvent('download'); await key('t'); await page.click('#download'); const trace = await dl;
  await trace.saveAs(path.join(root, 'tests/results/browser-trace.csv'));
  ok('CSV de traza exportado', (await fs.readFile(path.join(root, 'tests/results/browser-trace.csv'), 'utf8')).includes('paso,accion,q_antes,q_despues,LE,LS,resultado'));
  await key('Escape');

  for (const [width, height] of [[1920, 1080], [1366, 768], [1024, 768], [390, 844]]) {
    await page.setViewportSize({width, height}); await page.waitForTimeout(450);
    const g = await page.evaluate(() => {
      const d = document.documentElement, panel = document.getElementById('panel');
      return {clientW: d.clientWidth, scrollW: d.scrollWidth, clientH: d.clientHeight, scrollH: d.scrollHeight,
        panelFits: panel.scrollHeight <= panel.clientHeight + 1,
        broken: [...document.images].filter(i => !i.complete || !i.naturalWidth).length,
        unlabeled: [...document.querySelectorAll('button')].filter(b => b.offsetParent && !b.textContent.trim() && !b.getAttribute('aria-label')).length,
        tabsInside: [...document.querySelectorAll('.tabs [role=tab]')].every(t => t.getBoundingClientRect().right <= d.clientWidth + 0.5)};
    });
    report.viewports.push({width, height, ...g});
    check(`sin desborde horizontal ${width}`, g.scrollW <= g.clientW, true);
    if (width >= 1024) check(`sin scroll de página ${width}×${height}`, g.scrollH <= g.clientH, true);
    if (width >= 1024) check(`panel completo sin scroll interno ${width}×${height}`, g.panelFits, true);
    check(`imágenes cargadas ${width}`, g.broken, 0); check(`botones con nombre ${width}`, g.unlabeled, 0); check(`pestañas visibles ${width}`, g.tabsInside, true);
  }
  check('WebGL 2', (await snap()).scene.webgl, true);
  check('sin errores no capturados', report.errors, []);
  check('sin errores de consola', report.consoleErrors, []);
  if (!prod) check('0 solicitudes HTTP offline', report.network, []);
  report.finalScene = (await snap()).scene;

  const touch = await browser.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
  if (!prod) await touch.setOffline(true);
  const mobile = await openPage(touch);
  await mobile.tap('#entry'); await mobile.tap('#clock');
  check('táctil: entrada + reloj', await mobile.evaluate(() => window.aforo9.snapshot().q), 1);
  await touch.close();
  report.passed = true;
} catch (e) { report.passed = false; report.failure = e.stack; throw e; }
finally {
  report.count = report.checks.length;
  await fs.writeFile(path.join(root, prod ? 'tests/results/browser-production.json' : 'tests/results/browser-offline.json'), JSON.stringify(report, null, 2));
  await browser.close();
  console.log(JSON.stringify({passed: report.passed, checks: report.checks.length, errors: report.errors, consoleErrors: report.consoleErrors, network: report.network.length, sceneAreaRatio: report.sceneAreaRatio, failure: report.failure}, null, 2));
}
