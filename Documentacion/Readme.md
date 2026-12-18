# Torneo Relámpago del Barrio

Aplicación de consola en JavaScript y Node.js para administrar equipos de un torneo de microfútbol. Permite generar y listar partidos, mantener una tabla de posiciones y consultar reportes de equipos y jugadores.

El programa usa módulos ES (`import`/`export`) y `prompt-sync` para leer opciones. Los datos se mantienen en memoria durante la ejecución; al cerrar el programa, los cambios no se guardan en archivos ni en una base de datos persistente.

## Integrantes

**Célula provisional Ra**

| Integrante | Responsabilidad |
|---|---|
| Felipe Rojas | Por confirmar |
| Ángel Augusto Bernal Zárate | Líder |
| Mariana Sofía López | Por confirmar |
| Elver Romero | Por confirmar |

La asignación individual por archivo no está especificada todavía.

## Funcionalidades

El menú principal de `Resultados.js` ofrece:

1. Generar partidos manualmente o de forma automática.
2. Listar los partidos guardados.
3. Crear o reiniciar la tabla de equipos.
4. Buscar un equipo en la tabla.
5. Crear un equipo y generar jugadores.
6. Crear o reiniciar la tabla (opción repetida de la 3).
7. Buscar un equipo (opción repetida de la 4).
8. Recalcular puntos de un equipo.
9. Registrar un partido en las estadísticas.
10–13. Ordenar y mostrar la tabla, formatear filas y consultar equipos invictos.
14. Calcular los goles acumulados en la tabla.
15. Mostrar jugadores destacados como goleadores en los equipos de la tabla.
16. Mostrar un goleador destacado por equipo.
17. Actualizar puntos y diferencia de gol de un equipo.
18. Registrar un partido con comprobación previa de que ambos equipos estén en la tabla.

Las funciones de `src/partidos.js` (`tipoResultado`, `describirPartido`, `validarPartido` y `barraDeGoles`) están implementadas, pero actualmente no se llaman desde el menú.

## Datos principales

- **Equipo:** nombre y estadísticas `pj`, `pg`, `pe`, `pp`, `gf`, `gc`, `dg` y `pts`.
- **Partido:** `idLocal`, `idVisitante`, `golesLocal` y `golesVisitante`.
- **Jugador:** `Nombre`, `Equipo`, `Goles` y `Destacado`.

Los equipos se guardan en `Db_equipos`; los partidos y jugadores, en los `Map` `DB_partidos` y `Db_Jugadores`. Los equipos se relacionan con partidos y jugadores mediante sus nombres.

## Estructura

```text
torneo-relampago/
├── Resultados.js
├── package.json
├── package-lock.json
├── Documentacion/
│   ├── Readme.md
│   ├── bitacora.md
│   └── Guia-Git-y-ramas.md
└── src/
    ├── datos.js
    ├── partidos.js
    ├── equipos.js
    └── reportes.js
```

### Responsabilidades por archivo

- **`Resultados.js`:** inicializa la tabla y presenta el menú que conecta las funciones.
- **`src/datos.js`:** define los datos iniciales, las entradas de consola y los generadores/listado de partidos.
- **`src/equipos.js`:** crea y busca equipos, inicializa la tabla, actualiza estadísticas y registra resultados.
- **`src/partidos.js`:** determina el resultado, describe y valida partidos, y genera una barra de goles.
- **`src/reportes.js`:** ordena y formatea la tabla y produce reportes de equipos, goles y goleadores.

## Ejecución

Desde la carpeta raíz del repositorio:

```bash
npm install
node Resultados.js
```

No hay un script de pruebas automatizadas definido en `package.json`. Los casos de prueba de escritorio se registran en [bitacora.md](./bitacora.md).

## Cambios frente a una estructura típica

- El punto de entrada es `Resultados.js` en la raíz.
- Se usan módulos ES (`import`/`export`).
- Los datos se almacenan en arreglos y `Map` en memoria.
- Las pruebas de escritorio y el registro de trabajo se documentan en `Documentacion/bitacora.md`.
