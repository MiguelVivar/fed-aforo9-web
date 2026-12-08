/**
 * svg.js — Dibujo SVG de la vista Diseño: mapas de Karnaugh y diagrama de estados.
 * Sin estilos en línea (CSP style-src 'self'): todo el aspecto va por clases en design.css.
 */
import {GRAY, cellMinterm, grayPositions, spans} from './tables.js';

const NS = 'http://www.w3.org/2000/svg';
export function s(tag, attrs = {}, parent = null, text) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
  if (text !== undefined) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
const G2 = ['00', '01', '11', '10'];
let uidN = 0;

/* ───────────────────────────── mapa de Karnaugh 4×4 ───────────────────────────── */
// Geometría en unidades del viewBox: celdas de 90, rejilla desde (120,120).
const CELL = 90, X0 = 120, Y0 = 120;

/**
 * Dibuja el mapa `map` (descriptor de buildKmaps) en `svg`. Devuelve {mark(m)} para mover la celda activa.
 * Filas = dos primeras variables, columnas = dos últimas, ambas en orden Gray 00 01 11 10.
 */
export function drawKmap(svg, map) {
  svg.replaceChildren();
  const uid = 'km' + (++uidN);
  svg.setAttribute('viewBox', '0 0 500 500');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `Mapa de Karnaugh de ${map.title}: ${map.expression}`);
  const [r1, r2, c1, c2] = map.vars;
  s('text', {x: X0 + 2 * CELL, y: 46, class: 'km-var', 'text-anchor': 'middle'}, svg, `${c1} ${c2}`);
  s('text', {x: 40, y: Y0 + 2 * CELL, class: 'km-var', 'text-anchor': 'middle', transform: `rotate(-90 40 ${Y0 + 2 * CELL})`}, svg, `${r1} ${r2}`);
  for (let i = 0; i < 4; i++) {
    s('text', {x: X0 + i * CELL + CELL / 2, y: Y0 - 16, class: 'km-gray', 'text-anchor': 'middle'}, svg, G2[i]);
    s('text', {x: X0 - 16, y: Y0 + i * CELL + CELL / 2, class: 'km-gray', 'text-anchor': 'end', 'dominant-baseline': 'central'}, svg, G2[i]);
  }
  // esquina con la diagonal clásica
  s('line', {x1: X0 - 46, y1: Y0 - 46, x2: X0, y2: Y0, class: 'km-diag'}, svg);
  const cells = s('g', {class: 'km-cells'}, svg);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const m = cellMinterm(r, c), cell = map.cells[m];
    const kind = cell.dc ? 'x' : cell.sim ? 'one' : 'zero';
    const g = s('g', {class: `km-cell is-${kind}`, 'data-m': m, 'data-dtip': 'kcell'}, cells);
    s('rect', {x: X0 + c * CELL, y: Y0 + r * CELL, width: CELL, height: CELL, class: 'km-bg'}, g);
    s('text', {x: X0 + c * CELL + CELL / 2, y: Y0 + r * CELL + CELL / 2 + 4, class: 'km-val', 'text-anchor': 'middle', 'dominant-baseline': 'central'}, g, cell.dc ? 'X' : String(cell.sim));
  }
  // agrupamientos: rectángulos redondeados; con vuelta se cortan en el borde (clipPath).
  const clip = s('clipPath', {id: uid + 'c'}, s('defs', {}, svg));
  s('rect', {x: X0, y: Y0, width: 4 * CELL, height: 4 * CELL}, clip);
  const groups = s('g', {class: 'km-groups', 'clip-path': `url(#${uid}c)`}, svg);
  map.terms.forEach((t, k) => {
    const rs = spans(grayPositions(t.slice(0, 2))), cs = spans(grayPositions(t.slice(2)));
    const inset = 7 + 6 * (k % 4);
    const gg = s('g', {class: `km-group g${k % 6}`, 'data-term': k}, groups);
    for (const [ra, rb, rw] of rs) for (const [ca, cb, cw] of cs) {
      let x = X0 + ca * CELL + inset, y = Y0 + ra * CELL + inset;
      let w = (cb - ca + 1) * CELL - 2 * inset, h = (rb - ra + 1) * CELL - 2 * inset;
      // tramo con vuelta: se prolonga fuera de la rejilla para que el borde quede abierto
      if (cw === 'wrapR') w += CELL; if (cw === 'wrapL') { x -= CELL; w += CELL; }
      if (rw === 'wrapR') h += CELL; if (rw === 'wrapL') { y -= CELL; h += CELL; }
      s('rect', {x, y, width: w, height: h, rx: 22, ry: 22, class: 'km-grect'}, gg);
    }
  });
  s('rect', {x: X0, y: Y0, width: 4 * CELL, height: 4 * CELL, class: 'km-frame'}, svg);
  // índices de minterm por encima de los grupos (con contorno oscuro para que ningún trazo los tape)
  const idx = s('g', {class: 'km-idx'}, svg);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s('text', {x: X0 + c * CELL + 6, y: Y0 + r * CELL + 5, class: 'km-m', 'dominant-baseline': 'hanging'}, idx, String(cellMinterm(r, c)));
  const marker = s('rect', {x: X0, y: Y0, width: CELL, height: CELL, rx: 6, class: 'km-live', visibility: 'hidden'}, svg);
  return {
    mark(m) {
      if (m == null || m < 0) { marker.setAttribute('visibility', 'hidden'); return; }
      const r = GRAY.indexOf(m >> 2), c = GRAY.indexOf(m & 3);
      marker.setAttribute('x', X0 + c * CELL + 2); marker.setAttribute('y', Y0 + r * CELL + 2);
      marker.setAttribute('width', CELL - 4); marker.setAttribute('height', CELL - 4);
      marker.setAttribute('visibility', 'visible');
      for (const e of cells.querySelectorAll('.is-live')) e.classList.remove('is-live');
      cells.querySelector(`[data-m="${m}"]`)?.classList.add('is-live');
    },
  };
}

