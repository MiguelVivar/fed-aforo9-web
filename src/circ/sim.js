// Simulación del .circ: aplanado jerárquico + propagación iterativa con retardo unitario.
// Valores: 0, 1, X (desconocido/flotante, azul en Logisim) y E (error, rojo).
// Semántica tomada de Logisim-evolution: Value.and/or/not (desconocido → error),
// AbstractFlipFlop (R y S asíncronos, flanco de subida desde FALSE), Pin de entrada = 0 al reiniciar.
import {analyze} from './analyze.js';
import {key, gateGeom, splitterGeom} from './project.js';

export const V0 = 0, V1 = 1, VX = 2, VE = 3;
const OUT = [0, 1, 'x', 'E'];
export const toPublic = v => OUT[v];
const toInternal = v => {
  if (v === 1 || v === true || v === '1') return V1;
  if (v === 0 || v === false || v === '0') return V0;
  if (v === 'E' || v === 'e') return VE;
  return VX;
};

const T_GATE = 0, T_JK = 1, T_BCD = 2;
const BCD_SEG = [0b0111111, 0b0000110, 0b1011011, 0b1001111, 0b1100110, 0b1101101, 0b1111101, 0b0000111, 0b1111111, 0b1101111];

/** Nombres de instancia de los subcircuitos hijos de un circuito: [{comp, id, aliases}] */
export function childInstances(project, circ) {
  const subs = circ.comps.filter(c => c.kind === 'sub');
  const base = subs.map(c => (c.attrs.label || '').trim() || c.name);
  const count = new Map();
  for (const b of base) count.set(b, (count.get(b) || 0) + 1);
  const seen = new Map(), seenName = new Map();
  return subs.map((c, i) => {
    const b = base[i];
    const k = (seen.get(b) || 0) + 1; seen.set(b, k);
    const kn = (seenName.get(c.name) || 0) + 1; seenName.set(c.name, kn);
    const id = count.get(b) > 1 ? `${b}#${k}` : b;
    const aliases = new Set([id, `${c.name}#${kn}`]);
    if ((c.attrs.label || '').trim()) aliases.add(c.attrs.label.trim());
    if (subs.filter(s => s.name === c.name).length === 1) aliases.add(c.name);
    return {comp: c, id, aliases: [...aliases]};
  });
}

/** Árbol de instancias para el panel: {id, circuit, label, path, aliases, children} */
export function listInstances(project, rootName = project.main) {
  const walk = (name, path, id, label, aliases) => {
    const circ = project.circuits.get(name);
    return {id, circuit: name, label, path, aliases,
      children: childInstances(project, circ).map(ch => walk(ch.comp.name, [...path, ch.id], ch.id,
        ch.comp.attrs.label || '', ch.aliases))};
  };
  return walk(rootName, [], rootName, '', [rootName]);
}

const normPath = p => (Array.isArray(p) ? p : String(p || '').split('/').filter(Boolean));

export class Simulation {
  constructor(project, rootName = project.main, opts = {}) {
    if (!project.circuits.has(rootName)) throw new Error('Circuito inexistente: ' + rootName);
    this.project = project;
    this.rootName = rootName;
    this.maxSteps = opts.maxSteps || 1000;
    this._listeners = new Set();
    this._build();
    this.reset();
  }

