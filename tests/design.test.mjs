// Pruebas de datos de la vista Diseño (node --test tests/design.test.mjs).
// 1) Las tablas que muestra la vista se obtienen SIMULANDO los subcircuitos del .circ y son idénticas
//    a los CSV del analizador nativo de Logisim (tests/analisis/*_tabla.csv).
// 2) Cada mapa de Karnaugh es coherente con src/equations.json (valor simulado = ecuación en toda celda no X).
// 3) Una mutación en memoria del .circ (AND → OR en «control») hace fallar la igualdad con el CSV.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import * as api from '../src/circ/index.js';
import {CIRCUITS, simulateCircuit, buildTables, equationTables, toCSV, buildKmaps, excitationRows, grayPositions, spans, cellMinterm, bitsOf, evalTerms} from '../src/design/tables.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const eq = JSON.parse(readFileSync(ROOT + 'src/equations.json', 'utf8'));
const xml = readFileSync(ROOT + 'circ/Control_Aforo_Estacionamiento.circ', 'utf8');
const engineOf = text => { const project = api.parseProject(text); return {api, project, sim: new api.Simulation(project, 'main')}; };
const engine = engineOf(xml);
const csv = name => readFileSync(ROOT + `tests/analisis/${name}_tabla.csv`, 'utf8').replace(/\r\n/g, '\n').trim();
const header = name => csv(name).split('\n')[0].split(',');
const results = {fecha: new Date().toISOString(), tablas: {}, kmaps: {}, excitacion: {}, mutacion: {}};
// Salidas de cada CSV nativo = columnas tras las entradas del subcircuito.
const splitHeader = name => { const h = header(name), n = CIRCUITS[name].inputs.length; return [h.slice(0, n), h.slice(n)]; };

test('tablas simuladas del .circ == CSV del analizador nativo de Logisim', () => {
  for (const name of Object.keys(CIRCUITS)) {
    const [ins, outs] = splitHeader(name);
    assert.deepEqual(ins, CIRCUITS[name].inputs, `${name}: orden de entradas`);
    const rows = simulateCircuit(engine, name, ins, outs, []);
    const mine = toCSV(rows, ins, outs), theirs = csv(name);
    const lines = theirs.split('\n').length - 1;
    results.tablas[name] = {filas: lines, columnas: ins.length + outs.length, identica: mine === theirs};
    assert.equal(mine, theirs, `${name}: la tabla simulada difiere del CSV nativo`);
  }
  assert.deepEqual(Object.values(results.tablas).map(t => t.filas), [16, 16, 64, 16]);
});

test('las tablas que usa la vista (buildTables) son las simuladas y coinciden con los CSV', () => {
  const built = buildTables(engine, eq);
  assert.equal(built.source, 'circ');
  for (const name of Object.keys(CIRCUITS)) {
    const [ins, outs] = splitHeader(name);
    assert.equal(toCSV(built.tables[name], ins, outs), csv(name), name);
  }
  // Sin motor: respaldo honesto por ecuaciones; implementa la misma tabla física.
  const fb = buildTables(null, eq);
  assert.equal(fb.source, 'equations');
  for (const name of Object.keys(CIRCUITS)) {
    const [ins, outs] = splitHeader(name);
    assert.equal(toCSV(fb.tables[name], ins, outs), csv(name), `${name} (ecuaciones)`);
  }
  results.respaldoEcuacionesIgualCSV = true;
});

