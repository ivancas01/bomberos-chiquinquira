import { useState } from 'react';
import './NewsCard.css';

/**
 * NewsCard — Tarjeta de noticia reutilizable (Inicio y Prensa).
 * Solo informativo: sin enlace de detalle.
 */
export default function NewsCard({ item }) {
  return (
    <article className="news-card" aria-labelledby={`news-title-${item.id}`}>
      {/* Cuerpo */}
      <div className="news-card__body">
        <div className="news-card__meta">
          <span className="news-card__category">{item.category}</span>
          {item.date && (
            <time className="news-card__date" aria-label={`Publicado: ${item.date}`}>{item.date}</time>
          )}
        </div>
        <h3 className="news-card__title" id={`news-title-${item.id}`}>{item.title}</h3>
        <p className="news-card__summary">{item.summary}</p>
      </div>
    </article>
  );
}
