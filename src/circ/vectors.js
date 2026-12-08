// Lector y ejecutor de vectores de prueba con el formato nativo de Logisim-evolution
// (cabecera de nombres, columnas opcionales <set>/<seq>). Semántica de
// TestVectorEvaluator.evaluate: se reinicia el simulador si seq == 0, si la fila anterior
// tenía seq == 0 o si cambia el set; luego se fijan las entradas, se propaga y se comparan salidas.
import {Simulation} from './sim.js';

export function parseVectors(text) {
  const lines = text.split(/\r?\n/).map(l => l.replace(/#.*$/, '').trim()).filter(Boolean);
  const header = lines.shift().split(/\s+/);
  const setCol = header.indexOf('<set>'), seqCol = header.indexOf('<seq>');
  const cols = header.map((h, i) => ({i, name: h.replace(/\[\d+\]$/, ''), width: Number((/\[(\d+)\]$/.exec(h) || [])[1] || 1)}))
    .filter(c => c.i !== setCol && c.i !== seqCol);
  const rows = lines.map((l, n) => {
    const t = l.split(/\s+/);
    if (t.length !== header.length) throw new Error(`Fila ${n + 1}: ${t.length} columnas, se esperaban ${header.length}`);
    return {values: cols.map(c => t[c.i]), set: setCol >= 0 ? Number(t[setCol]) : 0, seq: seqCol >= 0 ? Number(t[seqCol]) : 0};
  });
  return {columns: cols.map(c => c.name), widths: cols.map(c => c.width), rows};
}

const parseVal = s => {
  if (/^[xX]$/.test(s)) return {dontCare: true};
  if (/^0x/i.test(s)) return {v: parseInt(s.slice(2), 16)};
  if (/^[01]+$/.test(s)) return {v: parseInt(s, 2)};
  return {v: Number(s)};
};

/** Ejecuta un archivo de vectores contra el circuito raíz `rootName`. */
export function runVectors(project, rootName, text, opts = {}) {
  const vec = parseVectors(text);
  const sim = opts.sim || new Simulation(project, rootName);
  const inputs = new Set(sim.inputNames());
  const outputs = new Set(sim.outputNames());
  for (const c of vec.columns) if (!inputs.has(c) && !outputs.has(c)) throw new Error(`Columna ${c} sin Pin en ${rootName}`);
  let pass = 0, fail = 0, curSet = -1, curSeq = 0;
  const failures = [];
  vec.rows.forEach((row, r) => {
    const reset = row.seq === 0 || curSeq === 0 || row.set !== curSet;
    curSet = row.set; curSeq = row.seq;
    if (reset) sim.reset();
    vec.columns.forEach((c, i) => {
      if (inputs.has(c)) {
        const p = parseVal(row.values[i]);
        if (!p.dontCare) sim.set(c, p.v);
      }
    });
    sim.propagate();
    const bad = [];
    vec.columns.forEach((c, i) => {
      if (!outputs.has(c)) return;
      const p = parseVal(row.values[i]);
      if (p.dontCare) return;
      const got = sim.get(c);
      if (sim.oscillating || got !== p.v) bad.push({column: c, expected: p.v, got: sim.oscillating ? 'oscila' : got});
    });
    if (bad.length) { fail++; if (failures.length < (opts.maxFailures ?? 20)) failures.push({row: r + 1, set: row.set, seq: row.seq, bad}); }
    else pass++;
  });
  return {root: rootName, rows: vec.rows.length, pass, fail, failures};
}
