# Scroll útil

Microlecciones de desarrollo web para reemplazar el doomscroll. Eliges un lenguaje y un framework, y deslizas lecciones, ejercicios y consejos sacados de la documentación oficial. Cada tarjeta enlaza a su fuente.

- **4 lenguajes:** JavaScript, TypeScript, Python y PHP.
- **12 frameworks:** React, Vue, Svelte, Express, Next.js, Tailwind, Angular, NestJS, Django, FastAPI, Flask y Laravel.
- **176 tarjetas.** El total se actualiza al correr `node scripts/validar.mjs`.
- **Funciona sin conexión** una vez instalada.
- **Progreso local:** la racha, los puntos y las tarjetas guardadas se guardan en el dispositivo.

## Instalarla como app

Es una PWA: se instala desde el navegador y luego abre a pantalla completa, con su propio ícono y sin barra del navegador. Para eso tiene que estar publicada en una dirección **https**. La forma gratuita más sencilla es GitHub Pages:

1. Sube esta carpeta a un repositorio de GitHub.
2. En el repositorio, ve a **Settings → Pages**, elige la rama `main` y la carpeta `/ (root)`, y guarda.
3. Abre la URL que te da GitHub (`https://<usuario>.github.io/<repo>/`):
   - **Android / Chrome / Edge:** toca **Instalar** en la app, o en el menú elige **Instalar app**.
   - **iPhone / iPad (Safari):** toca **Compartir → Agregar a inicio**.
   - **Mac / Windows / Linux (Chrome o Edge):** usa el ícono de instalar en la barra de direcciones.

Netlify o Cloudflare Pages también sirven: solo hay que subir la carpeta, no hay paso de compilación.

## Agregar contenido

### Desde la app

Toca **+ Agregar**, al final de la fila de lenguajes o de frameworks (también está en **Ajustes → Mis lenguajes y herramientas**). Pon el nombre y llena el tema:

- **Con Claude:** toca **Copiar instrucción para Claude**, pégala en Claude y pega su respuesta en **Importar tarjetas**.
- **A mano:** usa **Escribir una tarjeta a mano**.

Estos temas se guardan solo en ese dispositivo. Para que queden en la app de todos, toca **Copiar tema completo en JSON**, pégalo en Claude Code con este proyecto abierto y pide "agrega este tema al repositorio".

### En el repositorio

El contenido está en `contenido/`: un `catalogo.json` y un archivo JSON por lenguaje o framework. Las instrucciones completas, con el formato de las tarjetas y las reglas, están en la skill `.claude/skills/agregar-contenido/SKILL.md`. Si abres este proyecto con Claude Code, basta con pedir "agrega el lenguaje Go" o "agrega tarjetas de Astro".

Después de cualquier cambio:

```bash
node scripts/validar.mjs
```

## Probar en local

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | La app completa (interfaz y lógica) |
| `contenido/` | Catálogo y tarjetas en JSON |
| `sw.js` | Modo sin conexión y actualizaciones en segundo plano |
| `manifest.webmanifest`, `icons/` | Datos de instalación de la PWA |
| `scripts/validar.mjs` | Revisa el formato del contenido |
| `.claude/skills/agregar-contenido/` | Skill para que Claude agregue contenido nuevo |
