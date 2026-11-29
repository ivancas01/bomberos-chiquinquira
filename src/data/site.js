/**
 * site.js — Datos globales del sitio (compartidos por todas las páginas).
 * Para V2: reemplazar con fetch a /api/v1/site-config/
 */
export const siteData = {
  meta: {
    siteName: 'Bomberos Chiquinquirá',
    siteUrl:  'https://bomberoschiquinquira.gov.co',
    ogImage:  '/og-image.png',
  },

  topBar: {
    emergency: { label: 'Emergencias', number: '314 462 4952', href: 'tel:+573144624952' },
    phone:     { label: 'Teléfono',    number: null,           href: null },
    email:     { label: 'Correo',      address: 'bomberoschiquinquira@hotmail.com', href: 'mailto:bomberoschiquinquira@hotmail.com' },
  },

  header: {
    logo: {
      src: '/logo.png',
      alt: 'Escudo del Cuerpo de Bomberos Voluntarios de Chiquinquirá',
    },
    entityName:    'Bomberos Chiquinquirá',
    entitySubtitle:'Cuerpo de Bomberos Voluntarios · Boyacá, Colombia',
    // Rutas de React Router — no anclas
    navLinks: [
      { label: 'Nuestra Entidad', to: '/entidad' },
      { label: 'Certificados',    to: '/certificados' },
      { label: 'Transparencia',   to: '/transparencia' },
      { label: 'Estaciones',      to: '/estaciones' },
    ],
    ctaButton: {
      label:     'Atención al Ciudadano',
      to:        '/atencion-al-ciudadano',
      ariaLabel: 'Ir a Atención al Ciudadano',
    },
  },

  footer: {
    entityName:   'Cuerpo de Bomberos Voluntarios de Chiquinquirá',
    entitySlogan: 'Valor, Honor y Disciplina',
    location:     'Chiquinquirá, Boyacá, Colombia',
    nit:          'NIT: 820.002.237-2',
    contact: {
      emergency: { label: 'Emergencias', value: '314 462 4952 · 312 464 3336',            href: 'tel:+573144624952' },
      phone:     { label: 'Teléfono',    value: '314 462 4952 · 312 464 3336',            href: 'tel:+573144624952' },
      email:     { label: 'Correo',      value: 'bomberoschiquinquira@hotmail.com',       href: 'mailto:bomberoschiquinquira@hotmail.com' },
    },
    quickLinks: [
      { label: 'Inicio',                 to: '/' },
      { label: 'Nuestra Entidad',        to: '/entidad' },
      { label: 'Atención al Ciudadano',  to: '/atencion-al-ciudadano' },
      { label: 'Certificados',           to: '/certificados' },
      { label: 'Transparencia',          to: '/transparencia' },
      { label: 'Estaciones',             to: '/estaciones' },
    ],
    legalLinks: [
      { label: 'Política de privacidad', href: '#' },
      { label: 'Términos de uso',        href: '#' },
      { label: 'Mapa del sitio',         href: '#' },
    ],
    copyright:   `© ${new Date().getFullYear()} Cuerpo de Bomberos Voluntarios de Chiquinquirá. Todos los derechos reservados.`,
    developedBy: 'Versión 1.0 — Sitio institucional.',
  },
};
