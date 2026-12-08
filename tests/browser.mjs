// Pruebas de navegador v2: Edge real, file:// sin red, interfaz de aplicación a pantalla completa.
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
  const tabs = await page.$$eval('[role=tab]', ts => ts.map(t => [t.dataset.view, t.getAttribute('aria-selected')]));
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
        tabsInside: [...document.querySelectorAll('[role=tab]')].every(t => t.getBoundingClientRect().right <= d.clientWidth + 0.5)};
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
