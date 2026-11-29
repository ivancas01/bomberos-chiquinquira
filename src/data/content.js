/**
 * content.js — Única fuente de verdad del sitio.
 *
 * CÓMO ACTUALIZAR EL CONTENIDO:
 * 1. Localiza la sección que quieres modificar (por ejemplo, `stats` para los contadores).
 * 2. Edita el valor correspondiente.
 * 3. Guarda el archivo; Vite recargará automáticamente en desarrollo.
 *
 * Para la Versión 2 (Django + API REST):
 * - Reemplaza este archivo por llamadas fetch/axios en un hook useContent().
 * - La estructura de datos debe mantenerse idéntica para que los componentes
 *   no requieran cambios.
 */

export const siteContent = {
  /* ─────────────────────────────────────────────
     META / SEO
  ───────────────────────────────────────────── */
  meta: {
    title: "Cuerpo de Bomberos Voluntarios de Chiquinquirá | Boyacá, Colombia",
    description:
      "Sitio web oficial del Cuerpo de Bomberos Voluntarios de Chiquinquirá, Boyacá. Servicios de emergencias, certificados, transparencia y atención al ciudadano.",
    ogTitle: "Bomberos Chiquinquirá — 24 horas al servicio de la comunidad",
    ogDescription:
      "Cuerpo de Bomberos Voluntarios de Chiquinquirá. Emergencias: 119.",
    ogImage: "/og-image.png", // Reemplazar con imagen real
    siteUrl: "https://bomberoschiquinquira.gov.co", // Actualizar con URL real
  },

  /* ─────────────────────────────────────────────
     BARRA SUPERIOR (TopBar)
  ───────────────────────────────────────────── */
  topBar: {
    emergency: {
      label: "Emergencias",
      number: "119",
      href: "tel:119",
    },
    phone: {
      label: "Teléfono",
      number: "[TELÉFONO FIJO]",
      href: "tel:[TELÉFONO FIJO]",
    },
    email: {
      label: "Correo institucional",
      address: "[CORREO INSTITUCIONAL]",
      href: "mailto:[CORREO INSTITUCIONAL]",
    },
  },

  /* ─────────────────────────────────────────────
     ENCABEZADO / NAV (Header)
  ───────────────────────────────────────────── */
  header: {
    logo: {
      src: "/logo-placeholder.svg",
      alt: "Escudo del Cuerpo de Bomberos Voluntarios de Chiquinquirá",
    },
    entityName: "Bomberos Chiquinquirá",
    entitySubtitle: "Cuerpo de Bomberos Voluntarios · Boyacá, Colombia",
    navLinks: [
      { label: "Nuestra Entidad", href: "#nuestra-entidad" },
      { label: "Atención al Ciudadano", href: "#servicios" },
      { label: "Transparencia", href: "#transparencia" },
      { label: "Prensa", href: "#prensa" },
    ],
    ctaButton: {
      label: "Ventanilla Única",
      href: "#pqrs",
      ariaLabel: "Ir a la Ventanilla Única de PQRS",
    },
  },

  /* ─────────────────────────────────────────────
     HERO
  ───────────────────────────────────────────── */
  hero: {
    title: "24 horas al servicio de la comunidad",
    subtitle: "[LEMA INSTITUCIONAL]",
    description:
      "El Cuerpo de Bomberos Voluntarios de Chiquinquirá trabaja con compromiso, valentía y profesionalismo para proteger la vida, los bienes y el medio ambiente de nuestra comunidad.",
    buttons: [
      {
        label: "Solicitar certificado",
        href: "#servicios",
        variant: "primary",
        ariaLabel: "Ir a la sección de certificados",
      },
      {
        label: "Conocer la entidad",
        href: "#nuestra-entidad",
        variant: "secondary",
        ariaLabel: "Conocer más sobre nuestra entidad",
      },
    ],
    emergencyCard: {
      label: "Número de emergencias",
      number: "119",
      description: "Disponible las 24 horas, los 7 días de la semana",
      button: {
        label: "Reportar mi emergencia",
        href: "tel:119",
        ariaLabel: "Llamar al 119 para reportar una emergencia",
      },
    },
  },

  /* ─────────────────────────────────────────────
     ESTADÍSTICAS DE ATENCIÓN (EmergencyStats)
  ───────────────────────────────────────────── */
  stats: {
    sectionTitle: "Atención de emergencias",
    sectionSubtitle:
      "Cifras de nuestra operación durante el período reportado.",
    period: "[MES / AÑO] — [MES / AÑO]", // Ej: "Enero 2025 — Junio 2025"
    items: [
      {
        id: "accidentes",
        value: 0,
        label: "Accidentes de tránsito",
        icon: "accident",
        unit: "eventos",
      },
      {
        id: "incendios",
        value: 0,
        label: "Incendios atendidos",
        icon: "fire",
        unit: "eventos",
      },
      {
        id: "rescates",
        value: 0,
        label: "Rescates de personas",
        icon: "rescue",
        unit: "personas",
      },
      {
        id: "inundaciones",
        value: 0,
        label: "Inundaciones atendidas",
        icon: "flood",
        unit: "eventos",
      },
    ],
  },

  /* ─────────────────────────────────────────────
     NUESTRA ENTIDAD (AboutUs)
  ───────────────────────────────────────────── */
  about: {
    sectionTitle: "Nuestra Entidad",
    sectionId: "nuestra-entidad",
    whoWeAre: {
      heading: "Quiénes somos",
      paragraphs: [
        "El Cuerpo de Bomberos Voluntarios de Chiquinquirá es una institución de carácter oficial con personería jurídica, perteneciente al sistema nacional de bomberos de Colombia. Fue constituida con el propósito de prestar, en forma gratuita y exclusiva, el servicio público esencial de gestión integral del riesgo contra incendio, así como los preparativos y atención de rescates en accidentes de tránsito, inundaciones y demás calamidades conexas.",
        "Con décadas de servicio a la comunidad boyacense, nuestro cuerpo de bomberos cuenta con personal capacitado y equipamiento permanentemente actualizado para responder a los desafíos que presenta la gestión del riesgo en el municipio y la región.",
      ],
    },
    mission: {
      heading: "Misión",
      text: "[MISIÓN INSTITUCIONAL — Reemplazar con el texto oficial aprobado por la Junta Directiva del Cuerpo de Bomberos Voluntarios de Chiquinquirá]",
    },
    vision: {
      heading: "Visión",
      text: "[VISIÓN INSTITUCIONAL — Reemplazar con el texto oficial aprobado por la Junta Directiva del Cuerpo de Bomberos Voluntarios de Chiquinquirá]",
    },
  },

  /* ─────────────────────────────────────────────
     SERVICIOS / ATENCIÓN AL CIUDADANO (Services)
  ───────────────────────────────────────────── */
  services: {
    sectionTitle: "Atención al ciudadano",
    sectionId: "servicios",
    sectionSubtitle:
      "Conozca los trámites y canales de atención disponibles para la comunidad.",
    items: [
      {
        id: "certificados",
        heading: "Certificados",
        icon: "certificate",
        description:
          "El Cuerpo de Bomberos expide certificados de seguridad, permiso de funcionamiento y otros documentos requeridos por establecimientos comerciales e industriales según la normatividad vigente.",
        howTo: "¿Cómo solicitarlo?",
        steps: [
          "Comuníquese al número de teléfono fijo para agendar una visita de inspección.",
          "Envíe su solicitud al correo institucional indicando el nombre del establecimiento, la dirección y el tipo de certificado requerido.",
          "Un funcionario le confirmará el turno y los requisitos específicos del trámite.",
        ],
        channels: [
          {
            type: "phone",
            label: "Teléfono",
            value: "[TELÉFONO FIJO]",
            href: "tel:[TELÉFONO FIJO]",
          },
          {
            type: "email",
            label: "Correo",
            value: "[CORREO INSTITUCIONAL]",
            href: "mailto:[CORREO INSTITUCIONAL]",
          },
        ],
        note: "El trámite es presencial. No existe plataforma en línea en esta versión del sitio.",
      },
      {
        id: "pqrs",
        heading: "Ventanilla Única — PQRS",
        icon: "pqrs",
        description:
          "Radique sus Peticiones, Quejas, Reclamos y Sugerencias (PQRS) a través de los canales oficiales de atención. Su solicitud será atendida en los términos establecidos por la ley.",
        howTo: "¿Cómo radicar?",
        steps: [
          'Envíe su comunicación al correo institucional con el asunto: "PQRS – [Tipo de solicitud]".',
          "Incluya sus datos completos: nombre, número de documento y datos de contacto.",
          "Recibirá un número de radicado y una respuesta en un plazo máximo de 15 días hábiles.",
        ],
        channels: [
          {
            type: "email",
            label: "Correo PQRS",
            value: "[CORREO INSTITUCIONAL]",
            href: "mailto:[CORREO INSTITUCIONAL]?subject=PQRS",
          },
          {
            type: "phone",
            label: "Teléfono",
            value: "[TELÉFONO FIJO]",
            href: "tel:[TELÉFONO FIJO]",
          },
        ],
        note: "La atención presencial se brinda en nuestra sede principal en horario hábil.",
      },
    ],
  },

  /* ─────────────────────────────────────────────
     TRANSPARENCIA (Transparency)
  ───────────────────────────────────────────── */
  transparency: {
    sectionTitle: "Transparencia y acceso a la información",
    sectionId: "transparencia",
    sectionSubtitle:
      "Información pública disponible conforme a la Ley 1712 de 2014 y el Decreto 103 de 2015.",
    items: [
      {
        id: "informe-gestion",
        label: "Informe de gestión [AÑO]",
        href: "#",
        description: "Resultados operativos y administrativos del período.",
      },
      {
        id: "presupuesto",
        label: "Presupuesto y ejecución [AÑO]",
        href: "#",
        description: "Asignación y ejecución presupuestal del cuerpo de bomberos.",
      },
      {
        id: "contratacion",
        label: "Contratación",
        href: "#",
        description: "Contratos suscritos y en ejecución según normativa vigente.",
      },
      {
        id: "normatividad",
        label: "Normatividad aplicable",
        href: "#",
        description: "Leyes, decretos y resoluciones que rigen la actividad bomberil.",
      },
      {
        id: "talento-humano",
        label: "Talento humano",
        href: "#",
        description: "Planta de personal, manuales de funciones y requisitos.",
      },
      {
        id: "planes",
        label: "Planes y programas",
        href: "#",
        description: "Plan estratégico institucional y programas de capacitación.",
      },
    ],
    note: "Los documentos enlazados son placeholders. Serán actualizados con los archivos oficiales de la entidad.",
  },

  /* ─────────────────────────────────────────────
     NOTICIAS Y ACTIVIDADES (News) — sección "Prensa"
  ───────────────────────────────────────────── */
  news: {
    sectionTitle: "Noticias y actividades",
    sectionId: "prensa",
    sectionSubtitle:
      "Conozca las últimas actividades y eventos del Cuerpo de Bomberos.",
    items: [
      {
        id: "noticia-1",
        category: "Capacitación",
        title: "Bomberos de Chiquinquirá participaron en simulacro departamental de respuesta a emergencias",
        date: "[FECHA]",
        summary:
          "Nuestro personal operativo participó en el simulacro organizado por la Dirección Departamental de Gestión del Riesgo de Boyacá, reforzando protocolos de coordinación interinstitucional.",
        image: "/news-placeholder-1.jpg",
        imageAlt: "Fotografía ilustrativa de simulacro de emergencias",
        href: "#",
      },
      {
        id: "noticia-2",
        category: "Operativo",
        title: "Control exitoso de incendio estructural en zona rural del municipio",
        date: "[FECHA]",
        summary:
          "Las unidades de guardia respondieron en tiempo récord al llamado de emergencia, logrando controlar el siniestro y evitando su propagación a inmuebles colindantes.",
        image: "/news-placeholder-2.jpg",
        imageAlt: "Fotografía ilustrativa de atención a incendio estructural",
        href: "#",
      },
      {
        id: "noticia-3",
        category: "Comunidad",
        title: "Jornada de prevención en instituciones educativas del municipio",
        date: "[FECHA]",
        summary:
          "El equipo de prevención realizó talleres de educación en gestión del riesgo dirigidos a estudiantes de básica primaria y secundaria, fortaleciendo la cultura de la prevención.",
        image: "/news-placeholder-3.jpg",
        imageAlt: "Fotografía ilustrativa de jornada de prevención en colegio",
        href: "#",
      },
    ],
  },

  /* ─────────────────────────────────────────────
     ESTACIONES (Stations)
  ───────────────────────────────────────────── */
  stations: {
    sectionTitle: "Nuestras estaciones",
    sectionId: "estaciones",
    sectionSubtitle:
      "Conozca la ubicación de nuestras instalaciones en el municipio.",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.4!2d-73.82!3d5.61!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzYnMzYuMCJOIDczwrA0OScxMi4wIlc!5e0!3m2!1ses!2sco!4v1700000000000",
    mapTitle: "Mapa de ubicación de las estaciones del Cuerpo de Bomberos de Chiquinquirá",
    items: [
      {
        id: "estacion-1",
        name: "[NOMBRE ESTACIÓN PRINCIPAL]",
        badge: "Sede Principal",
        address: "[DIRECCIÓN COMPLETA], Chiquinquirá, Boyacá",
        phone: "[TELÉFONO FIJO]",
        schedule: "Atención 24/7",
        mapsHref:
          "https://maps.google.com/?q=Chiquinquirá,Boyacá,Colombia",
        imageAlt: "Fotografía de la fachada de la estación principal",
      },
      {
        id: "estacion-2",
        name: "[NOMBRE ESTACIÓN 2]",
        badge: "Subestación",
        address: "[DIRECCIÓN COMPLETA], Chiquinquirá, Boyacá",
        phone: "[TELÉFONO FIJO]",
        schedule: "Atención 24/7",
        mapsHref:
          "https://maps.google.com/?q=Chiquinquirá,Boyacá,Colombia",
        imageAlt: "Fotografía de la fachada de la subestación",
      },
    ],
  },

  /* ─────────────────────────────────────────────
     PIE DE PÁGINA (Footer)
  ───────────────────────────────────────────── */
  footer: {
    entityName: "Cuerpo de Bomberos Voluntarios de Chiquinquirá",
    entitySlogan: "[LEMA INSTITUCIONAL]",
    location: "Chiquinquirá, Boyacá, Colombia",
    nit: "NIT: [NÚMERO DE NIT]",
    contact: {
      emergency: { label: "Emergencias", value: "119", href: "tel:119" },
      phone: { label: "Teléfono", value: "[TELÉFONO FIJO]", href: "tel:[TELÉFONO FIJO]" },
      email: { label: "Correo", value: "[CORREO INSTITUCIONAL]", href: "mailto:[CORREO INSTITUCIONAL]" },
    },
    quickLinks: [
      { label: "Nuestra Entidad", href: "#nuestra-entidad" },
      { label: "Certificados", href: "#servicios" },
      { label: "PQRS", href: "#pqrs" },
      { label: "Transparencia", href: "#transparencia" },
      { label: "Noticias", href: "#prensa" },
      { label: "Estaciones", href: "#estaciones" },
    ],
    legalLinks: [
      { label: "Política de privacidad", href: "#" },
      { label: "Términos de uso", href: "#" },
      { label: "Mapa del sitio", href: "#" },
    ],
    copyright: `© ${new Date().getFullYear()} Cuerpo de Bomberos Voluntarios de Chiquinquirá. Todos los derechos reservados.`,
    developedBy: "Versión 1.0 — Sitio institucional estático.",
  },
};
