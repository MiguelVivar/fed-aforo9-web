/**
 * logic.js — ÚNICA puerta de la interfaz a la lógica digital.
 *
 * La UI (3D, panel, demo, reloj automático, cronograma y vista Circuito) sólo
 * llama a esta API: set / get / propagate / read / segments / onChange / reset
 * más los ayudantes pulse(E,S) y cycle(). Así, al conectar el motor del .circ,
 * todo lo demás pasa a leer la simulación del archivo real sin cambios.
 *
 * Hoy el respaldo es el modelo de ecuaciones (src/model.js), contrastado con el
 * oráculo Python. Ver «PUNTO DE CONEXIÓN DEL MOTOR» más abajo.
 */
import {Model, bits} from './model.js';

/* ───────────────────────── PUNTO DE CONEXIÓN DEL MOTOR (.circ) ─────────────────────────
 * Para usar el motor real (src/circ/index.js, ver docs/SPEC-v2.md):
 *   1. Descomentar las dos importaciones siguientes.
 *   2. Cambiar BACKEND a 'circ'.
 * build.mjs ya registra el loader esbuild `.circ: 'text'` (el XML queda embebido en el
 * bundle: sin fetch, compatible con file:// y CSP connect-src 'none').
 * Nada más en la app depende de qué respaldo esté activo: la vista Circuito usa
 * `logic.engine` (project, sim, api) y muestra un estado vacío honesto si es null.
 */
import * as circ from './circ/index.js';
import circText from '../circ/Control_Aforo_Estacionamiento.circ';
// Conectado: la fuente lógica de toda la app es la simulación del .circ real.
// Si el motor fallara al construirse, se usa el modelo y la interfaz lo declara («modelo JS»).
const BACKEND = 'circ'; // 'model' | 'circ'

function circBackend() {
  const api = circ, project = api.parseProject(circText), sim = new api.Simulation(project, 'main');
  return {
    kind: 'circ',
    source: 'Control_Aforo_Estacionamiento.circ',
    engine: {api, project, sim},
    set: (label, v) => sim.set(label, v),
    propagate: () => sim.propagate(),
    get: label => sim.get(label),
    read: (path, label) => sim.read(path, label),
    segments: () => sim.segments(),
    onChange: fn => sim.onChange(fn),
  };
}
/* ─────────────────────────────────────────────────────────────────────────────────────── */

const INPUT_PIN = {ENTRADA: 'E', SALIDA: 'S', CLK: 'CLK', RESET: 'RESET'};

