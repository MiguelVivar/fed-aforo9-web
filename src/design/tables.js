/**
 * tables.js — Datos de la vista Diseño (ESM puro, sin DOM: lo usan el navegador y las pruebas de node).
 *
 * FUENTE: las tablas de verdad se obtienen SIMULANDO cada subcircuito del .circ con el motor
 * (`new Simulation(project, 'control')`, …) en todas sus combinaciones de entrada. Sólo si el motor
 * no está disponible se calculan con las ecuaciones del diseño (src/equations.json) y la interfaz lo dice.
 * Las indiferencias (X) y los agrupamientos vienen del diseño (equations.json / generador/logica.py).
 */

/** Subcircuitos analizados: entradas en el orden del analizador de Logisim (primera = bit más significativo). */
export const CIRCUITS = {
  control: {inputs: ['LE', 'LS', 'LLENO', 'VACIO'], outputs: ['UP', 'DN', 'CONF', 'RECH']},
  estado: {inputs: ['Q3', 'Q2', 'Q1', 'Q0'], outputs: ['LLENO', 'VACIO']},
  logica_JK: {inputs: ['UP', 'DN', 'Q3', 'Q2', 'Q1', 'Q0'], outputs: ['J3', 'K3', 'J2', 'K2', 'J1', 'K1', 'J0', 'K0'], internal: ['INV']},
  bcd_7seg: {inputs: ['Q3', 'Q2', 'Q1', 'Q0'], outputs: ['a', 'b', 'c', 'd', 'e', 'f', 'g']},
};

export const bitsOf = (n, k) => Array.from({length: k}, (_, i) => (n >> (k - 1 - i)) & 1);
const num = v => (v === 1 || v === 0 ? v : v === true ? 1 : v === false ? 0 : v);

/**
 * Simula un subcircuito del .circ con todas las combinaciones de `inputs` (orden binario, la primera
 * entrada es el bit más significativo). Devuelve [{m, in:{…}, out:{…}}]. Lanza si alguna salida no es 0/1.
 */
export function simulateCircuit(engine, name, inputs = CIRCUITS[name].inputs, outputs = CIRCUITS[name].outputs, internal = CIRCUITS[name]?.internal || []) {
  const sim = new engine.api.Simulation(engine.project, name);
  const rows = [];
  for (let m = 0; m < 2 ** inputs.length; m++) {
    const b = bitsOf(m, inputs.length);
    inputs.forEach((lab, i) => sim.set(lab, b[i]));
    sim.propagate();
    const out = {};
    for (const o of outputs) out[o] = num(sim.get(o));
    for (const o of internal) { try { out[o] = num(sim.read([], o)); } catch { /* sin túnel */ } }
    for (const o of outputs) if (out[o] !== 0 && out[o] !== 1) throw new Error(`${name}: ${o} = ${out[o]} con entradas ${b.join('')}`);
    rows.push({m, in: Object.fromEntries(inputs.map((lab, i) => [lab, b[i]])), out});
  }
  return rows;
}

/** Evalúa una suma de productos de equations.json ("1-0-" …) sobre una lista de bits. */
export const evalTerms = (terms, v) => Number(terms.some(t => [...t].every((c, i) => c === '-' || Number(c) === v[i])));

/** Respaldo honesto: mismas tablas calculadas con las ecuaciones del diseño (sin simular). */
export function equationTables(eq) {
  const ctl = CIRCUITS.control, est = CIRCUITS.estado, jk = CIRCUITS.logica_JK, seg = CIRCUITS.bcd_7seg;
  const control = Array.from({length: 16}, (_, m) => {
    const v = bitsOf(m, 4);
    return {m, in: Object.fromEntries(ctl.inputs.map((k, i) => [k, v[i]])), out: Object.fromEntries(ctl.outputs.map(k => [k, evalTerms(eq.control[k].terms, v)]))};
  });
  const estado = Array.from({length: 16}, (_, m) => {
    const v = bitsOf(m, 4);
    return {m, in: Object.fromEntries(est.inputs.map((k, i) => [k, v[i]])), out: {LLENO: evalTerms(eq.full.terms, v), VACIO: evalTerms(eq.empty.terms, v)}};
  });
  const logica = Array.from({length: 64}, (_, m) => {
    const b = bitsOf(m, 6), [UP, DN] = b, v = b.slice(2), INV = evalTerms(eq.invalid.terms, v), out = {};
    for (const k of '3210') {
      out['J' + k] = Number(!INV && ((UP && evalTerms(eq.up['J' + k].terms, v)) || (DN && evalTerms(eq.dn['J' + k].terms, v))));
      out['K' + k] = Number(INV || (UP && evalTerms(eq.up['K' + k].terms, v)) || (DN && evalTerms(eq.dn['K' + k].terms, v)));
    }
    out.INV = INV;
    return {m, in: Object.fromEntries(jk.inputs.map((k, i) => [k, b[i]])), out};
  });
  const bcd = Array.from({length: 16}, (_, m) => {
    const v = bitsOf(m, 4);
    return {m, in: Object.fromEntries(seg.inputs.map((k, i) => [k, v[i]])), out: Object.fromEntries(seg.outputs.map(s => [s, evalTerms(eq.segments[s].terms, v)]))};
  });
  return {control, estado, logica_JK: logica, bcd_7seg: bcd};
}

