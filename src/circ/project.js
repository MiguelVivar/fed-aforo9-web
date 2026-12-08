// Modelo del proyecto Logisim (.circ) y geometría de puertos/cuerpos.
// Offsets tomados del código fuente de Logisim-evolution (AbstractGate, NotGate,
// AbstractFlipFlop.updatePorts, SplitterParameters, SevenSegment, HexDigit, Led,
// BcdToSevenSegmentDisplay, Tunnel, Pin) y validados contra generador/netlist.py.
import {parseXml} from './xml.js';

const GATE_OPS = {
  'AND Gate': 'AND', 'OR Gate': 'OR', 'NAND Gate': 'NAND', 'NOR Gate': 'NOR',
  'XOR Gate': 'XOR', 'XNOR Gate': 'XNOR', 'NOT Gate': 'NOT', 'Buffer': 'BUF',
};

export const key = (x, y) => x + ',' + y;
const parseLoc = s => {
  const m = /\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/.exec(s || '');
  if (!m) throw new Error('loc inválida: ' + s);
  return [Number(m[1]), Number(m[2])];
};

/** Rota un offset definido "mirando al este" hacia la orientación dada. */
export function rot(facing, dx, dy) {
  switch (facing) {
    case 'west': return [-dx, -dy];
    case 'north': return [dy, -dx];
    case 'south': return [-dy, dx];
    default: return [dx, dy];
  }
}

function kindOf(name, lib, circuits) {
  if (lib == null && circuits.has(name)) return 'sub';
  if (GATE_OPS[name]) return 'gate';
  switch (name) {
    case 'Pin': return 'pin';
    case 'Tunnel': return 'tunnel';
    case 'Splitter': return 'splitter';
    case 'J-K Flip-Flop': return 'jk';
    case 'LED': return 'led';
    case '7-Segment Display': return 'seg7';
    case 'Hex Digit Display': return 'hex';
    case 'BCD_to_7_Segment_decoder': return 'bcd7';
    case 'Text': return 'text';
    default: return 'unknown';
  }
}

/** parseProject(xmlText) → {circuits: Map, main, order, libs} */
export function parseProject(xmlText) {
  const doc = parseXml(xmlText);
  if (doc.tag !== 'project') throw new Error('No es un proyecto Logisim (<project>)');
  const libs = {};
  let main = null;
  const raw = [];
  for (const el of doc.children) {
    if (el.tag === 'lib') libs[el.attrs.name] = el.attrs.desc;
    else if (el.tag === 'main') main = el.attrs.name;
    else if (el.tag === 'circuit') raw.push(el);
  }
  const circuits = new Map();
  for (const el of raw) circuits.set(el.attrs.name, {name: el.attrs.name, el});
  const order = [];
  for (const el of raw) {
    const c = circuits.get(el.attrs.name);
    c.attrs = {};
    c.comps = [];
    c.wires = [];
    c.appear = null;
    for (const ch of el.children) {
      if (ch.tag === 'a') c.attrs[ch.attrs.name] = ch.attrs.val;
      else if (ch.tag === 'wire') {
        const a = parseLoc(ch.attrs.from), b = parseLoc(ch.attrs.to);
        c.wires.push({a, b, i: c.wires.length});
      } else if (ch.tag === 'comp') {
        const attrs = {};
        for (const a of ch.children) if (a.tag === 'a') attrs[a.attrs.name] = a.attrs.val ?? a.text;
        const lib = ch.attrs.lib ?? null;
        const name = ch.attrs.name;
        c.comps.push({i: c.comps.length, lib, libDesc: lib != null ? libs[lib] : null, name,
          kind: kindOf(name, lib, circuits), loc: parseLoc(ch.attrs.loc), attrs});
      } else if (ch.tag === 'appear') {
        c.appear = parseAppear(ch);
      }
    }
    delete c.el;
    order.push(c.name);
  }
  const project = {circuits, main: main || order[0], order, libs};
  for (const c of circuits.values()) for (const comp of c.comps) {
    comp.ports = portsOf(comp, project);
    comp.bounds = boundsOf(comp, project);
  }
  return project;
}

