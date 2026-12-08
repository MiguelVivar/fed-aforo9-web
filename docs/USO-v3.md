# Uso de Aforo9 v3

Abra index.html con Edge/Chrome y WebGL 2. Mantenga styles.css, design.css y assets/ junto a él. No requiere servidor ni Internet. El XML del .circ está embebido en assets/app.js.

## Cinco vistas

1. Maqueta 3D: ocupación, recorridos, día/noche, cámaras y tótem.
2. Circuito: geometría del .circ, zoom, ajustar y doble clic para entrar a bloques. El halo amarillo marca redes y subcircuitos que cambiaron en la última acción, no un tiempo de propagación físico.
3. Cronograma: formas de onda y exportación CSV/PNG; escala de pasos, no tiempo físico.
4. Diseño: pestañas Control, Excitación JK, Karnaugh y Estados. Tablas obtenidas simulando los subcircuitos y contrastadas con los CSV nativos en tests/analisis/. Treinta mapas con agrupamientos del diseño y X diferenciadas de los valores reales del circuito. Fila/celda activa y transición del último flanco resaltadas.
5. Dividida: 3D y Circuito simultáneos, sincronizados.

En Diseño/Circuito/Dividida el panel arranca plegado: P lo abre. Los atajos funcionan también con el panel cerrado. Reloj y Escena son grupos desplegables para caber en pantallas bajas.

## Controles de exposición

M: modo presentador, letras grandes y aviso del último evento.
K: alto contraste, también en tablas y cronograma.
U: sonidos sintetizados locales; apagados por defecto. No se crea AudioContext hasta un gesto del usuario. Se recuerdan las preferencias de sonido, calidad, presentador y contraste.
Calidad en panel o ayuda: Automática, Alta, Media, Baja. Automática parte de Baja en GPU de software; en GPU acelerada puede bajar tras dos ventanas de fps bajos. Alta: sombras 2048 y DPR hasta 2; Media: 1024 y hasta 1,5; Baja: sin sombras y DPR 1. Sólo afecta la representación, nunca la lógica.

Escenarios rápidos (menú o Mayús+1…5):
- 3 entran y 1 sale: RESET y 0→1→2→3→2.
- Llenar hasta 9: parte del aforo actual.
- Conflicto en 5: lleva a 5 y aplica ambas solicitudes.
- Rechazo en 0: RESET y SALIDA.
- Rechazo en 9: lleva a 9 y pide otra ENTRADA.

Esc, RESET u otra acción lógica cancelan; el reloj automático se pausa durante el escenario y se reanuda al terminar. El paso de la demo guiada «3 entran y 1 sale» parte de 1, no de RESET: 1→2→3→4→3. Hay once pasos guiados.

Otros atajos: E entrada, S salida, C ciclo de reloj, R reset, F pantalla completa, L día/noche, P panel, T traza, ? ayuda. Demo: Espacio pausa/continúa, N siguiente, A anterior.

## Interpretación y límites

Se simula el .circ en JavaScript; no es Logisim ejecutándose ni hay sensores físicos conectados. No se demuestra antirrebote, sincronización eléctrica ni equivalencia temporal. La lógica original no cambia: cada latch guarda una solicitud, no una cola. Como máximo ±1 por flanco; entrada y salida a la vez generan CONFLICTO sin cambiar el aforo.

La tabla JK muestra el bloque aislado, módulo 10. En el sistema completo el control bloquea UP en 9 y DN en 0: no hay salto circular 9↔0. Los estados 10–15 se explican pero no se inyectan desde la UI. Autos, barrera y pulsos luminosos son didácticos.

## Verificación reproducible

npm test: modelo, motor .circ, CSV nativos, mapas, escenarios, avisos y política de calidad.
npm run test:browser: todas las vistas/modos, demo, escenarios, botones y teclado.
npm run test:motion: coordenadas y matrices reales de autos, ruedas y cámara.
npm run test:design: estados, celdas y halos por file:// y HTTP con CSP.
npm run test:integration: shell integrado, responsive, renderer real y llamadas reales a WebAudio.
npm run test:csp: dist/ con las cabeceras de vercel.json.
npm run capture: capturas 1920×1080 y 1366×768.

AFORO_URL permite repetir browser/motion/integration contra producción. AFORO_WEB_ROOT permite que integration pruebe la copia extraída de un ZIP. Evidencias en tests/results/; no equivalen a prueba con el proyector físico ni a Safari real.
