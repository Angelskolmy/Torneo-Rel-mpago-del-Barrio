# Bitácora · Torneo Relámpago del Barrio

Este documento describe las estructuras y el comportamiento que se observan actualmente en el código. Los resultados de prueba están marcados como **Pendiente** hasta que alguien ejecute el caso y registre el resultado real; no se inventan fechas ni responsables.

## 1. Equipo

**Célula provisional Ra**

- Felipe Rojas
- Ángel Augusto Bernal Zárate — líder
- Mariana Sofía López
- Elver Romero

La distribución de tareas por integrante todavía está por confirmar.

## 2. Acuerdos y estructuras actuales

| Tema | Implementación actual |
|---|---|
| Entorno | JavaScript en Node.js, módulos ES (`import`/`export`) y `prompt-sync`. |
| Punto de entrada | `Resultados.js`, en la raíz del proyecto. |
| Equipos | `Db_equipos` es un arreglo de nombres. La tabla de posiciones es un arreglo de objetos de equipo. |
| Partidos | `DB_partidos` es un `Map`; cada partido contiene `idLocal`, `idVisitante`, `golesLocal` y `golesVisitante`. |
| Jugadores | `Db_Jugadores` es un `Map`; cada valor contiene `Nombre`, `Equipo`, `Goles` y `Destacado`. |
| Relaciones | Los partidos y jugadores identifican a los equipos por nombre, no por el índice del arreglo. |
| Registro | `registrarPartido` actualiza las estadísticas de los dos equipos de la tabla. La lista `registrados` evita volver a registrar el mismo ID durante esa ejecución. |
| Persistencia | Los cambios se mantienen solo en memoria y se pierden al cerrar Node.js. |
| Generación manual | Acepta marcadores enteros de 0 a 10, inclusive. |
| Generación automática | Ofrece 50, 100, 1.000 o 10.000 partidos; `Math.floor(Math.random() * 10)` produce goles de 0 a 9. |

## 3. Registro del trabajo verificable en el código

| Archivo | Implementación observada | Observaciones pendientes |
|---|---|---|
| `Resultados.js` | Inicializa la tabla y contiene el menú principal. | Las opciones 3/6 crean o reinician la tabla; 4/7 buscan equipo. Las opciones 9/18 registran partidos con validaciones diferentes. |
| `src/datos.js` | Datos iniciales y generadores manual/automático; listado de partidos. | Comprobar el generador con entradas inválidas y con equipos agregados dinámicamente. |
| `src/equipos.js` | Crear/buscar equipos, crear tabla, actualizar estadísticas y generar jugadores. | `crearJugadores(NombreQuipo)` recibe el nombre, pero actualmente asigna los jugadores a equipos aleatorios. |
| `src/partidos.js` | Resultado, descripción, validación y barra de goles; usa los nombres de propiedades del `Map`. | Las funciones todavía no están conectadas al menú de `Resultados.js`. |
| `src/reportes.js` | Ordenamiento, formatos, invictos, total de goles y reportes de goleadores. | `goleadorDelTorneo` ordena actualmente de menor a mayor; confirmar si se espera mayor a menor. |

## 4. Pruebas de escritorio

Registrar el resultado real, fecha y responsable después de ejecutar cada caso.

### `src/partidos.js`

| Función/caso | Entrada | Resultado esperado | Resultado real / estado |
|---|---|---|---|
| `tipoResultado`: gana local | 3, 1 | `"local"` | Pendiente |
| `tipoResultado`: gana visitante | 1, 3 | `"visitante"` | Pendiente |
| `tipoResultado`: empate | 2, 2 | `"empate"` | Pendiente |
| `tipoResultado`: goles no enteros | 1.5, 0 | Lanza error indicando que deben ser enteros | Pendiente |
| `validarPartido`: válido | `{ idLocal: "Los Halcones", idVisitante: "Rayo Azul", golesLocal: 3, golesVisitante: 1 }` | Devuelve `true` | Pendiente |
| `validarPartido`: mismo equipo | Mismo nombre en `idLocal` e `idVisitante` | Lanza error de equipos iguales | Pendiente |
| `validarPartido`: goles negativos | `golesLocal: -1` | Lanza error de goles negativos | Pendiente |
| `describirPartido`: gana local | Halcones 3–1 Rayo Azul | `Los Halcones 3 - 1 Rayo Azul → ganó Los Halcones` | Pendiente |
| `barraDeGoles`: varios goles | 3 | `●●●` | Pendiente |
| `barraDeGoles`: cero goles | 0 | Cadena vacía | Pendiente |
| `barraDeGoles`: valor inválido | -1 o 1.5 | Lanza error | Pendiente |

### `src/equipos.js`

