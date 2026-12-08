/** Textos de ayuda contextual (tooltip) para bloques, señales y objetos de la maqueta. */
export const INFO = {
  // Bloques del circuito (subcircuitos del .circ)
  captura: ['captura', 'Memoria de solicitudes. Dos latch SR guardan los pulsos de ENTRADA y SALIDA mientras CLK = 0 y RESET = 0; salen como LE y LS. El flanco de reloj los borra.'],
  latch_SR: ['latch_SR', 'Biestable SR con compuertas NOR. S = 1 fija la salida en 1 y la conserva al soltar el pulso; R = 1 la borra.'],
  control: ['control', 'Lógica combinacional de decisión. Con LE, LS, LLENO y VACÍO genera UP (sumar), DN (restar), CONF (LE y LS a la vez) y RECH (entrada en 9 o salida en 0).'],
  contador_JK: ['contador_JK', 'Contador síncrono de 4 bits con flip-flops JK. En cada flanco de subida aplica UP o DN; RESET lo lleva a 0000 de forma asíncrona.'],
  logica_JK: ['logica_JK', 'Ecuaciones de excitación J/K de cada bit, simplificadas por mapas de Karnaugh para contar hacia arriba o hacia abajo.'],
  estado: ['estado', 'Detector de extremos: LLENO = 1 cuando Q = 1001 (9) y VACÍO = 1 cuando Q = 0000 (0).'],
  eventos: ['eventos', 'Registra CONFLICTO y RECHAZO en flip-flops: el indicador se conserva hasta el siguiente flanco o RESET.'],
  bcd_7seg: ['bcd_7seg', 'Decodificador BCD a 7 segmentos: convierte Q3..Q0 en los segmentos a–g del display.'],
  // Señales
  ENTRADA: ['ENTRADA (E)', 'Pulsador de solicitud de entrada. Es un pulso: al soltarlo, la solicitud queda guardada en LE.'],
  SALIDA: ['SALIDA (S)', 'Pulsador de solicitud de salida. Es un pulso: al soltarlo, la solicitud queda guardada en LS.'],
  CLK: ['CLK', 'Reloj del sistema. Sólo el flanco de subida (0 → 1) cambia el conteo; con CLK = 1 la captura está bloqueada.'],
  RESET: ['RESET', 'Reinicio asíncrono: Q = 0000, borra LE, LS, CONFLICTO y RECHAZO sin esperar al reloj.'],
  LE: ['LE', 'Latch de entrada: 1 = hay una solicitud de entrada pendiente para el próximo flanco.'],
  LS: ['LS', 'Latch de salida: 1 = hay una solicitud de salida pendiente para el próximo flanco.'],
  UP: ['UP', 'Salida del bloque control: 1 = el próximo flanco suma un auto (sólo LE, y no LLENO).'],
  DN: ['DN', 'Salida del bloque control: 1 = el próximo flanco resta un auto (sólo LS, y no VACÍO).'],
  Q: ['Q3..Q0', 'Estado del contador en BCD (0000 a 1001). Es el aforo: cuántos autos hay dentro.'],
  LLENO: ['LLENO', 'Bloque estado: 1 cuando Q = 9. Bloquea nuevas entradas.'],
  VACIO: ['VACÍO', 'Bloque estado: 1 cuando Q = 0. Bloquea nuevas salidas.'],
  CONFLICTO: ['CONFLICTO', 'Bloque eventos: 1 si en el último flanco había LE = LS = 1. El conteo no cambia.'],
  RECHAZO: ['RECHAZO', 'Bloque eventos: 1 si el último flanco pidió entrar con LLENO o salir con VACÍO.'],
  // Objetos de la maqueta 3D
  caseta: ['Caseta de control', 'Representación didáctica de la entrada. Los pulsadores ENTRADA, SALIDA y CLK son los de la interfaz: no hay sensores reales.'],
  barrera: ['Barrera', 'Animación didáctica: se levanta mientras un auto aceptado entra o sale. No es una salida del circuito.'],
  pulsadores: ['Pulsadores', 'ENTRADA, SALIDA y CLK: las mismas acciones que los botones del panel y las teclas E, S y C.'],
  display: ['Display de 7 segmentos', 'Muestra Q en decimal. Cada segmento a–g lo enciende el bloque bcd_7seg.'],
  totem: ['Tótem de aforo', 'Display de 7 segmentos y LEDs VACÍO, LLENO, CONFLICTO y RECHAZO, conectados a las señales reales de la simulación.'],
  plazas: ['Plazas', 'Nueve plazas numeradas. Los autos representan el conteo total, no sensores por plaza.'],
  auto: ['Auto', 'Representación didáctica del aforo: un auto aceptado recorre el carril cuando el flanco cambia Q.'],
  'cable-E': ['Cable ENTRADA → captura', 'Un pulso luminoso viaja cuando cambia LE (la solicitud de entrada queda capturada o se consume).'],
  'cable-S': ['Cable SALIDA → captura', 'Un pulso luminoso viaja cuando cambia LS.'],
  'cable-CLK': ['Cable CLK → contador', 'Un pulso viaja en cada flanco de subida del reloj.'],
  'cable-LE': ['LE: captura → control', 'Solicitud de entrada memorizada. Brilla mientras LE = 1.'],
  'cable-LS': ['LS: captura → control', 'Solicitud de salida memorizada. Brilla mientras LS = 1.'],
  'cable-UP': ['UP: control → contador', 'Orden de sumar. Brilla mientras UP = 1.'],
  'cable-DN': ['DN: control → contador', 'Orden de restar. Brilla mientras DN = 1.'],
  'cable-Q': ['Q3..Q0: contador → bcd_7seg', 'Bus de 4 bits con el estado. Un pulso viaja cuando cambia Q.'],
  'cable-SEG': ['a–g: bcd_7seg → display', 'Segmentos del display. Un pulso viaja cuando cambia el número mostrado.'],
  // Modos de exposición (barra superior)
  presenter: ['Modo presentador (M)', 'Texto y números más grandes para el proyector y un aviso grande del último evento: entrada, salida, RECHAZO, CONFLICTO o RESET.'],
  contrast: ['Alto contraste (K)', 'Paleta de contraste alto (WCAG AA) en toda la aplicación: barra, panel, pestañas y cronograma.'],
  sound: ['Sonidos (U)', 'Sonidos sintetizados en el navegador: barrera al aceptar, clic en cada flanco de reloj y alerta en RECHAZO o CONFLICTO. Desactivados por defecto.'],
};

export function infoHTML(key) {
  const item = INFO[key];
  if (!item) return null;
  const esc = s => String(s).replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]));
  return `<strong>${esc(item[0])}</strong><span>${esc(item[1])}</span>`;
}
