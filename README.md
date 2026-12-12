# luisriego.dev

Landing personal estática, desplegada en GitHub Pages con dominio propio
(`CNAME` → `luisriego.dev`).

## Estructura

```
index.html            Página única (sin CSS/JS inline)
assets/css/styles.css Hoja de estilos única
assets/js/main.js     Script único (sin dependencias)
fonts/                Fuentes autoalojadas (Inter, Instrument Serif) + licencias
.github/workflows/    Validación + despliegue a Pages
```

## Seguridad

- **CSP estricta por meta** (`default-src 'self'`, sin `unsafe-inline`):
  todo el CSS/JS va en archivos externos; el workflow falla si aparece
  algún `<script>`/`<style>` inline, atributos `on*` o falta alguna directiva.
- **Cero peticiones de terceros**: sin analytics, sin trackers, sin CDNs,
  sin cookies. Fuentes autoalojadas.
- **Sin backend**: el contacto es un `mailto:`; no hay formularios que
  envíen datos a ningún servidor.
- `Referrer-Policy: no-referrer`, enlaces externos con `rel="noopener"`.

Nota: `frame-ancestors`, `X-Content-Type-Options` y HSTS requieren
cabeceras HTTP, que GitHub Pages no permite. Si en el futuro se antepone
un proxy (p. ej. Cloudflare), configurarlas allí.

## Desarrollo

No hay build: editar los archivos y hacer push a `main`. El workflow
[`Validate and deploy website`](.github/workflows/pages.yml) valida el
HTML, las reglas de seguridad y los assets antes de desplegar.

Prueba local:

```sh
python3 -m http.server 8080
# → http://localhost:8080
```