import { Link } from 'react-router-dom';
import { homeData } from '../data/home.js';
import { usePageSetup } from '../hooks/usePageSetup.js';

import './Home.css';

/**
 * Home — Página de inicio /.
 * Hero + stats + accesos rápidos + 3 noticias + estaciones preview.
 */
export default function Home() {
  usePageSetup(homeData.meta.title);

  const { hero, quickLinks } = homeData;

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero__content">
            <div className="hero__eyebrow" aria-hidden="true">
              <span className="hero__eyebrow-badge">{hero.eyebrow}</span>
              <span className="hero__eyebrow-line" />
            </div>

            <h1 className="hero__title" id="hero-title">{hero.title}</h1>
            {hero.subtitle && <p className="hero__subtitle">{hero.subtitle}</p>}
            <p className="hero__description">{hero.description}</p>

            <div className="hero__actions">
              {hero.buttons.map(btn => (
                <Link
                  key={btn.to}
                  to={btn.to}
                  className={`btn btn--${btn.variant}`}
                  aria-label={btn.ariaLabel}
                >
                  {btn.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Tarjeta de emergencia */}
          <div className="hero__emergency-card" role="complementary" aria-label="Número de emergencias">
            <svg className="hero__emergency-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11 23h2v-2h-2v2zm-5.657-2.343 1.414-1.414-1.414-1.414-1.414 1.414 1.414 1.414zm12.728 0 1.414-1.414-1.414-1.414-1.414 1.414 1.414 1.414zM12 5c-3.866 0-7 3.134-7 7h2c0-2.757 2.243-5 5-5s5 2.243 5 5h2c0-3.866-3.134-7-7-7zM1 12h2v-1H1v1zm20 0h2v-1h-2v1zM7 19H5v2h14v-2h-2v-2H7v2z"/>
            </svg>
            <p className="hero__emergency-label">{hero.emergencyCard.label}</p>
            <p className="hero__emergency-number" aria-label={`Número ${hero.emergencyCard.number}`}>{hero.emergencyCard.number}</p>
            <p className="hero__emergency-desc">{hero.emergencyCard.description}</p>
            <a
              href={hero.emergencyCard.button.href}
              className="hero__emergency-btn"
              aria-label={hero.emergencyCard.button.ariaLabel}
            >
              {hero.emergencyCard.button.label}
            </a>
          </div>
        </div>
      </section>

      {/* ── ACCESOS RÁPIDOS ── */}
      <section className="quick-links" aria-labelledby="quick-links-title">
        <div className="container">
          <div className="section__header">
            <span className="section__label" aria-hidden="true">Navegación</span>
            <h2 className="section__title" id="quick-links-title">{quickLinks.sectionTitle}</h2>
          </div>

          <div className="quick-links__grid">
            {quickLinks.items.map(item => (
              <Link key={item.to} to={item.to} className="quick-link-card" aria-label={item.label}>
                <div className="quick-link-card__icon" aria-hidden="true">
                  <QuickLinkIcon type={item.icon} />
                </div>
                <h3 className="quick-link-card__title">{item.label}</h3>
                <p className="quick-link-card__desc">{item.description}</p>
                <span className="quick-link-card__arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

/* Iconos para los accesos rápidos */
function QuickLinkIcon({ type }) {
  const icons = {
    entity: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>,
    attention: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg>,
    certificate: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM16 18H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>,
    transparency: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>,
    press: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>,
    station: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>,
  };
  return icons[type] || icons.entity;
}
