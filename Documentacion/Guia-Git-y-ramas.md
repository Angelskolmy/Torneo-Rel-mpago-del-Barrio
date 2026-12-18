# Guía de Git y ramas

Esta guía explica cómo obtener el proyecto, trabajar en una rama propia y compartir cambios sin modificar directamente la rama principal.

## 1. Ramas del proyecto

El repositorio usa `Main` como rama principal. Actualmente también existen estas ramas remotas:

- `Angel`
- `Elver`
- `Felipe`
- `Sofia`

Cada integrante debe confirmar con el equipo cuál de esas ramas tiene asignada y trabajar únicamente en ella. Si se incorpora alguien más o se necesita una rama nueva, acuerden su nombre antes de crearla.

## 2. Reglas de trabajo

1. Cada persona trabaja en su rama asignada.
2. Antes de empezar, hay que actualizar la rama propia desde GitHub.
3. Los cambios se guardan con commits descriptivos.
4. Cada integrante solo hace `push` a su propia rama.
5. No se hace `push` directamente a `Main`. Los cambios llegan a `Main` mediante un Pull Request (PR), que debe revisar y aprobar la persona responsable del proyecto.
6. Para incorporar cambios de otra rama a la propia, se hace `fetch` y luego `merge` estando en la rama propia.
7. No se deben incluir en un commit archivos ajenos a la tarea. Antes de confirmar, revisar `git status`.

> Estas son reglas de trabajo; GitHub no las hace cumplir automáticamente por estar escritas aquí. La persona administradora debe proteger `Main` para exigir Pull Requests y evitar cambios directos. Si también se quiere limitar quién publica en cada rama personal, hay que configurarlo en los permisos o reglas del repositorio.

## 3. Clonar el repositorio

Abre PowerShell o una terminal y ejecuta:

```bash
git clone https://github.com/Angelskolmy/Torneo-Rel-mpago-del-Barrio.git
cd Torneo-Rel-mpago-del-Barrio
```

Comprueba las ramas disponibles:

```bash
git branch -a
```

La rama predeterminada del repositorio es `Main`. Las ramas remotas se muestran con el prefijo `remotes/origin/`.

## 4. Preparar la rama propia

### Si la rama ya existe en GitHub

Por ejemplo, para trabajar en `Elver`, primero revisa si ya tienes una rama local:

```bash
git switch Elver
```

Si todavía no existe localmente, crea una rama local que siga a la remota:

```bash
git fetch origin
git switch --track origin/Elver
```

Reemplaza `Elver` por la rama asignada. No crees otra rama con el mismo propósito si ya existe una asignada.

### Si se acordó crear una rama nueva

Parte de la versión más reciente de `Main` y usa un nombre acordado, por ejemplo `usuario/tarea`:

```bash
git switch Main
git pull --ff-only origin Main
git switch -c usuario/tarea
git push -u origin usuario/tarea
```

El primer `push -u` publica la rama y configura su seguimiento remoto. Después, solo su responsable debe publicar cambios en ella.

## 5. Actualizar la rama propia y trabajar

Antes de comenzar una sesión de trabajo:

```bash
git switch Elver
git fetch origin
git pull --ff-only origin Elver
```

Sustituye `Elver` por tu rama. `--ff-only` evita crear un merge inesperado al actualizar. Si Git informa que no puede hacer fast-forward, no fuerces la operación: revisa el estado de la rama y pide ayuda al responsable.

Después de editar archivos:

```bash
git status
git diff
git add src/archivo-modificado.js
git commit -m "Describe brevemente el cambio"
git push origin Elver
```

Agrega solo los archivos de tu tarea. Para agregar todos los archivos modificados se puede usar `git add .`, pero únicamente después de revisar cuidadosamente `git status`.

## 6. Traer cambios de otra rama a la tuya

Si necesitas cambios de otra persona para continuar tu trabajo, intégralos en tu rama; no publiques en la rama de esa persona.

Ejemplo: `Elver` necesita los cambios de `Angel`:

```bash
git switch Elver
git fetch origin
git pull --ff-only origin Elver
git merge origin/Angel
```

Reemplaza los nombres según corresponda. El orden importa: primero se cambia a la rama que **recibirá** los cambios (`Elver` en el ejemplo), y luego se integra la rama de **origen** (`origin/Angel`).

Si el merge termina correctamente, publica el resultado únicamente en tu rama:

```bash
git push origin Elver
```

Este merge no modifica la rama de origen en GitHub.

## 7. Resolver conflictos durante un merge

Si Git informa conflictos:

1. Ejecuta `git status` para ver qué archivos tienen conflictos.
2. Abre esos archivos y decide, junto con las personas involucradas, qué contenido debe quedar. Busca y elimina los marcadores `<<<<<<<`, `=======` y `>>>>>>>`.
3. Marca los conflictos como resueltos y termina el merge:

```bash
git add src/archivo-con-conflicto.js
git commit
```

4. Revisa el resultado y publica solo en tu rama:

```bash
git status
git push origin Elver
```

Si no sabes cómo resolver un conflicto, no elijas una versión a ciegas: consulta a quien hizo los cambios.

## 8. Enviar cambios a `Main` mediante Pull Request

Cuando tu trabajo esté listo:

1. Asegúrate de haber hecho `push` de tu rama propia.
2. En GitHub, abre **Pull requests** y selecciona **New pull request**.
3. Selecciona `Main` como rama de destino (**base**) y tu rama como origen (**compare**). Por ejemplo: `Main` ← `Elver`.
4. Describe qué cambió y qué se debe revisar; solicita la revisión de la persona responsable.
5. Atiende los comentarios y actualiza tu rama si hace falta.
6. Después de la aprobación, la persona autorizada completa el merge del PR.

No uses `git push origin Main` para incorporar tu trabajo.

## 9. Cuando una rama de otra persona necesita tus cambios

No hagas `push` a la rama de otra persona. Hay dos opciones acordadas por el equipo:

- **La persona dueña de la rama receptora integra los cambios:** esa persona cambia a su rama, ejecuta `git fetch origin` y `git merge origin/RamaDeOrigen`, resuelve conflictos y publica únicamente en su propia rama.
- **Se requiere revisión antes de integrar:** quien hizo el cambio abre un Pull Request desde su rama hacia la rama receptora. La persona dueña de la rama receptora revisa y completa el PR. Para integrar cambios a `Main`, siempre se usa un PR dirigido a `Main`.

Ejemplo: si `Sofia` necesita los cambios de `Elver` y el equipo acuerda integrarlos directamente en la rama receptora:

```bash
git switch Sofia
git fetch origin
git pull --ff-only origin Sofia
git merge origin/Elver
git push origin Sofia
```

Este último `push` solo lo debe hacer la persona responsable de `Sofia`. Si la persona que hizo el cambio es quien debe encargarse de integrarlo, debe abrir un PR hacia `Sofia` en vez de publicar directamente allí.

## 10. Comandos útiles

```bash
git status                 # Ver rama y archivos modificados
git branch                 # Ver ramas locales
git branch -a              # Ver ramas locales y remotas
git fetch origin           # Actualizar referencias de ramas remotas
git log --oneline --graph --decorate -10  # Ver los últimos commits y merges
```

Antes de ejecutar `merge`, `pull` o `push`, confirma la rama actual con `git status`. Si aparece una rama distinta de la tuya, detente y cambia a la correcta.