| Función/caso | Entrada o estado inicial | Resultado esperado | Resultado real / estado |
|---|---|---|---|
| `crearEquipo` | `"Equipo Prueba"` | Equipo con estadísticas iniciales en cero | Pendiente |
| `crearTabla` | `["Los Halcones", "Rayo Azul"]` | Dos equipos, con estadísticas iniciales en cero | Pendiente |
| `buscarEquipo`: existente | Nombre con diferencias de mayúsculas o espacios exteriores | Encuentra el equipo correspondiente | Pendiente |
| `buscarEquipo`: inexistente | `"Equipo Inexistente"` | Devuelve `null` | Pendiente |
| `registrarPartido`: gana local | Halcones 3–1 Rayo Azul, tabla recién creada | Halcones: PJ 1, PG 1, GF 3, GC 1, DG 2, PTS 3. Rayo Azul: PJ 1, PP 1, GF 1, GC 3, DG -2, PTS 0 | Pendiente |
| `registrarPartido`: empate | Deportivo Barrio 2–2 Furia Roja, tabla recién creada | Ambos: PJ 1, PE 1, GF 2, GC 2, DG 0, PTS 1 | Pendiente |

### `src/reportes.js`

| Función/caso | Entrada o estado inicial | Resultado esperado | Resultado real / estado |
|---|---|---|---|
| `ordenarTabla`: desempate | Equipos con puntos iguales | Decide por DG, luego GF y finalmente nombre | Pendiente |
| `formatearFila` | DG positivo, cero y negativo | Presenta los campos y antepone `+` a DG positivo | Pendiente |
| `formatearTabla` | Tabla con varios equipos | Devuelve una fila formateada y numerada por equipo | Pendiente |
| `nombresInvictos` | Equipo con `pp === 0` y otro con `pp > 0` | Devuelve solo el nombre del equipo sin derrotas | Pendiente |
| `totalGolesTabla` | Registrar solo Halcones 3–1 Rayo Azul | Total de goles a favor en la tabla: 4 | Pendiente |
| `goleadorDelTorneo` | Datos iniciales y tabla con los cuatro equipos | Incluye jugadores marcados `"Goleador"` que pertenecen a los equipos de la tabla | Pendiente; verificar orden descendente esperado |
| `goleadoresDeEquipo` | Datos iniciales | Un goleador marcado por equipo: Nicolás Herrera (5), David Castro (4), Cristian López (5) y Mariana Gómez (4) | Pendiente |

### Menú y generadores

| Caso | Entrada | Resultado esperado | Resultado real / estado |
|---|---|---|---|
| Menú: opción fuera de rango o no entera | `-1`, `19` o `1.5` | Solicita una opción válida | Pendiente |
| Generador manual: cantidad inválida | `0` o decimal | Vuelve a solicitar la cantidad | Pendiente |
| Generador manual: equipos | Elegir el mismo equipo como local y visitante | El menú local no debe ofrecer el visitante | Pendiente |
| Generador automático | Elegir cada cantidad ofrecida | Crea la cantidad seleccionada y guarda partidos con equipos distintos | Pendiente |
| Registro duplicado | Registrar dos veces el mismo ID | La segunda vez avisa que ya fue registrado | Pendiente |

## 5. Pendientes identificados

- Conectar las funciones de `src/partidos.js` al flujo del menú, si se espera que se ejecuten desde la aplicación.
- Revisar `crearJugadores`: actualmente no usa el nombre del equipo recibido y asigna jugadores aleatoriamente.
- Confirmar si el reporte `goleadorDelTorneo` debe ordenar de mayor a menor goles; el comparador actual ordena de menor a mayor.
- Decidir si se mantienen las opciones duplicadas del menú (3/6 y 4/7) y las dos rutas de registro (9/18).
- Confirmar el rango requerido para goles automáticos: ahora es 0–9, frente al 0–10 del generador manual.
- Verificar las restricciones de la actividad sobre ciclos y métodos de arreglos. `src/reportes.js` contiene ciclos explícitos, por lo que la restricción original de evitar `for`, `for...of` y `while` no se cumple actualmente.
- Completar la asignación de responsabilidades por integrante.
- Ejecutar las pruebas anteriores y reemplazar “Pendiente” por el resultado observado.

## 6. Registro de ejecución

| Fecha | Responsable | Casos ejecutados | Resultado / observaciones |
|---|---|---|---|
| Pendiente | Pendiente | Pendiente | Pendiente |

## 7. Lista de entrega

- [ ] Confirmar que el repositorio y las ramas compartidas cumplen los acuerdos del equipo.
- [ ] Completar las responsabilidades por integrante.
- [ ] Ejecutar y registrar las pruebas de escritorio.
- [ ] Confirmar que el punto de entrada funciona con `node Resultados.js`.
- [ ] Resolver o documentar los pendientes de la sección 5.
- [ ] Verificar que cada integrante pueda explicar las funciones del proyecto.
