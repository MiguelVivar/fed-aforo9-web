// Renderizador SVG vivo de un circuito del .circ con la geometría del archivo.
// Formas según el código de Logisim-evolution (PainterShaped, NotGate, Pin, Tunnel,
// AbstractFlipFlop, SevenSegment, HexDigit, Led, SplitterPainter) y la apariencia <appear>
// propia de cada subcircuito. Colores de valor de AppPreferences (por defecto).
import {analyze} from './analyze.js';
import {gateGeom, splitterGeom, parseFont, textWidth} from './project.js';

const NS = 'http://www.w3.org/2000/svg';
export const COLORS = {one: '#00d200', zero: '#006400', unknown: '#2828ff', error: '#c00000', bus: '#000000', nil: '#808080'};
export const FONT = 'Arial, "Liberation Sans", Helvetica, sans-serif'; // SansSerif (Dialog) de Java en Windows
export function valueColor(raw, bus) {
  if (raw === 3) return COLORS.error;
  if (raw === 2) return COLORS.unknown;
  if (bus) return COLORS.bus;
  return raw === 1 ? COLORS.one : COLORS.zero;
}
const DEG = {east: 0, south: 90, west: 180, north: -90};
const SEG = [[3, 8, 19, 4], [23, 10, 4, 19], [23, 30, 4, 19], [3, 47, 19, 4], [-2, 30, 4, 19], [-2, 10, 4, 19], [3, 28, 19, 4]];
const HEX = [0x3f, 0x06, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 0x07, 0x7f, 0x6f, 0x77, 0x7c, 0x39, 0x5e, 0x79, 0x71];
const pub = r => (r === 0 ? '0' : r === 1 ? '1' : r === 3 ? 'E' : 'x');

function mk(tag, attrs, parent, text) {
  const e = parent.ownerDocument.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
  if (text !== undefined) e.textContent = text;
  parent.appendChild(e);
  return e;
}

/**
 * renderCircuit(svgEl, sim, instancePath, opts) → vista viva.
 * opts: {grid=true, live=true, interactive=true, onPoke, onEnter, onHover}
 */
