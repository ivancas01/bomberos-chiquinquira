import './EmergencyStats.css';

/* Iconos SVG inline por tipo de evento */
const StatIcon = ({ type }) => {
  const icons = {
    accident: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
      </svg>
    ),
    fire: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
      </svg>
    ),
    rescue: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    ),
    flood: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2c-5.33 4-8 8-8 11 0 4.42 3.58 8 8 8s8-3.58 8-8c0-3-2.67-7-8-11z"/>
      </svg>
    ),
  };
  return <div className="stat-card__icon">{icons[type] || icons.fire}</div>;
};

/**
 * EmergencyStats — 4 contadores de atención de emergencias.
 * Props: data (stats de home.js)
 */
export default function EmergencyStats({ data }) {
  const { sectionTitle, sectionSubtitle, period, items } = data;

  return (
    <section className="stats" aria-labelledby="stats-title">
      <div className="container">
        <div className="section__header">
          <span className="section__label" aria-hidden="true">Operaciones</span>
          <h2 className="section__title" id="stats-title">{sectionTitle}</h2>
          <p className="section__subtitle">{sectionSubtitle}</p>
          <span className="stats__period">
            <span className="sr-only">Período: </span>{period}
          </span>
        </div>

        <div className="stats__grid" role="list" aria-label="Estadísticas de atención de emergencias">
          {items.map(item => (
            <article
              key={item.id}
              className="stat-card"
              role="listitem"
              aria-label={`${item.label}: ${item.value === 0 ? 'dato pendiente' : item.value} ${item.unit}`}
            >
              <StatIcon type={item.icon} />
              <p className={`stat-card__value${item.value === 0 ? ' stat-card__value--zero' : ''}`} aria-hidden="true">
                {item.value === 0 ? '00' : item.value.toLocaleString('es-CO')}
              </p>
              <p className="stat-card__unit">{item.unit}</p>
              <p className="stat-card__label">{item.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