/* ───────────────────────────── diagrama de estados ───────────────────────────── */
const CX = 500, CY = 440, R = 290, NR = 52, STEP = 32, START = -54;
const ang = i => ((START + STEP * i) * Math.PI) / 180;
const P = (a, r) => [CX + r * Math.cos(a), CY + r * Math.sin(a)];
const f = n => Math.round(n * 10) / 10;

function arrowHead(parent, tip, dir, size = 17) {
  const [x, y] = tip, [dx, dy] = dir, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  const bx = x - ux * size, by = y - uy * size, px = -uy * size * 0.55, py = ux * size * 0.55;
  return s('polygon', {points: `${f(x)},${f(y)} ${f(bx + px)},${f(by + py)} ${f(bx - px)},${f(by - py)}`, class: 'st-head'}, parent);
}
/** Arista curva entre dos nodos (bend > 0 hacia fuera del círculo). */
function edge(parent, i, j, bend, cls, label, data) {
  const ai = ang(i), aj = ang(j), am = (ai + aj) / 2;
  const [cx, cy] = P(am, R + bend);
  const [xi, yi] = P(ai, R), [xj, yj] = P(aj, R);
  const out = (x, y, tx, ty, r) => { const d = Math.hypot(tx - x, ty - y); return [x + (tx - x) / d * r, y + (ty - y) / d * r]; };
  const a = out(xi, yi, cx, cy, NR + 3), b = out(xj, yj, cx, cy, NR + 6);
  const g = s('g', {class: `st-edge ${cls}`, ...data}, parent);
  s('path', {d: `M${f(a[0])},${f(a[1])} Q${f(cx)},${f(cy)} ${f(b[0])},${f(b[1])}`, class: 'st-line'}, g);
  arrowHead(g, b, [b[0] - cx, b[1] - cy]);
  const [lx, ly] = P(am, R + bend * 0.62 + (bend > 0 ? 18 : -18));
  s('text', {x: f(lx), y: f(ly), class: 'st-elabel', 'text-anchor': 'middle', 'dominant-baseline': 'central'}, g, label);
  return g;
}
/** Bucle sobre un nodo en la dirección `phi` (radianes). */
function loop(parent, i, phi, cls, label, data, labelDist = 126) {
  const [nx, ny] = P(ang(i), R), spread = 0.45, reach = 150;
  const a = [nx + NR * Math.cos(phi - spread), ny + NR * Math.sin(phi - spread)];
  const b = [nx + (NR + 5) * Math.cos(phi + spread), ny + (NR + 5) * Math.sin(phi + spread)];
  const c1 = [nx + reach * Math.cos(phi - 0.55), ny + reach * Math.sin(phi - 0.55)];
  const c2 = [nx + reach * Math.cos(phi + 0.55), ny + reach * Math.sin(phi + 0.55)];
  const g = s('g', {class: `st-edge st-loop ${cls}`, ...data}, parent);
  s('path', {d: `M${f(a[0])},${f(a[1])} C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(b[0])},${f(b[1])}`, class: 'st-line'}, g);
  arrowHead(g, b, [b[0] - c2[0], b[1] - c2[1]]);
  // etiqueta pegada al vértice del bucle (≈110 del centro del nodo); si el bucle es casi vertical, centrada y algo más lejos
  const vertical = Math.abs(Math.cos(phi)) <= 0.35, d = vertical ? labelDist + 14 : labelDist;
  const lx = nx + d * Math.cos(phi), ly = ny + d * Math.sin(phi);
  s('text', {x: f(lx), y: f(ly), class: 'st-elabel', 'text-anchor': vertical ? 'middle' : Math.cos(phi) > 0 ? 'start' : 'end', 'dominant-baseline': 'central'}, g, label);
  return g;
}

/**
 * Diagrama 0..9 en círculo + estados 10–15 atenuados. Devuelve {nodes, edges, invNodes}
 * con referencias para cambiar clases en vivo (sin redibujar).
 */
