/**
 * home.js — Contenido de la página de Inicio (/).
 * Para V2: reemplazar con fetch a /api/v1/home/
 */
export const homeData = {
  meta: {
    title:       'Inicio | Bomberos Chiquinquirá',
    description: 'Sitio web oficial del Cuerpo de Bomberos Voluntarios de Chiquinquirá, Boyacá. Emergencias: 314 462 4952.',
  },

  hero: {
    eyebrow:    'Sitio oficial',
    title:      '24 horas al servicio de la comunidad',
    subtitle:   null,
    description:'El Cuerpo de Bomberos Voluntarios de Chiquinquirá trabaja con compromiso, valentía y profesionalismo para proteger la vida, los bienes y el medio ambiente de nuestra comunidad.',
    buttons: [
      { label: 'Solicitar certificado',  to: '/certificados',           variant: 'primary',   ariaLabel: 'Ir a la página de certificados' },
      { label: 'Conocer la entidad',     to: '/entidad',                variant: 'secondary', ariaLabel: 'Conocer más sobre nuestra entidad' },
    ],
    emergencyCard: {
      label:       'Número de emergencias',
      number:      '314 462 4952',
      numberLabel: 'Guardia',
      numberSecondary: { value: '312 464 3336', label: 'Comandante', href: 'tel:+573124643336' },
      description: 'Disponible las 24 horas, los 7 días de la semana',
      button: {
        label:     'Reportar mi emergencia',
        href:      'tel:+573144624952',
        ariaLabel: 'Llamar a emergencias: 314 462 4952',
      },
    },
  },

  stats: {
    sectionTitle:    'Atención de emergencias',
    sectionSubtitle: 'Cifras de nuestra operación durante el período reportado.',
    period:          '[MES / AÑO] — [MES / AÑO]',
    items: [
      { id: 'accidentes',   value: 0, label: 'Accidentes de tránsito',    icon: 'accident', unit: 'eventos'   },
      { id: 'incendios',    value: 0, label: 'Incendios atendidos',        icon: 'fire',     unit: 'eventos'   },
      { id: 'rescates',     value: 0, label: 'Rescates de personas',       icon: 'rescue',   unit: 'personas'  },
      { id: 'inundaciones', value: 0, label: 'Inundaciones atendidas',     icon: 'flood',    unit: 'eventos'   },
    ],
  },

  services: {
    sectionLabel: 'Lo que hacemos',
    sectionTitle: 'Nuestros servicios',
    items: [
      {
        icon: 'fire',
        title: 'Control de incendios',
        description: 'Atención, control y extinción de incendios forestales, estructurales y vehiculares en el municipio y la región.',
      },
      {
        icon: 'rescue',
        title: 'Rescate y salvamento',
        description: 'Rescate de personas atrapadas en accidentes de tránsito, derrumbes, inundaciones y otras situaciones de riesgo.',
      },
      {
        icon: 'hazmat',
        title: 'Materiales peligrosos',
        description: 'Atención de incidentes con sustancias químicas, derrames y materiales que representen riesgo para la comunidad.',
      },
      {
        icon: 'flood',
        title: 'Gestión del riesgo',
        description: 'Preparativos, prevención y atención de emergencias por inundaciones, deslizamientos y eventos naturales.',
      },
    ],
  },

  institutionalData: {
    items: [
      { value: '24/7',       label: 'Atención permanente'      },
      { value: '1',          label: 'Estación de servicio'     },
      { value: 'Ley 1575',   label: 'Marco normativo vigente'  },
      { value: 'Boyacá',     label: 'Departamento de Colombia' },
    ],
  },

  ctaBanner: {
    lema:        'Valor, Honor y Disciplina',
    heading:     '¿Tiene una emergencia?',
    description: 'Nuestro personal está disponible las 24 horas del día, los 7 días de la semana para atender cualquier situación de riesgo.',
    button: {
      label:     'Llamar ahora: 314 462 4952',
      href:      'tel:+573144624952',
      ariaLabel: 'Llamar a la línea de emergencias',
    },
  },

  eventBanner: {
    eyebrow:     '¿Organiza un evento masivo?',
    heading:     'Certifique la seguridad de su evento',
    description: 'El Cuerpo de Bomberos expide el Concepto Técnico de Seguridad Humana Bomberil, requisito obligatorio para obtener el permiso definitivo de su evento ante la Alcaldía.',
    button: {
      label:     'Ver proceso y solicitar',
      to:        '/certificados',
      ariaLabel: 'Ir a certificados para eventos masivos',
    },
  },

  quickLinks: {
    sectionTitle: 'Accesos rápidos',
    items: [
      { label: 'Nuestra Entidad',        to: '/entidad',                description: 'Quiénes somos, misión, visión y organigrama institucional.',         icon: 'entity'       },
      { label: 'Atención al Ciudadano',  to: '/atencion-al-ciudadano',  description: 'Canales oficiales para peticiones, quejas, reclamos y sugerencias.',  icon: 'attention'    },
      { label: 'Certificados',           to: '/certificados',           description: 'Información y requisitos para certificados de seguridad.',             icon: 'certificate'  },
      { label: 'Transparencia',          to: '/transparencia',          description: 'Información pública de acuerdo con la Ley 1712 de 2014.',              icon: 'transparency' },
      { label: 'Estaciones',             to: '/estaciones',             description: 'Ubicación y datos de contacto de nuestras estaciones.',                icon: 'station'      },
    ],
  },
};
