/**
 * certificates.js — Contenido de /certificados.
 * Solo informativo: qué es, requisitos y cómo solicitar por teléfono/correo.
 * Para V2: reemplazar con fetch a /api/v1/certificates/
 */
export const certificatesData = {
  meta: {
    title:       'Certificados | Bomberos Chiquinquirá',
    description: 'Información y requisitos para solicitar certificados de seguridad del Cuerpo de Bomberos Voluntarios de Chiquinquirá.',
  },
  breadcrumb: [
    { label: 'Inicio', to: '/' },
    { label: 'Certificados' },
  ],
  pageTitle:    'Certificados',
  pageSubtitle: 'Información y requisitos',

  intro: {
    heading:    '¿Qué es el certificado de bomberos?',
    paragraphs: [
      'El certificado de bomberos (también denominado concepto técnico de bomberos o certificado de seguridad) es el documento expedido por el Cuerpo de Bomberos Voluntarios de Chiquinquirá que acredita que un establecimiento comercial, industrial o de servicios cumple con las condiciones mínimas de seguridad contra incendios, según la normatividad vigente.',
      'Este documento es exigido por las autoridades municipales para la obtención o renovación del registro de actividad económica, así como para eventos públicos y establecimientos de alta afluencia de público.',
    ],
  },

  types: {
    heading: 'Tipos de certificados',
    items: [
      {
        name:        'Concepto técnico de bomberos',
        description: 'Documento que acredita que el establecimiento cumple con las condiciones básicas de seguridad contra incendios.',
        forWhom:     'Establecimientos comerciales, industriales y de servicios.',
      },
      {
        name:        'Certificado de permiso de funcionamiento',
        description: 'Requerido para la operación de establecimientos con alto riesgo de incendio o alta afluencia de público.',
        forWhom:     'Bares, discotecas, restaurantes, almacenes y similares.',
      },
      {
        name:        'Concepto técnico para eventos',
        description: 'Certifica las condiciones de seguridad para la realización de eventos temporales o espectáculos públicos.',
        forWhom:     'Organizadores de eventos, ferias, conciertos y actividades masivas.',
      },
    ],
  },

  requirements: {
    heading: 'Requisitos generales',
    note:    'Los requisitos específicos pueden variar según el tipo de establecimiento y el certificado solicitado. La entidad le informará los documentos adicionales durante la gestión de su solicitud.',
    items: [
      'Solicitud escrita dirigida al Comandante del Cuerpo de Bomberos (puede realizarse por correo electrónico).',
      'Nombre o razón social del establecimiento y nombre del propietario o representante legal.',
      'Dirección completa del establecimiento.',
      'Tipo de actividad económica o descripción del evento.',
      'Número de documento de identidad del solicitante.',
      'Datos de contacto (teléfono y correo electrónico).',
    ],
  },

  howToRequest: {
    heading: '¿Cómo solicitar el certificado?',
    intro:   'La solicitud se realiza a través de los canales de atención oficiales. No existe plataforma en línea en esta versión del sitio.',
    steps: [
      {
        num:  1,
        text: 'Comuníquese a los números 314 462 4952 o 312 464 3336 (Comandante) para agendar una visita de inspección previa.',
        href: 'tel:+573144624952',
        hrefLabel: 'Llamar para agendar',
      },
      {
        num:  2,
        text: 'Preséntese de forma presencial en nuestra sede: Carrera 12 # 13-70, Barrio Santo Domingo, Chiquinquirá. Horario de atención: lunes a viernes de 8:00 a.m. a 5:00 p.m.',
        href: null,
      },
      {
        num:  3,
        text: 'Envíe su solicitud escrita al correo institucional con los requisitos indicados.',
        href: 'mailto:bomberoschiquinquira@hotmail.com?subject=Solicitud de certificado',
        hrefLabel: 'Enviar solicitud por correo',
      },
      {
        num:  4,
        text: 'Un funcionario confirmará la fecha de visita de inspección y los requisitos adicionales.',
        href: null,
      },
      {
        num:  5,
        text: 'Surtida la inspección y cumplidos los requisitos, el certificado será expedido en el plazo establecido.',
        href: null,
      },
    ],
  },

  pricing: {
    heading:    'Tarifas de inspección',
    acta:       'Según Acta No. 021 del 12 de abril de 2024, donde se adopta la estandarización de precios, nivel e impacto de las Inspecciones de Seguridad Humana del municipio de Chiquinquirá.',
    impactos: [
      { col: 1, range: '1 – 20 m²' },
      { col: 2, range: '21 – 100 m²' },
      { col: 3, range: '101 – 1.000 m²' },
      { col: 4, range: '1.001 – 2.000 m²' },
      { col: 5, range: '2.001 – 5.000 m²' },
      { col: 6, range: 'Más de 5.000 m²' },
    ],
    niveles: [
      { nivel: 1, tarifas: ['$150.000', '$200.000', '$250.000', '$300.000', '$400.000', '$600.000'] },
      { nivel: 2, tarifas: ['$250.000', '$300.000', '$400.000', '$800.000', '$950.000', '$1.100.000'] },
      { nivel: 3, tarifas: ['$350.000', '$600.000', '$800.000', '$950.000', '$1.200.000', '$1.400.000'] },
      { nivel: 4, tarifas: ['$900.000', '$1.500.000', '$2.000.000', '$2.500.000', '$2.750.000', '$2.900.000'] },
      { nivel: 5, tarifas: ['$1.000.000', '$1.200.000', '$1.300.000', '$1.500.000', '$1.650.000', '$1.800.000'] },
    ],
  },

  channels: [
    { type: 'phone',   label: 'Teléfono',   value: '314 462 4952 · 312 464 3336', href: 'tel:+573144624952' },
    { type: 'email',   label: 'Correo',     value: 'bomberoschiquinquira@hotmail.com', href: 'mailto:bomberoschiquinquira@hotmail.com?subject=Solicitud de certificado' },
    { type: 'address', label: 'Presencial', value: 'Carrera 12 # 13-70, Barrio Santo Domingo, Chiquinquirá', href: null },
  ],

  comingSoon: {
    text: 'La solicitud en línea de certificados estará disponible próximamente.',
  },
};