function parseAppear(el) {
  const ap = {shapes: [], ports: [], anchor: null};
  for (const ch of el.children) {
    if (ch.tag === 'circ-anchor') ap.anchor = {x: +ch.attrs.x, y: +ch.attrs.y, facing: ch.attrs.facing || 'east'};
    else if (ch.tag === 'circ-port') {
      const [px, py] = ch.attrs.pin.split(',').map(Number);
      ap.ports.push({dir: ch.attrs.dir, pin: [px, py], x: +ch.attrs.x, y: +ch.attrs.y});
    } else ap.shapes.push({tag: ch.tag, attrs: {...ch.attrs}, text: ch.text});
  }
  if (!ap.anchor) ap.anchor = {x: 0, y: 0, facing: 'east'};
  return ap;
}

const gateSize = c => Number(c.attrs.size || (c.name === 'NOT Gate' || c.name === 'Buffer' ? 30 : 50));
const negOut = op => op === 'NAND' || op === 'NOR' || op === 'XNOR';

export function gateGeom(c) {
  const op = GATE_OPS[c.name];
  const size = gateSize(c);
  if (op === 'NOT' || op === 'BUF') return {op, size, width: size, inputs: [[-size, 0]]};
  const n = Number(c.attrs.inputs || 2);
  const width = size + (negOut(op) ? 10 : 0) + (op === 'XOR' || op === 'XNOR' ? 10 : 0);
  const sp = size === 30 ? 10 : size === 70 ? 30 : 20;
  const inputs = [];
  if (n === 2) inputs.push([-width, -sp], [-width, sp]);
  else for (let i = 0; i < n; i++) inputs.push([-width, n === 1 ? 0 : -sp + i * Math.round(2 * sp / (n - 1))]);
  return {op, size, width, inputs};
}

export function splitterGeom(c) {
  const facing = c.attrs.facing || 'east';
  const fanout = Number(c.attrs.fanout || 2);
  const incoming = Number(c.attrs.incoming || fanout);
  const appear = c.attrs.appear || 'left';
  const gap = Number(c.attrs.spacing || 1) * 10;
  const justify = appear === 'center' || appear === 'legacy' ? 0 : appear === 'right' ? 1 : -1;
  const width = 20, offs = 6;
  let g;
  if (facing === 'north' || facing === 'south') {
    const m = facing === 'north' ? 1 : -1;
    g = {dxEnd0: justify === 0 ? gap * (((fanout + 1) / 2 | 0) - 1) : m * justify < 0 ? -10 : 10 + gap * (fanout - 1),
      dyEnd0: -m * width, ddx: -gap, ddy: 0, dxSpine0: m * justify * (10 + gap * (fanout - 1) - 1), dySpine0: -m * offs,
      dxSpine1: m * justify * offs, dySpine1: -m * offs, dxEndSpine: 0, dyEndSpine: m * (width - offs)};
  } else {
    const m = facing === 'west' ? -1 : 1;
    g = {dxEnd0: m * width, dyEnd0: justify === 0 ? -gap * (fanout / 2 | 0) : m * justify > 0 ? 10 : -(10 + gap * (fanout - 1)),
      ddx: 0, ddy: gap, dxSpine0: m * offs, dySpine0: m * justify * (10 + gap * (fanout - 1) - 1),
      dxSpine1: m * offs, dySpine1: m * justify * offs, dxEndSpine: -m * (width - offs), dyEndSpine: 0};
  }
  // bitK → extremo (1..fanout); por defecto reparto uniforme como Logisim
  const bitEnd = [];
  for (let b = 0; b < incoming; b++) {
    const a = c.attrs['bit' + b];
    if (a != null) bitEnd.push(a === 'none' ? -1 : Number(a));
    else bitEnd.push(incoming === fanout ? b : Math.min(fanout - 1, Math.floor(b * fanout / incoming)));
  }
  return {facing, fanout, incoming, gap, ...g, bitEnd};
}

