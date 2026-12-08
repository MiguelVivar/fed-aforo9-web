# Aforo9
Identidad aprobada: asfalto oscuro y amarillo señalética; verde VACÍO, rojo LLENO (LEDs de proyector: #3ee06a / #ff5a4e, ámbar CONFLICTO, naranja RECHAZO). Tipografía local Segoe UI / Consolas: sin fuentes remotas.

v2 = aplicación a pantalla completa: barra superior compacta (marca, logos UNICA/FIS, pestañas 3D · Circuito · Cronograma, aforo, demo, traza, ayuda, pantalla completa) y escenario que ocupa el resto. Panel de control flotante a la derecha, plegable a pastilla; la cámara 3D desplaza su centro óptico para que la maqueta quede centrada en el área libre (también sobre los subtítulos de la demo). Tamaño base fluido `clamp(15px, .36vw + 10px, 18px)`; a alturas ≤ 860 px el panel se compacta para caber sin scroll a 1366×768. Subtítulos de la demo ≥ 20 px. Bajo 900 px todo se apila con scroll de página.

Maqueta procedural WebGL (sin modelos remotos): nueve plazas, autos variados, caseta, barrera, farolas, tótem 7 segmentos y franja de flujo de señales con pulsos reales. Ayuda contextual por tooltip en 3D, panel y vista Circuito. No se inventan sensores individuales ni conexión a Logisim.
