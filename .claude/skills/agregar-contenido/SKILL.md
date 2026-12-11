---
name: agregar-contenido
description: Agrega tarjetas, lenguajes o frameworks a Scroll útil (la app de microlecciones de desarrollo web). Úsala cuando se pida "agrega tarjetas de X", "añade el lenguaje Go", "agrega el framework Astro", "agrega este tema al repositorio" (con un JSON exportado desde la app), "actualiza las tarjetas de React a la última versión" o revisar que el contenido siga vigente.
---

# Agregar contenido a Scroll útil

Todo el contenido vive en `contenido/`. La app no necesita cambios de código para nuevos temas.

```
contenido/
  catalogo.json   # qué lenguajes hay y qué frameworks ofrece cada uno
  <clave>.json    # un array de tarjetas por lenguaje o framework (js.json, react.json...)
scripts/validar.mjs
```

## 1. Investiga antes de escribir

El contenido debe ser **actual y salir de la documentación oficial**.

1. Busca la versión estable actual de la herramienta y sus notas de versión recientes (WebSearch; si hace falta, lee la página con el agente web-fetch).
2. Prioriza: lo que cambió en las últimas versiones, los errores comunes que la documentación advierte, y lo básico que todo el mundo usa.
3. Cada tarjeta lleva en `doc` la URL de la página concreta de la documentación oficial que la respalda. No inventes URLs: usa solo las que viste en los resultados o las que sabes que son estables.
4. Si algo depende de una versión, ponla en `v` ("React 19.2+", "PHP 8.5", "Django 6.0").
5. No afirmes nada que no hayas comprobado. Si dos fuentes no coinciden, usa la documentación oficial.

## 2. Formato de una tarjeta

| Campo | Obligatorio | Qué es |
|---|---|---|
| `id` | sí | `<clave>-<posición>`, por ejemplo `react-11`. Es la posición en el array, empezando en 0. |
| `t` | sí | `l` lección, `q` ejercicio, `t` consejo |
| `h` | sí | Título o pregunta, máximo 90 caracteres |
| `b` | lección y consejo | Explicación, máximo 420 caracteres, 1 a 3 frases |
| `c` | no | Código, máximo 16 líneas, usa `\n` para los saltos |
| `o`, `a` | ejercicio | De 2 a 4 opciones, y el índice (desde 0) de la correcta |
| `e` | ejercicio | Por qué es correcta, y qué hacer en su lugar si aplica |
| `doc` | recomendado | URL https de la documentación oficial |
| `v` | no | Versión mínima o en la que apareció |

```json
{"id": "react-11", "t": "q", "h": "¿Qué hace X?", "c": "codigo()", "o": ["A", "B", "C"], "a": 1, "e": "Porque...", "doc": "https://react.dev/...", "v": "React 19+"}
```

**Reglas importantes**
- **Agrega al final del array; nunca reordenes ni borres tarjetas.** El progreso de cada persona se guarda por `id`, así que mover una tarjeta mezclaría su progreso. Para corregir una tarjeta, edítala en su lugar.
- Escribe en español neutro, en segunda persona ("usa", "evita"). Deja en inglés los nombres de APIs, comandos y código.
- Una idea por tarjeta, que se lea en menos de un minuto.
- Mezcla los tipos: aproximadamente 40% lecciones, 35% ejercicios y 25% consejos.
- En los ejercicios, las opciones incorrectas deben ser errores creíbles, no absurdos.
- El código tiene que ser correcto y funcionar tal cual en la versión indicada.

## 3. Agregar un lenguaje o framework nuevo

1. Elige una clave corta en minúsculas, sin guiones (`go`, `astro`, `rails`).
2. En `catalogo.json`:
   - **Lenguaje:** agrégalo en `lenguajes` con `nombre`, `docs` (la URL principal de su documentación) y `frameworks` (un array de claves).
   - **Framework:** agrégalo en `frameworks` con `nombre` y `docs`, y añade su clave al array `frameworks` de cada lenguaje con el que se use. Por ejemplo, Tailwind está en js, ts y php.
3. Crea `contenido/<clave>.json` con al menos 8 tarjetas (el mínimo técnico es 3).
4. No toques `index.html` ni `sw.js`: la app y el modo sin conexión leen el catálogo.

## 3b. Importar un tema creado en la app

En la app, la opción **"+ Agregar"** crea temas que solo viven en ese dispositivo. Con **"Copiar tema completo en JSON"** se obtiene esto:

```json
{"clave": "go", "tipo": "lenguaje" | "framework",
 "catalogo": {"nombre": "Go", "docs": "https://...", "frameworks": []}   // o "usadoCon": ["js"] si es framework
 "tarjetas": [{"id": "go-0", "t": "l", ...}]}
```

Para pasarlo al repositorio:
1. Si la `clave` ya existe en el catálogo, elige otra. Si `docs` viene vacío, busca la URL oficial.
2. **Lenguaje:** agrégalo a `lenguajes` con `nombre`, `docs` y `frameworks`. **Framework:** agrégalo a `frameworks` con `nombre` y `docs`, y añade su clave al array `frameworks` de cada lenguaje listado en `usadoCon`.
3. Guarda `tarjetas` en `contenido/<clave>.json`.
4. Revisa las tarjetas como si fueran nuevas: que sean actuales, que las respuestas sean correctas, que los enlaces de `doc` sean reales. Corrige lo necesario.
5. Sigue con el paso 4.

Para la persona que las creó, las tarjetas pasarán a contar como nuevas, porque el progreso del tema local no se traslada. Si quiere quitar la copia local, puede eliminar el tema en la app.

## 4. Valida y revisa

```bash
node scripts/validar.mjs
```

Debe terminar con `✓`. Revisa también a mano:
- **Respuestas:** el índice `a` de cada ejercicio apunta a la opción correcta.
- **Código:** es válido en la versión indicada.

Para verlo, sirve la carpeta (`python3 -m http.server`) y abre `http://localhost:8000`. Abrir el archivo directamente no funciona, porque la app carga los JSON con fetch.

## 5. Publica

- **Artifact de Claude:** vuelve a publicar los archivos que cambiaste (`contenido/*.json`) en el mismo artifact.
- **Hosting propio** (GitHub Pages, Netlify, etc.): sube los archivos. La app instalada descarga el contenido nuevo en segundo plano y lo muestra la siguiente vez que se abre.

Termina diciendo cuántas tarjetas agregaste por tema y qué versiones cubren.
