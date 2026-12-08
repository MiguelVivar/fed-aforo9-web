// Movimiento real de los autos (observa mallas/matrices de Three.js, no sólo stats) + cámara cinematográfica.
import {chromium} from 'playwright-core';
import {pathToFileURL, fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const mode = process.env.AFORO_URL ? 'production' : 'offline';
const shots = path.join(root, 'tests/screenshots', mode); await fs.mkdir(shots, {recursive: true});
const report = {artifact: process.env.AFORO_URL || pathToFileURL(path.join(root, 'index.html')).href, checks: [], traces: {}, errors: [], consoleErrors: [], network: []};
const check = (name, condition, detail) => { assert.ok(condition, `${name}${detail ? ' ' + JSON.stringify(detail) : ''}`); report.checks.push(name); };
const scratch = path.join(process.env.TMPDIR || root, 'aforo9-motion'); await fs.mkdir(scratch, {recursive: true}); process.env.TEMP = scratch; process.env.TMP = scratch;
const browser = await chromium.launch({executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--enable-unsafe-swiftshader']});
report.browser = browser.version();
const SLOT_X = i => -6.6 + (i < 5 ? i : i - 5) * 3.25, SLOT_Z = i => (i < 5 ? -3.7 : 3.7), BARRIER_X = -8.7;
try {
  const context = await browser.newContext({viewport: {width: 1440, height: 900}, reducedMotion: 'no-preference'});
  if (mode === 'offline') await context.setOffline(true);
  // Observa los objetos reales de Three.js mediante el gancho oficial de devtools. Sin setters.
  await context.addInitScript(() => {
    window.__THREE_DEVTOOLS__ = new EventTarget();
    window.renderedPath = [];
    window.__THREE_DEVTOOLS__.addEventListener('observe', ({detail}) => {
      if (detail.isScene) window.observedScene = detail;
      if (detail.isWebGLRenderer) {
        const render = detail.render;
        detail.render = function (...args) {
          const result = render.apply(this, args); const c = window.readVehicles?.()[0];
          if (c && window.renderedPath.length < 1500) window.renderedPath.push({time: performance.now(), visible: c.visible, position: c.position, matrix: c.matrix.slice(12, 15)});
          return result;
        };
      }
    });
    window.readVehicles = () => window.observedScene.children.filter(o => o.isGroup && o.userData?.aforoCar).map(o => ({id: o.uuid, visible: o.visible, position: o.position.toArray(), matrix: o.matrixWorld.toArray(), rotation: o.rotation.y, color: o.userData.color, type: o.userData.type, wheel: o.userData.wheels[0].rotation.x}));
  });
  const page = await context.newPage();
  page.on('pageerror', e => report.errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') report.consoleErrors.push(m.text()); });
  page.on('request', r => { if (/^https?:/.test(r.url())) report.network.push(r.url()); });
  await page.goto(report.artifact); await page.waitForFunction(() => window.aforo9?.snapshot().scene?.drawCalls > 0);
  const read = () => page.evaluate(() => ({q: aforo9.snapshot().q, stats: aforo9.snapshot().scene, cars: readVehicles()}));
  const strip = c => c.map(({wheel, ...rest}) => rest);
  const edge = async id => { await page.click('#' + id); await page.click('#clock'); };
  const settle = async () => { await page.waitForFunction(() => aforo9.snapshot().scene.movingCars === 0, {}, {timeout: 15000}); await page.waitForTimeout(80); };
  const parked = (cars, q) => cars.every((c, i) => c.visible === (i < q) && (i >= q || (Math.abs(c.position[0] - SLOT_X(i)) < 1e-6 && Math.abs(c.position[2] - SLOT_Z(i)) < 1e-6)));

  const initial = await read();
  check('exactamente nueve autos físicos', initial.cars.length === 9);
  check('autos variados: 4 tipos de carrocería y 9 colores distintos', new Set(initial.cars.map(c => c.type)).size === 4 && new Set(initial.cars.map(c => c.color)).size === 9);
  const ids = initial.cars.map(c => c.id), colors = initial.cars.map(c => c.color);
  await page.click('#entry'); await page.waitForTimeout(200);
  check('la captura sola no mueve autos', JSON.stringify(strip((await read()).cars)) === JSON.stringify(strip(initial.cars)));
  await page.click('#clock'); const entryStart = await read(); await page.waitForTimeout(450); const entryMiddle = await read();
  report.traces.entry = [entryStart, entryMiddle];
  check('una entrada aceptada cambia coordenadas reales en el tiempo', entryStart.cars[0].visible && entryMiddle.cars[0].visible && Math.hypot(entryStart.cars[0].position[0] - entryMiddle.cars[0].position[0], entryStart.cars[0].position[2] - entryMiddle.cars[0].position[2]) > 0.05);
  check('las ruedas giran mientras el auto avanza', entryMiddle.cars[0].wheel !== entryStart.cars[0].wheel);
  check('el conteo cambia en el flanco, antes de estacionar', entryStart.q === 1 && !parked(entryStart.cars, 1));
  check('la entrada empieza fuera y recorre el carril', entryStart.cars[0].position[0] < BARRIER_X && entryStart.cars[0].position[2] === 0);
  await page.screenshot({path: path.join(shots, 'entry-moving.png')});
  await settle(); const entryEnd = await read(); report.traces.entry.push(entryEnd);
  check('la entrada termina en su plaza original', parked(entryEnd.cars, 1));
  report.traces.entryRendered = await page.evaluate(() => renderedPath.splice(0));
  const lane = report.traces.entryRendered.filter(f => f.visible && f.position[2] === 0);
  check('lo renderizado cruza la barrera por el carril', lane.some(f => f.matrix[0] < BARRIER_X) && lane.some(f => f.matrix[0] > BARRIER_X));
  check('las matrices renderizadas coinciden con las coordenadas', report.traces.entryRendered.every(f => JSON.stringify(f.position) === JSON.stringify(f.matrix)));
  await edge('exit'); const exitStart = await read(); await page.waitForTimeout(300); const exitMiddle = await read(); report.traces.exit = [exitStart, exitMiddle];
  check('la salida se mueve en lugar de desaparecer', exitStart.q === 0 && exitStart.cars[0].visible && exitMiddle.cars[0].visible && JSON.stringify(exitStart.cars[0].position) !== JSON.stringify(exitMiddle.cars[0].position));
  check('visibleCars cuenta objetos reales, no el objetivo', exitStart.stats.visibleCars === exitStart.cars.filter(c => c.visible).length && exitStart.stats.visibleCars > exitStart.q);
  await page.screenshot({path: path.join(shots, 'exit-moving.png')});
  await settle(); const exitEnd = await read(); report.traces.exit.push(exitEnd);
  check('la salida termina fuera y se oculta', !exitEnd.cars[0].visible && exitEnd.cars[0].position[0] < -12 && exitEnd.cars[0].position[2] === 0);
  report.traces.exitRendered = await page.evaluate(() => renderedPath.splice(0));
  const exitLane = report.traces.exitRendered.filter(f => f.visible && f.position[2] === 0);
  check('lo renderizado cruza la barrera hacia afuera', exitLane.some(f => f.matrix[0] > BARRIER_X) && exitLane.some(f => f.matrix[0] < BARRIER_X));
  const quiet = async (id, name) => { const a = await read(); await edge(id); await page.waitForTimeout(240); const b = await read(); check(name, JSON.stringify(strip(a.cars)) === JSON.stringify(strip(b.cars)) && b.stats.movingCars === 0); };
  await quiet('exit', 'rechazo en vacío no mueve autos'); await quiet('both', 'conflicto no mueve autos');
  await edge('entry'); await page.waitForTimeout(150); await page.click('#reset'); const reset = await read(); await page.waitForTimeout(800);
  check('RESET cancela el movimiento y no revive autos', reset.q === 0 && reset.stats.movingCars === 0 && reset.cars.every(c => !c.visible) && JSON.stringify(strip(reset.cars)) === JSON.stringify(strip((await read()).cars)));
  await edge('entry'); await settle(); await edge('exit'); await page.click('#reset'); await page.waitForTimeout(500); const resetExit = await read();
  check('RESET en 0 cancela también una salida en curso', resetExit.q === 0 && resetExit.stats.movingCars === 0 && resetExit.cars.every(c => !c.visible));
  await page.evaluate(() => { for (let i = 0; i < 9; i++) { document.querySelector('#entry').click(); document.querySelector('#clock').click(); } });
  await settle(); const full = await read(); check('ráfaga llena las nueve plazas originales', full.q === 9 && parked(full.cars, 9));
  await quiet('entry', 'rechazo en lleno no mueve autos'); await quiet('both', 'conflicto en lleno no mueve autos');
  await page.evaluate(() => { for (let i = 0; i < 30; i++) { document.querySelector('#exit').click(); document.querySelector('#clock').click(); document.querySelector('#entry').click(); document.querySelector('#clock').click(); } for (let i = 0; i < 4; i++) { document.querySelector('#exit').click(); document.querySelector('#clock').click(); } });
  const burst = await read(); check('las ráfagas nunca crean autos extra', burst.cars.length === 9 && JSON.stringify(burst.cars.map(c => c.id)) === JSON.stringify(ids));
  await settle(); const five = await read(); check('ráfagas opuestas convergen sin fantasmas', five.q === 5 && parked(five.cars, 5) && five.stats.visibleCars === 5);
  check('colores originales conservados', JSON.stringify(five.cars.map(c => c.color)) === JSON.stringify(colors));

  // El grupo Escena puede plegarse para caber en pantallas bajas: ábrelo por la UI.
  if (!(await page.evaluate(() => document.getElementById('grp-scene').open))) await page.click('#grp-scene > summary');
  // Cámara cinematográfica: sigue al auto y vuelve al preset.
  await page.check('#cinematic'); await edge('entry');
  await page.waitForFunction(() => aforo9.snapshot().scene.following, {}, {timeout: 5000});
  check('cámara cinematográfica sigue al auto que entra', (await read()).stats.following && await page.isVisible('#follow-badge'));
  await settle(); await page.waitForFunction(() => !aforo9.snapshot().scene.following, {}, {timeout: 6000});
  check('la cámara vuelve al preset al terminar', !(await read()).stats.following && (await read()).stats.preset === 'perspectiva' && !(await page.isVisible('#follow-badge')));
  await page.uncheck('#cinematic');

  // v3: en la vista Dividida (3D + Circuito) los autos se mueven igual; el renderer sigue activo.
  await page.keyboard.press('5'); await page.waitForTimeout(300);
  // Dividida arranca con el panel plegado: despliega los controles antes de pulsarlos.
  if (!(await page.evaluate(() => aforo9.snapshot().panelOpen))) await page.keyboard.press('p');
  const splitBefore = await read(); await edge('entry'); const splitStart = await read(); await page.waitForTimeout(400); const splitMid = await read();
  const movingIdx = splitStart.q - 1;
  check('vista Dividida: la entrada aceptada mueve el auto en el tiempo', splitStart.q === splitBefore.q + 1 && splitStart.stats.active && splitMid.cars[movingIdx].visible
    && Math.hypot(splitStart.cars[movingIdx].position[0] - splitMid.cars[movingIdx].position[0], splitStart.cars[movingIdx].position[2] - splitMid.cars[movingIdx].position[2]) > 0.05);
  await settle(); check('vista Dividida: termina estacionado', parked((await read()).cars, splitStart.q));
  await edge('exit'); await settle(); await page.keyboard.press('1');
  // v3: escenario «3 entran y 1 sale» (sólo logic.pulse/cycle/reset) deja 2 autos estacionados en sus plazas.
  await page.keyboard.press('Shift+Digit1');
  await page.waitForFunction(() => aforo9.snapshot().scenario.steps >= 4, {}, {timeout: 15000});
  const scenMid = await read();
  check('escenario: los autos se mueven durante el escenario', scenMid.stats.movingCars >= 1 || scenMid.cars.some(c => c.visible));
  await page.waitForFunction(() => !aforo9.snapshot().scenario.active, {}, {timeout: 20000}); await settle();
  const scenEnd = await read(); check('escenario «3 entran y 1 sale»: 2 autos en sus plazas originales', scenEnd.q === 2 && parked(scenEnd.cars, 2) && scenEnd.stats.visibleCars === 2);
  for (let i = 0; i < 4; i++) await edge('entry');
  await settle();

  await edge('exit'); await page.emulateMedia({reducedMotion: 'reduce'}); await page.waitForFunction(() => matchMedia('(prefers-reduced-motion: reduce)').matches && aforo9.snapshot().scene.movingCars === 0);
  const reduced = await read(); report.traces.reduced = reduced;
  check('activar movimiento reducido asienta la trayectoria activa', reduced.stats.movingCars === 0 && parked(reduced.cars, 5));
  await edge('entry'); const reducedEntry = await read(); await page.waitForTimeout(250);
  check('movimiento reducido: estado correcto sin interpolación', reducedEntry.q === 6 && parked(reducedEntry.cars, 6) && JSON.stringify(strip(reducedEntry.cars)) === JSON.stringify(strip((await read()).cars)));
  check('movimiento reducido: sin pulsos animados', (await read()).stats.activePulses === 0);
  await page.emulateMedia({reducedMotion: 'no-preference'});
  await edge('entry'); await page.reload(); await page.waitForFunction(() => window.aforo9?.snapshot().scene?.drawCalls > 0); await page.waitForTimeout(400);
  const reload = await read(); check('recargar no revive animaciones previas', reload.q === 0 && reload.cars.every(c => !c.visible));
  await page.emulateMedia({reducedMotion: 'reduce'}); await page.reload(); await page.waitForFunction(() => window.aforo9?.snapshot().scene?.drawCalls > 0); await edge('entry');
  check('preferencia inicial de movimiento reducido respetada', parked((await read()).cars, 1) && (await read()).stats.movingCars === 0);
  check('cero errores no capturados', report.errors.length === 0, report.errors);
  check('cero errores de consola', report.consoleErrors.length === 0, report.consoleErrors);
  if (mode === 'offline') check('file:// offline sin solicitudes HTTP', report.network.length === 0);
  report.passed = true;
} catch (e) { report.passed = false; report.failure = e.stack; throw e; }
finally {
  report.count = report.checks.length;
  await fs.writeFile(path.join(root, `tests/results/motion-${mode}.json`), JSON.stringify(report, null, 2));
  await browser.close();
  console.log(JSON.stringify({passed: report.passed, checks: report.checks.length, errors: report.errors, consoleErrors: report.consoleErrors, network: report.network.length, failure: report.failure}, null, 2));
}
