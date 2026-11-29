/**
 * transparency.js — Contenido de /transparencia.
 * Para V2: reemplazar con fetch a /api/v1/transparency/
 */
export const transparencyData = {
  meta: {
    title:       'Transparencia | Bomberos Chiquinquirá',
    description: 'Información pública del Cuerpo de Bomberos Voluntarios de Chiquinquirá conforme a la Ley 1712 de 2014.',
  },
  breadcrumb: [
    { label: 'Inicio', to: '/' },
    { label: 'Transparencia' },
  ],
  pageTitle:    'Transparencia y acceso a la información',
  pageSubtitle: 'Información pública disponible conforme a la Ley 1712 de 2014 y el Decreto 103 de 2015.',

  note: 'Los documentos enlazados a continuación son placeholders. Serán actualizados con los archivos oficiales de la entidad.',

  categories: [
    {
      id:      'gestion',
      heading: 'Gestión institucional',
      items: [
        { id: 'informe-gestion', label: 'Informe de gestión [AÑO]',    href: '#', description: 'Resultados operativos y administrativos del período.' },
        { id: 'plan-accion',     label: 'Plan de acción [AÑO]',         href: '#', description: 'Plan de actividades y metas institucionales del año.' },
        { id: 'planes',          label: 'Planes y programas',           href: '#', description: 'Plan estratégico institucional y programas de capacitación.' },
      ],
    },
    {
      id:      'financiero',
      heading: 'Información financiera y presupuestal',
      items: [
        { id: 'presupuesto',   label: 'Presupuesto y ejecución [AÑO]', href: '#', description: 'Asignación y ejecución presupuestal del cuerpo de bomberos.' },
        { id: 'contratacion',  label: 'Contratación',                  href: '#', description: 'Contratos suscritos y en ejecución según normativa vigente.' },
        { id: 'estados-fin',   label: 'Estados financieros',           href: '#', description: 'Balance general y estados de resultados.' },
      ],
    },
    {
      id:      'normatividad',
      heading: 'Normatividad',
      items: [
        { id: 'leyes',         label: 'Leyes aplicables',                href: '#', description: 'Ley 1575 de 2012 y demás normas del sistema bomberil colombiano.' },
        { id: 'decretos',      label: 'Decretos y resoluciones',         href: '#', description: 'Actos administrativos de la entidad y normas reglamentarias.' },
        { id: 'estatutos',     label: 'Estatutos del cuerpo de bomberos',href: '#', description: 'Reglamento interno y estatutos institucionales.' },
      ],
    },
    {
      id:      'talento-humano',
      heading: 'Talento humano',
      items: [
        { id: 'planta',        label: 'Planta de personal',                href: '#', description: 'Estructura de la planta de personal y manuales de funciones.' },
        { id: 'convocatorias', label: 'Convocatorias y selección',          href: '#', description: 'Procesos de vinculación de bomberos voluntarios.' },
        { id: 'capacitacion',  label: 'Capacitación y formación',           href: '#', description: 'Programas de formación y actualización del personal.' },
      ],
    },
  ],

  pqr: {
    heading:  'Acceso a la información pública',
    text:     'De conformidad con la Ley 1712 de 2014 y el Decreto 103 de 2015, cualquier ciudadano puede solicitar información pública a través de los canales de atención oficiales.',
    email:    'bomberoschiquinquira@hotmail.com',
    emailHref:'mailto:bomberoschiquinquira@hotmail.com?subject=Solicitud de información pública',
  },
};
