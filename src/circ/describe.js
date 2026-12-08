// Descripciones breves (español) de cada circuito y tipo de componente, para la ayuda al pasar el cursor.

const CIRCUITS = {
  main: {titulo: 'Sistema completo (main)',
    texto: 'Circuito principal del control de aforo (capacidad 9). Encadena captura → control → contador J-K módulo 10 → decodificador BCD a 7 segmentos, con los indicadores LLENO, VACÍO, CONFLICTO y RECHAZO. Entradas: ENTRADA, SALIDA, CLK y RESET.'},
  captura: {titulo: 'A. Captura de solicitudes',
    texto: 'Dos latches SR (NOR) guardan las solicitudes ENTRADA y SALIDA mientras CLK = 0 (LE y LS). HAB = (CLK + RESET)\' habilita el registro y BORRA = CLK + RESET las libera después del flanco; S = R = 1 nunca ocurre.'},
  latch_SR: {titulo: 'Latch SR con compuertas NOR',
    texto: 'Dos NOR realimentadas: Q = (R + nQ)\' y nQ = (S + Q)\'. S = 1 pone Q = 1, R = 1 pone Q = 0 y S = R = 0 retiene el valor. Es memoria asíncrona: depende de la realimentación, no de un reloj.'},
  control: {titulo: 'B. Control',
    texto: 'Lógica combinacional que decide la acción a partir de LE, LS, LLENO y VACÍO: UP = LE·LS\'·LLENO\', DN = LE\'·LS·VACIO\', CONF = LE·LS y RECH = LE·LS\'·LLENO + LE\'·LS·VACIO.'},
  estado: {titulo: 'Estados extremos',
    texto: 'Detecta los extremos del conteo: LLENO = Q3·Q0 (estado 9) y VACÍO = Q3\'·Q2\'·Q1\'·Q0\' (estado 0), simplificados con indiferencias 1010-1111.'},
  contador_JK: {titulo: 'C. Contador J-K módulo 10',
    texto: 'Contador síncrono ascendente/descendente de 4 flip-flops J-K disparados por flanco de subida de CLK. RESET asíncrono lleva el estado a 0000. Con UP = DN = 0 el estado se retiene.'},
  logica_JK: {titulo: 'Lógica de excitación J-K',
    texto: 'Calcula J y K de cada flip-flop: Ji = INV\'·(UP·Ji↑ + DN·Ji↓) y Ki = INV + UP·Ki↑ + DN·Ki↓. INV = Q3·(Q2 + Q1) lleva los estados inválidos 1010-1111 hacia 0000.'},
  eventos: {titulo: 'Registro de eventos',
    texto: 'Dos J-K usados como biestable D (J = X, K = X\') guardan CONFLICTO y RECHAZO en el flanco de CLK; se mantienen hasta el siguiente flanco o hasta RESET.'},
  bcd_7seg: {titulo: 'D. Decodificador BCD a 7 segmentos',
    texto: 'Convierte Q3..Q0 (0-9) en los segmentos a..g de un display de cátodo común (1 enciende). Ecuaciones minimizadas con mapas de Karnaugh e indiferencias 1010-1111.'},
  contraste_bcd: {titulo: 'Contraste del decodificador',
    texto: 'Compara el decodificador propio (a..g) con el decodificador BCD integrado de Logisim (ia..ig); para 0-9 ambas salidas deben coincidir.'},
};

const KINDS = {
  AND: 'Compuerta AND: su salida vale 1 sólo si todas sus entradas valen 1.',
  OR: 'Compuerta OR: su salida vale 1 si alguna entrada vale 1.',
  NOR: 'Compuerta NOR: OR negada; vale 1 sólo si todas sus entradas valen 0.',
  NAND: 'Compuerta NAND: AND negada.',
  XOR: 'Compuerta XOR: vale 1 si las entradas son distintas.',
  NOT: 'Inversor (NOT): entrega el complemento de su entrada.',
  jk: 'Flip-flop J-K con flanco de subida: 00 retiene, 01 pone 0, 10 pone 1, 11 conmuta. R pone 0 de forma asíncrona.',
  pin: 'Pin del circuito: entrada o salida del bloque.',
  tunnel: 'Túnel: conecta todos los puntos con la misma etiqueta dentro de este circuito, sin dibujar el cable.',
  splitter: 'Splitter: reúne 4 cables de 1 bit en un bus de 4 bits (o los separa).',
  led: 'LED indicador: se enciende con 1.',
  seg7: 'Display de 7 segmentos: cada entrada a..g enciende su segmento con 1.',
  hex: 'Display hexadecimal de Logisim: muestra el valor del bus de 4 bits.',
  bcd7: 'Decodificador BCD a 7 segmentos integrado de Logisim (biblioteca BFH).',
  wire: 'Cable: verde claro = 1, verde oscuro = 0, azul = sin valor, rojo = error, negro = bus.',
  text: 'Texto de documentación del circuito.',
};

/** describe(nombre) → {titulo, texto}. Acepta nombre de subcircuito, operación de compuerta o tipo de componente. */
export function describe(name) {
  if (!name) return null;
  const base = String(name).replace(/#\d+$/, '');
  if (CIRCUITS[base]) return {...CIRCUITS[base]};
  const k = base.replace(/ Gate$/, '');
  if (KINDS[k]) return {titulo: base, texto: KINDS[k]};
  return null;
}

export const DESCRIPTIONS = CIRCUITS;