/** Puertos de un componente en coordenadas del circuito: [{name,x,y,width,dir}] */
export function portsOf(c, project) {
  const [x, y] = c.loc;
  const facing = c.attrs.facing || null;
  const P = (name, dx, dy, dir, width = 1) => ({name, x: x + dx, y: y + dy, dir, width});
  switch (c.kind) {
    case 'pin': {
      const out = c.attrs.type === 'output' || c.attrs.output === 'true';
      return [P('pin', 0, 0, out ? 'in' : 'out', Number(c.attrs.width || 1))];
    }
    case 'tunnel': return [P('t', 0, 0, 'io', Number(c.attrs.width || 1))];
    case 'gate': {
      const g = gateGeom(c);
      const f = facing || 'east';
      const ps = [P('out', 0, 0, 'out')];
      g.inputs.forEach(([dx, dy], i) => { const [rx, ry] = rot(f, dx, dy); ps.push(P('in' + i, rx, ry, 'in')); });
      return ps;
    }
    case 'jk': {
      if ((c.attrs.appearance || 'logisim_evolution') === 'classic') {
        return [P('J', -40, 0, 'in'), P('K', -40, 20, 'in'), P('CLK', -40, 10, 'in'), P('Q', 0, 0, 'out'),
          P('nQ', 0, 20, 'out'), P('R', -10, 30, 'in'), P('S', -30, 30, 'in')];
      }
      return [P('J', -10, 10, 'in'), P('K', -10, 30, 'in'), P('CLK', -10, 50, 'in'), P('Q', 50, 10, 'out'),
        P('nQ', 50, 50, 'out'), P('R', 20, 60, 'in'), P('S', 20, 0, 'in')];
    }
    case 'splitter': {
      const g = splitterGeom(c);
      const ps = [P('bus', 0, 0, 'io', g.incoming)];
      for (let i = 0; i < g.fanout; i++) {
        const w = g.bitEnd.filter(e => e === i).length;
        ps.push(P('e' + i, g.dxEnd0 + i * g.ddx, g.dyEnd0 + i * g.ddy, 'io', w));
      }
      return ps;
    }
    case 'led': return [P('in', 0, 0, 'in')];
    case 'seg7': {
      const ps = [P('a', 20, 0, 'in'), P('b', 30, 0, 'in'), P('c', 20, 60, 'in'), P('d', 10, 60, 'in'),
        P('e', 0, 60, 'in'), P('f', 10, 0, 'in'), P('g', 0, 0, 'in')];
      if (c.attrs.decimalPoint !== 'false') ps.push(P('dp', 30, 60, 'in'));
      return ps;
    }
    case 'hex': {
      const ps = [P('hex', 0, 0, 'in', 4)];
      if (c.attrs.decimalPoint !== 'false') ps.push(P('dp', 20, 0, 'in'));
      return ps;
    }
    case 'bcd7': return [P('a', 20, 0, 'out'), P('b', 30, 0, 'out'), P('c', 20, 60, 'out'), P('d', 10, 60, 'out'),
      P('e', 0, 60, 'out'), P('f', 10, 0, 'out'), P('g', 0, 0, 'out'), P('BCD', 10, 80, 'in', 4)];
    case 'sub': {
      const sub = project.circuits.get(c.name);
      const ap = sub.appear;
      if (!ap) return defaultSubPorts(c, sub);
      return ap.ports.map(p => {
        const pin = sub.comps.find(k => k.kind === 'pin' && k.loc[0] === p.pin[0] && k.loc[1] === p.pin[1]);
        return {name: pin ? (pin.attrs.label || '') : '', pin: p.pin, x: x + p.x - ap.anchor.x, y: y + p.y - ap.anchor.y,
          dir: p.dir === 'in' ? 'in' : 'out', width: pin ? Number(pin.attrs.width || 1) : 1};
      });
    }
    default: return [];
  }
}

// Apariencia por defecto (no usada por este proyecto): entradas a la izquierda, salidas a la derecha.
function defaultSubPorts(c, sub) {
  const [x, y] = c.loc;
  const pins = sub.comps.filter(k => k.kind === 'pin');
  const ins = pins.filter(p => p.attrs.type !== 'output').sort((a, b) => a.loc[1] - b.loc[1]);
  const outs = pins.filter(p => p.attrs.type === 'output').sort((a, b) => a.loc[1] - b.loc[1]);
  const w = 60;
  return [...ins.map((p, i) => ({name: p.attrs.label || '', pin: p.loc, x, y: y + i * 20, dir: 'in', width: 1})),
    ...outs.map((p, i) => ({name: p.attrs.label || '', pin: p.loc, x: x + w, y: y + i * 20, dir: 'out', width: 1}))];
}

