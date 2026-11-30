---
name: isg-diseno-web
description: Dirección de arte y proceso para cualquier cambio visual en el sitio de ISG (geomembranas y geosintéticos). Usar antes de agregar secciones, modificar estilos, sumar imágenes o video, o cuando el pedido sea "que se vea más pro / premium / de diseñador".
---

# ISG — dirección de diseño web

El sitio tiene que parecer hecho por un estudio de diseño, no por una plantilla. Todo sale del mundo real de ISG: salares de la Puna, pozas de evaporación, geomembrana negra de HDPE, soldadura por cuña caliente. Si una decisión podría aplicarse igual a cualquier otra empresa, está mal.

## Concepto

**La costura.** La soldadura por cuña deja dos pistas paralelas con un canal de aire en el medio. Ese doble trazo (`.seam`, `.tag::before`) es el sello gráfico del sitio: separadores, rótulos de sección, viñetas, la línea que se "suelda" en el hero. No inventar otros ornamentos.

## Tokens (src/style.css)

| Token | Valor | Uso |
|---|---|---|
| `petroleo-950` | `#06181d` | Base oscura de marca, textos sobre claro |
| `sal-50` | `#f3f5f2` | Fondo claro: blanco frío de salar, nunca crema |
| `salmuera-300/600` | `#7fd6cc` / `#1f8a80` | El turquesa de la salmuera: rótulos, datos, detalles |
| `ambar-400` | `#fbbf24` | Sólo acciones (CTA) y el logo. Nunca decorativo |
| `isg-rojo` | `#b3312c` | Errores |

**Tipografía:** una sola familia, Archivo variable. `.display` (ancho 125, 800) para títulos y `.display-num` para cifras; `.wide` (112) para subtítulos; ancho normal para texto corrido. Nada de mayúsculas sostenidas en rótulos, nada de resaltar una sola palabra del título con otro color.

## Reglas

1. **Un solo momento coreografiado:** el hero (líneas que suben, costura que se suelda, contador de m²). No agregar fade-in por sección ni animaciones decorativas.
2. **La audacia va en un lugar:** video a pantalla completa + titular gigante. El resto, sobrio: hairlines, grillas, mucho aire.
3. **Estructura = información:** bordes y separadores sólo donde ordenan contenido (ficha técnica, registro de clientes, grilla de fábricas). Sin numeración 01/02/03 salvo que sea una secuencia real.
4. **Sin cards genéricas:** nada de tarjetas redondeadas idénticas con sombra gris. Radios mínimos (`rounded-sm`), divisiones por líneas.
5. **Textos:** se toman del brochure. No inventar alcances de obra, certificaciones ni cifras. "Conforme exigencias GRI GM19 e ISO 9001-2000", no "certificados ISO".
6. **Piso de calidad:** responsive hasta 360 px sin scroll horizontal, foco visible, `prefers-reduced-motion` respetado (los videos se pausan y muestran el poster), contraste AA.

## Video e imagen con Magnific

- Tomas de 5–6 s, 16:9, 1080p. Kling 2.5 rinde mejor por crédito para tomas aéreas; Wan 3.0 (Alibaba) para planos técnicos con personas y maquinaria (la soldadora de cuña salió creíble ahí, en Kling no).
- Siempre revisar cuadro por cuadro (`video_view_frames`) y descartar lo que un técnico del rubro notaría como falso, o lo que no sea un servicio de ISG.
- Prompt: describir el material real (HDPE negro, costura de doble pista, salmuera turquesa, sal blanca, volcanes nevados), EPP correcto y "photorealistic documentary". Sin texto ni logos.
- Montaje con ffmpeg: crossfade de 0,8 s, sin audio, H.264 `-crf 27 -movflags +faststart`; versión 1080p (~5 MB) y 720p para celular; poster JPG del primer plano.
- Fotos reales del brochure en `public/img/` siempre por encima de imágenes generadas para mostrar obras ejecutadas: las obras tienen que ser verdaderas.

## Verificación

Antes de dar por terminado un cambio visual: `npm run build`, levantar `npx vite preview` y sacar capturas de página completa en 1440 px y 390 px (Playwright con el Chrome del sistema). Revisar desbordes horizontales, cortes de texto y huecos en grillas.

## Casos de obra

La sección `#casos` se arma desde `cases` en `src/data.js` (los campos están documentados ahí). Con la lista vacía no se muestra en producción; en `npm run dev` aparece una ficha de ejemplo. La superficie va destacada sobre la foto, el resto en la ficha técnica. Sólo datos que ISG haya confirmado.
