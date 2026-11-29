import './Transparency.css';

/**
 * Transparency — Bloque de Transparencia y acceso a la información.
 * Props: data (transparency de content.js)
 */
export default function Transparency({ data }) {
  const { sectionTitle, sectionId, sectionSubtitle, items, note } = data;

  return (
    <section
      className="transparency section--alt"
      id={sectionId}
      aria-labelledby="transparency-title"
    >
      <div className="container">
        <div className="section__header">
          <span className="section__label" aria-hidden="true">Ley 1712 de 2014</span>
          <h2 className="section__title" id="transparency-title">{sectionTitle}</h2>
          <p className="section__subtitle">{sectionSubtitle}</p>
        </div>

        {/* Nota de placeholder */}
        <div className="transparency__note" role="note" aria-live="polite">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
          <span>{note}</span>
        </div>

        <ul
          className="transparency__grid"
          role="list"
          aria-label="Documentos de transparencia"
        >
          {items.map(item => (
            <li key={item.id}>
              <a
                href={item.href}
                className="transparency-item"
                aria-label={`${item.label} — ${item.description} (enlace de ejemplo, próximamente disponible)`}
                rel="noopener noreferrer"
              >
                {/* Icono documento */}
                <div className="transparency-item__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM16 18H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
                  </svg>
                </div>

                <span className="transparency-item__label">{item.label}</span>
                <span className="transparency-item__desc">{item.description}</span>

                <span className="transparency-item__arrow" aria-hidden="true">
                  Ver documento
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
