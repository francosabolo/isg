// Contenido tomado del brochure corporativo de ISG.

export const gallery = [
  { file: 'lagunas-evaporacion.jpg', title: 'Lagunas de evaporación' },
  { file: 'pila-lixiviacion.jpg', title: 'Grandes superficies – Pila de lixiviación' },
  { file: 'diques-relaves.jpg', title: 'Depósitos / Diques de relaves' },
  { file: 'depositos-seguridad.jpg', title: 'Depósitos de seguridad / Residuos peligrosos' },
  { file: 'depositos-industriales.jpg', title: 'Depósitos industriales' },
  { file: 'depositos-residuos.jpg', title: 'Depósitos para residuos' },
  { file: 'almacenamiento-agua.jpg', title: 'Almacenamiento de agua' },
  { file: 'canales.jpg', title: 'Canales' },
  { file: 'cubiertas-flotantes.jpg', title: 'Cubiertas flotantes' },
  { file: 'control-erosion.jpg', title: 'Control de erosión' },
  { file: 'tuneles.jpg', title: 'Túneles' },
  { file: 'tuberia.jpg', title: 'Tubería' },
];

export const provinces = ['Salta', 'Jujuy', 'Catamarca', 'Tucumán', 'San Juan', 'Buenos Aires', 'Neuquén'];

export const projects = [
  { province: 'Salta', client: 'Salar Rincón – ADY' },
  { province: 'Salta', client: 'Salar Rincón – Puna Mining' },
  { province: 'Salta', client: 'Salar Diablillos – Salta Exploraciones' },
  { province: 'Jujuy', client: 'Salar Olaroz' },
  { province: 'Jujuy', client: 'Mina Pirquitas' },
  { province: 'Jujuy', client: 'Ledesma SAICC' },
  { province: 'Catamarca', client: 'YMAD' },
  { province: 'Catamarca', client: 'Minera Alumbrera' },
  { province: 'Catamarca', client: 'Salar de Hombre Muerto – Livent' },
  { province: 'Tucumán', client: 'Minera Alumbrera', detail: 'Planta de filtros' },
  { province: 'Tucumán', client: 'Calsa', detail: 'Calicanto de Mesaza' },
  { province: 'Buenos Aires', client: 'Lanxess' },
  { province: 'Buenos Aires', client: 'Nestlé' },
  { province: 'Buenos Aires', client: 'Siderca', detail: 'Depósito de polvos de acería' },
  { province: 'Buenos Aires', client: 'Benito Roggio', detail: 'Ampliación de la línea E de subte' },
  { province: 'Buenos Aires', client: 'Hera Ailinco', detail: 'Depósitos de residuos especiales' },
  { province: 'San Juan', client: 'Minera Barrick Veladero' },
  { province: 'San Juan', client: 'Minera Yamana Gualcamayo' },
  { province: 'Neuquén', client: 'Servicios Ambientales del Neuquén SRL' },
];

/**
 * Casos de obra destacados. Se completan con las respuestas de ISG al cuestionario.
 * Mientras esta lista esté vacía, la sección "Casos de obra" no se muestra en producción
 * (en `npm run dev` se ve `exampleCase` para revisar el diseño).
 *
 * Campos (todos texto, tal como se publican; los opcionales se omiten si no hay dato):
 *   title      Nombre de la obra.                       "Pozas de evaporación – Etapa 2"
 *   client     Cliente (solo si autoriza nombrarlo).     "Salar de Olaroz"
 *   location   Provincia y lugar.                       "Jujuy · Puna"
 *   year       Año o período.                           "2019"
 *   area       Superficie instalada.                    "420.000 m²"
 *   material   Material y espesor.                      "Geomembrana HDPE 1,5 mm"
 *   altitude   Altura (opcional).                       "3.900 m s.n.m."
 *   duration   Plazo de ejecución (opcional).           "4 meses"
 *   scope      Alcance.                                 "Provisión e instalación"
 *   highlight  Desafío o dato destacable, 1–2 frases.
 *   image      Foto en public/img/casos/ (ancho mínimo 1600 px).
 */
export const cases = [];

export const exampleCase = {
  title: 'Ejemplo: pozas de evaporación',
  client: 'Cliente a confirmar',
  location: 'Provincia · Lugar',
  year: 'Año',
  area: '000.000 m²',
  material: 'HDPE 0,00 mm',
  altitude: '0.000 m s.n.m.',
  duration: '0 meses',
  scope: 'Provisión e instalación',
  highlight: 'Acá va el desafío o el dato que distingue la obra, en una o dos frases. Ficha de muestra: se reemplaza con las respuestas de ISG.',
  image: '/img/lagunas-evaporacion.jpg',
};