/** Respaldo temporal: el modelo de ecuaciones con la misma interfaz que Simulation. */
function modelBackend() {
  const m = new Model(), pending = {}, listeners = new Set();
  const outputs = () => {
    const s = m.signals(), [Q3, Q2, Q1, Q0] = bits(m.q);
    return {Q3, Q2, Q1, Q0, LE: m.LE, LS: m.LS, LLENO: s.LLENO, VACIO: s.VACIO, CONFLICTO: m.CONF, RECHAZO: m.RECH,
      ENTRADA: m.E, SALIDA: m.S, CLK: m.CLK, RESET: m.RESET, s};
  };
  // Señales internas etiquetadas en el .circ, servidas por el modelo equivalente.
  const internal = (circuit, label) => {
    const o = outputs(), s = o.s;
    if (['UP', 'DN', 'INV'].includes(label)) return s[label];
    if (/^[JK][0-3]$/.test(label)) return s.jk[label];
    if (label === 'CONF') return m.CONF;
    if (label === 'RECH') return m.RECH;
    if (label in o && label !== 's') return o[label];
    return 'x';
  };
  return {
    kind: 'model',
    source: 'modelo de ecuaciones (src/model.js)',
    engine: null,
    set(label, v) {
      if (!(label in INPUT_PIN)) throw Error(`Entrada desconocida: ${label}`);
      if (v !== 0 && v !== 1) throw Error(`Valor inválido para ${label}`);
      pending[INPUT_PIN[label]] = v;
    },
    propagate() {
      const patch = {...pending};
      for (const k of Object.keys(pending)) delete pending[k];
      if (Object.keys(patch).length) m.pins(patch);
      for (const fn of listeners) fn();
    },
    get: label => { const o = outputs(); return label in o && label !== 's' ? o[label] : 'x'; },
    read: (path, label) => internal(path.at(-1), label),
    segments() {
      const on = m.signals().segments;
      return Object.fromEntries([...'abcdefg'].map(k => [k, on.includes(k) ? 1 : 0]));
    },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}

/** Ubicación de las señales internas en la jerarquía del .circ (instancias sin etiqueta → nombre del circuito). */
export const PROBES = {
  UP: [['control'], 'UP'],
  DN: [['control'], 'DN'],
  ...Object.fromEntries([3, 2, 1, 0].flatMap(i => [[`J${i}`, [['contador_JK'], `J${i}`]], [`K${i}`, [['contador_JK'], `K${i}`]]])),
};

export const TOP_INPUTS = ['ENTRADA', 'SALIDA', 'CLK', 'RESET'];
export const TOP_OUTPUTS = ['Q3', 'Q2', 'Q1', 'Q0', 'LE', 'LS', 'LLENO', 'VACIO', 'CONFLICTO', 'RECHAZO'];

const bit = v => (v === 1 || v === 0 ? v : v === true ? 1 : v === false ? 0 : v);

export function createLogic() {
  let backend;
  try { backend = BACKEND === 'circ' ? circBackend() : modelBackend(); }
  catch (e) { console.error('Motor .circ no disponible; se usa el modelo de ecuaciones.', e); backend = modelBackend(); }
  const listeners = new Set();
  let step = 0, last = null;

  function snapshot() {
    const s = {};
    for (const k of [...TOP_INPUTS, ...TOP_OUTPUTS]) s[k] = bit(backend.get(k));
    for (const [k, [path, label]] of Object.entries(PROBES)) { try { s[k] = bit(backend.read(path, label)); } catch { s[k] = 'x'; } }
    const qb = [s.Q3, s.Q2, s.Q1, s.Q0];
    s.q = qb.every(v => v === 0 || v === 1) ? qb.reduce((n, v) => n * 2 + v, 0) : null;
    const seg = backend.segments() || {};
    s.segments = [...'abcdefg'].filter(k => bit(seg[k]) === 1).join('');
    s.step = step;
    return s;
  }
  backend.onChange(() => {
    step++;
    last = snapshot();
    for (const fn of listeners) fn(last);
  });

  const api = {
    /** 'model' (temporal) o 'circ' (motor real). */
    kind: backend.kind,
    source: backend.source,
    /** {api, project, sim} cuando el motor del .circ está conectado; si no, null. */
    engine: backend.engine,
    set: (label, v) => backend.set(label, v),
    propagate: () => backend.propagate(),
    get: label => bit(backend.get(label)),
    read: (path, label) => bit(backend.read(path, label)),
    segments: () => backend.segments(),
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    snapshot: () => last ?? snapshot(),
    q: () => (last ?? snapshot()).q,
    /** Pulso de botón: sube y baja la entrada (lo que hace un pulsador real). */
    pulse(E, S) {
      api.set('ENTRADA', E ? 1 : 0); api.set('SALIDA', S ? 1 : 0); api.propagate();
      api.set('ENTRADA', 0); api.set('SALIDA', 0); api.propagate();
    },
    rise() { api.set('CLK', 1); api.propagate(); },
    fall() { api.set('CLK', 0); api.propagate(); },
    /** Ciclo completo de reloj: 0 → 1 (flanco de subida) → 0. */
    cycle() { if (api.get('CLK') === 1) api.fall(); api.rise(); api.fall(); },
    /** RESET asíncrono: pulso 1 → 0. */
    reset() { api.set('RESET', 1); api.propagate(); api.set('RESET', 0); api.propagate(); },
  };
  last = snapshot();
  // Encendido conocido: un pulso de RESET inicial. En el .circ los latch SR de NOR arrancan
  // indefinidos ('E') hasta que BORRA los fija; con el modelo es inocuo (ya parte de 0).
  api.reset();
  return api;
}