export function renderCircuit(svg, sim, instancePath = [], opts = {}) {
  const inst = sim.instance(instancePath);
  const path = inst.path.slice();
  const circ = inst.circ;
  const an = analyze(circ);
  const doc = svg.ownerDocument;
  svg.replaceChildren();
  svg.setAttribute('class', ((svg.getAttribute('class') || '').replace(/\bcirc-view\b/g, '') + ' circ-view').trim());
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';
  const uid = 'cv' + Math.random().toString(36).slice(2, 8);
  const defs = mk('defs', {}, svg);
  const pat = mk('pattern', {id: uid + 'g', width: 10, height: 10, patternUnits: 'userSpaceOnUse'}, defs);
  mk('rect', {x: 0, y: 0, width: 1, height: 1, fill: '#c8c8c8'}, pat);
  const vp = mk('g', {class: 'circ-viewport'}, svg);
  const measureText = mk('text', {x: -1e5, y: -1e5, 'font-family': FONT, visibility: 'hidden'}, svg);
  const measure = (t, size, bold) => {
    measureText.setAttribute('font-size', size);
    measureText.setAttribute('font-weight', bold ? 'bold' : 'normal');
    measureText.textContent = t;
    let w = 0;
    try { w = measureText.getComputedTextLength(); } catch { w = 0; }
    return w > 0 ? w : textWidth(t, size, bold);
  };

  // ------------------------------------------------------------- límites
  let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
  const grow = (x0, y0, x1, y1) => { bx0 = Math.min(bx0, x0); by0 = Math.min(by0, y0); bx1 = Math.max(bx1, x1); by1 = Math.max(by1, y1); };
  for (const w of circ.wires) grow(Math.min(w.a[0], w.b[0]), Math.min(w.a[1], w.b[1]), Math.max(w.a[0], w.b[0]), Math.max(w.a[1], w.b[1]));
  for (const c of circ.comps) { const b = c.bounds; grow(b.x, b.y, b.x + b.w, b.y + b.h); }
  if (!Number.isFinite(bx0)) { bx0 = by0 = 0; bx1 = by1 = 100; }
  const gridRect = opts.grid === false ? null
    : mk('rect', {x: Math.floor(bx0 / 10) * 10 - 200, y: Math.floor(by0 / 10) * 10 - 200, width: bx1 - bx0 + 600, height: by1 - by0 + 600, fill: `url(#${uid}g)`, 'pointer-events': 'none'}, vp);
  void gridRect;

  const L = {
    text: mk('g', {class: 'circ-texts'}, vp),
    // Halo del camino activo: bajo cables y componentes; invisible (opacity 0) salvo con las clases de design.css.
    halo: mk('g', {class: 'circ-halos', 'pointer-events': 'none'}, vp),
    wires: mk('g', {class: 'circ-wires', 'stroke-linecap': 'square'}, vp),
    comps: mk('g', {class: 'circ-comps', 'font-family': FONT}, vp),
    dots: mk('g', {class: 'circ-dots', 'pointer-events': 'none'}, vp),
  };

  // registros vivos
  const byGroup = new Map(); // g → [{el, prop}]
  const live = [];           // funciones de actualización de componentes
  const hits = [];           // datos de hover/clic por índice
  const reg = (g, el, prop = 'stroke') => {
    if (g < 0) return;
    if (!byGroup.has(g)) byGroup.set(g, []);
    byGroup.get(g).push({el, prop});
  };
  const hit = (el, data) => { el.setAttribute('data-hit', hits.length); hits.push(data); return el; };
  const groupLabel = g => {
    for (const c of circ.comps) if ((c.kind === 'pin' || c.kind === 'tunnel') && an.compPortGroups[c.i][0] === g) return c.attrs.label || '';
    return '';
  };
  const isBus = g => g >= 0 && an.groupWidth[g] > 1;
  const haloByGroup = new Map(); // g → [línea de halo]
  const subHalos = [];           // [{el, id, nets}] instancias de subcircuito y redes de todo su subárbol

  // ------------------------------------------------------------- cables
  circ.wires.forEach((w, i) => {
    const g = an.wireGroup[i];
    const bus = isBus(g);
    if (g >= 0) {
      const hl = mk('line', {x1: w.a[0], y1: w.a[1], x2: w.b[0], y2: w.b[1], 'stroke-width': 14, class: 'circ-halo-line', opacity: 0}, L.halo);
      if (!haloByGroup.has(g)) haloByGroup.set(g, []);
      haloByGroup.get(g).push(hl);
    }
    const ln = mk('line', {x1: w.a[0], y1: w.a[1], x2: w.b[0], y2: w.b[1], 'stroke-width': bus ? 4 : 3, stroke: COLORS.nil}, L.wires);
    reg(g, ln);
    const h = mk('line', {x1: w.a[0], y1: w.a[1], x2: w.b[0], y2: w.b[1], 'stroke-width': 10, stroke: 'transparent', 'pointer-events': 'stroke'}, L.wires);
    hit(h, {kind: 'wire', g});
  });
  for (const d of an.dots) {
    const bus = isBus(d.g);
    reg(d.g, mk('circle', {cx: d.x, cy: d.y, r: bus ? 6 : 5, fill: COLORS.nil}, L.dots), 'fill');
  }

  // ------------------------------------------------------------- componentes
  const stub = (parent, g, x1, y1, x2, y2, w = 3) => {
    const e = mk('line', {x1, y1, x2, y2, 'stroke-width': w, stroke: COLORS.nil}, parent);
    reg(g, e);
    return e;
  };
  const labelAt = (c, defLoc, font) => {
    const lab = c.attrs.label;
    if (!lab) return;
    const f = font || parseFont(c.attrs.labelfont);
    const loc = c.attrs.labelloc || defLoc;
    const b = c.bounds;
    let x, y, anchor = 'middle', base = 'central';
    if (loc === 'west') { x = b.x - 3; y = b.y + b.h / 2; anchor = 'end'; }
    else if (loc === 'east') { x = b.x + b.w + 2; y = b.y + b.h / 2; anchor = 'start'; }
    else if (loc === 'south') { x = b.x + b.w / 2; y = b.y + b.h + 2; base = 'hanging'; }
    else if (loc === 'center') { x = b.x + b.w / 2; y = b.y + b.h / 2; }
    else { x = b.x + b.w / 2; y = b.y - 3; base = 'auto'; }
    mk('text', {x, y, 'font-size': f.size, 'font-weight': f.bold ? 'bold' : 'normal', 'text-anchor': anchor,
      'dominant-baseline': base, fill: '#000'}, L.comps, lab);
    const tw = textWidth(lab, f.size, f.bold);
    const lx = anchor === 'end' ? x - tw : anchor === 'middle' ? x - tw / 2 : x;
    grow(lx, y - f.size, lx + tw, y + f.size);
  };

  for (const c of circ.comps) {
    const pg = an.compPortGroups[c.i];
    const [x, y] = c.loc;
    const facing = c.attrs.facing;
    switch (c.kind) {
      case 'gate': {
        const geo = gateGeom(c);
        const f = facing || 'east';
        const grp = mk('g', {transform: `translate(${x},${y}) rotate(${DEG[f] || 0})`, class: 'circ-gate'}, L.comps);
        const w = geo.width, h = geo.size / 2, op = geo.op;
        const neg = op === 'NAND' || op === 'NOR' || op === 'XNOR' || op === 'NOT';
        const tip = neg ? -10 : 0;
        const st = {fill: 'transparent', stroke: '#000', 'stroke-width': 2, 'stroke-linejoin': 'round'};
        if (op === 'NOT' || op === 'BUF') {
          mk('path', {d: `M${tip},0 L${-geo.size + 1},-7 V7 Z`, ...st}, grp);
          stub(grp, pg[1], -geo.size, 0, -geo.size + 1, 0, 2);
        } else if (op === 'AND' || op === 'NAND') {
          const bw = geo.size, r = h;
          mk('path', {d: `M${tip - bw},${-h} H${tip - r} A${r},${h} 0 0,1 ${tip - r},${h} H${tip - bw} Z`, ...st}, grp);
        } else {
          const back = tip - geo.size, k = geo.size / 50;
          const xor = op === 'XOR' || op === 'XNOR';
          const bb = xor ? back : back;
          mk('path', {d: `M${tip},0 Q${tip - 20 * k},${-h} ${bb},${-h} Q${bb + 13 * k},0 ${bb},${h} Q${tip - 20 * k},${h} ${tip},0 Z`, ...st}, grp);
          if (xor) mk('path', {d: `M${bb - 10},${-h} Q${bb + 3 * k},0 ${bb - 10},${h}`, ...st}, grp);
          geo.inputs.forEach(([ix, iy], i) => {
            const t = (iy / h + 1) / 2;
            const cx = bb + 2 * t * (1 - t) * 13 * k;
            if (cx - ix > 0.5) stub(grp, pg[i + 1], ix, iy, cx, iy, 3);
          });
        }
        if (neg) mk('circle', {cx: -5, cy: 0, r: 4.5, ...st}, grp);
        const body = mk('rect', {x: -w, y: -h, width: w, height: 2 * h, fill: 'transparent', stroke: 'none'}, grp);
        hit(body, {kind: 'gate', op, comp: c, g: pg[0]});
        break;
      }
      case 'pin': {
        const out = c.attrs.type === 'output' || c.attrs.output === 'true';
        const b = c.bounds;
        const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
        const shape = mk('g', {class: 'circ-pin'}, L.comps);
        const bus = Number(c.attrs.width || 1) > 1;
        if (out) {
          if (bus) mk('rect', {x: b.x + 1, y: b.y + 1, width: 18, height: 18, rx: 3, fill: '#fff', stroke: '#000', 'stroke-width': 2}, shape);
          else mk('circle', {cx, cy, r: 9, fill: '#fff', stroke: '#000', 'stroke-width': 2}, shape);
        } else {
          mk('rect', {x: b.x + 1, y: b.y + 1, width: 18, height: 18, fill: '#fff', stroke: '#000', 'stroke-width': 2}, shape);
        }
        const dot = out ? null : mk('ellipse', {cx, cy, rx: 5.5, ry: 6.5, fill: COLORS.nil}, shape);
        const txt = mk('text', {x: cx, y: cy + 0.5, 'font-size': 12, 'font-weight': 'bold', 'text-anchor': 'middle',
          'dominant-baseline': 'central', fill: out ? '#000' : '#fff'}, shape, '');
        const g = pg[0];
        live.push(() => {
          const s = sim.groupState(inst, g);
          const v = s.width > 1 ? (s.bits.every(q => q <= 1) ? s.bits.reduce((a, q, i) => a | (q << i), 0).toString(16) : pub(s.raw)) : pub(s.raw);
          if (txt.textContent !== v) txt.textContent = v;
          if (dot) dot.setAttribute('fill', valueColor(s.raw, s.bus));
        });
        const interactive = !out && path.length === 0 && sim.inputs.has(c.attrs.label || '');
        if (interactive) shape.style.cursor = 'pointer';
        hit(shape, {kind: 'pin', comp: c, g, out, poke: interactive});
        labelAt(c, out ? 'east' : 'west');
        break;
      }
      case 'tunnel': {
        const lab = c.attrs.label || '';
        const f = parseFont(c.attrs.labelfont);
        const tw = Math.max(8, measure(lab, f.size, f.bold) + 6);
        const fc = facing || 'west';
        let d, tx, ty = y;
        if (fc === 'west') { d = `M${x},${y} L${x + 4},${y - 10} V${y - 14} H${x + 4 + tw} V${y + 14} H${x + 4} V${y + 10} Z`; tx = x + 4 + tw / 2; }
        else if (fc === 'east') { d = `M${x},${y} L${x - 4},${y - 10} V${y - 14} H${x - 4 - tw} V${y + 14} H${x - 4} V${y + 10} Z`; tx = x - 4 - tw / 2; }
        else if (fc === 'north') { d = `M${x},${y} L${x - 10},${y + 4} H${x - tw / 2 - 4} V${y + 32} H${x + tw / 2 + 4} V${y + 4} H${x + 10} Z`; tx = x; ty = y + 18; }
        else { d = `M${x},${y} L${x - 10},${y - 4} H${x - tw / 2 - 4} V${y - 32} H${x + tw / 2 + 4} V${y - 4} H${x + 10} Z`; tx = x; ty = y - 18; }
        const p = mk('path', {d, fill: '#fff', 'fill-opacity': 0.01, stroke: '#000', 'stroke-width': 2, 'stroke-linejoin': 'miter'}, L.comps);
        mk('text', {x: tx, y: ty + 1, 'font-size': f.size, 'font-weight': f.bold ? 'bold' : 'normal', 'text-anchor': 'middle',
          'dominant-baseline': 'central', fill: '#000', 'pointer-events': 'none'}, L.comps, lab);
        hit(p, {kind: 'tunnel', comp: c, g: pg[0]});
        break;
      }
      case 'splitter': {
        const geo = splitterGeom(c);
        const grp = mk('g', {class: 'circ-splitter'}, L.comps);
        for (let i = 0; i < geo.fanout; i++) {
          const ex = x + geo.dxEnd0 + i * geo.ddx, ey = y + geo.dyEnd0 + i * geo.ddy;
          stub(grp, pg[i + 1], ex, ey, ex + geo.dxEndSpine, ey + geo.dyEndSpine, 3);
          const horiz = geo.ddy !== 0;
          mk('text', {x: horiz ? (ex + (ex + geo.dxEndSpine)) / 2 : ex + 3, y: horiz ? ey - 3 : (ey + ey + geo.dyEndSpine) / 2,
            'font-size': 7, 'text-anchor': 'middle', fill: '#000'}, grp, String(i));
        }
        const sp = mk('polyline', {points: `${x + geo.dxSpine0},${y + geo.dySpine0} ${x + geo.dxSpine1},${y + geo.dySpine1} ${x},${y}`,
          fill: 'none', 'stroke-width': 4, stroke: COLORS.bus, 'stroke-linejoin': 'round'}, grp);
        reg(pg[0], sp);
        hit(mk('rect', {x: c.bounds.x, y: c.bounds.y, width: c.bounds.w, height: c.bounds.h, fill: 'transparent'}, grp), {kind: 'splitter', comp: c, g: pg[0]});
        break;
      }
      case 'jk': {
        const grp = mk('g', {class: 'circ-jk'}, L.comps);
        const P = n => pg[c.ports.findIndex(p => p.name === n)];
        stub(grp, P('J'), x - 10, y + 10, x, y + 10);
        stub(grp, P('K'), x - 10, y + 30, x, y + 30);
        stub(grp, P('CLK'), x - 10, y + 50, x - 1, y + 50, 2);
        stub(grp, P('Q'), x + 40, y + 10, x + 50, y + 10);
        const box = mk('rect', {x, y, width: 40, height: 60, fill: '#fff', stroke: '#000', 'stroke-width': 2}, grp);
        mk('path', {d: `M${x + 1},${y + 46} L${x + 8},${y + 50} L${x + 1},${y + 54}`, fill: 'none', stroke: '#000', 'stroke-width': 2}, grp);
        mk('circle', {cx: x + 45, cy: y + 50, r: 5, fill: '#fff', stroke: '#000', 'stroke-width': 2}, grp);
        const t = (tx, ty, s, fill = '#000') => mk('text', {x: tx, y: ty, 'font-size': 12, fill}, grp, s);
        t(x + 6, y + 15, 'J'); t(x + 4, y + 35, 'K'); t(x + 27, y + 15, 'Q');
        t(x + 16, y + 16, 'S', '#999'); t(x + 16, y + 57, 'R', '#999');
        // círculo de estado (AbstractFlipFlop.paintInstanceEvolution)
        const qc = mk('circle', {cx: x + 20, cy: y + 30, r: 7, fill: COLORS.nil}, grp);
        const qv = mk('text', {x: x + 20, y: y + 30.5, 'font-size': 11, 'font-weight': 'bold', 'text-anchor': 'middle',
          'dominant-baseline': 'central', fill: '#fff', 'pointer-events': 'none'}, grp, '');
        const gq = P('Q');
        live.push(() => {
          const r = sim.groupState(inst, gq).raw, v = pub(r);
          if (qv.textContent !== v) qv.textContent = v;
          qc.setAttribute('fill', valueColor(r, false));
        });
        if (c.attrs.label) mk('text', {x: x + 20, y: y - 3, 'font-size': 16, 'font-weight': 'bold', 'text-anchor': 'middle', fill: '#000'}, grp, c.attrs.label);
        void box;
        hit(grp, {kind: 'jk', comp: c, g: gq});
        break;
      }
      case 'led': {
        const b = c.bounds;
        const on = c.attrs.color || '#f00000', off = c.attrs.offcolor || '#404040';
        const circle = mk('circle', {cx: b.x + b.w / 2, cy: b.y + b.h / 2, r: 9.5, fill: off, stroke: '#000', 'stroke-width': 2}, L.comps);
        const g = pg[0];
        live.push(() => circle.setAttribute('fill', sim.groupState(inst, g).raw === 1 ? on : off));
        labelAt(c, 'center');
        hit(circle, {kind: 'led', comp: c, g});
        break;
      }
      case 'seg7': case 'hex': {
        const b = c.bounds;
        const on = c.attrs.color || '#f00000', off = c.attrs.offcolor || '#dcdcdc';
        const grp = mk('g', {class: 'circ-' + c.kind}, L.comps);
        const box = mk('rect', {x: b.x, y: b.y, width: b.w, height: b.h, fill: c.attrs.bg || '#fff', stroke: '#000', 'stroke-width': 2}, grp);
        const ox = b.x + 5, oy = b.y;
        const segs = SEG.map(([sx, sy, sw, sh]) => mk('rect', {x: ox + sx, y: oy + sy, width: sw, height: sh, fill: off}, grp));
        const dpIdx = c.ports.findIndex(p => p.name === 'dp');
        const dp = dpIdx >= 0 ? mk('circle', {cx: ox + 30.5, cy: oy + 50.5, r: 2.5, fill: off}, grp) : null;
        if (c.kind === 'seg7') {
          const order = 'abcdefg'.split('').map(s => pg[c.ports.findIndex(p => p.name === s)]);
          live.push(() => {
            order.forEach((g, i) => segs[i].setAttribute('fill', sim.groupState(inst, g).raw === 1 ? on : off));
            if (dp) dp.setAttribute('fill', sim.groupState(inst, pg[dpIdx]).raw === 1 ? on : off);
          });
        } else {
          const g = pg[0];
          live.push(() => {
            const s = sim.groupState(inst, g);
            const known = s.bits.every(q => q <= 1);
            const val = known ? s.bits.reduce((a, q, i) => a | (q << i), 0) : -1;
            const pat = val >= 0 ? HEX[val & 15] : 0;
            segs.forEach((e, i) => e.setAttribute('fill', (pat >> i) & 1 ? on : off));
            if (dp) dp.setAttribute('fill', sim.groupState(inst, pg[dpIdx]).raw === 1 ? on : off);
          });
        }
        void box;
        hit(grp, {kind: c.kind, comp: c, g: pg[0]});
        break;
      }
      case 'bcd7': {
        const b = c.bounds;
        const grp = mk('g', {class: 'circ-bcd7'}, L.comps);
        const box = mk('rect', {x: b.x, y: b.y, width: b.w, height: b.h, fill: '#fff', stroke: '#000', 'stroke-width': 2}, grp);
        mk('rect', {x: b.x + 5, y: b.y + 20, width: b.w - 10, height: b.h - 40, fill: 'none', stroke: '#000', 'stroke-width': 1}, grp);
        mk('text', {x: x + 10, y: y + 72, 'font-size': 10, 'text-anchor': 'middle', fill: '#000'}, grp, 'BCD');
        void box;
        hit(grp, {kind: 'bcd7', comp: c, g: pg[7]});
        break;
      }
      case 'text': {
        const f = parseFont(c.attrs.font);
        const ha = c.attrs.halign || 'center';
        const va = c.attrs.valign || 'base';
        const lines = String(c.attrs.text || '').split('\n');
        const base = va === 'top' ? 'hanging' : va === 'center' || va === 'middle' ? 'central' : va === 'bottom' ? 'text-after-edge' : 'alphabetic';
        lines.forEach((ln, i) => {
          // CSSOM (permitido por la CSP style-src 'self'); un atributo style en línea sería bloqueado.
          const t = mk('text', {x, y: y + i * f.size * 1.2, 'font-size': f.size, 'font-weight': f.bold ? 'bold' : 'normal',
            'font-style': f.italic ? 'italic' : 'normal', 'text-anchor': ha === 'left' ? 'start' : ha === 'right' ? 'end' : 'middle',
            'dominant-baseline': base, fill: c.attrs.color || '#000', 'font-family': FONT}, L.text, ln);
          t.style.whiteSpace = 'pre';
        });
        break;
      }
      case 'sub': {
        const sub = sim.project.circuits.get(c.name);
        const ap = sub.appear;
        const child = inst.children.find(ch => ch.comp === c);
        const grp = mk('g', {class: 'circ-sub', 'data-instance': child ? child.id : c.name}, L.comps);
        grp.style.cursor = 'zoom-in';
        if (child) {
          const hb = c.bounds, nets = new Set();
          const walk = n => { for (const arr of n.groupNets) for (const k of arr) if (k >= 0) nets.add(k); n.children.forEach(walk); };
          walk(child);
          const el = mk('rect', {x: hb.x - 8, y: hb.y - 8, width: hb.w + 16, height: hb.h + 16, rx: 8, class: 'circ-sub-halo', opacity: 0, 'data-instance': child.id}, L.halo);
          subHalos.push({el, id: child.id, nets: Int32Array.from(nets)});
        }
        if (ap) {
          const tg = mk('g', {transform: `translate(${x - ap.anchor.x},${y - ap.anchor.y})`}, grp);
          for (const s of ap.shapes) {
            const a = {...s.attrs};
            if (a['font-family']) a['font-family'] = a['font-family'].replace(/\bSansSerif\b/g, FONT);
            if (s.tag === 'text') { a['font-family'] = a['font-family'] || FONT; mk('text', a, tg, s.text); }
            else mk(s.tag, a, tg);
          }
        } else {
          const b = c.bounds;
          mk('rect', {x: b.x, y: b.y, width: b.w, height: b.h, fill: '#fff', stroke: '#000', 'stroke-width': 2}, grp);
          mk('text', {x: b.x + b.w / 2, y: b.y + 12, 'font-size': 12, 'text-anchor': 'middle', 'font-weight': 'bold'}, grp, c.name);
        }
        c.ports.forEach((p, i) => reg(pg[i], mk('circle', {cx: p.x, cy: p.y, r: 2, fill: COLORS.nil}, grp), 'fill'));
        labelAt(c, 'north');
        const b = c.bounds;
        const hb = mk('rect', {x: b.x, y: b.y, width: b.w, height: b.h, fill: 'transparent'}, grp);
        hit(hb, {kind: 'sub', comp: c, child});
        break;
      }
      default: break;
    }
  }

  // ------------------------------------------------------------- actualización
  const lastColor = new Map();
  // Camino activo: se compara el valor de cada red con el de la actualización anterior.
  // Todas las propagaciones de una misma acción síncrona (p. ej. pulse = subir y bajar) forman un lote:
  // al empezar un lote nuevo con cambios se apagan los halos anteriores y se alterna la clase (chg-a/chg-b)
  // para reiniciar la animación CSS sin forzar reflujo.
  const highlight = opts.highlight !== false;
  let prevNet = null, phase = 'chg-b', batchOpen = false, lit = [], lastChange = {nets: 0, groups: [], subs: []};
  function markChanges() {
    const nv = sim.netVal;
    if (!prevNet || prevNet.length !== nv.length) { prevNet = Uint8Array.from(nv); return; }
    const changed = new Uint8Array(nv.length);
    let n = 0;
    for (let i = 0; i < nv.length; i++) if (nv[i] !== prevNet[i]) { changed[i] = 1; n++; }
    prevNet.set(nv);
    if (!n) return;
    const groups = [], subs = [];
    for (const g of haloByGroup.keys()) if (inst.groupNets[g].some(k => k >= 0 && changed[k])) groups.push(g);
    for (const sh of subHalos) for (let i = 0; i < sh.nets.length; i++) if (changed[sh.nets[i]]) { subs.push(sh); break; }
    if (!groups.length && !subs.length) return;
    if (!batchOpen) {
      for (const e of lit) e.classList.remove('chg-a', 'chg-b');
      lit = [];
      phase = phase === 'chg-a' ? 'chg-b' : 'chg-a';
      batchOpen = true;
      lastChange = {nets: 0, groups: [], subs: []};
      Promise.resolve().then(() => { batchOpen = false; });
    }
    lastChange.nets += n;
    for (const g of groups) {
      if (!lastChange.groups.includes(g)) lastChange.groups.push(g);
      for (const e of haloByGroup.get(g)) { e.classList.remove('chg-a', 'chg-b'); e.classList.add(phase); lit.push(e); }
    }
    for (const sh of subs) {
      if (!lastChange.subs.includes(sh.id)) lastChange.subs.push(sh.id);
      sh.el.classList.remove('chg-a', 'chg-b'); sh.el.classList.add(phase); lit.push(sh.el);
    }
  }
  function update() {
    for (const [g, els] of byGroup) {
      const s = sim.groupState(inst, g);
      const col = valueColor(s.raw, s.bus);
      if (lastColor.get(g) === col) continue;
      lastColor.set(g, col);
      for (const {el, prop} of els) el.setAttribute(prop, col);
    }
    for (const fn of live) fn();
    if (highlight) markChanges();
  }
  update();
  const unsub = opts.live === false ? null : sim.onChange(update);

  // ------------------------------------------------------------- vista (zoom/arrastre)
  let s = 1, tx = 0, ty = 0;
  const apply = () => vp.setAttribute('transform', `translate(${tx},${ty}) scale(${s})`);
  const size = () => {
    const r = svg.getBoundingClientRect ? svg.getBoundingClientRect() : null;
    const w = (r && r.width) || svg.clientWidth || 800, h = (r && r.height) || svg.clientHeight || 600;
    return [w, h];
  };
  function fit(margin = 24) {
    const [w, h] = size();
    const bw = bx1 - bx0 || 1, bh = by1 - by0 || 1;
    s = Math.min((w - 2 * margin) / bw, (h - 2 * margin) / bh, opts.maxFitScale || 2.5);
    tx = (w - bw * s) / 2 - bx0 * s;
    ty = (h - bh * s) / 2 - by0 * s;
    apply();
  }
  function zoomAt(f, px, py) {
    const ns = Math.min(8, Math.max(0.05, s * f));
    const k = ns / s;
    tx = px - (px - tx) * k;
    ty = py - (py - ty) * k;
    s = ns;
    apply();
  }
  fit();

  const handlers = {poke: new Set(), enter: new Set(), hover: new Set()};
  if (opts.onPoke) handlers.poke.add(opts.onPoke);
  if (opts.onEnter) handlers.enter.add(opts.onEnter);
  if (opts.onHover) handlers.hover.add(opts.onHover);
  const emit = (k, v) => { for (const fn of handlers[k]) { try { fn(v); } catch (e) { console.error(e); } } };

  const info = d => {
    if (!d) return null;
    const val = g => (g >= 0 && g !== undefined ? pub(sim.groupState(inst, g).raw) : null);
    switch (d.kind) {
      case 'wire': return {kind: 'wire', label: groupLabel(d.g), instancePath: path, value: (() => { const st = sim.groupState(inst, d.g); return st.width > 1 ? st.bits.map(pub).reverse().join('') : pub(st.raw); })()};
      case 'sub': return {kind: 'sub', label: d.child ? d.child.id : d.comp.name, circuit: d.comp.name, instancePath: d.child ? d.child.path : path, value: null};
      case 'gate': return {kind: 'gate', label: d.op, instancePath: path, value: val(d.g)};
      default: return {kind: d.kind, label: d.comp.attrs.label || d.comp.name, instancePath: path, value: val(d.g),
        direction: d.kind === 'pin' ? (d.out ? 'salida' : 'entrada') : undefined};
    }
  };
  const hitOf = e => {
    const t = e.target && e.target.closest ? e.target.closest('[data-hit]') : null;
    return t ? hits[Number(t.getAttribute('data-hit'))] : null;
  };

  let drag = null, lastHover = null;
  const local = e => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const onWheel = e => { e.preventDefault(); const [px, py] = local(e); zoomAt(Math.exp(-e.deltaY * 0.0015), px, py); };
  const onDown = e => { if (e.button !== 0) return; drag = {x: e.clientX, y: e.clientY, tx, ty, moved: false, id: e.pointerId}; };
  const onMove = e => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) > 4) { drag.moved = true; try { svg.setPointerCapture(drag.id); } catch { /* sin captura */ } svg.style.cursor = 'grabbing'; }
      if (drag.moved) { tx = drag.tx + dx; ty = drag.ty + dy; apply(); return; }
    }
    const d = hitOf(e);
    if (d !== lastHover) { lastHover = d; emit('hover', info(d)); }
  };
  const onUp = e => {
    const wasDrag = drag && drag.moved;
    drag = null;
    svg.style.cursor = '';
    if (wasDrag) return;
    const d = hitOf(e);
    if (d && d.kind === 'pin' && d.poke) emit('poke', d.comp.attrs.label || '');
  };
  const onDbl = e => { const d = hitOf(e); if (d && d.kind === 'sub' && d.child) emit('enter', d.child.path.slice()); };
  const onLeave = () => { if (lastHover) { lastHover = null; emit('hover', null); } };
  if (opts.interactive !== false) {
    svg.addEventListener('wheel', onWheel, {passive: false});
    svg.addEventListener('pointerdown', onDown);
    svg.addEventListener('pointermove', onMove);
    svg.addEventListener('pointerup', onUp);
    svg.addEventListener('dblclick', onDbl);
    svg.addEventListener('pointerleave', onLeave);
  }

  return {
    svg, path, instance: inst, circuit: circ.name,
    update, fit,
    zoom(f) { const [w, h] = size(); zoomAt(f, w / 2, h / 2); },
    getTransform: () => ({scale: s, tx, ty}),
    setTransform(t) { s = t.scale ?? s; tx = t.tx ?? tx; ty = t.ty ?? ty; apply(); },
    bounds: () => ({x: bx0, y: by0, w: bx1 - bx0, h: by1 - by0}),
    /** Camino activo de la última acción: {nets, groups (redes locales con halo), subs (instancias marcadas)}. */
    changed: () => ({nets: lastChange.nets, groups: lastChange.groups.slice(), subs: lastChange.subs.slice(), lit: lit.length}),
    onPoke(fn) { handlers.poke.add(fn); return () => handlers.poke.delete(fn); },
    onEnter(fn) { handlers.enter.add(fn); return () => handlers.enter.delete(fn); },
    onHover(fn) { handlers.hover.add(fn); return () => handlers.hover.delete(fn); },
    destroy() {
      if (unsub) unsub();
      svg.removeEventListener('wheel', onWheel);
      svg.removeEventListener('pointerdown', onDown);
      svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerup', onUp);
      svg.removeEventListener('dblclick', onDbl);
      svg.removeEventListener('pointerleave', onLeave);
      svg.replaceChildren();
      void doc;
    },
  };
}
