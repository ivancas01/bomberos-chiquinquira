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

  channels: [
    { type: 'phone',   label: 'Teléfono',   value: '314 462 4952 · 312 464 3336', href: 'tel:+573144624952' },
    { type: 'email',   label: 'Correo',     value: 'bomberoschiquinquira@hotmail.com', href: 'mailto:bomberoschiquinquira@hotmail.com?subject=Solicitud de certificado' },
    { type: 'address', label: 'Presencial', value: 'Carrera 12 # 13-70, Barrio Santo Domingo, Chiquinquirá', href: null },
  ],

  comingSoon: {
    text: 'La solicitud en línea de certificados estará disponible próximamente.',
  },
};
