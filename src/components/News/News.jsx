import { useState } from 'react';
import './News.css';

/**
 * ImageWithFallback — Muestra la imagen o un placeholder si falla la carga.
 */
function ImageWithFallback({ src, alt }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="news-card__image-placeholder" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="news-card__image"
      loading="lazy"
      onError={() => setError(true)}
    />
  );
}

/**
 * News — Noticias y actividades.
 * Props: data (news de content.js)
 */
export default function News({ data }) {
  const { sectionTitle, sectionId, sectionSubtitle, items } = data;

  return (
    <section
      className="news"
      id={sectionId}
      aria-labelledby="news-title"
    >
      <div className="container">
        <div className="section__header">
          <span className="section__label" aria-hidden="true">Comunicados</span>
          <h2 className="section__title" id="news-title">{sectionTitle}</h2>
          <p className="section__subtitle">{sectionSubtitle}</p>
        </div>

        <div className="news__grid" role="list" aria-label="Noticias recientes">
          {items.map(item => (
            <article
              key={item.id}
              className="news-card"
              role="listitem"
              aria-labelledby={`news-title-${item.id}`}
            >
              {/* Imagen */}
              <div className="news-card__image-wrapper">
                <ImageWithFallback src={item.image} alt={item.imageAlt} />
              </div>

              {/* Cuerpo */}
              <div className="news-card__body">
                <div className="news-card__meta">
                  <span className="news-card__category">{item.category}</span>
                  <time
                    className="news-card__date"
                    aria-label={`Publicado: ${item.date}`}
                  >
                    {item.date}
                  </time>
                </div>

                <h3 className="news-card__title" id={`news-title-${item.id}`}>
                  {item.title}
                </h3>

                <p className="news-card__summary">{item.summary}</p>

                <a
                  href={item.href}
                  className="news-card__link"
                  aria-label={`Leer más sobre: ${item.title}`}
                >
                  Leer más
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
