// Pruebas del motor src/circ contra el .circ real guardado por Logisim-evolution 5.0.0.
// Ejecutar: node --test tests/circ.test.mjs   (escribe tests/results/circ-*.json)
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {parseProject, Simulation, runVectors, analyze, listInstances, describe} from '../src/circ/index.js';
import {Model} from '../src/model.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CIRC = ROOT + 'circ/Control_Aforo_Estacionamiento.circ';
const RESULTS = ROOT + 'tests/results/';
mkdirSync(RESULTS, {recursive: true});
const xml = readFileSync(CIRC, 'utf8');
const SHA = 'e3df60268e89d9dae5fa4af4088c127b8b6fc9b679f1bc98f0ebeeea11c85563';
const VECTORS = ['latch_SR', 'control', 'estado', 'bcd_7seg', 'logica_JK', 'contraste_bcd', 'main'];
const EXPECTED = {latch_SR: 6, control: 12, estado: 10, bcd_7seg: 10, logica_JK: 48, contraste_bcd: 10, main: 1466};
const vec = Object.fromEntries(VECTORS.map(n => [n, readFileSync(ROOT + 'tests/vectors/' + n + '.txt', 'utf8')]));
const save = (name, data) => writeFileSync(RESULTS + name, JSON.stringify(data, null, 2) + '\n');
const runAll = text => {
  const p = parseProject(text);
  return Object.fromEntries(VECTORS.map(n => [n, runVectors(p, n, vec[n], {maxFailures: 3})]));
};

test('el .circ es el archivo guardado por Logisim (SHA-256) y se parsea completo', () => {
  assert.equal(createHash('sha256').update(readFileSync(CIRC)).digest('hex'), SHA);
  const p = parseProject(xml);
  const count = {};
  let wires = 0;
  for (const c of p.circuits.values()) {
    wires += c.wires.length;
    for (const k of c.comps) count[k.name] = (count[k.name] || 0) + 1;
  }
  assert.equal(wires, 585);
  for (const [k, v] of Object.entries({Pin: 95, Splitter: 2, Tunnel: 292, 'AND Gate': 45, 'OR Gate': 31, 'NOR Gate': 5,
    'NOT Gate': 14, 'J-K Flip-Flop': 6, '7-Segment Display': 1, 'Hex Digit Display': 1, LED: 6, Text: 53,
    BCD_to_7_Segment_decoder: 1})) assert.equal(count[k], v, k);
  assert.deepEqual(p.order, ['main', 'captura', 'latch_SR', 'control', 'estado', 'contador_JK', 'logica_JK', 'eventos', 'bcd_7seg', 'contraste_bcd']);
  for (const n of p.order.slice(1, -1)) assert.ok(p.circuits.get(n).appear, n + ' con <appear>');
});

test('vectores nativos de Logisim: 1562 correctos, 0 fallos', () => {
  const t0 = performance.now();
  const res = runAll(xml);
  const ms = performance.now() - t0;
  const out = {circ: 'circ/Control_Aforo_Estacionamiento.circ', sha256: SHA, motor: 'src/circ', ms: Math.round(ms), files: {}, pass: 0, fail: 0};
  for (const n of VECTORS) {
    out.files[n] = {rows: res[n].rows, pass: res[n].pass, fail: res[n].fail, expectedRows: EXPECTED[n], failures: res[n].failures};
    out.pass += res[n].pass; out.fail += res[n].fail;
  }
  save('circ-vectors.json', out);
  for (const n of VECTORS) {
    assert.equal(res[n].rows, EXPECTED[n], n + ' filas');
    assert.equal(res[n].fail, 0, n + ': ' + JSON.stringify(res[n].failures));
  }
  assert.equal(out.pass, 1562);
  assert.equal(out.fail, 0);
});

