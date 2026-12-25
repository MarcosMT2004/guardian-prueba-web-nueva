# Prueba Guardián

Web creada con `npm run nueva-web` (TFM: Cliente Torpe + Guardián). Ya trae el panel, el Guardián y el
Guardián al revés. Lo que queda, una vez:

1. **Repositorio:** crea `prueba-guardian` en GitHub (privado), sube esta carpeta a `main` y crea la rama
   `contenido` desde `main`. Hazla la principal (Settings → Default branch): Pages CMS abre esa y el
   cliente guarda ahí; el Guardián pasa a `main` solo lo que no rompe la web.
2. **Panel:** en app.pagescms.org, añade el repositorio. Ya sale con los campos y sus límites (`.pages.yml`).
3. **Publicar:** en Cloudflare, conecta el repositorio con la rama de producción `main` y la orden
   `node build.mjs` (se publica `dist/`, ver `wrangler.jsonc`).
4. **Avisos por correo (opcional):** los secretos CORREO_* que explica `.github/workflows/guardian.yml`.

## Día a día
- **El cliente** edita en el panel. Si un cambio rompe la web, no se publica y le llega un aviso con lo que
  tiene que arreglar y un dibujo de su panel con el campo en rojo.
- **Tú** cambias el código en la rama `codigo` (`git push origin HEAD:codigo`). El flujo «Revisar mi
  cambio» genera la web con el contenido de hoy y, si no rompe el panel ni ninguna página, lo publica. En tu
  ordenador, antes de subir: `npm run mi-cambio -- --web <esta carpeta>/.guardian.json --repo <esta carpeta>`
  desde la carpeta del TFM.
- **Generar en local:** `node build.mjs` y abre `dist/index.html`.