/** Tablas de los cuatro subcircuitos: simuladas si hay motor; si no, por ecuaciones. */
export function buildTables(engine, eq) {
  if (engine && engine.api && engine.project) {
    try {
      return {source: 'circ', tables: Object.fromEntries(Object.keys(CIRCUITS).map(n => [n, simulateCircuit(engine, n)]))};
    } catch (e) {
      console.error('Vista Diseño: no se pudieron simular los subcircuitos; se usan las ecuaciones.', e);
    }
  }
  return {source: 'equations', tables: equationTables(eq)};
}

/** Tabla en CSV con el formato del analizador de Logisim (cabecera = entradas + salidas en el orden dado). */
export function toCSV(rows, inputs, outputs) {
  return [[...inputs, ...outputs].join(','), ...rows.map(r => [...inputs.map(k => r.in[k]), ...outputs.map(k => r.out[k])].join(','))].join('\n');
}

/* ───────────────────────────── diseño: indiferencias (generador/logica.py) ───────────────────────────── */
const NEXT = (q, mode) => (q > 9 ? null : mode === 'up' ? (q + 1) % 10 : (q - 1 + 10) % 10);
/** Excitación del JK: (Q, Q⁺) → [J, K] con null = indiferente. */
export const EXCITATION = {'00': [0, null], '01': [1, null], '10': [null, 1], '11': [null, 0]};
/** ¿La celda m del mapa Ji/Ki (modo up|dn) es indiferente en el diseño? i = índice del bit (3..0). */
export function jkDontCare(mode, letter, i, q) {
  const qn = NEXT(q, mode);
  if (qn === null) return true;
  const a = (q >> i) & 1, b = (qn >> i) & 1;
  return EXCITATION[`${a}${b}`][letter === 'J' ? 0 : 1] === null;
}
export const CTRL_DC = Array.from({length: 16}, (_, m) => m).filter(m => (m >> 1) & 1 && m & 1); // LLENO = VACÍO = 1
export const BCD_DC = [10, 11, 12, 13, 14, 15];

/* ───────────────────────────── mapas de Karnaugh ───────────────────────────── */
export const GRAY = [0, 1, 3, 2]; // 00 01 11 10
const VQ = ['Q3', 'Q2', 'Q1', 'Q0'], VC = ['LE', 'LS', 'LLENO', 'VACÍO'];

/** Índice de celda (fila, columna) en orden Gray → minterm de 4 variables (fila = 2 primeras). */
export const cellMinterm = (r, c) => (GRAY[r] << 2) | GRAY[c];

/** Posiciones Gray (0..3) que cubre un par de caracteres de término ("1-", "-0", "01"…). */
export function grayPositions(pair) {
  return [0, 1, 2, 3].filter(p => { const g = GRAY[p], b = [(g >> 1) & 1, g & 1]; return [...pair].every((c, i) => c === '-' || Number(c) === b[i]); });
}
/** Tramos de un conjunto de posiciones Gray: contiguo [[a,b]] o con vuelta [[3,3],[0,0]] → dos tramos. */
export function spans(pos) {
  if (pos.length === 4) return [[0, 3]];
  if (pos.length === 2 && pos[0] === 0 && pos[1] === 3) return [[3, 3, 'wrapR'], [0, 0, 'wrapL']];
  return [[pos[0], pos.at(-1)]];
}

