/**
 * Vista «Diseño» en vivo (tecla 4): Control · Excitación JK · Karnaugh · Estados.
 *
 * Contrato (docs/SPEC-v3.md):
 *   mountDesign(container, logic, {tooltip}) → {update(snapshot), setActive(bool), destroy()}
 *
 * Fuente de datos: tablas obtenidas SIMULANDO los subcircuitos del .circ (logic.engine) una sola vez al
 * montar; si no hay motor, se calculan con src/equations.json y la vista lo declara. Las indiferencias (X)
 * y los agrupamientos vienen del diseño (equations.json). update() sólo cambia clases y textos breves.
 * CSP estricta: ningún atributo style; todo el aspecto vive en design.css (rem/variables).
 */
import eq from '../equations.json' with {type: 'json'};
import {buildTables, buildKmaps, excitationRows, CTRL_DC, bitsOf} from './tables.js';
import {drawKmap, drawStates} from './svg.js';

const esc = v => String(v).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const bin = q => q.toString(2).padStart(4, '0');
const isBit = v => v === 0 || v === 1;
const VAR_TXT = {VACIO: 'VACÍO'};
/** "LE·LS'·LLENO' + …" → HTML con barra superior en las variables negadas. */
function exprHTML(expr, colored = false) {
  return expr.split(' + ').map((t, k) => {
    const lits = t.split('·').map(l => (l.endsWith("'") ? `<span class="ov">${esc(l.slice(0, -1))}</span>` : esc(l))).join('·');
    return colored ? `<span class="tg g${k % 6}">${lits}</span>` : lits;
  }).join(' + ');
}
const TABS = [['control', 'Control'], ['jk', 'Excitación JK'], ['kmap', 'Karnaugh'], ['states', 'Estados']];
const ACTION = (r, dc) => {
  if (dc) return 'Imposible: LLENO y VACÍO a la vez (X)';
  const o = r.out, i = r.in;
  if (o.CONF) return 'CONFLICTO: no cambia';
  if (o.RECH) return i.LE ? 'RECHAZO: está lleno' : 'RECHAZO: está vacío';
  if (o.UP) return 'Entra: sube (+1)';
  if (o.DN) return 'Sale: baja (−1)';
  return 'Sin solicitud: retiene';
};
const MODE_TXT = {up: 'UP (subir)', dn: 'DN (bajar)', none: 'ninguno (retener)'};

