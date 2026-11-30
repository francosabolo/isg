# ISG — Ingeniería y Servicios Generales

Sitio institucional de ISG (geomembranas y geosintéticos). Sitio estático con Vite + Tailwind CSS v4.

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # genera dist/
```

- `index.html` — estructura y textos del sitio
- `src/data.js` — galería de obras y listado de clientes por provincia
- `public/img/` — fotos extraídas del brochure corporativo

- `api/contact.js` — función de Vercel que envía las consultas del formulario por Resend a `hugo@isg.com.ar` (variables: `RESEND_API_KEY`, opcionales `CONTACT_TO` y `CONTACT_FROM`).
