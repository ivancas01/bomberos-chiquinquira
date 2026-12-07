/**
 * attention.js — Contenido de /atencion-al-ciudadano.
 * Solo informativo: qué es PQRS y canales de contacto. Sin formularios.
 * Para V2: reemplazar con fetch a /api/v1/attention/
 */
export const attentionData = {
  meta: {
    title:       'Atención al Ciudadano | Bomberos Chiquinquirá',
    description: 'Canales oficiales de atención al ciudadano y Ventanilla Única de PQRS del Cuerpo de Bomberos de Chiquinquirá.',
  },
  breadcrumb: [
    { label: 'Inicio', to: '/' },
    { label: 'Atención al Ciudadano' },
  ],
  pageTitle: 'Atención al Ciudadano',
  pageSubtitle: 'Ventanilla Única y PQRS',

  intro: {
    heading: '¿Cómo comunicarse con nosotros?',
    paragraphs: [
      'El Cuerpo de Bomberos Voluntarios de Chiquinquirá pone a disposición de la ciudadanía los canales institucionales para la presentación de peticiones, quejas, reclamos y sugerencias (PQRS), conforme a lo establecido en la Ley 1437 de 2011 (Código de Procedimiento Administrativo y de lo Contencioso Administrativo).',
      'Todas las solicitudes recibidas serán atendidas dentro de los términos legales establecidos, garantizando el derecho fundamental de petición.',
    ],
  },

  pqrs: {
    heading: '¿Qué es una PQRS?',
    items: [
      { letter: 'P', word: 'Petición',    definition: 'Solicitud de información, documentos o trámites ante la entidad.' },
      { letter: 'Q', word: 'Queja',       definition: 'Expresión de inconformidad por la prestación del servicio.' },
      { letter: 'R', word: 'Reclamo',     definition: 'Exigencia de reconocimiento de un derecho que se considera vulnerado.' },
      { letter: 'S', word: 'Sugerencia',  definition: 'Propuesta para mejorar el servicio o los procesos institucionales.' },
    ],
  },

  channels: {
    heading: 'Canales de atención',
    items: [
      {
        icon:    'email',
        heading: 'Correo electrónico',
        lines: [
          'Envíe su comunicación a:',
          'bomberoschiquinquira@hotmail.com',
        ],
        hint:    'Incluya en el asunto: "PQRS – [Tipo de solicitud]" y su nombre completo con número de documento.',
        href:    'mailto:bomberoschiquinquira@hotmail.com?subject=PQRS',
        hrefLabel: 'Enviar correo electrónico',
      },
      {
        icon:    'phone',
        heading: 'Teléfono',
        lines: [
          '608 726 6419',
          '314 462 4952',
          '312 464 3336 (Comandante)',
        ],
        hint:    'Para emergencias llame al 314 462 4952. Disponible las 24 horas.',
        href:    'tel:+573144624952',
        hrefLabel: 'Llamar por teléfono',
      },
      {
        icon:    'location',
        heading: 'Atención presencial',
        lines: [
          'Carrera 12 # 13 - 70, Barrio Santo Domingo',
          'Chiquinquirá, Boyacá, Colombia',
        ],
        hint:    'Atención de emergencias: 24/7. Se atiende por orden de llegada.',
        href:    'https://www.google.com/maps/place/Bomberos+Chiquinquir%C3%A1/@5.617260,-73.823119,17z',
        hrefLabel: 'Ver en Google Maps',
      },
    ],
  },

  responseTime: {
    heading: 'Tiempos de respuesta',
    items: [
      { type: 'Petición de información',  days: '15 días hábiles', norm: 'Art. 14 - Ley 1437/2011' },
      { type: 'Queja o reclamo',          days: '15 días hábiles', norm: 'Art. 14 - Ley 1437/2011' },
      { type: 'Consulta a autoridades',   days: '30 días hábiles', norm: 'Art. 14 - Ley 1437/2011' },
    ],
  },

  comingSoon: {
    text: 'La radicación en línea de PQRS estará disponible próximamente.',
  },
};
