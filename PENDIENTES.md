# Pendientes — ISG web

Actualizado: 2026-12-02. Producción actual: https://isg-web-lilac.vercel.app (proyecto `tonica-projects/isg-web`).

## Bloqueado: acceso al DNS de isg.com.ar

El dominio está en **Datawebhosting** (NS `ns31/ns310.datawebhosting.com.ar`). Hay que pedirle el acceso a Hugo (hugo@isg.com.ar).
Ojo: ahí también está su correo (`MX 10 mail.isg.com.ar`). **No tocar los registros MX ni los de mail.**

Con ese acceso se destraban los tres puntos que siguen:

- [ ] **Conectar el dominio a Vercel.** Hoy `isg.com.ar` apunta a otro servidor (`170.249.216.202`). Agregar el dominio en Vercel y cambiar los registros A/CNAME en Datawebhosting.
- [ ] **Formulario de contacto: pasar a Resend.** Hoy **no envía nada**: `api/contact.js` usa Cloudflare Email Service, que exige el DNS en Cloudflare, y en Vercel no hay variables de entorno cargadas. Plan: crear la cuenta de Resend, verificar `isg.com.ar` con los TXT/DKIM en Datawebhosting, migrar `api/contact.js` a Resend y cargar `RESEND_API_KEY` en Vercel. Destino: `hugo@isg.com.ar`.
- [ ] **Search Console.** Crear una propiedad de dominio `isg.com.ar` con la cuenta de Google de Tónica, verificarla por TXT y enviar `https://isg.com.ar/sitemap.xml` (ya publicado). Después sumar a hugo@isg.com.ar como **Propietario**; esa dirección necesita cuenta de Google.

## Para hacer ahora

- [ ] **Activar Vercel Web Analytics:** vercel.com/tonica-projects/isg-web → Analytics → Enable. El script ya está en `index.html`; hasta que se active, `/_vercel/insights/script.js` responde 404.

## A cargo del cliente

- [ ] **Perfil de Empresa en Google** (google.com/business), con la dirección de Rivadavia 320, Salta. Lo tiene que verificar Hugo (postal o video) y después sumar a Tónica como administrador.
- [ ] **LinkedIn:** lo está armando Hugo. Cuando pase el link, agregarlo en el footer, en la columna de contacto.

## Hecho

- [x] Datos del cliente: +20 años de trayectoria (de los socios), fundación 2022, `ISG SAS · CUIT 30-71786008-6` en el footer.
- [x] `robots.txt`, `sitemap.xml` y canonical a `https://isg.com.ar/`.
- [x] Decidido: no se muestran responsables (nombres ni fotos).