  // ------------------------------------------------------------------ aplanado
  _build() {
    const parent = [];
    const newNet = () => { parent.push(parent.length); return parent.length - 1; };
    const find = a => { while (parent[a] !== a) { parent[a] = parent[parent[a]]; a = parent[a]; } return a; };
    const union = (a, b) => { a = find(a); b = find(b); if (a !== b) parent[a] = b; };
    const comps = [];      // componentes evaluables
    const slots = [];      // fuentes: {net}
    const inputs = new Map(); // etiqueta → {slot, net}
    const newSlot = net => { slots.push({net}); return slots.length - 1; };
    const project = this.project;

    const build = (circName, path, ext) => {
      const circ = project.circuits.get(circName);
      const an = analyze(circ);
      const gnets = an.groupWidth.map(w => Array.from({length: w}, newNet));
      const inst = {path, circuit: circName, circ, groupNets: gnets, children: [], byId: new Map(),
        displays: [], pins: new Map()};
      for (const c of circ.comps) {
        const pg = an.compPortGroups[c.i];
        const nets = i => gnets[pg[i]];
        switch (c.kind) {
          case 'pin': {
            const lab = c.attrs.label || '';
            const isOut = c.attrs.type === 'output' || c.attrs.output === 'true';
            inst.pins.set(lab, {g: pg[0], out: isOut, comp: c});
            const e = ext && ext.get(key(...c.loc));
            if (e) nets(0).forEach((n, b) => e[b] !== undefined && union(n, e[b]));
            else if (!ext && !isOut) {
              const slot = newSlot(nets(0)[0]);
              inputs.set(lab, {slot, net: nets(0)[0], comp: c});
            }
            break;
          }
          case 'splitter': {
            const g = splitterGeom(c);
            const used = new Array(g.fanout).fill(0);
            g.bitEnd.forEach((e, b) => {
              if (e < 0) return;
              const bus = nets(0)[b], end = nets(e + 1)[used[e]++];
              if (bus !== undefined && end !== undefined) union(bus, end);
            });
            break;
          }
          case 'gate': {
            const geo = gateGeom(c);
            const conn = an.compPortConnected[c.i];
            const ins = [];
            for (let i = 1; i < c.ports.length; i++) if (conn[i]) ins.push(nets(i)[0]);
            comps.push({t: T_GATE, op: geo.op, ins, slot: newSlot(nets(0)[0]), name: path.join('/') + ':' + c.name + '@' + c.loc});
            break;
          }
          case 'jk': {
            const P = n => nets(c.ports.findIndex(p => p.name === n))[0];
            comps.push({t: T_JK, J: P('J'), K: P('K'), C: P('CLK'), R: P('R'), S: P('S'),
              slotQ: newSlot(P('Q')), slotN: newSlot(P('nQ')), q: V0, last: V0, label: c.attrs.label || '', path,
              falling: c.attrs.trigger === 'falling'});
            break;
          }
          case 'bcd7': {
            const outs = 'abcdefg'.split('').map(s => newSlot(nets(c.ports.findIndex(p => p.name === s))[0]));
            comps.push({t: T_BCD, ins: nets(7).slice(), outs});
            break;
          }
          case 'led': case 'seg7': case 'hex':
            inst.displays.push({comp: c, kind: c.kind});
            break;
          case 'sub': {
            const sub = project.circuits.get(c.name);
            const e = new Map();
            c.ports.forEach((p, i) => { if (p.pin) e.set(key(...p.pin), nets(i)); });
            const ch = childInstances(project, circ).find(x => x.comp === c);
            const child = build(c.name, [...path, ch.id], e);
            child.comp = c; child.id = ch.id; child.aliases = ch.aliases;
            inst.children.push(child);
            for (const a of ch.aliases) inst.byId.set(a, child);
            void sub;
            break;
          }
          default: break;
        }
      }
      return inst;
    };
    this.rootInst = build(this.rootName, [], null);

    // compactar redes
    const map = new Int32Array(parent.length).fill(-1);
    let n = 0;
    const m = a => { const r = find(a); if (map[r] < 0) map[r] = n++; return map[r]; };
    for (let i = 0; i < parent.length; i++) m(i);
    const mm = a => (a === undefined ? -1 : map[find(a)]);
    const fix = inst => { inst.groupNets = inst.groupNets.map(a => a.map(mm)); inst.children.forEach(fix); };
    fix(this.rootInst);
    for (const s of slots) s.net = mm(s.net);
    for (const c of comps) {
      if (c.t === T_GATE) c.ins = c.ins.map(mm);
      else if (c.t === T_JK) for (const k of ['J', 'K', 'C', 'R', 'S']) c[k] = mm(c[k]);
      else if (c.t === T_BCD) c.ins = c.ins.map(mm);
    }
    for (const v of inputs.values()) v.net = mm(v.net);
    this.nNets = n;
    this.comps = comps;
    this.slotNet = Int32Array.from(slots.map(s => s.net));
    this.inputs = inputs;
    // fuentes por red y lectores por red
    const drv = Array.from({length: n}, () => []);
    slots.forEach((s, i) => s.net >= 0 && drv[s.net].push(i));
    this.netDrivers = drv;
    const rd = Array.from({length: n}, () => []);
    comps.forEach((c, i) => {
      const ins = c.t === T_JK ? [c.J, c.K, c.C, c.R, c.S] : c.ins;
      for (const a of new Set(ins)) if (a >= 0) rd[a].push(i);
    });
    this.netReaders = rd;
    this.netVal = new Uint8Array(n);
    this.slotVal = new Uint8Array(slots.length);
    this._mark = new Uint8Array(comps.length);
    this._dirty = [];
  }

  // ------------------------------------------------------------------ estado
  reset() {
    this.netVal.fill(VX);
    this.slotVal.fill(VX);
    for (const c of this.comps) if (c.t === T_JK) { c.q = V0; c.last = V0; }
    for (const v of this.inputs.values()) this.slotVal[v.slot] = V0;
    for (let i = 0; i < this.nNets; i++) this.netVal[i] = this._combine(i);
    this._dirty = this.comps.map((_, i) => i);
    this._mark.fill(1);
    this.oscillating = false;
    this.propagate();
    return this;
  }

