/**
 * stations.js — Contenido de /estaciones.
 * Para V2: reemplazar con fetch a /api/v1/stations/
 */
export const stationsData = {
  meta: {
    title:       'Estaciones | Bomberos Chiquinquirá',
    description: 'Ubicación y datos de contacto de las estaciones del Cuerpo de Bomberos Voluntarios de Chiquinquirá.',
  },
  breadcrumb: [
    { label: 'Inicio', to: '/' },
    { label: 'Estaciones' },
  ],
  pageTitle:    'Nuestras estaciones',
  pageSubtitle: 'Conozca la ubicación de nuestras instalaciones en el municipio de Chiquinquirá.',

  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.6590466969747!2d-73.82311901611659!3d5.617260118515776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e41c9b7dfa63ffd%3A0xacb556f4a30b7e9f!2sBomberos%20Chiquinquir%C3%A1!5e0!3m2!1ses!2sco!4v1795971554122!5m2!1ses!2sco',
  mapTitle:  'Ubicación del Cuerpo de Bomberos Voluntarios de Chiquinquirá en Google Maps',

  items: [
    {
      id:       'estacion-1',
      name:     'Estación Central',
      badge:    'Sede Principal',
      address:  'Carrera 12 # 13 - 70, Barrio Santo Domingo, Chiquinquirá, Boyacá',
      phone:    '314 462 4952',
      schedule: 'Atención 24/7',
      mapsHref: 'https://www.google.com/maps/place/Bomberos+Chiquinquir%C3%A1/@5.617260,-73.823119,17z',
      imageAlt: 'Fachada de la estación principal del Cuerpo de Bomberos de Chiquinquirá',
    },
  ],
};