/** Caja aproximada del cuerpo (para fit/hover). */
export function boundsOf(c, project) {
  const [x, y] = c.loc;
  const R = (x0, y0, w, h) => ({x: x0, y: y0, w, h});
  const f = c.attrs.facing;
  const rotBox = (f0, dx, dy, w, h) => {
    const p1 = rot(f0, dx, dy), p2 = rot(f0, dx + w, dy + h);
    return R(x + Math.min(p1[0], p2[0]), y + Math.min(p1[1], p2[1]), Math.abs(p2[0] - p1[0]), Math.abs(p2[1] - p1[1]));
  };
  switch (c.kind) {
    case 'pin': return rotBox(f || 'east', -20, -10, 20, 20);
    case 'tunnel': {
      const w = textWidth(c.attrs.label || '', 16, true) + 14;
      return rotBox(f || 'west', -w, -14, w, 28);
    }
    case 'gate': { const g = gateGeom(c); return rotBox(f || 'east', -g.width, -g.size / 2, g.width, g.size); }
    case 'jk': return R(x - 10, y, 60, 60);
    case 'led': return rotBox(f || 'west', -20, -10, 20, 20);
    case 'seg7': return R(x - 5, y, 40, 60);
    case 'hex': return R(x - 15, y - 60, 40, 60);
    case 'bcd7': return R(x - 10, y - 20, 50, 100);
    case 'splitter': {
      const ps = c.ports || portsOf(c, project);
      const xs = ps.map(p => p.x), ys = ps.map(p => p.y);
      return R(Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs) || 1, Math.max(...ys) - Math.min(...ys) || 1);
    }
    case 'text': {
      const fnt = parseFont(c.attrs.font);
      const w = textWidth(c.attrs.text || '', fnt.size, fnt.bold);
      const ha = c.attrs.halign || 'center';
      const x0 = ha === 'left' ? x : ha === 'right' ? x - w : x - w / 2;
      return R(x0, y - fnt.size, w, fnt.size + 4);
    }
    case 'sub': {
      const sub = project.circuits.get(c.name);
      const ap = sub.appear;
      if (!ap) return R(x, y - 10, 60, Math.max(40, 20 * (c.ports || []).length / 2 + 20));
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const s of ap.shapes) {
        if (s.tag === 'rect') {
          x0 = Math.min(x0, +s.attrs.x); y0 = Math.min(y0, +s.attrs.y);
          x1 = Math.max(x1, +s.attrs.x + +s.attrs.width); y1 = Math.max(y1, +s.attrs.y + +s.attrs.height);
        }
      }
      for (const p of ap.ports) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
      return R(x + x0 - ap.anchor.x, y + y0 - ap.anchor.y, x1 - x0, y1 - y0);
    }
    default: return R(x - 5, y - 5, 10, 10);
  }
}

/** Fuente Logisim "SansSerif bold 16" → {family,size,bold,italic}. Por defecto bold 16 (Logisim-evolution 5). */
export function parseFont(s) {
  if (!s) return {family: 'SansSerif', size: 16, bold: true, italic: false};
  const parts = s.trim().split(/\s+/);
  const size = Number(parts.pop()) || 12;
  const style = (parts.pop() || 'plain').toLowerCase();
  return {family: parts.join(' ') || 'SansSerif', size, bold: style.includes('bold'), italic: style.includes('italic')};
}

// Anchura aproximada de texto sans-serif (sólo para cajas/fit; el renderizador mide en el navegador).
export function textWidth(t, size = 12, bold = false) {
  let w = 0;
  for (const ch of t) {
    if ('il.,:;|!\'`'.includes(ch)) w += 0.28;
    else if ('fjrtI()[]'.includes(ch)) w += 0.36;
    else if ('mwMW'.includes(ch)) w += 0.86;
    else if (ch === ' ') w += 0.28;
    else if (ch >= 'A' && ch <= 'Z') w += 0.68;
    else if (ch >= '0' && ch <= '9') w += 0.56;
    else w += 0.55;
  }
  return Math.round(w * size * (bold ? 1.07 : 1));
}

export const GATE_OP = GATE_OPS;
