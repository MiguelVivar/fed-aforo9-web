// Parser XML mínimo (sin dependencias) para archivos .circ de Logisim.
// Mismo código en navegador y en node: elementos, atributos, texto y entidades básicas.

const ENT = {lt: '<', gt: '>', amp: '&', quot: '"', apos: "'"};

export function decodeEntities(s) {
  if (s.indexOf('&') < 0) return s;
  return s.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (m, e) => {
    if (e[0] === '#') {
      const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENT[e] ?? m;
  });
}

/** Devuelve el elemento raíz: {tag, attrs, children:[elementos], text} */
export function parseXml(src) {
  const root = {tag: '#document', attrs: {}, children: [], text: ''};
  const stack = [root];
  let i = 0;
  const n = src.length;
  while (i < n) {
    const lt = src.indexOf('<', i);
    const textEnd = lt < 0 ? n : lt;
    if (textEnd > i) {
      const t = src.slice(i, textEnd);
      if (t.trim()) stack[stack.length - 1].text += decodeEntities(t);
    }
    if (lt < 0) break;
    if (src.startsWith('<!--', lt)) {
      const e = src.indexOf('-->', lt + 4);
      if (e < 0) throw new Error('XML: comentario sin cerrar');
      i = e + 3;
      continue;
    }
    if (src.startsWith('<?', lt)) {
      const e = src.indexOf('?>', lt + 2);
      if (e < 0) throw new Error('XML: instrucción sin cerrar');
      i = e + 2;
      continue;
    }
    if (src.startsWith('<![CDATA[', lt)) {
      const e = src.indexOf(']]>', lt + 9);
      if (e < 0) throw new Error('XML: CDATA sin cerrar');
      stack[stack.length - 1].text += src.slice(lt + 9, e);
      i = e + 3;
      continue;
    }
    if (src.startsWith('<!', lt)) {
      const e = src.indexOf('>', lt + 2);
      i = e + 1;
      continue;
    }
    if (src[lt + 1] === '/') {
      const e = src.indexOf('>', lt);
      const tag = src.slice(lt + 2, e).trim();
      const top = stack.pop();
      if (!top || top.tag !== tag) throw new Error(`XML: cierre </${tag}> inesperado (abierto <${top && top.tag}>)`);
      i = e + 1;
      continue;
    }
    // etiqueta de apertura
    let j = lt + 1;
    while (j < n && !/[\s/>]/.test(src[j])) j++;
    const tag = src.slice(lt + 1, j);
    const attrs = {};
    for (;;) {
      while (j < n && /\s/.test(src[j])) j++;
      if (src[j] === '>' || src[j] === '/') break;
      let k = j;
      while (k < n && !/[\s=/>]/.test(src[k])) k++;
      const name = src.slice(j, k);
      while (k < n && /\s/.test(src[k])) k++;
      if (src[k] !== '=') throw new Error(`XML: atributo ${name} sin valor en <${tag}>`);
      k++;
      while (k < n && /\s/.test(src[k])) k++;
      const q = src[k];
      if (q !== '"' && q !== "'") throw new Error(`XML: valor sin comillas en <${tag}>`);
      const e = src.indexOf(q, k + 1);
      attrs[name] = decodeEntities(src.slice(k + 1, e));
      j = e + 1;
    }
    const el = {tag, attrs, children: [], text: ''};
    stack[stack.length - 1].children.push(el);
    if (src[j] === '/') {
      i = src.indexOf('>', j) + 1;
    } else {
      stack.push(el);
      i = j + 1;
    }
  }
  if (stack.length !== 1) throw new Error(`XML: <${stack[stack.length - 1].tag}> sin cerrar`);
  const top = root.children[0];
  if (!top) throw new Error('XML vacío');
  return top;
}