/**
 * Descriptores de todos los mapas. Cada uno: {id, group, title, name, vars, terms, expression, cells[16]}
 * con cells[m] = {m, sim (valor simulado), dc (indiferente en el diseño), design (valor de la ecuación)}.
 * `coherent` = el valor simulado coincide con la ecuación en TODAS las celdas no indiferentes.
 */
export function buildKmaps(tables, eq) {
  const maps = [];
  const add = (id, group, title, name, vars, f, simOf, dcOf, note) => {
    const cells = Array.from({length: 16}, (_, m) => {
      const v = bitsOf(m, 4);
      return {m, sim: simOf(m), dc: dcOf(m), design: evalTerms(f.terms, v)};
    });
    const bad = cells.filter(c => !c.dc && c.sim !== c.design).map(c => c.m);
    const where = {Control: 'subcircuito control', Estado: id === 'est-INV' ? 'logica_JK (túnel INV)' : 'subcircuito estado', 'Subir (UP)': 'logica_JK con UP = 1', 'Bajar (DN)': 'logica_JK con DN = 1', Segmentos: 'subcircuito bcd_7seg'}[group];
    maps.push({id, group, where, title, name, vars, terms: f.terms.slice(), expression: f.expression, cells, coherent: bad.length === 0, mismatches: bad, note});
  };
  const ctl = tables.control, est = tables.estado, jk = tables.logica_JK, bcd = tables.bcd_7seg;
  for (const k of ['UP', 'DN', 'CONF', 'RECH'])
    add(`ctl-${k}`, 'Control', k, k, VC, eq.control[k], m => ctl[m].out[k], m => CTRL_DC.includes(m),
      'X: LLENO y VACÍO no pueden valer 1 a la vez (estados 9 y 0).');
  add('est-LLENO', 'Estado', 'LLENO', 'LLENO', VQ, eq.full, m => est[m].out.LLENO, m => BCD_DC.includes(m), 'X: estados 10–15 no válidos.');
  add('est-VACIO', 'Estado', 'VACÍO', 'VACÍO', VQ, eq.empty, m => est[m].out.VACIO, m => BCD_DC.includes(m), 'X: estados 10–15 no válidos.');
  // INV se lee del túnel interno de logica_JK (con UP = DN = 0); es exacto: sin indiferencias.
  if (jk[0].out.INV !== undefined)
    add('est-INV', 'Estado', 'INV', 'INV', VQ, eq.invalid, m => jk[m].out.INV, () => false, 'Detector de estados no válidos: exacto, sin indiferencias.');
  for (const [mode, arrow, row0] of [['up', '↑', 32], ['dn', '↓', 16]]) {
    for (const k of '3210') for (const L of 'JK') {
      const f = eq[mode][L + k], i = Number(k);
      add(`${mode}-${L}${k}`, mode === 'up' ? 'Subir (UP)' : 'Bajar (DN)', `${L}${k}${arrow}`, `${L}${k}`, VQ, f,
        m => jk[row0 + m].out[L + k], m => jkDontCare(mode, L, i, m),
        `Con ${mode === 'up' ? 'UP = 1, DN = 0' : 'UP = 0, DN = 1'}. X: excitación indiferente o estado 10–15 (el corrector INV fuerza J = 0, K = 1).`);
    }
  }
  for (const s of 'abcdefg')
    add(`seg-${s}`, 'Segmentos', `Segmento ${s}`, s, VQ, eq.segments[s], m => bcd[m].out[s], m => BCD_DC.includes(m), 'X: códigos 10–15 fuera de BCD.');
  return maps;
}

/** Filas de la tabla de transición/excitación por modo ('up' | 'dn' | 'none'): J/K simulados y Q⁺ = J·Q′ + K′·Q. */
export function excitationRows(tables, mode) {
  const row0 = mode === 'up' ? 32 : mode === 'dn' ? 16 : 0;
  return Array.from({length: 16}, (_, q) => {
    const out = tables.logica_JK[row0 + q].out;
    let qn = 0;
    for (const k of '3210') {
      const i = Number(k), Q = (q >> i) & 1, J = out['J' + k], K = out['K' + k];
      qn |= ((J & (1 - Q)) | ((1 - K) & Q)) << i;
    }
    const dc = {};
    for (const k of '3210') for (const L of 'JK') dc[L + k] = mode !== 'none' && q <= 9 && jkDontCare(mode, L, Number(k), q);
    return {q, qn, jk: out, dc, inv: out.INV ?? Number(q > 9)};
  });
}