test('cada mapa de Karnaugh simulado es coherente con equations.json', () => {
  const {tables} = buildTables(engine, eq);
  const maps = buildKmaps(tables, eq);
  assert.equal(maps.length, 30, '4 control + LLENO/VACÍO/INV + 16 J/K + 7 segmentos');
  let celdas = 0, x = 0;
  for (const k of maps) {
    assert.equal(k.cells.length, 16);
    assert.ok(k.coherent, `${k.id}: celdas no X distintas de la ecuación: ${k.mismatches}`);
    for (const t of k.terms) for (const c of k.cells) if (evalTerms([t], bitsOf(c.m, 4)) && !c.dc) assert.equal(c.sim, 1, `${k.id}: el grupo ${t} cubre un 0 en m${c.m}`);
    celdas += k.cells.filter(c => !c.dc).length; x += k.cells.filter(c => c.dc).length;
    results.kmaps[k.id] = {expresion: k.expression, grupos: k.terms.length, X: k.cells.filter(c => c.dc).map(c => c.m), coherente: k.coherent};
  }
  // Mapas J/K: dentro de 0–9 el circuito sigue la ecuación incluso en las X; en 10–15 el corrector da J=0, K=1.
  for (const k of maps.filter(m => /^(up|dn)-/.test(m.id))) for (const c of k.cells) {
    if (c.m <= 9) assert.equal(c.sim, c.design, `${k.id} m${c.m}`);
    else assert.equal(c.sim, k.name[0] === 'J' ? 0 : 1, `${k.id} corrector m${c.m}`);
  }
  results.kmapsTotales = {mapas: maps.length, celdasComparadas: celdas, celdasX: x};
});

test('tabla de excitación: Q⁺ de los J/K simulados = contador módulo 10 y corrector a 0000', () => {
  const {tables} = buildTables(engine, eq);
  for (const mode of ['up', 'dn', 'none']) {
    const rows = excitationRows(tables, mode);
    for (const r of rows) {
      const want = r.q > 9 ? 0 : mode === 'up' ? (r.q + 1) % 10 : mode === 'dn' ? (r.q + 9) % 10 : r.q;
      assert.equal(r.qn, want, `${mode} q=${r.q}`);
      assert.equal(r.inv, Number(r.q > 9));
    }
    results.excitacion[mode] = rows.map(r => `${r.q}→${r.qn}`).join(' ');
  }
});

test('etiquetas Gray y vueltas de los agrupamientos', () => {
  assert.deepEqual([0, 1, 2, 3].map(c => cellMinterm(0, c)), [0, 1, 3, 2]);
  assert.deepEqual(grayPositions('-0'), [0, 3]);
  assert.deepEqual(spans(grayPositions('-0')).map(s => s.slice(0, 2)), [[3, 3], [0, 0]]);
  assert.deepEqual(spans(grayPositions('1-')), [[2, 3]]);
  assert.deepEqual(spans(grayPositions('--')), [[0, 3]]);
  assert.deepEqual(spans(grayPositions('01')), [[1, 1]]);
});

test('mutación en memoria del .circ (AND → OR en «control») hace fallar la igualdad con el CSV', () => {
  const start = xml.indexOf('<circuit name="control">'), end = xml.indexOf('</circuit>', start);
  assert.ok(start > 0 && end > start, 'no se encontró el circuito control');
  const block = xml.slice(start, end);
  const needle = /name="AND Gate"/;
  assert.ok(needle.test(block), 'PATRÓN NO ENCONTRADO: la mutación no se aplicó');
  const mutated = xml.slice(0, start) + block.replace(needle, 'name="OR Gate"') + xml.slice(end);
  assert.notEqual(mutated, xml);
  const bad = engineOf(mutated);
  const [ins, outs] = splitHeader('control');
  const mine = toCSV(simulateCircuit(bad, 'control', ins, outs, []), ins, outs);
  const diff = mine.split('\n').filter((l, i) => l !== csv('control').split('\n')[i]).length;
  results.mutacion = {cambio: 'primera AND Gate de control → OR Gate', filasDistintas: diff, detectada: mine !== csv('control')};
  assert.notEqual(mine, csv('control'), 'la mutación no cambió la tabla: la prueba no detectaría el defecto');
  // y la coherencia K-map ↔ ecuaciones también cae
  const t = buildTables(bad, eq).tables;
  const maps = buildKmaps(t, eq).filter(m => m.group === 'Control');
  assert.ok(maps.some(m => !m.coherent), 'la coherencia del K-map no detectó la mutación');
  results.mutacion.kmapsIncoherentes = maps.filter(m => !m.coherent).map(m => m.id);
});

test.after(() => {
  mkdirSync(ROOT + 'tests/results', {recursive: true});
  writeFileSync(ROOT + 'tests/results/design-tables.json', JSON.stringify(results, null, 2));
});
