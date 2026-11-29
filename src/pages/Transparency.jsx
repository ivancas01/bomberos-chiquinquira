import { transparencyData } from '../data/transparency.js';
import { usePageSetup } from '../hooks/usePageSetup.js';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb.jsx';
import PageHeader from '../components/PageHeader/PageHeader.jsx';

import './Transparency.css';

/**
 * Transparency — Página /transparencia.
 * Bloque informativo con enlaces placeholder, agrupados por categoría.
 */
export default function Transparency() {
  usePageSetup(transparencyData.meta.title);

  const { breadcrumb, pageTitle, pageSubtitle, categories, pqr } = transparencyData;

  return (
    <div className="page-transparency">
      <div className="container">
        <Breadcrumb items={breadcrumb} />
        <PageHeader title={pageTitle} subtitle={pageSubtitle} />

        {/* Categorías */}
        {categories.map(cat => (
          <section key={cat.id} className="trans-category" aria-labelledby={`trans-cat-${cat.id}`}>
            <h2 className="trans-category__title" id={`trans-cat-${cat.id}`}>{cat.heading}</h2>
            <div className="trans-items-grid">
              {cat.items.map(item => {
                const isAvailable = item.href && item.href !== '#';
                return isAvailable ? (
                  <a
                    key={item.id}
                    href={item.href}
                    className="trans-item"
                    aria-label={`${item.label} — ${item.description}`}
                  >
                    <div className="trans-item__icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM16 18H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
                    </div>
                    <span className="trans-item__label">{item.label}</span>
                    <span className="trans-item__desc">{item.description}</span>
                    <span className="trans-item__arrow" aria-hidden="true">
                      Ver documento
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
                    </span>
                  </a>
                ) : (
                  <div
                    key={item.id}
                    className="trans-item trans-item--pending"
                    aria-label={`${item.label} — Próximamente disponible`}
                  >
                    <div className="trans-item__icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM16 18H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
                    </div>
                    <span className="trans-item__label">{item.label}</span>
                    <span className="trans-item__desc">{item.description}</span>
                    <span className="trans-item__pending-badge" aria-hidden="true">Próximamente</span>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        {/* Acceso a información pública */}
        <section className="trans-pqr" aria-labelledby="trans-pqr-title">
          <h2 className="trans-category__title" id="trans-pqr-title">{pqr.heading}</h2>
          <p className="trans-pqr__text">{pqr.text}</p>
          {pqr.email && pqr.email !== '[CORREO INSTITUCIONAL]' && (
            <a href={pqr.emailHref} className="trans-pqr__link" aria-label={`Enviar solicitud de información pública a ${pqr.email}`}>
              {pqr.email}
            </a>
          )}
        </section>
      </div>
    </div>
  );
}
