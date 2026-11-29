import './Services.css';

/* Iconos por tipo de servicio */
const ServiceIcon = ({ type }) => {
  if (type === 'certificate') {
    return (
      <svg className="service-card__header-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM16 18H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
      </svg>
    );
  }
  return (
    <svg className="service-card__header-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
    </svg>
  );
};

/**
 * Services — Tarjetas de Certificados y PQRS.
 * Props: data (services de content.js)
 * Sin formularios ni backend: solo canales mailto: y tel:
 */
export default function Services({ data }) {
  const { sectionTitle, sectionId, sectionSubtitle, items } = data;

  return (
    <section
      className="services section--alt"
      id={sectionId}
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="section__header">
          <span className="section__label" aria-hidden="true">Trámites</span>
          <h2 className="section__title" id="services-title">{sectionTitle}</h2>
          <p className="section__subtitle">{sectionSubtitle}</p>
        </div>

        <div className="services__grid">
          {items.map(item => (
            <article
              key={item.id}
              id={item.id}
              className={`service-card service-card--${item.id}`}
              aria-labelledby={`service-title-${item.id}`}
            >
              {/* Encabezado con color */}
              <div className="service-card__header">
                <ServiceIcon type={item.icon} />
                <h3 className="service-card__title" id={`service-title-${item.id}`}>
                  {item.heading}
                </h3>
              </div>

              {/* Cuerpo */}
              <div className="service-card__body">
                <p className="service-card__description">{item.description}</p>

                {/* Pasos */}
                <div>
                  <p className="service-card__how-to">{item.howTo}</p>
                  <ol className="service-card__steps" aria-label={`Pasos para: ${item.heading}`}>
                    {item.steps.map((step, i) => (
                      <li key={i} className="service-card__step">
                        <span className="service-card__step-num" aria-hidden="true">{i + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Canales */}
                <div className="service-card__channels" aria-label="Canales de contacto">
                  {item.channels.map(ch => (
                    <div key={ch.type} className="service-card__channel">
                      <span className="service-card__channel-label">{ch.label}:</span>
                      <a
                        href={ch.href}
                        aria-label={`${ch.label}: ${ch.value}`}
                      >
                        {ch.value}
                      </a>
                    </div>
                  ))}
                </div>

                {/* Nota */}
                <p className="service-card__note" role="note">{item.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