// ---------------------------------------------------------------- mutaciones (en memoria)
function circuitSlice(text, name) {
  const a = text.indexOf(`<circuit name="${name}">`);
  const b = text.indexOf('</circuit>', a);
  assert.ok(a >= 0 && b > a, 'circuito ' + name);
  return [a, b];
}
function mutateIn(text, circuit, find, replace) {
  const [a, b] = circuitSlice(text, circuit);
  const body = text.slice(a, b);
  const i = body.indexOf(find);
  if (i < 0) return {applied: false, text};
  return {applied: true, text: text.slice(0, a) + body.slice(0, i) + replace + body.slice(i + find.length) + text.slice(b)};
}
const MUTATIONS = [
  {id: 'and-por-or-control', desc: 'Primera AND de control cambiada por OR', circuit: 'control',
    find: /<comp lib="1" loc="\([^)]*\)" name="AND Gate"\/>/},
  {id: 'borrar-cable-main', desc: 'Borrado el cable ENTRADA → captura en main', circuit: 'main',
    find: '<wire from="(200,200)" to="(360,200)"/>', replace: ''},
  {id: 'trigger-invertido-FF0', desc: 'FF0 del contador con flanco de bajada', circuit: 'contador_JK',
    find: '<a name="label" val="FF0"/>', replace: '<a name="label" val="FF0"/><a name="trigger" val="falling"/>'},
  {id: 'tunel-omitido-HAB', desc: 'Omitido un túnel HAB en captura', circuit: 'captura',
    find: /<comp lib="0" loc="\(580,130\)" name="Tunnel">\s*<a name="label" val="HAB"\/>\s*<\/comp>/, replace: ''},
];

test('mutaciones del .circ (en memoria) son detectadas por los vectores', () => {
  const out = [];
  for (const m of MUTATIONS) {
    let r;
    if (m.find instanceof RegExp) {
      const [a, b] = circuitSlice(xml, m.circuit);
      const body = xml.slice(a, b);
      const mm = m.find.exec(body);
      const rep = m.replace ?? (mm ? mm[0].replace('AND Gate', 'OR Gate') : '');
      r = mm ? {applied: true, text: xml.slice(0, a) + body.slice(0, mm.index) + rep + body.slice(mm.index + mm[0].length) + xml.slice(b), match: mm[0]} : {applied: false};
    } else r = {...mutateIn(xml, m.circuit, m.find, m.replace), match: m.find};
    assert.ok(r.applied, m.id + ': el patrón existe en el archivo');
    assert.notEqual(r.text, xml);
    const res = runAll(r.text);
    const fails = Object.fromEntries(VECTORS.map(n => [n, res[n].fail]));
    const total = Object.values(fails).reduce((a, b) => a + b, 0);
    out.push({id: m.id, descripcion: m.desc, circuito: m.circuit, patron: r.match, aplicada: r.applied, fallos: total, porArchivo: fails,
      ejemplo: VECTORS.map(n => res[n].failures[0]).find(Boolean) || null});
    assert.ok(total > 0, m.id + ' debe producir fallos');
  }
  save('circ-mutations.json', {nota: 'Mutaciones aplicadas sólo en memoria sobre el texto XML; el archivo no se modifica.', mutaciones: out});
  assert.equal(createHash('sha256').update(readFileSync(CIRC)).digest('hex'), SHA, 'el archivo no cambió');
});

