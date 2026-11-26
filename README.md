# Aforo9 — maqueta 3D offline

Maqueta didáctica del control de aforo (nueve plazas), Proyecto Integrador 2P de Fundamentos de Electrónica Digital. UNICA · FIS · VII ciclo B.

## Abrir sin instalar ni conectarse

Abra **`index.html` con doble clic** en Edge, Chrome o Firefox con WebGL 2 habilitado. Mantenga `assets/` y `styles.css` junto a `index.html`. No necesita servidor, Node, CDN, fuentes externas ni Internet. `assets/app.js` es un bundle clásico local de Three.js y la aplicación. Se versiona deliberadamente para distribuir el artefacto offline. Los logos institucionales proceden de los recursos del primer parcial; no implican una licencia abierta de uso de marca.

La escena usa geometría 3D real WebGL: nueve plazas, vehículos, caseta, barrera, árboles, demarcación y un panel de siete segmentos. El estado arranca en cero (sin coches ficticios precargados).

## Operación

1. **ENTRADA** emite un pulso E; **SALIDA**, un pulso S. Al soltar, la solicitud sigue retenida en LE/LS si CLK=0 y RESET=0.
2. **CLK ↑↓** aplica un ciclo completo. Solo el flanco de subida modifica el conteo, muestreando las solicitudes previas y borrándolas después.
3. **E + S** permite probar CONFLICTO. Entrada en 9 o salida en 0 produce RECHAZO. Los dos indicadores conservan el resultado del último flanco.
4. **RESET** es asíncrono. El banco de pruebas permite mantenerlo activo y controlar CLK alto/bajo por separado.
5. En **Paso a paso**, capture una solicitud, observe J/K y pulse **Siguiente fase** para subir el reloj; vuelva a pulsar para bajarlo.
6. **Perspectiva / Planta** cambian la cámara. También se puede arrastrar la escena. Los controles tienen acceso por teclado.
7. **Exportar CSV** descarga hasta las últimas 100 operaciones de la sesión. No se envían datos a ningún servicio.

El banco de pruebas permite inyectar estados 10–15, que se recuperan a 0 en el siguiente flanco. Esa inyección es didáctica, no una entrada del circuito. En esos estados el decodificador y los detectores de extremos pueden presentar valores indiferentes; INV identifica el estado inválido.

## Contrato de simulación

**Reproducción lógica independiente; no hay conexión en vivo a Logisim ni sensores físicos.** Los autos muestran la ocupación total, no un sistema de asignación de plazas. Cada transición aceptada mueve un vehículo existente por el carril y la barrera hasta su plaza, o desde ella hasta el exterior. El aforo lógico y los indicadores cambian inmediatamente al flanco; la trayectoria es una representación didáctica posterior, no temporización mecánica ni sensores adicionales. Durante una salida puede haber más coches visibles que aforo objetivo; `visibleCars` cuenta los objetos reales, `targetCars` el objetivo y `movingCars` las trayectorias activas. Las ráfagas se representan simultáneamente (sin simulación de colisiones): una orden opuesta reorienta el mismo auto desde su posición actual, sin duplicarlo. RESET, inyección inválida y recarga cancelan las trayectorias; movimiento reducido aplica el estado final sin animación. Rechazo, conflicto y retención no inician recorridos. No se promete antirrebote ni un evento por pulsación sostenida: una entrada mantenida puede volver a capturarse al bajar CLK.

Las ecuaciones provienen, sin editarlo, de `../generador/logica.py`. El exportador guarda sus términos mínimos y SHA-256 en `src/equations.json`. La implementación JavaScript evalúa esos términos y aplica la ecuación característica JK. Las transiciones se contrastan con `paso_reloj`, modelo Python de alto nivel; no se inventan lecturas de Logisim. Las pruebas directas del `.circ` pertenecen al generador central y no se vuelven a ejecutar desde esta carpeta.

## Desarrollo y verificación

```sh
npm ci
python -B tests/export_reference.py  # requiere el generador del proyecto padre
npm test
npm run build
npm run test:browser                # Edge Windows instalado
npm run test:motion                 # observa mallas/matrices reales, no solo stats
```

El repo conserva `tests/reference.json`; `npm test` no necesita Python ni el proyecto padre. `npm run build` produce tanto `assets/app.js` (doble clic) como `dist/` (publicación estática). El despliegue excluye fuentes, pruebas y evidencias del directorio público.

- `tests/results/model.tap`: resultados reales de 64 combinaciones estado × solicitudes, 18 casos académicos y pruebas temporales.
- `tests/results/browser-offline.json`: pruebas con Edge real, `file://`, red desactivada, teclado, touch emulado, estados y geometría responsive.
- `tests/screenshots/`: capturas 320, 390, 768, 1024 y 1440 px, vista de planta y aforo lleno.
- `tests/results/INFORME.md`: resumen de resultados y límites de verificación.

Para verificar la publicación con el mismo recorrido:

```sh
AFORO_URL=https://fed-aforo9-web.vercel.app npm run test:browser
AFORO_URL=https://fed-aforo9-web.vercel.app npm run test:motion
```

## Publicación y privacidad

Repositorio solicitado: `MiguelVivar/fed-aforo9-web` (privado). Vercel se configura como hosting estático. `noindex,nofollow,noarchive` está en el HTML y en el encabezado `X-Robots-Tag`. **Noindex no equivale a autenticación:** quien conozca la URL puede abrir el sitio público. No se publican secretos ni telemetría.

Three.js: licencia MIT conservada en `assets/THREE-LICENSE.txt`. Dependencias y versiones fijadas en `package-lock.json`. Sin instalaciones globales.
