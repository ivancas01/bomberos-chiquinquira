/**
 * entity.js — Contenido de la página Nuestra Entidad (/entidad).
 * Para V2: reemplazar con fetch a /api/v1/entity/
 */
export const entityData = {
  meta: {
    title:       'Nuestra Entidad | Bomberos Chiquinquirá',
    description: 'Conozca la historia, misión, visión y estructura del Cuerpo de Bomberos Voluntarios de Chiquinquirá.',
  },
  breadcrumb: [
    { label: 'Inicio', to: '/' },
    { label: 'Nuestra Entidad' },
  ],
  pageTitle: 'Nuestra Entidad',

  whoWeAre: {
    heading: 'Quiénes somos',
    paragraphs: [
      'El Cuerpo de Bomberos Voluntarios de Chiquinquirá es una institución de carácter oficial con personería jurídica, perteneciente al sistema nacional de bomberos de Colombia. Fue constituida con el propósito de prestar, en forma gratuita y exclusiva, el servicio público esencial de gestión integral del riesgo contra incendio, así como los preparativos y atención de rescates en accidentes de tránsito, inundaciones y demás calamidades conexas.',
      'Con décadas de servicio a la comunidad boyacense, nuestro cuerpo de bomberos cuenta con personal capacitado y equipamiento permanentemente actualizado para responder a los desafíos que presenta la gestión del riesgo en el municipio y la región.',
      'Actuamos bajo el marco normativo de la Ley 1575 de 2012 (Ley General de Bomberos de Colombia) y sus decretos reglamentarios, en coordinación con la Alcaldía de Chiquinquirá y el sistema departamental de gestión del riesgo.',
    ],
  },

  mission: {
    heading: 'Misión',
    text: 'El Cuerpo de Bomberos Voluntarios de Chiquinquirá es por convicción un grupo de personas voluntarias y prestadoras de servicio a la comunidad con un alto sentido de pertenencia en su labor diaria, priorizando la atención y satisfacción de la comunidad, cumpliendo las exigencias de la Ley 1575 y la Resolución 0661. La gestión integral del riesgo, los preparativos, la prevención, control y atención contra incendio, los preparativos y atención de rescates en todas sus modalidades y la atención de incidentes con materiales peligrosos, garantizando la eficiencia y la eficacia, limitando sus consecuencias y la recuperación rápida a la normalidad, producto de nuestros excelentes equipos y personal con experiencia, profesionalismo e idoneidad bomberil.',
  },

  vision: {
    heading: 'Visión',
    text: 'El Cuerpo de Bomberos Voluntarios de Chiquinquirá será una institución de referencia nacional y reconocida en el Departamento de Boyacá como la entidad bomberil que cumple satisfactoriamente la Ley 1575 y la Resolución 0661, con un alto nivel de compromiso en la gestión integral del riesgo, los preparativos, la prevención, control y atención contra incendio, los preparativos y atención de rescates en todas sus modalidades y la atención de incidentes con materiales peligrosos. Manteniendo siempre en su talento humano los más altos estándares de compromiso e idoneidad, continuamente actualizados y capacitados, logrando la profesionalización bomberil en todos sus niveles.',
  },

  values: {
    heading: 'Valores institucionales',
    items: [
      { label: 'Valentía',      description: 'Actuamos con decisión y coraje ante cualquier situación de riesgo.' },
      { label: 'Compromiso',    description: 'Dedicamos nuestro servicio con responsabilidad y vocación de proteger.' },
      { label: 'Disciplina',    description: 'Mantenemos los más altos estándares de conducta y preparación operativa.' },
      { label: 'Solidaridad',   description: 'Servimos a nuestra comunidad sin distinción, con empatía y apoyo mutuo.' },
      { label: 'Integridad',    description: 'Actuamos con transparencia, honestidad y ética en cada misión.' },
      { label: 'Profesionalismo','description': 'Aplicamos conocimiento, experiencia y tecnología en cada intervención.' },
    ],
  },

  orgChart: {
    heading: 'Organigrama institucional',
    description: '[ORGANIGRAMA — Insertar imagen oficial del organigrama institucional aprobado por la Junta Directiva]',
    imageSrc:    null, // Reemplazar con ruta de imagen: '/organigrama.png'
    imageAlt:    'Organigrama del Cuerpo de Bomberos Voluntarios de Chiquinquirá',
    placeholderNote: 'El organigrama oficial será publicado próximamente.',
  },

  officers: {
    heading:     'Consejo de Oficiales',
    description: 'Los oficiales del Cuerpo de Bomberos Voluntarios de Chiquinquirá lideran las operaciones y la gestión institucional.',
    items: [
      { rank: 'Comandante',             name: 'Luis Martín Acero Benítez',        role: 'Dirección operativa y administrativa' },
      { rank: 'Subcomandante',          name: 'Juan Carlos Rodríguez Ballén',     role: 'Apoyo a la comandancia' },
      { rank: 'Vicepresidente',         name: 'Mario Francisco Bermúdez Rincón',  role: 'Junta Directiva' },
      { rank: 'Secretaria',             name: 'Blanca Josefina Castro Pachón',    role: 'Junta Directiva' },
      { rank: 'Tesorera',               name: 'María del Pilar Poveda García',    role: 'Junta Directiva' },
      { rank: 'Vocal',                  name: 'Alfonso Elberto Monroy Quitian',   role: 'Junta Directiva' },
      { rank: 'Tribunal Disciplinario', name: 'José Joaquín Tamara Lozano',       role: 'Control disciplinario' },
      { rank: 'Tribunal Disciplinario', name: 'Jorge Enrique Cañón Molina',       role: 'Control disciplinario' },
      { rank: 'Tribunal Disciplinario', name: 'Brayan Fabián Leitón Villamil',    role: 'Control disciplinario' },
    ],
    note: null,
  },
};