// ---------------------------------------------------------------- oráculo independiente (src/model.js)
function oracleCases(text) {
  const p = parseProject(text);
  const sim = new Simulation(p, 'main');
  const S = (k, v) => { sim.set(k, v); sim.propagate(); };
  const simReset = () => { sim.reset(); S('RESET', 1); S('RESET', 0); };
  const simPulse = (e, s) => { S('ENTRADA', e); S('SALIDA', s); S('ENTRADA', 0); S('SALIDA', 0); };
  const simCycle = () => { S('CLK', 0); S('CLK', 1); S('CLK', 0); };
  const read = () => {
    const q = ['Q3', 'Q2', 'Q1', 'Q0'].reduce((a, k) => a * 2 + sim.get(k), 0);
    const seg = sim.segments();
    return {q, LE: sim.get('LE'), LS: sim.get('LS'), LLENO: sim.get('LLENO'), VACIO: sim.get('VACIO'),
      CONF: sim.get('CONFLICTO'), RECH: sim.get('RECHAZO'), seg: 'abcdefg'.split('').filter(k => seg[k] === 1).join('')};
  };
  const readModel = m => {
    const s = m.signals();
    return {q: m.q, LE: m.LE, LS: m.LS, LLENO: s.LLENO, VACIO: s.VACIO, CONF: m.CONF, RECH: m.RECH, seg: s.segments};
  };
  const cases = [];
  const reqs = {E: [1, 0], S: [0, 1], ES: [1, 1], ninguna: [0, 0]};
  for (let q = 0; q <= 9; q++) {
    for (const [name, [e, s]] of Object.entries(reqs)) {
      simReset();
      const m = new Model(); m.reset();
      for (let i = 0; i < q; i++) { simPulse(1, 0); simCycle(); m.pulse(1, 0); m.cycle(); }
      const steps = [];
      steps.push(['estado', read(), readModel(m)]);
      simPulse(e, s); m.pulse(e, s);
      steps.push(['solicitud', read(), readModel(m)]);
      simCycle(); m.cycle();
      steps.push(['flanco', read(), readModel(m)]);
      simReset(); m.reset();
      steps.push(['reset', read(), readModel(m)]);
      for (const [step, a, b] of steps) cases.push({q, solicitud: name, paso: step, motor: a, oraculo: b, igual: JSON.stringify(a) === JSON.stringify(b)});
    }
  }
  return cases;
}

test('cruce con el oráculo src/model.js: estados 0..9 × {E,S,ES,ninguna} + reset', () => {
  const cases = oracleCases(xml);
  // control de sensibilidad: con una compuerta mutada el cruce debe discrepar
  const [a, b] = circuitSlice(xml, 'control');
  const mutated = xml.slice(0, a) + xml.slice(a, b).replace(/name="AND Gate"/, 'name="OR Gate"') + xml.slice(b);
  const mutatedDiff = oracleCases(mutated).filter(c => !c.igual).length;
  save('circ-oracle.json', {casos: cases.length, iguales: cases.filter(c => c.igual).length,
    sensibilidad: {mutacion: 'primera AND de control → OR', casosDistintos: mutatedDiff},
    distintos: cases.filter(c => !c.igual), muestra: cases.filter((_, i) => i % 13 === 0)});
  assert.equal(cases.length, 160);
  for (const c of cases) assert.deepEqual(c.motor, c.oraculo, `q=${c.q} ${c.solicitud} ${c.paso}`);
  assert.ok(mutatedDiff > 0, 'el cruce detecta una mutación');
});

// ---------------------------------------------------------------- geometría (como Logisim)
test('geometría: todo puerto coincide con un extremo de cable, túnel u otro puerto', () => {
  const p = parseProject(xml);
  const OPTIONAL = new Set(['jk:nQ', 'jk:S', 'seg7:dp', 'hex:dp', 'sub:nQ']);
  const out = {};
  let unexpected = 0;
  for (const c of p.circuits.values()) {
    const r = analyze(c).report;
    const bad = r.unconnectedPorts.filter(u => !OPTIONAL.has(u.kind + ':' + u.port));
    unexpected += bad.length + r.danglingWireEnds.length + r.lonelyTunnels.length;
    out[c.name] = {puertosSinCable: r.unconnectedPorts.map(u => `${u.comp}${u.label ? '(' + u.label + ')' : ''}.${u.port}@${u.x},${u.y}`),
      noOpcionales: bad.length, cablesSueltos: r.danglingWireEnds, tunelesSolitarios: r.lonelyTunnels, unionesEnMitad: r.midJoins.length};
  }
  save('circ-geometry.json', {nota: 'Puertos opcionales sin cable (nQ, S de J-K; dp de displays) se informan igual que en Logisim.', circuitos: out});
  assert.equal(unexpected, 0, JSON.stringify(out, null, 1));
});