  _combine(net) {
    const d = this.netDrivers[net];
    let v = VX;
    for (let i = 0; i < d.length; i++) {
      const o = this.slotVal[d[i]];
      if (o === VX) continue;
      if (v === VX) v = o;
      else if (v !== o || o === VE) v = VE;
    }
    return v;
  }

  _markReaders(net) {
    const r = this.netReaders[net];
    for (let i = 0; i < r.length; i++) {
      const c = r[i];
      if (!this._mark[c]) { this._mark[c] = 1; this._dirty.push(c); }
    }
  }

  /** Fija un Pin de entrada del circuito raíz (0/1/'x'). No propaga: llamar propagate(). */
  set(label, value) {
    const inp = this.inputs.get(label);
    if (!inp) throw new Error(`"${label}" no es un pin de entrada de ${this.rootName}`);
    this.slotVal[inp.slot] = toInternal(value);
    const nv = this._combine(inp.net);
    if (nv !== this.netVal[inp.net]) { this.netVal[inp.net] = nv; this._markReaders(inp.net); }
    return this;
  }

  /** Propaga hasta estabilizar (retardo unitario por componente). Devuelve el número de pasos. */
  propagate() {
    const nv = this.netVal, sv = this.slotVal, sn = this.slotNet;
    let steps = 0;
    const ch = [];
    while (this._dirty.length) {
      if (++steps > this.maxSteps) {
        this.oscillating = true;
        for (const c of this._dirty) this._mark[c] = 0;
        this._dirty = [];
        break;
      }
      const list = this._dirty;
      this._dirty = [];
      ch.length = 0;
      for (let k = 0; k < list.length; k++) {
        const ci = list[k];
        this._mark[ci] = 0;
        const c = this.comps[ci];
        if (c.t === T_GATE) {
          const r = evalGate(c.op, c.ins, nv);
          if (sv[c.slot] !== r) ch.push(c.slot, r);
        } else if (c.t === T_JK) {
          const clk = c.C >= 0 ? nv[c.C] : VX;
          const trig = c.falling ? c.last === V1 && clk === V0 : c.last === V0 && clk === V1;
          c.last = clk;
          if (c.R >= 0 && nv[c.R] === V1) c.q = V0;
          else if (c.S >= 0 && nv[c.S] === V1) c.q = V1;
          else if (trig) {
            const J = c.J >= 0 ? nv[c.J] : VX, K = c.K >= 0 ? nv[c.K] : VX;
            if ((J === V0 || J === V1) && (K === V0 || K === V1)) {
              c.q = J === V0 ? (K === V0 ? c.q : V0) : (K === V0 ? V1 : (c.q === V1 ? V0 : V1));
            }
          }
          const n = c.q === V1 ? V0 : c.q === V0 ? V1 : VE;
          if (sv[c.slotQ] !== c.q) ch.push(c.slotQ, c.q);
          if (sv[c.slotN] !== n) ch.push(c.slotN, n);
        } else {
          let val = 0, ok = true;
          for (let b = 0; b < 4; b++) {
            const v = c.ins[b] >= 0 ? nv[c.ins[b]] : VX;
            if (v > 1) { ok = false; break; }
            val |= v << b;
          }
          for (let s = 0; s < 7; s++) {
            const r = ok && val < 10 ? ((BCD_SEG[val] >> s) & 1) : VX;
            if (sv[c.outs[s]] !== r) ch.push(c.outs[s], r);
          }
        }
      }
      for (let k = 0; k < ch.length; k += 2) sv[ch[k]] = ch[k + 1];
      for (let k = 0; k < ch.length; k += 2) {
        const net = sn[ch[k]];
        if (net < 0) continue;
        const v = this._combine(net);
        if (v !== nv[net]) { nv[net] = v; this._markReaders(net); }
      }
    }
    this.lastSteps = steps;
    for (const fn of this._listeners) {
      try { fn(this); } catch (e) { console.error(e); }
    }
    return steps;
  }

  onChange(fn) { this._listeners.add(fn); return () => this._listeners.delete(fn); }

  // ------------------------------------------------------------------ lectura
  instance(path = []) {
    let inst = this.rootInst;
    for (const seg of normPath(path)) {
      const nx = inst.byId.get(seg);
      if (!nx) throw new Error(`Instancia "${seg}" no existe en ${inst.circuit}`);
      inst = nx;
    }
    return inst;
  }

  /** Valor interno (0,1,2=x,3=E) de una red global. */
  netRaw(net) { return net < 0 ? VX : this.netVal[net]; }
  netValue(net) { return OUT[this.netRaw(net)]; }