export function drawStates(svg) {
  svg.replaceChildren();
  svg.setAttribute('viewBox', '0 0 1000 880');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Diagrama de estados del contador de aforo 0 a 9');
  const edges = new Map(), nodes = [], invNodes = [];
  const lay = s('g', {class: 'st-edges'}, svg);
  for (let i = 0; i < 9; i++) {
    edges.set(`up-${i}`, edge(lay, i, i + 1, 78, 'st-up', '10', {'data-dtip': 'edge', 'data-kind': 'up', 'data-from': i, 'data-to': i + 1}));
    edges.set(`dn-${i + 1}`, edge(lay, i + 1, i, -78, 'st-dn', '01', {'data-dtip': 'edge', 'data-kind': 'dn', 'data-from': i + 1, 'data-to': i}));
  }
  for (let i = 0; i < 10; i++) edges.set(`ret-${i}`, loop(lay, i, ang(i), 'st-ret', '00 · 11', {'data-dtip': 'edge', 'data-kind': 'ret', 'data-from': i, 'data-to': i}));
  // RECHAZO: en 0 con salida (LE LS = 01) y en 9 con entrada (10); bucles hacia el hueco superior.
  edges.set('rech-0', loop(lay, 0, (-150 * Math.PI) / 180, 'st-rech', '01', {'data-dtip': 'edge', 'data-kind': 'rech', 'data-from': 0, 'data-to': 0}, 122));
  edges.set('rech-9', loop(lay, 9, (-30 * Math.PI) / 180, 'st-rech', '10', {'data-dtip': 'edge', 'data-kind': 'rech', 'data-from': 9, 'data-to': 9}, 122));
  s('text', {x: CX, y: 98, class: 'st-rechtag', 'text-anchor': 'middle'}, svg, 'RECHAZO');

  // estados no válidos 10–15 (centro, atenuados) → 0000 en el siguiente flanco
  const box = s('g', {class: 'st-invalid', 'data-dtip': 'invalid'}, svg);
  s('rect', {x: CX - 170, y: CY - 70, width: 340, height: 190, rx: 16, class: 'st-invbox'}, box);
  s('text', {x: CX, y: CY - 38, class: 'st-invtitle', 'text-anchor': 'middle'}, box, 'No válidos (INV = 1)');
  for (let k = 0; k < 6; k++) {
    const q = 10 + k, x = CX - 115 + (k % 3) * 115, y = CY + 16 + Math.floor(k / 3) * 64;
    const g = s('g', {class: 'st-inode', 'data-q': q, 'data-dtip': 'node'}, box);
    s('circle', {cx: x, cy: y, r: 27, class: 'st-icirc'}, g);
    s('text', {x, y: y + 1, class: 'st-inum', 'text-anchor': 'middle', 'dominant-baseline': 'central'}, g, String(q));
    invNodes[q] = g;
  }
  // flecha del grupo a 0000
  const [n0x, n0y] = P(ang(0), R);
  const g = s('g', {class: 'st-edge st-inv', 'data-dtip': 'edge', 'data-kind': 'inv', 'data-from': 'inv', 'data-to': 0}, lay);
  const a = [CX + 80, CY - 70], c = [CX + 95, CY - 175];
  const d = Math.hypot(n0x - c[0], n0y - c[1]), b = [n0x - (n0x - c[0]) / d * (NR + 6), n0y - (n0y - c[1]) / d * (NR + 6)];
  s('path', {d: `M${a[0]},${a[1]} Q${c[0]},${c[1]} ${f(b[0])},${f(b[1])}`, class: 'st-line'}, g);
  arrowHead(g, b, [b[0] - c[0], b[1] - c[1]]);
  const mx = 0.25 * a[0] + 0.5 * c[0] + 0.25 * b[0], my = 0.25 * a[1] + 0.5 * c[1] + 0.25 * b[1];
  s('text', {x: f(mx - 16), y: f(my), class: 'st-elabel st-invlabel', 'text-anchor': 'end', 'dominant-baseline': 'central'}, g, 'INV → 0000');
  edges.set('inv', g);

  const nl = s('g', {class: 'st-nodes'}, svg);
  for (let i = 0; i < 10; i++) {
    const [x, y] = P(ang(i), R);
    const gn = s('g', {class: 'st-node', 'data-q': i, 'data-dtip': 'node'}, nl);
    s('circle', {cx: f(x), cy: f(y), r: NR, class: 'st-circ'}, gn);
    s('text', {x: f(x), y: f(y - 9), class: 'st-num', 'text-anchor': 'middle', 'dominant-baseline': 'central'}, gn, String(i));
    s('text', {x: f(x), y: f(y + 25), class: 'st-bin', 'text-anchor': 'middle', 'dominant-baseline': 'central'}, gn, i.toString(2).padStart(4, '0'));
    nodes[i] = gn;
  }
  return {nodes, edges, invNodes};
}
