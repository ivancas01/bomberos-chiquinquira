import './Stations.css';

/**
 * Stations — Mapa e información de estaciones.
 * Props: data (stations de content.js)
 */
export default function Stations({ data }) {
  const { sectionTitle, sectionId, sectionSubtitle, mapEmbed, mapTitle, items } = data;

  return (
    <section
      className="stations"
      id={sectionId}
      aria-labelledby="stations-title"
    >
      <div className="container">
        <div className="section__header">
          <span className="section__label" aria-hidden="true">Infraestructura</span>
          <h2 className="section__title" id="stations-title">{sectionTitle}</h2>
          <p className="section__subtitle">{sectionSubtitle}</p>
        </div>

        <div className="stations__layout">
          {/* Mapa embebido */}
          <div className="stations__map-wrapper">
            <iframe
              className="stations__map"
              src={mapEmbed}
              title={mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label={mapTitle}
            />
          </div>

          {/* Tarjetas de estaciones */}
          <div className="stations__list" role="list" aria-label="Lista de estaciones">
            {items.map(station => (
              <article
                key={station.id}
                className="station-card"
                role="listitem"
                aria-labelledby={`station-name-${station.id}`}
              >
                <div className="station-card__header">
                  <div>
                    <h3
                      className="station-card__name"
                      id={`station-name-${station.id}`}
                    >
                      {station.name}
                    </h3>
                  </div>
                  <span
                    className={`station-card__badge station-card__badge--${
                      station.badge === 'Sede Principal' ? 'main' : 'sub'
                    }`}
                  >
                    {station.badge}
                  </span>
                </div>

                <div className="station-card__details">
                  {/* Dirección */}
                  <div className="station-card__detail">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    <span>{station.address}</span>
                  </div>

                  {/* Teléfono */}
                  <div className="station-card__detail">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                    </svg>
                    <a href={`tel:${station.phone}`} aria-label={`Teléfono: ${station.phone}`}>
                      {station.phone}
                    </a>
                  </div>

                  {/* Horario */}
                  <div className="station-card__detail">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
                    </svg>
                    <span>{station.schedule}</span>
                  </div>
                </div>

                <div className="station-card__footer">
                  <a
                    href={station.mapsHref}
                    className="station-card__maps-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ir a ${station.name} en Google Maps (abre en nueva pestaña)`}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    Ir ahora
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
