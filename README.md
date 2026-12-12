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
## Reglas de copy (para no repetir errores pasados)

1. **Toda afirmación debe coincidir con el modelo de negocio real**: qué se
   hace, dónde viven los datos, para quién. Si el trabajo se hace sobre la
   infraestructura del cliente, no decir que "se alojan los datos en la UE".
2. **No afirmar estados personales** (disponibilidad, ubicación, clientes,
   años de experiencia) sin confirmación explícita del titular.
3. **Evitar promesas absolutas** ("sin errores", "100 %", "garantizado")
   salvo que exista una garantía verificable detrás.
4. **No inventar proyectos ni cifras.** Si falta contenido, la sección se
   deja corta antes que rellenar con ficción.
5. **Leer cada frase en voz alta.** Si no suena natural en español o pide
   una pregunta sin sentido ("¿tienes un proceso que deja de hacerte perder
   el tiempo?"), reescribirla.
