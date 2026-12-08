# Verificación de Aforo9 v3

Alcance: sólo web y su distribución offline. El informe, la presentación y el archivo .circ evaluado no se modifican. Especificación: SPEC-v3.md; controles: USO-v3.md.

## Ejecución local sobre el artefacto construido

- `npm run build`: bundle offline y dist/ generados con éxito.
- `npm test`: 106 pruebas, 0 fallos. Incluye 1562 vectores nativos de Logisim y detección de cuatro mutaciones del .circ en memoria.
- `tests/design.test.mjs` (incluido en npm test): tablas completas de control, estado, logica_JK y bcd_7seg iguales a los CSV nativos; 30 mapas coherentes, 234 celdas definidas contrastadas y 246 indiferencias identificadas. Una AND cambiada por OR en control rompe la comparación con el CSV y la coherencia de mapas.
- `tests/browser.mjs`: 158 comprobaciones, sin excepciones ni errores de consola, sin solicitudes HTTP por file://. Incluye los cinco escenarios, cancelación, demo completa, vistas, modos y preferencias.
- `tests/motion.mjs`: 38 comprobaciones sobre mallas/matrices de Three.js, ruedas, cámara cinematográfica, vista dividida y escenario; sin errores ni solicitudes HTTP.
- `tests/design.mjs`: 17 pasos, 0 fallos, 30 capturas del módulo; también bajo HTTP con la CSP de producción.
- `tests/integration-v3.mjs`: 73 comprobaciones sobre la aplicación completa y 16 capturas. Observa directamente el WebGLRenderer y las llamadas a AudioContext/createOscillator, además del DOM de tablas y estados. Matriz: cinco vistas × presentador sí/no × anchuras 1920, 1366, 1024, 768 y 390. La misma prueba pasa sobre la copia extraída del ZIP (73).
- `tests/csp.mjs`: 10 recorridos/grupos de modos con cabeceras reales de vercel.json, 0 errores CSP/consola.
- `tests/circ-render.mjs`: renderizado de todos los circuitos correcto.
- `tests/capture.mjs`: 30 capturas integradas a 1920×1080 y 1366×768, 0 errores y 0 solicitudes HTTP.
- Auditoría externa `generador/verificar_web_v2.mjs`: 18 casos del motor y 17 de UI coinciden con valores observados en Logisim. El caso que mantiene ENTRADA durante CLK alto no tiene control en la UI y se prueba sólo en el motor.

## Correcciones encontradas en la integración

- La prueba de movimiento intentaba pulsar un control dentro del grupo Escena cerrado. Ahora abre el grupo por la UI y despliega el panel antes de pulsar botones en Dividida.
- Presentador a 390 px desbordaba 40 px: las cinco pestañas ahora envuelven sin ocultarse. La auditoría estuvo en rojo antes de corregirlo.
- El aviso largo de Diseño se solapaba con la pastilla de panel: se reserva su ancho y se mide la altura del aviso para reservar espacio inferior. Hay aserciones de separación y texto completo.
- La regla genérica de contraste dejaba negras las muestras de la leyenda del diagrama: se restauran amarillo, cian y rojo con selectores específicos.
- Se retiraron del texto de la demo las afirmaciones de inmunidad a pulsos sostenidos y garantía física por tener reloj rápido. El circuito no cambia.

## Distribución y evidencia

Se regeneró el ZIP de avance incluyendo design.css. El empaquetador compara hashes de documentos y .circ con los registros originales; valida los PDF/Office/PNG, extrae el ZIP y vuelve a ejecutar Logisim nativo: 1562 correctos, 0 fallos. Además ejecuta la web extraída sin red.

Las capturas revisadas están en tests/screenshots/v3/; las del módulo aislado quedan fuera del repo en scratch. Los resultados versionados se redactan con tests/redact-results.mjs (conserva originales crudos fuera del repo). Las pruebas pueden volver a escribir rutas locales; redactar antes de versionar.

## Límites explícitos

Edge headless en esta máquina no prueba el proyector, altavoces o Safari físico. WebAudio se verificó por osciladores programados y finalizados, no por escucha humana. La política de fps se prueba de forma determinista; la GPU de software se ejercita realmente en Edge, pero no se certifica rendimiento de otra PC. Un mapa del bloque JK aislado puede mostrar módulo 10; el control del sistema completo bloquea 9↔0. No se demuestra temporización eléctrica, antirrebote ni conexión viva con Logisim.

La publicación se cierra por PR con checks de Vercel/GitGuardian para el HEAD exacto, squash y auditoría posterior de producción (incluidos hashes del HTML, ambos CSS y bundle). Sus resultados se conservan en el registro externo de publicación; este documento recoge la verificación previa a publicar.
