// Prueba de renderizado en navegador real (Edge headless + playwright-core del repo).
// Ejecutar: node tests/circ-render.mjs   → tests/results/circ-render.json
// Las capturas se guardan fuera del repo (carpeta temporal del sistema; CIRC_SHOTS la cambia).
import {createRequire} from 'node:module';
import {mkdirSync, writeFileSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {parseProject} from '../src/circ/index.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const require = createRequire(ROOT + 'package.json');
const esbuild = require('esbuild');
const {chromium} = require('playwright-core');
const OUT = process.env.CIRC_SHOTS || join(tmpdir(), 'aforo9-circ-render');
const EDGE = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
mkdirSync(OUT, {recursive: true});
const posix = p => p.replace(/\\/g, '/');

writeFileSync(join(OUT, 'entry.js'), `
import circText from '${posix(ROOT)}circ/Control_Aforo_Estacionamiento.circ';
import {parseProject, Simulation, renderCircuit, listInstances} from '${posix(ROOT)}src/circ/index.js';
const project = parseProject(circText);
const q = new URLSearchParams(location.search);
const name = q.get('c') || 'main', scenario = q.get('s') || 'reset';
const find = (n, c) => { if (n.circuit === c) return n.path; for (const ch of n.children) { const p = find(ch, c); if (p) return p; } return null; };
let path = find(listInstances(project), name), sim;
if (path) sim = new Simulation(project, 'main'); else { sim = new Simulation(project, name); path = []; }
const st = (k, v) => { sim.set(k, v); sim.propagate(); };
if (sim.rootName === 'main') {
  st('RESET', 1); st('RESET', 0);
  if (scenario === 'conflicto') {
    for (let i = 0; i < 5; i++) { st('ENTRADA', 1); st('ENTRADA', 0); st('CLK', 1); st('CLK', 0); }
    st('ENTRADA', 1); st('SALIDA', 1); st('ENTRADA', 0); st('SALIDA', 0); st('CLK', 1); st('CLK', 0);
  }
}
window.__events = [];
const view = renderCircuit(document.getElementById('v'), sim, path, {
  onPoke: l => { window.__events.push(['poke', l]); sim.set(l, sim.get(l) === 1 ? 0 : 1); sim.propagate(); },
  onEnter: p => window.__events.push(['enter', p]),
  onHover: h => window.__events.push(['hover', h]),
});
view.fit(8);
window.__sim = sim; window.__view = view;
document.title = 'ok';
`);
writeFileSync(join(OUT, 'index.html'), '<!doctype html><html lang="es"><head><meta charset="utf-8"><style>html,body{margin:0;height:100%}svg{display:block;width:100vw;height:100vh}</style></head><body><svg id="v" xmlns="http://www.w3.org/2000/svg"></svg><script src="bundle.js"></script></body></html>');
await esbuild.build({entryPoints: [join(OUT, 'entry.js')], bundle: true, format: 'iife', outfile: join(OUT, 'bundle.js'), loader: {'.circ': 'text'}, logLevel: 'warning'});

const project = parseProject(readFileSync(ROOT + 'circ/Control_Aforo_Estacionamiento.circ', 'utf8'));
const browser = await chromium.launch({executablePath: EDGE, headless: true, args: ['--enable-unsafe-swiftshader']});
const results = {circuitos: {}, interaccion: {}, conflicto: {}};
const failures = [];
const open = async (c, s = 'reset', size = [1600, 1000]) => {
  const page = await browser.newPage({viewport: {width: size[0], height: size[1]}});
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await page.goto(pathToFileURL(join(OUT, 'index.html')).href + `?c=${c}&s=${s}`);
  await page.waitForFunction(() => document.title === 'ok', null, {timeout: 15000});
  return {page, errors};
};
for (const name of project.order) {
  const {page, errors} = await open(name);
  const dom = await page.evaluate(() => ({
    wires: document.querySelectorAll('.circ-wires line[stroke-width="3"], .circ-wires line[stroke-width="4"]').length,
    nil: [...document.querySelectorAll('.circ-wires line')].filter(l => l.getAttribute('stroke') === '#808080').length,
    subs: document.querySelectorAll('.circ-sub').length,
    texts: document.querySelectorAll('.circ-texts text').length,
  }));
  const c = project.circuits.get(name);
  const exp = {wires: c.wires.length, subs: c.comps.filter(k => k.kind === 'sub').length, texts: c.comps.filter(k => k.kind === 'text').length};
  const shot = `circ-${name}.png`;
  await page.screenshot({path: join(OUT, shot)});
  const ok = !errors.length && dom.wires === exp.wires && dom.nil === 0 && dom.subs === exp.subs && dom.texts >= exp.texts;
  results.circuitos[name] = {ok, dom, esperado: exp, errores: errors, captura: shot};
  if (!ok) failures.push(name);
  await page.close();
}
{ // interacción en main: poke, entrar a subcircuito, hover
  const {page, errors} = await open('main');
  const box = async sel => page.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return {x: r.x + r.width / 2, y: r.y + r.height / 2}; }, sel);
  const pinCenter = await page.evaluate(() => {
    const c = window.__sim.instance([]).circ.comps.find(k => k.kind === 'pin' && k.attrs.label === 'ENTRADA');
    const t = window.__view.getTransform(), r = document.getElementById('v').getBoundingClientRect();
    return {x: r.x + t.tx + (c.loc[0] - 10) * t.scale, y: r.y + t.ty + c.loc[1] * t.scale};
  });
  await page.mouse.move(pinCenter.x, pinCenter.y);
  await page.mouse.down(); await page.mouse.up();
  const afterPoke = await page.evaluate(() => ({ev: window.__events.filter(e => e[0] === 'poke'), LE: window.__sim.get('LE'), entrada: window.__sim.get('ENTRADA')}));
  const sub = await box('.circ-sub[data-instance="captura"]');
  await page.mouse.dblclick(sub.x, sub.y);
  await page.mouse.move(sub.x + 3, sub.y + 3);
  const ev = await page.evaluate(() => ({enter: window.__events.filter(e => e[0] === 'enter'), hover: window.__events.filter(e => e[0] === 'hover' && e[1]).slice(-1)[0]}));
  const t0 = await page.evaluate(() => window.__view.getTransform());
  await page.mouse.move(800, 500); await page.mouse.wheel(0, -400); await page.waitForTimeout(50);
  const t1 = await page.evaluate(() => window.__view.getTransform());
  results.interaccion = {poke: afterPoke, enter: ev.enter, hover: ev.hover, zoom: {antes: t0.scale, despues: t1.scale}, errores: errors};
  const ok = afterPoke.ev.length === 1 && afterPoke.ev[0][1] === 'ENTRADA' && afterPoke.LE === 1 &&
    ev.enter.length >= 1 && JSON.stringify(ev.enter[0][1]) === '["captura"]' && ev.hover && ev.hover[1].kind === 'sub' && t1.scale > t0.scale && !errors.length;
  results.interaccion.ok = ok;
  if (!ok) failures.push('interaccion');
  await page.close();
}
{ // escenario conflicto: colores de cables de las salidas en main
  const {page, errors} = await open('main', 'conflicto', [2400, 900]);
  const colors = await page.evaluate(() => {
    const sim = window.__sim, inst = sim.instance([]);
    const res = {};
    for (const lab of ['Q3', 'Q2', 'Q1', 'Q0', 'CONFLICTO', 'RECHAZO', 'LLENO', 'VACIO']) {
      const pin = inst.pins.get(lab);
      res[lab] = {valor: sim.get(lab), grupo: pin.g};
    }
    return res;
  });
  const strokes = await page.evaluate(() => {
    const out = {};
    const inst = window.__sim.instance([]);
    const {circ} = inst;
    const an = circ._an;
    const lines = [...document.querySelectorAll('.circ-wires line')].filter(l => l.getAttribute('stroke') !== 'transparent');
    for (const lab of ['Q3', 'Q2', 'Q1', 'Q0', 'CONFLICTO', 'RECHAZO']) {
      const g = inst.pins.get(lab).g;
      const idx = an.wireGroup.findIndex(x => x === g);
      out[lab] = lines[idx] ? lines[idx].getAttribute('stroke') : null;
    }
    return out;
  });
  await page.screenshot({path: join(OUT, 'circ-main-conflicto.png')});
  const expect = {Q3: '#006400', Q2: '#00d200', Q1: '#006400', Q0: '#00d200', CONFLICTO: '#00d200', RECHAZO: '#006400'};
  const ok = JSON.stringify(strokes) === JSON.stringify(expect) && !errors.length;
  results.conflicto = {ok, valores: colors, trazos: strokes, esperado: expect, captura: 'circ-main-conflicto.png', errores: errors};
  if (!ok) failures.push('conflicto');
  await page.close();
}
await browser.close();
results.ok = failures.length === 0;
results.fallos = failures;
results.navegador = 'Microsoft Edge headless (playwright-core)';
writeFileSync(ROOT + 'tests/results/circ-render.json', JSON.stringify(results, null, 2) + '\n');
console.log(results.ok ? 'OK' : 'FALLOS: ' + failures.join(', '), '| capturas en', OUT);
process.exit(results.ok ? 0 : 1);