test('rendimiento: set + propagate de main < 5 ms', () => {
  const p = parseProject(xml);
  const sim = new Simulation(p, 'main');
  const seq = [['RESET', 1], ['RESET', 0], ['ENTRADA', 1], ['ENTRADA', 0], ['CLK', 1], ['CLK', 0], ['SALIDA', 1], ['ENTRADA', 1], ['SALIDA', 0], ['ENTRADA', 0], ['CLK', 1], ['CLK', 0]];
  for (let i = 0; i < 200; i++) for (const [k, v] of seq) { sim.set(k, v); sim.propagate(); } // calentamiento
  const times = [];
  for (let i = 0; i < 300; i++) for (const [k, v] of seq) { const t = performance.now(); sim.set(k, v); sim.propagate(); times.push(performance.now() - t); }
  times.sort((a, b) => a - b);
  const r = {operaciones: times.length, mediaMs: times.reduce((a, b) => a + b, 0) / times.length, p99Ms: times[Math.floor(times.length * 0.99)], maxMs: times[times.length - 1],
    construccionMs: (() => { const t = performance.now(); new Simulation(p, 'main'); return performance.now() - t; })()};
  save('circ-perf.json', r);
  assert.ok(r.p99Ms < 5, JSON.stringify(r));
});

test('API: instancias, lectura interna, segmentos, onChange y describe', () => {
  const p = parseProject(xml);
  const tree = listInstances(p);
  assert.deepEqual(tree.children.map(c => c.id), ['contador_JK', 'eventos', 'estado', 'bcd_7seg', 'captura', 'control']);
  const cap = tree.children.find(c => c.id === 'captura');
  assert.deepEqual(cap.children.map(c => c.id), ['latch_LE', 'latch_LS']);
  assert.ok(cap.children[0].aliases.includes('latch_SR#1'));
  const sim = new Simulation(p, 'main');
  let calls = 0;
  const off = sim.onChange(() => calls++);
  sim.set('RESET', 1).propagate(); sim.set('RESET', 0).propagate();
  sim.set('ENTRADA', 1).propagate(); sim.set('ENTRADA', 0).propagate();
  assert.equal(sim.read(['captura', 'latch_SR#1'], 'Q'), 1);
  assert.equal(sim.read(['captura', 'latch_LE'], 'Q'), 1);
  assert.equal(sim.read(['control'], 'UP'), 1);
  assert.equal(sim.read(['contador_JK', 'excitacion'], 'J0'), 1);
  assert.equal(sim.read('contador_JK/excitacion', 'K0'), 1);
  sim.set('CLK', 1).propagate(); sim.set('CLK', 0).propagate();
  assert.equal(sim.get('Q0'), 1);
  assert.deepEqual(sim.segments(), {a: 0, b: 1, c: 1, d: 0, e: 0, f: 0, g: 0, dp: 'x'});
  assert.equal(sim.read([], 'Q0'), 1);
  assert.equal(calls, 6);
  off();
  assert.throws(() => sim.set('Q0', 1));
  assert.throws(() => sim.instance(['noexiste']));
  for (const n of ['captura', 'latch_SR', 'control', 'estado', 'contador_JK', 'logica_JK', 'eventos', 'bcd_7seg', 'contraste_bcd', 'main']) {
    const d = describe(n);
    assert.ok(d && d.titulo && d.texto.length > 40, n);
  }
  // latch SR con S=R=0 desde el arranque: valor de error (rojo) como Logisim, no 0
  const l = new Simulation(p, 'latch_SR');
  assert.equal(l.get('Q'), 'E');
  l.set('R', 1).propagate();
  assert.equal(l.get('Q'), 0);
  assert.equal(l.get('nQ'), 1);
});