  /** Valor de un grupo (red local) de una instancia: {width, raw, bits} raw combinado para colorear. */
  groupState(inst, g) {
    const nets = inst.groupNets[g];
    if (nets.length === 1) { const r = this.netRaw(nets[0]); return {width: 1, raw: r, bits: [r]}; }
    const bits = nets.map(n => this.netRaw(n));
    const raw = bits.some(b => b === VE) ? VE : bits.every(b => b === VX) ? VX : 0;
    return {width: nets.length, raw, bits, bus: true};
  }

  _groupPublic(inst, g) {
    const st = this.groupState(inst, g);
    if (st.width === 1) return OUT[st.raw];
    if (st.bits.every(b => b <= 1)) return st.bits.reduce((a, b, i) => a | (b << i), 0);
    return st.bits.some(b => b === VE) ? 'E' : 'x';
  }

  /** Lee un Pin o túnel etiquetado dentro de una instancia. Ancho 1 → 0|1|'x'|'E'; bus → entero o 'x'/'E'. */
  read(path, label) {
    const inst = this.instance(path);
    const pin = inst.pins.get(label);
    if (pin) return this._groupPublic(inst, pin.g);
    const an = analyze(inst.circ);
    const t = an.tunnels.get(label);
    if (t) return this._groupPublic(inst, an.compPortGroups[t[0].i][0]);
    throw new Error(`No hay pin ni túnel "${label}" en ${inst.circuit}`);
  }

  get(label) { return this.read([], label); }

  /** Entradas y salidas del circuito raíz: {inputs:{}, outputs:{}} */
  pins() {
    const res = {inputs: {}, outputs: {}};
    for (const [lab, p] of this.rootInst.pins) (p.out ? res.outputs : res.inputs)[lab] = this._groupPublic(this.rootInst, p.g);
    return res;
  }

  inputNames() { return [...this.inputs.keys()]; }
  outputNames() { return [...this.rootInst.pins].filter(([, p]) => p.out).map(([l]) => l); }

  /** Segmentos del primer display de 7 segmentos de la instancia (por defecto main): {a..g, dp}. */
  segments(path = []) {
    const inst = this.instance(path);
    const d = inst.displays.find(x => x.kind === 'seg7');
    if (!d) return null;
    const an = analyze(inst.circ);
    const res = {};
    d.comp.ports.forEach((p, i) => { res[p.name] = this._groupPublic(inst, an.compPortGroups[d.comp.i][i]); });
    return res;
  }

  /** Displays de la instancia (LED, 7 segmentos, hexadecimal) con su valor actual. */
  displays(path = []) {
    const inst = this.instance(path);
    const an = analyze(inst.circ);
    return inst.displays.map(d => {
      const vals = {};
      d.comp.ports.forEach((p, i) => { vals[p.name] = this._groupPublic(inst, an.compPortGroups[d.comp.i][i]); });
      return {kind: d.kind, label: d.comp.attrs.label || '', loc: d.comp.loc, color: d.comp.attrs.color || null, values: vals};
    });
  }

  /** Estado interno de los flip-flops J-K: [{path,label,q}] */
  flipFlops() {
    return this.comps.filter(c => c.t === T_JK).map(c => ({path: c.path, label: c.label, q: OUT[c.q]}));
  }
}

function evalGate(op, ins, nv) {
  switch (op) {
    case 'NOT': { const a = nv[ins[0]]; return a === V0 ? V1 : a === V1 ? V0 : VE; }
    case 'BUF': { const a = nv[ins[0]]; return a <= 1 ? a : VE; }
    case 'AND': case 'NAND': {
      let any0 = false, all1 = true;
      for (let i = 0; i < ins.length; i++) { const a = nv[ins[i]]; if (a === V0) any0 = true; else if (a !== V1) all1 = false; }
      const r = any0 ? V0 : all1 && ins.length ? V1 : VE;
      return op === 'AND' || r === VE ? r : 1 - r;
    }
    case 'OR': case 'NOR': {
      let any1 = false, all0 = true;
      for (let i = 0; i < ins.length; i++) { const a = nv[ins[i]]; if (a === V1) any1 = true; else if (a !== V0) all0 = false; }
      const r = any1 ? V1 : all0 && ins.length ? V0 : VE;
      return op === 'OR' || r === VE ? r : 1 - r;
    }
    case 'XOR': case 'XNOR': {
      let r = V0;
      for (let i = 0; i < ins.length; i++) { const a = nv[ins[i]]; if (a > 1) return VE; r ^= a; }
      return op === 'XOR' ? r : 1 - r;
    }
    default: return VE;
  }
}
