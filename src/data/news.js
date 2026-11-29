/**
 * news.js — Noticias y actividades (/prensa).
 * Contenido fijo para V1. Sin paginación, filtros ni detalle.
 * Para V2: reemplazar con fetch a /api/v1/news/
 */
export const newsData = {
  meta: {
    title:       'Prensa | Bomberos Chiquinquirá',
    description: 'Noticias, actividades y comunicados oficiales del Cuerpo de Bomberos Voluntarios de Chiquinquirá.',
  },
  breadcrumb: [
    { label: 'Inicio', to: '/' },
    { label: 'Prensa' },
  ],
  pageTitle:    'Noticias y actividades',
  pageSubtitle: 'Comunicados, operativos y eventos del Cuerpo de Bomberos Voluntarios de Chiquinquirá.',

  note: 'El contenido de esta sección corresponde a información de ejemplo. Será actualizado con noticias oficiales de la entidad.',

  items: [
    {
      id:        'noticia-1',
      category:  'Capacitación',
      title:     'Bomberos de Chiquinquirá participaron en simulacro departamental de respuesta a emergencias',
      date:      null,
      summary:   'Nuestro personal operativo participó en el simulacro organizado por la Dirección Departamental de Gestión del Riesgo de Boyacá, reforzando protocolos de coordinación interinstitucional y tiempos de respuesta ante emergencias de gran escala.',
      image:     null,
      imageAlt:  'Fotografía ilustrativa de simulacro de emergencias',
    },
    {
      id:        'noticia-2',
      category:  'Operativo',
      title:     'Control exitoso de incendio estructural en zona rural del municipio',
      date:      null,
      summary:   'Las unidades de guardia respondieron en tiempo récord al llamado de emergencia, logrando controlar el siniestro y evitando su propagación a inmuebles colindantes. No se registraron víctimas.',
      image:     null,
      imageAlt:  'Fotografía ilustrativa de atención a incendio estructural',
    },
    {
      id:        'noticia-3',
      category:  'Comunidad',
      title:     'Jornada de prevención en instituciones educativas del municipio',
      date:      null,
      summary:   'El equipo de prevención realizó talleres de educación en gestión del riesgo dirigidos a estudiantes de básica primaria y secundaria, fortaleciendo la cultura de la prevención en la comunidad chiquinquireña.',
      image:     null,
      imageAlt:  'Fotografía ilustrativa de jornada de prevención en colegio',
    },
    {
      id:        'noticia-4',
      category:  'Institucional',
      title:     'Renovación de equipos de protección personal para el personal operativo',
      date:      null,
      summary:   'En el marco del Plan de Modernización institucional, el Cuerpo de Bomberos recibió dotación de equipos de protección personal de última generación, mejorando las condiciones de seguridad del personal en operaciones.',
      image:     null,
      imageAlt:  'Fotografía ilustrativa de equipos de protección personal',
    },
    {
      id:        'noticia-5',
      category:  'Operativo',
      title:     'Atención de múltiple accidente de tránsito en la vía Chiquinquirá-Tunja',
      date:      null,
      summary:   'Unidades del Cuerpo de Bomberos Voluntarios atendieron un accidente de tránsito en la vía principal, brindando primeros auxilios y apoyo al rescate de los ocupantes de los vehículos involucrados.',
      image:     null,
      imageAlt:  'Fotografía ilustrativa de atención a accidente de tránsito',
    },
    {
      id:        'noticia-6',
      category:  'Capacitación',
      title:     'Personal bomberil certifica en técnicas de rescate acuático',
      date:      null,
      summary:   'Seis integrantes del Cuerpo de Bomberos Voluntarios de Chiquinquirá completaron la certificación en rescate acuático nivel 1, ampliando las capacidades operativas de la entidad ante emergencias en cuerpos de agua.',
      image:     null,
      imageAlt:  'Fotografía ilustrativa de curso de rescate acuático',
    },
  ],
};