export function mountDesign(container, logic, {tooltip} = {}) {
  const tip = tooltip || {show() {}, hide() {}};
  const {source, tables} = buildTables(logic.engine, eq);
  const maps = buildKmaps(tables, eq);
  const exc = {up: excitationRows(tables, 'up'), dn: excitationRows(tables, 'dn'), none: excitationRows(tables, 'none')};
  const mapById = new Map(maps.map(m => [m.id, m]));
  const coherentAll = maps.every(m => m.coherent);
  let cur = null, tab = 'control', active = true, mapId = 'ctl-UP', km = null, modePick = 'auto';
  let prev = null, lastTr = null, seen = -1;

  /* ───────────── estructura ───────────── */
  const root = document.createElement('div');
  root.className = 'dz';
  root.setAttribute('data-source', source);
  const srcLine = source === 'circ'
    ? 'Tablas obtenidas simulando los subcircuitos del .circ; coinciden con el analizador de Logisim.'
    : 'Motor del .circ no disponible: tablas calculadas con las ecuaciones del diseño (src/equations.json), no simuladas.';
  root.innerHTML = `
  <header class="dz-head">
    <div class="dz-title">
      <h2>Diseño lógico <span class="dz-live">en vivo</span></h2>
      <p class="dz-source" data-src="${source}"><span class="dz-src-dot" aria-hidden="true"></span>${esc(srcLine)}</p>
    </div>
    <div class="dz-tabs" role="tablist" aria-label="Partes del diseño">
      ${TABS.map(([id, label], i) => `<button type="button" role="tab" id="dz-tab-${id}" data-dtab="${id}" aria-controls="dz-p-${id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${label}</button>`).join('')}
    </div>
    <dl class="dz-now" aria-label="Señales actuales">
      ${[['q', 'Q'], ['LE', 'LE'], ['LS', 'LS'], ['LLENO', 'LLENO'], ['VACIO', 'VACÍO'], ['UP', 'UP'], ['DN', 'DN']].map(([k, t]) => `<div data-k="${k}"><dt>${t}</dt><dd>–</dd></div>`).join('')}
    </dl>
  </header>
  <div class="dz-body">
    <section class="dz-panel" role="tabpanel" id="dz-p-control" aria-labelledby="dz-tab-control">${controlHTML()}</section>
    <section class="dz-panel" role="tabpanel" id="dz-p-jk" aria-labelledby="dz-tab-jk" hidden>${jkHTML()}</section>
    <section class="dz-panel" role="tabpanel" id="dz-p-kmap" aria-labelledby="dz-tab-kmap" hidden>${kmapHTML()}</section>
    <section class="dz-panel" role="tabpanel" id="dz-p-states" aria-labelledby="dz-tab-states" hidden>${statesHTML()}</section>
  </div>`;
  container.replaceChildren(root);
  const $ = sel => root.querySelector(sel);
  const $$ = sel => [...root.querySelectorAll(sel)];

  /* ───────────── Control ───────────── */
  function controlHTML() {
    const outs = ['UP', 'DN', 'CONF', 'RECH'];
    const rows = tables.control.map(r => {
      const dc = CTRL_DC.includes(r.m);
      return `<tr data-m="${r.m}" data-dtip="ctl"${dc ? ' class="is-dc"' : ''}><td class="c-m">${r.m}</td>${['LE', 'LS', 'LLENO', 'VACIO'].map(k => `<td class="c-in b${r.in[k]}">${r.in[k]}</td>`).join('')}${outs.map((k, i) => `<td class="c-out b${r.out[k]}${i === 0 ? ' sep' : ''}">${r.out[k]}</td>`).join('')}<td class="c-act">${esc(ACTION(r, dc))}</td></tr>`;
    }).join('');
    return `<div class="dz-cols">
      <div class="dz-main">
        <div class="dz-eqs">${outs.map(k => `<div class="dz-eq" data-out="${k}"><span class="dz-eq-name">${k}</span><span class="dz-eq-expr">= ${exprHTML(eq.control[k].expression)}</span><span class="dz-bit" data-bit="${k}">–</span></div>`).join('')}</div>
        <div class="dz-tablewrap" data-scroll="ctl"><table class="dz-table dz-ctl">
          <caption class="sr-only">Tabla de verdad del bloque de control</caption>
          <thead><tr><th class="c-m" scope="col">m</th><th scope="col">LE</th><th scope="col">LS</th><th scope="col">LLENO</th><th scope="col">VACÍO</th><th scope="col" class="sep">UP</th><th scope="col">DN</th><th scope="col">CONF</th><th scope="col">RECH</th><th scope="col" class="c-act">En el próximo flanco</th></tr></thead>
          <tbody>${rows}</tbody></table></div>
      </div>
      <aside class="dz-side">
        <div class="dz-card dz-card-now"><h3>Fila activa</h3><p class="dz-big" data-ctl-now>–</p><p data-ctl-txt class="dz-p">–</p></div>
        <div class="dz-card"><h3>Cómo leerla</h3>
          <p class="dz-p">Entradas: solicitudes retenidas por los latch (<b>LE</b>, <b>LS</b>) y el estado del contador (<b>LLENO</b> = 9, <b>VACÍO</b> = 0).</p>
          <p class="dz-p">Las salidas actúan en el <b>próximo flanco de CLK</b>: UP/DN mueven el contador; CONF y RECH quedan registrados como CONFLICTO y RECHAZO.</p>
          <p class="dz-p dz-dim">Filas atenuadas: LLENO = VACÍO = 1 no puede ocurrir; en el diseño son indiferencias (X). Se muestra lo que da el circuito real.</p></div>
      </aside></div>`;
  }

  /* ───────────── Excitación JK ───────────── */
  function jkHTML() {
    const body = mode => exc[mode].map(r => {
      const jk = [3, 2, 1, 0].map(i => ['J', 'K'].map(L => { const k = L + i; return `<td class="c-jk b${r.jk[k]}${L === 'J' ? ' ff' : ''}${r.dc[k] ? ' was-x' : ''}" data-dtip="jkcell" data-k="${k}">${r.jk[k]}</td>`; }).join('')).join('');
      return `<tr data-q="${r.q}" data-dtip="jk"${r.q > 9 ? ' class="is-inv"' : ''}><td class="c-dec">${r.q}</td>${[...bin(r.q)].map(b => `<td class="c-in b${b}">${b}</td>`).join('')}<td class="c-dec c-qd sep">${r.qn}</td><td class="c-qn">${bin(r.qn)}</td>${jk}</tr>`;
    }).join('');
    return `<div class="dz-cols">
      <div class="dz-main">
        <div class="dz-toolbar"><span class="dz-tlabel" id="dz-mode-l">Modo</span>
          <div class="dz-seg" role="radiogroup" aria-labelledby="dz-mode-l">
            ${[['auto', 'Automático'], ['up', 'UP'], ['dn', 'DN'], ['none', 'Ninguno']].map(([k, t], i) => `<button type="button" role="radio" data-mode="${k}" aria-checked="${i === 0}">${t}</button>`).join('')}
          </div>
          <span class="dz-modenote" data-modenote>–</span></div>
        <div class="dz-tablewrap" data-scroll="jk"><table class="dz-table dz-jk">
          <caption class="sr-only">Tabla de transición y excitación del contador</caption>
          <thead>
            <tr class="dz-th-group"><th colspan="5" scope="colgroup">Estado actual</th><th colspan="2" scope="colgroup" class="sep">Siguiente</th><th colspan="2" scope="colgroup" class="ff">FF3</th><th colspan="2" scope="colgroup" class="ff">FF2</th><th colspan="2" scope="colgroup" class="ff">FF1</th><th colspan="2" scope="colgroup" class="ff">FF0</th></tr>
            <tr><th scope="col">Q</th><th scope="col">Q3</th><th scope="col">Q2</th><th scope="col">Q1</th><th scope="col">Q0</th><th scope="col" class="sep">Q⁺</th><th scope="col">Q3⁺Q2⁺Q1⁺Q0⁺</th>${[3, 2, 1, 0].map(i => `<th scope="col" class="ff">J${i}</th><th scope="col">K${i}</th>`).join('')}</tr>
          </thead>
          ${['up', 'dn', 'none'].map(m => `<tbody data-tb="${m}"${m === 'up' ? '' : ' hidden'}>${body(m)}</tbody>`).join('')}
        </table></div>
      </div>
      <aside class="dz-side">
        <div class="dz-card dz-card-now"><h3>Ahora</h3><p class="dz-big" data-jk-now>–</p><p class="dz-p" data-jk-txt>–</p></div>
        <div class="dz-card"><h3>Excitación del flip-flop JK</h3>
          <table class="dz-table dz-ref"><thead><tr><th scope="col">Q → Q⁺</th><th scope="col">J</th><th scope="col">K</th></tr></thead><tbody>
            <tr><td>0 → 0</td><td>0</td><td class="xx">X</td></tr><tr><td>0 → 1</td><td>1</td><td class="xx">X</td></tr>
            <tr><td>1 → 0</td><td class="xx">X</td><td>1</td></tr><tr><td>1 → 1</td><td class="xx">X</td><td>0</td></tr></tbody></table>
          <p class="dz-p dz-dim"><span class="dz-xmark" aria-hidden="true"></span> Celda marcada: era X en el diseño; se muestra el valor real del circuito.</p></div>
        <div class="dz-card"><h3>Ecuaciones finales</h3>
          <p class="dz-p dz-dim">Esta tabla analiza logica_JK por separado. En el sistema completo, el control bloquea UP en 9 y DN en 0: no hay salto circular entre 9 y 0.</p>
          <p class="dz-formula">J<sub>i</sub> = <span class="ov">INV</span>·(UP·J<sub>i</sub>↑ + DN·J<sub>i</sub>↓)</p>
          <p class="dz-formula">K<sub>i</sub> = INV + UP·K<sub>i</sub>↑ + DN·K<sub>i</sub>↓</p>
          <p class="dz-formula">INV = Q3·(Q2 + Q1)</p>
          <p class="dz-p dz-dim">Q⁺ = J·<span class="ov">Q</span> + <span class="ov">K</span>·Q con los J/K simulados.</p></div>
      </aside></div>`;
  }

  /* ───────────── Karnaugh ───────────── */
  function kmapHTML() {
    const groups = [...new Set(maps.map(m => m.group))];
    return `<div class="dz-kgrid">
      <nav class="dz-kpick" aria-label="Elegir mapa">
        ${groups.map(g => `<div class="dz-kgroup"><h3>${esc(g)}</h3><div class="dz-chips">${maps.filter(m => m.group === g).map(m => `<button type="button" class="dz-chip" data-map="${m.id}" aria-pressed="${m.id === 'ctl-UP'}">${esc(m.group === 'Segmentos' ? m.name : m.title)}</button>`).join('')}</div></div>`).join('')}
      </nav>
      <div class="dz-kmain">
        <div class="dz-khead"><h3 data-ktitle>–</h3><p class="dz-kexpr" data-kexpr>–</p></div>
        <div class="dz-kfig"><svg class="dz-kmap" data-kmap xmlns="http://www.w3.org/2000/svg"></svg></div>
        <p class="dz-kok" data-kok>–</p>
      </div>
      <aside class="dz-side">
        <div class="dz-card dz-card-now"><h3>Celda actual</h3><p class="dz-big" data-know>–</p><p class="dz-p" data-ktxt>–</p></div>
        <div class="dz-card"><h3>Leyenda</h3>
          <ul class="dz-legend">
            <li><span class="lg lg-one">1</span> salida en 1</li>
            <li><span class="lg lg-zero">0</span> salida en 0</li>
            <li><span class="lg lg-x">X</span> indiferente en el diseño</li>
            <li><span class="lg lg-live"></span> combinación actual</li>
            <li><span class="lg lg-grp"></span> grupo = término de la ecuación</li>
          </ul>
          <p class="dz-p dz-dim" data-knote>–</p></div>
      </aside></div>`;
  }

  /* ───────────── Estados ───────────── */
  function statesHTML() {
    return `<div class="dz-cols dz-cols-states">
      <div class="dz-main dz-sfig"><svg class="dz-states" data-states xmlns="http://www.w3.org/2000/svg"></svg></div>
      <aside class="dz-side">
        <div class="dz-card dz-card-now"><h3>Estado actual</h3><p class="dz-big" data-st-now>–</p></div>
        <div class="dz-card dz-card-last"><h3>Último flanco</h3><p class="dz-p dz-strong" data-st-last>Aún no hay flancos de reloj.</p></div>
        <div class="dz-card dz-card-next"><h3>Próximo flanco</h3><p class="dz-p dz-strong" data-st-next>–</p></div>
        <div class="dz-card"><h3>Leyenda</h3>
          <ul class="dz-legend">
            <li><span class="lg lg-edge-last"></span> transición del último flanco</li>
            <li><span class="lg lg-edge-next"></span> lo que hará el próximo flanco</li>
            <li><span class="lg lg-edge-rech"></span> RECHAZO (0 con salida, 9 con entrada)</li>
          </ul>
          <p class="dz-p dz-dim">Etiquetas = LE LS. 10: entra (+1) · 01: sale (−1) · 00: retiene · 11: CONFLICTO (no cambia). No hay paso 9 ↔ 0: el aforo no es circular.</p></div>
      </aside></div>`;
  }

  /* ───────────── pestañas internas ───────────── */
  function selectTab(id, focus = false) {
    tab = id;
    for (const b of $$('[data-dtab]')) { const on = b.dataset.dtab === id; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); }
    for (const p of $$('.dz-panel')) p.hidden = p.id !== `dz-p-${id}`;
    tip.hide();
    render(cur);
  }
  const tablist = $('.dz-tabs');
  tablist.addEventListener('click', e => { const b = e.target.closest('[data-dtab]'); if (b) selectTab(b.dataset.dtab); });
  tablist.addEventListener('keydown', e => {
    const ids = TABS.map(t => t[0]), i = ids.indexOf(tab);
    const k = {ArrowRight: 1, ArrowLeft: -1, Home: -i, End: ids.length - 1 - i}[e.key];
    if (k === undefined) return;
    e.preventDefault(); e.stopPropagation();
    selectTab(ids[(i + k + ids.length) % ids.length], true);
  });

  /* ───────────── K-map: selección ───────────── */
  function showMap(id) {
    mapId = id;
    const m = mapById.get(id);
    for (const b of $$('[data-map]')) b.setAttribute('aria-pressed', String(b.dataset.map === id));
    $('[data-ktitle]').textContent = `Mapa de ${m.title} · ${m.where}`;
    $('[data-kexpr]').innerHTML = `<span class="dz-kname">${esc(m.title)}</span> = ${exprHTML(m.expression, true)}`;
    const nonX = m.cells.filter(c => !c.dc).length;
    const ok = $('[data-kok]');
    ok.dataset.ok = String(m.coherent);
    ok.textContent = m.coherent
      ? `✓ ${source === 'circ' ? 'Tabla simulada' : 'Tabla'} = ecuación en ${nonX} de ${nonX} celdas definidas · ${m.terms.length} ${m.terms.length === 1 ? 'grupo' : 'grupos'} · ${16 - nonX} X`
      : `✗ Incoherente con la ecuación en las celdas ${m.mismatches.join(', ')}`;
    $('[data-knote]').textContent = m.note;
    km = drawKmap($('[data-kmap]'), m);
    renderKmap(cur);
  }
  $('.dz-kpick').addEventListener('click', e => { const b = e.target.closest('[data-map]'); if (b) showMap(b.dataset.map); });

  /* ───────────── JK: modo ───────────── */
  $('.dz-seg').addEventListener('click', e => {
    const b = e.target.closest('[data-mode]'); if (!b) return;
    modePick = b.dataset.mode;
    for (const x of $$('[data-mode]')) x.setAttribute('aria-checked', String(x === b));
    if (cur) renderJK(cur);
  });

  /* ───────────── diagrama ───────────── */
  const st = drawStates($('[data-states]'));

  /* ───────────── seguimiento de flancos (desde el snapshot anterior) ───────────── */
  function track(s) {
    if (!s || s.step === seen) return;
    seen = s.step;
    if (prev) {
      if (s.RESET === 1 && prev.RESET !== 1) lastTr = {kind: 'reset', from: prev.q, to: 0};
      else if (prev.CLK === 0 && s.CLK === 1 && s.RESET !== 1) {
        const from = prev.q, to = s.q;
        let kind = 'ret';
        if (from == null || to == null) kind = 'unk';
        else if (from > 9) kind = 'inv';
        else if (s.CONFLICTO === 1) kind = 'conf';
        else if (s.RECHAZO === 1) kind = 'rech';
        else if (to === from + 1) kind = 'up';
        else if (to === from - 1) kind = 'dn';
        else if (to !== from) kind = 'unk';
        lastTr = {kind, from, to, LE: prev.LE, LS: prev.LS};
      }
    }
    prev = s;
  }
  const unsub = logic.onChange?.(s => { track(s); if (active) render(s); });

  /* ───────────── render en vivo (sólo clases y textos cortos) ───────────── */
  const mark = (sel, cls, el) => { for (const e of root.querySelectorAll(`${sel}.${cls}`)) if (e !== el) e.classList.remove(cls); el?.classList.add(cls); };
  const ctlIndex = s => ([s.LE, s.LS, s.LLENO, s.VACIO].every(isBit) ? s.LE * 8 + s.LS * 4 + s.LLENO * 2 + s.VACIO : null);
  const modeOf = s => (s.UP === 1 ? 'up' : s.DN === 1 ? 'dn' : 'none');
  function next(s) {
    if (s.q == null) return null;
    if (s.q > 9) return {kind: 'inv', from: s.q, to: 0};
    const m = ctlIndex(s); if (m == null) return null;
    const o = tables.control[m].out, to = exc[o.UP ? 'up' : o.DN ? 'dn' : 'none'][s.q].qn;
    const kind = o.CONF ? 'conf' : o.RECH ? 'rech' : o.UP ? 'up' : o.DN ? 'dn' : 'ret';
    return {kind, from: s.q, to};
  }
  const trText = (t, future) => {
    if (!t) return future ? 'Estado indefinido.' : 'Aún no hay flancos de reloj.';
    const a = `${t.from ?? '?'} → ${t.to ?? '?'}`;
    return {
      up: `${a} · ${future ? 'entra' : 'entró'} un auto (+1)`, dn: `${a} · ${future ? 'sale' : 'salió'} un auto (−1)`,
      ret: future ? `${a} · se mantiene (sin solicitudes)` : `${a} · se mantuvo (sin solicitudes)`,
      conf: `${a} · CONFLICTO: entrada y salida a la vez`,
      rech: `${a} · RECHAZO: ${t.from === 9 ? 'lleno, no entra' : 'vacío, no sale'}`,
      inv: `${t.from} → 0 · estado no válido: el corrector lo lleva a 0000`,
      reset: 'RESET → 0 (asíncrono, sin reloj)', unk: a,
    }[t.kind];
  };
  function edgeKey(t) {
    if (!t) return null;
    if (t.kind === 'up') return `up-${t.from}`;
    if (t.kind === 'dn') return `dn-${t.from}`;
    if (t.kind === 'ret' || t.kind === 'conf') return `ret-${t.from}`;
    if (t.kind === 'rech') return `rech-${t.from}`;
    if (t.kind === 'inv') return 'inv';
    return null;
  }

  function renderNow(s) {
    for (const d of $$('.dz-now > div')) {
      const k = d.dataset.k, v = k === 'q' ? (s.q == null ? 'x' : `${s.q} · ${bin(s.q)}`) : s[k];
      const dd = d.lastElementChild, txt = String(v ?? 'x');
      if (dd.textContent !== txt) dd.textContent = txt;
      d.classList.toggle('on', k !== 'q' && v === 1);
    }
  }
  function renderControl(s) {
    const m = ctlIndex(s), tr = m == null ? null : $(`.dz-ctl tr[data-m="${m}"]`);
    mark('.dz-ctl tr', 'is-active', tr);
    const r = m == null ? null : tables.control[m];
    for (const k of ['UP', 'DN', 'CONF', 'RECH']) {
      const b = $(`[data-bit="${k}"]`), v = r ? r.out[k] : 'x';
      b.textContent = String(v); b.parentElement.classList.toggle('on', v === 1);
    }
    $('[data-ctl-now]').textContent = m == null ? '–' : `m${m} · ${bitsOf(m, 4).join(' ')}`;
    $('[data-ctl-txt]').textContent = r ? `LE=${r.in.LE}, LS=${r.in.LS}, LLENO=${r.in.LLENO}, VACÍO=${r.in.VACIO} → ${ACTION(r, CTRL_DC.includes(m))}.` : 'Señales indefinidas.';
    if (tr) keepVisible($('[data-scroll="ctl"]'), tr);
  }
  function renderJK(s) {
    const live = modeOf(s), mode = modePick === 'auto' ? live : modePick;
    for (const tb of $$('[data-tb]')) tb.hidden = tb.dataset.tb !== mode;
    $('[data-modenote]').textContent = modePick === 'auto' ? `Mostrando ${MODE_TXT[mode]}: el modo actual` : (mode === live ? `Mostrando ${MODE_TXT[mode]} (es el modo actual)` : `Mostrando ${MODE_TXT[mode]} · modo actual: ${MODE_TXT[live]}`);
    const tr = s.q == null ? null : $(`[data-tb="${mode}"] tr[data-q="${s.q}"]`);
    mark('.dz-jk tr', 'is-active', mode === live ? tr : null);
    mark('.dz-jk tr', 'is-here', mode !== live ? tr : null);
    if (s.q == null) { $('[data-jk-now]').textContent = '–'; $('[data-jk-txt]').textContent = 'Estado indefinido.'; return; }
    const r = exc[live][s.q];
    $('[data-jk-now]').textContent = `${s.q} → ${r.qn}`;
    const jk = [3, 2, 1, 0].map(i => `J${i}K${i}=${s['J' + i]}${s['K' + i]}`).join(' · ');
    $('[data-jk-txt]').textContent = `Modo ${MODE_TXT[live]}. En el próximo flanco Q pasa de ${bin(s.q)} a ${bin(r.qn)}. En el circuito ahora: ${jk}.`;
    if (tr) keepVisible($('[data-scroll="jk"]'), tr);
  }
  function renderKmap(s) {
    if (!km || !s) return;
    const m = mapById.get(mapId), ctl = m.group === 'Control';
    const idx = ctl ? ctlIndex(s) : s.q;
    km.mark(idx);
    const cell = idx == null ? null : m.cells[idx];
    $('[data-know]').textContent = idx == null ? '–' : `m${idx} → ${cell.dc ? 'X' : cell.sim}`;
    let t = idx == null ? 'Combinación indefinida.' : `${m.vars.map((v, i) => `${VAR_TXT[v] || v}=${bitsOf(idx, 4)[i]}`).join(', ')}.`;
    if (cell?.dc) t += ` En el diseño es X; el circuito real da ${cell.sim}.`;
    if (/^(up|dn)-/.test(m.id)) {
      const live = modeOf(s), mine = m.id.slice(0, 2);
      t += live === mine ? ' Es el mapa del modo activo: decide el próximo flanco.' : ` El modo activo es ${MODE_TXT[live]}: este mapa no actúa ahora.`;
    }
    $('[data-ktxt]').textContent = t;
  }
  function renderStates(s) {
    mark('.st-node', 'is-cur', s.q != null && s.q <= 9 ? st.nodes[s.q] : null);
    mark('.st-inode', 'is-cur', s.q != null && s.q > 9 ? st.invNodes[s.q] : null);
    const nx = next(s), lk = edgeKey(lastTr), nk = edgeKey(nx);
    for (const [k, g] of st.edges) {
      g.classList.toggle('is-last', k === lk);
      g.classList.toggle('is-next', k === nk && k !== lk);
      g.classList.toggle('is-conf', k === lk && lastTr.kind === 'conf');
    }
    $('[data-st-now]').textContent = s.q == null ? 'x' : `${s.q} · ${bin(s.q)}`;
    const last = $('[data-st-last]');
    last.textContent = trText(lastTr, false);
    last.dataset.kind = lastTr ? lastTr.kind : '';
    const n = $('[data-st-next]');
    n.textContent = nx ? `${trText(nx, true)} (LE=${s.LE}, LS=${s.LS})` : 'Estado indefinido.';
    n.dataset.kind = nx ? nx.kind : '';
  }
  // Mantiene la fila activa a la vista moviendo SÓLO el scroll interno (nunca la página).
  function keepVisible(wrap, el) {
    if (!wrap || wrap.clientHeight === 0) return;
    const head = wrap.querySelector('thead')?.offsetHeight || 0;
    const top = el.offsetTop, bottom = top + el.offsetHeight;
    if (top - head < wrap.scrollTop) wrap.scrollTop = Math.max(0, top - head - 8);
    else if (bottom > wrap.scrollTop + wrap.clientHeight) wrap.scrollTop = bottom - wrap.clientHeight + 8;
  }
  function render(s) {
    if (!s) return;
    cur = s;
    renderNow(s);
    if (tab === 'control') renderControl(s);
    else if (tab === 'jk') renderJK(s);
    else if (tab === 'kmap') renderKmap(s);
    else renderStates(s);
  }

  /* ───────────── tooltips ───────────── */
  function tipHTML(el) {
    const k = el.dataset.dtip;
    if (k === 'ctl') {
      const r = tables.control[Number(el.dataset.m)], dc = CTRL_DC.includes(r.m);
      return `<strong>Fila m${r.m}: LE=${r.in.LE} LS=${r.in.LS} LLENO=${r.in.LLENO} VACÍO=${r.in.VACIO}</strong><span>${esc(ACTION(r, dc))}. Salidas simuladas: UP=${r.out.UP}, DN=${r.out.DN}, CONF=${r.out.CONF}, RECH=${r.out.RECH}.${dc ? ' En el diseño esta fila es indiferente (X).' : ''}</span>`;
    }
    if (k === 'jkcell') {
      const tr = el.closest('tr'), mode = el.closest('tbody').dataset.tb, r = exc[mode][Number(tr.dataset.q)], key = el.dataset.k;
      const i = Number(key[1]), a = (r.q >> i) & 1, b = (r.qn >> i) & 1;
      return `<strong>${key} = ${r.jk[key]} (Q${i}: ${a} → ${b})</strong><span>${r.dc[key] ? `En el diseño era X (para ${a} → ${b} sólo importa ${key[0] === 'J' ? 'K' : 'J'}); el circuito da ${r.jk[key]}.` : r.q > 9 ? 'Estado no válido: INV = 1 fuerza J = 0 y K = 1 (va a 0).' : `Valor necesario para que Q${i} pase de ${a} a ${b}.`}</span>`;
    }
    if (k === 'jk') {
      const mode = el.closest('tbody').dataset.tb, r = exc[mode][Number(el.dataset.q)];
      return `<strong>${r.q} (${bin(r.q)}) → ${r.qn} (${bin(r.qn)})</strong><span>Modo ${MODE_TXT[mode]}. ${r.q > 9 ? 'Estado no válido: el corrector INV lo lleva a 0000 en el siguiente flanco.' : 'J/K obtenidos simulando logica_JK.'}</span>`;
    }
    if (k === 'kcell') {
      const m = mapById.get(mapId), c = m.cells[Number(el.dataset.m)], b = bitsOf(c.m, 4);
      return `<strong>${esc(m.title)} · m${c.m}</strong><span>${m.vars.map((v, i) => `${VAR_TXT[v] || v}=${b[i]}`).join(', ')}. Simulado: ${c.sim}. ${c.dc ? 'Diseño: X (indiferente).' : `Ecuación: ${c.design}.`}</span>`;
    }
    if (k === 'node') {
      const q = Number(el.dataset.q);
      return q > 9 ? `<strong>Estado ${q} (${bin(q)}) no válido</strong><span>No se alcanza contando. Si apareciera, INV = 1 y el siguiente flanco lo lleva a 0000.</span>`
        : `<strong>Estado ${q} (${bin(q)})</strong><span>${q} ${q === 1 ? 'auto' : 'autos'} dentro${q === 9 ? ' · LLENO' : q === 0 ? ' · VACÍO' : ''}.</span>`;
    }
    if (k === 'edge') {
      const d = el.dataset, from = d.from, to = d.to;
      return {
        up: `<strong>${from} → ${to} · LE LS = 10</strong><span>Entra un auto: UP = 1, el contador sube.</span>`,
        dn: `<strong>${from} → ${to} · LE LS = 01</strong><span>Sale un auto: DN = 1, el contador baja.</span>`,
        ret: `<strong>${from} → ${from} · LE LS = 00 u 11</strong><span>00: sin solicitudes, retiene. 11: CONFLICTO, no cambia.</span>`,
        rech: `<strong>RECHAZO en ${from}</strong><span>${from === '9' ? 'LE LS = 10 con LLENO: no entra.' : 'LE LS = 01 con VACÍO: no sale.'} El conteo no cambia y se registra RECHAZO.</span>`,
        inv: '<strong>Corrector síncrono</strong><span>Desde 10–15, INV = 1 fuerza J = 0 y K = 1: el siguiente flanco lleva a 0000.</span>',
      }[d.kind];
    }
    if (k === 'invalid') return '<strong>Estados 10–15 (1010–1111)</strong><span>No válidos en BCD. INV = Q3·(Q2 + Q1) los detecta y el siguiente flanco los lleva a 0000.</span>';
    return '';
  }
  let tipEl = null;
  const onOver = e => { const el = e.target.closest?.('[data-dtip]'); if (!el || !root.contains(el)) { if (tipEl) { tipEl = null; tip.hide(); } return; } tipEl = el; tip.show(tipHTML(el), e.clientX, e.clientY); };
  const onMove = e => { if (tipEl) tip.show(tipHTML(tipEl), e.clientX, e.clientY); };
  const onOut = e => { if (tipEl && !tipEl.contains(e.relatedTarget)) { tipEl = null; tip.hide(); } };
  root.addEventListener('pointerover', onOver);
  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerout', onOut);

  /* ───────────── arranque ───────────── */
  showMap(mapId);
  const first = logic.snapshot();
  track(first);
  render(first);
  root.dataset.coherent = String(coherentAll);

  return {
    update(s) { track(s); if (active) render(s); },
    setActive(on) { active = Boolean(on); if (active) render(logic.snapshot()); else tip.hide(); },
    destroy() { unsub?.(); root.removeEventListener('pointerover', onOver); root.removeEventListener('pointermove', onMove); root.removeEventListener('pointerout', onOut); tip.hide(); container.replaceChildren(); },
    /** Para pruebas y depuración: datos ya calculados (no se recalculan). */
    info: () => ({source, maps: maps.length, coherent: coherentAll, tab, mapId, lastTransition: lastTr && {...lastTr}}),
    selectTab, showMap,
  };
}
