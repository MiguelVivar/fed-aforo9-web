// Conectividad de un circuito: puntos, grupos (redes locales) por cables y túneles,
// puntos de unión (dots) e informe geométrico de puertos/cables sueltos.
import {key} from './project.js';

const onSeg = (px, py, w) => {
  const [x1, y1] = w.a, [x2, y2] = w.b;
  if (x1 === x2 && px === x1) return py > Math.min(y1, y2) && py < Math.max(y1, y2);
  if (y1 === y2 && py === y1) return px > Math.min(x1, x2) && px < Math.max(x1, x2);
  return false;
};

/** analyze(circuit) → {groups, groupOf(x,y), wireGroup[], compPortGroups[][], groupWidth[], dots[], report} (cacheado) */
export function analyze(circ) {
  if (circ._an) return circ._an;
  const idx = new Map();
  const pts = [];
  const parent = [];
  const pt = (x, y) => {
    const k = key(x, y);
    let i = idx.get(k);
    if (i === undefined) { i = pts.length; idx.set(k, i); pts.push([x, y]); parent.push(i); }
    return i;
  };
  const find = a => { while (parent[a] !== a) { parent[a] = parent[parent[a]]; a = parent[a]; } return a; };
  const union = (a, b) => { a = find(a); b = find(b); if (a !== b) parent[a] = b; };

  const deg = new Map();
  for (const w of circ.wires) {
    union(pt(...w.a), pt(...w.b));
    for (const p of [w.a, w.b]) deg.set(key(...p), (deg.get(key(...p)) || 0) + 1);
  }
  const portAt = new Map();
  for (const c of circ.comps) for (const p of c.ports) {
    pt(p.x, p.y);
    const k = key(p.x, p.y);
    if (!portAt.has(k)) portAt.set(k, []);
    portAt.get(k).push({c, p});
  }
  // extremos (de cable o de puerto) que caen en mitad de otro cable: Logisim los une
  const midJoins = [];
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i];
    for (const w of circ.wires) if (onSeg(x, y, w)) {
      union(i, pt(...w.a));
      midJoins.push({x, y, wire: w.i});
      deg.set(key(x, y), (deg.get(key(x, y)) || 0) + 2);
    }
  }
  // túneles: misma etiqueta dentro del mismo circuito
  const tunnels = new Map();
  for (const c of circ.comps) if (c.kind === 'tunnel') {
    const lab = c.attrs.label || '';
    if (!tunnels.has(lab)) tunnels.set(lab, []);
    tunnels.get(lab).push(c);
  }
  for (const list of tunnels.values()) for (let i = 1; i < list.length; i++) union(pt(...list[0].loc), pt(...list[i].loc));

  const gid = new Map();
  const groupOfPt = pts.map((_, i) => { const r = find(i); if (!gid.has(r)) gid.set(r, gid.size); return gid.get(r); });
  const nGroups = gid.size;
  const groupWidth = new Array(nGroups).fill(1);
  for (const c of circ.comps) for (const p of c.ports) {
    const g = groupOfPt[idx.get(key(p.x, p.y))];
    if (p.width > groupWidth[g] && c.kind !== 'tunnel') groupWidth[g] = p.width;
  }
  const groupOf = (x, y) => { const i = idx.get(key(x, y)); return i === undefined ? -1 : groupOfPt[i]; };
  const wireGroup = circ.wires.map(w => groupOf(...w.a));
  const compPortGroups = circ.comps.map(c => c.ports.map(p => groupOf(p.x, p.y)));

  // puntos de unión: 3 o más conexiones de cable en el mismo punto
  const dots = [];
  for (const [k, d] of deg) if (d >= 3) { const [x, y] = k.split(',').map(Number); dots.push({x, y, g: groupOf(x, y)}); }

  // informe geométrico (como Logisim: un puerto está conectado si hay un extremo de cable
  // o el puerto de otro componente en el mismo punto)
  const report = {danglingWireEnds: [], unconnectedPorts: [], midJoins, lonelyTunnels: []};
  for (const [k, d] of deg) {
    if (d === 1 && !portAt.has(k)) { const [x, y] = k.split(',').map(Number); report.danglingWireEnds.push({x, y}); }
  }
  const compPortConnected = circ.comps.map(c => c.ports.map(p => {
    const k = key(p.x, p.y);
    const wired = deg.has(k) || circ.wires.some(w => onSeg(p.x, p.y, w));
    const others = (portAt.get(k) || []).filter(o => o.c !== c).length;
    if (!wired && !others) report.unconnectedPorts.push({comp: c.name, label: c.attrs.label || '', port: p.name, x: p.x, y: p.y, kind: c.kind});
    return Boolean(wired || others);
  }));
  for (const [lab, list] of tunnels) if (list.length < 2) report.lonelyTunnels.push({label: lab, x: list[0].loc[0], y: list[0].loc[1]});

  circ._an = {nGroups, groupOf, groupWidth, wireGroup, compPortGroups, compPortConnected, dots, report, tunnels};
  return circ._an;
}
