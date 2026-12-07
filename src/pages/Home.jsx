import { Link } from 'react-router-dom';
import { homeData } from '../data/home.js';
import { stationsData } from '../data/stations.js';
import { usePageSetup } from '../hooks/usePageSetup.js';

import './Home.css';

/**
 * Home — Página de inicio /.
 * Hero + stats + accesos rápidos + 3 noticias + estaciones preview.
 */
export default function Home() {
  usePageSetup(homeData.meta.title);

  const { hero, services, institutionalData, ctaBanner, eventBanner, quickLinks } = homeData;
  const { mapEmbed, mapTitle } = stationsData;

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
            <div className="hero__emergency-numbers">
              <div className="hero__emergency-num-item">
                <span className="hero__emergency-num-tag">{hero.emergencyCard.numberLabel}</span>
                <a href={hero.emergencyCard.button.href} className="hero__emergency-num" aria-label={`Guardia: ${hero.emergencyCard.number}`}>{hero.emergencyCard.number}</a>
              </div>
              {hero.emergencyCard.numberSecondary && (
                <div className="hero__emergency-num-item">
                  <span className="hero__emergency-num-tag">{hero.emergencyCard.numberSecondary.label}</span>
                  <a href={hero.emergencyCard.numberSecondary.href} className="hero__emergency-num" aria-label={`${hero.emergencyCard.numberSecondary.label}: ${hero.emergencyCard.numberSecondary.value}`}>{hero.emergencyCard.numberSecondary.value}</a>
                </div>
              )}
            </div>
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

      {/* ── SERVICIOS ── */}
      <section className="home-services" aria-labelledby="services-title">
        <div className="container">
          <div className="section__header">
            <span className="section__label" aria-hidden="true">{services.sectionLabel}</span>
            <h2 className="section__title" id="services-title">{services.sectionTitle}</h2>
          </div>
          <div className="home-services__grid">
            {services.items.map(item => (
              <div key={item.title} className="home-service-card">
                <div className="home-service-card__icon" aria-hidden="true">
                  <ServiceIcon type={item.icon} />
                </div>
                <h3 className="home-service-card__title">{item.title}</h3>
                <p className="home-service-card__desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DATOS INSTITUCIONALES ── */}
      <div className="home-institutional" aria-label="Datos institucionales">
        <div className="container">
          <div className="home-institutional__grid">
            {institutionalData.items.map(item => (
              <div key={item.label} className="home-institutional__item">
                <span className="home-institutional__value">{item.value}</span>
                <span className="home-institutional__label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── BANNER CTA ── */}
      <section className="home-cta-banner" aria-label="Llamada a la acción de emergencia">
        <div className="container">
          <div className="home-cta-banner__content">
            <img src="/logo.png" alt="Logo Bomberos Chiquinquirá" className="home-cta-banner__logo" aria-hidden="true" />
            <div className="home-cta-banner__body">
              <p className="home-cta-banner__lema">{ctaBanner.lema}</p>
              <h2 className="home-cta-banner__heading">{ctaBanner.heading}</h2>
              <p className="home-cta-banner__desc">{ctaBanner.description}</p>
            </div>
            <a href={ctaBanner.button.href} className="btn btn--light home-cta-banner__btn" aria-label={ctaBanner.button.ariaLabel}>
              {ctaBanner.button.label}
            </a>
          </div>
        </div>
      </section>

      {/* ── BANNER EVENTOS MASIVOS ── */}
      <section className="home-event-banner" aria-label="Certificación de eventos masivos">
        <div className="container">
          <div className="home-event-banner__content">
            <div className="home-event-banner__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>
            </div>
            <div className="home-event-banner__body">
              <p className="home-event-banner__eyebrow">{eventBanner.eyebrow}</p>
              <h2 className="home-event-banner__heading">{eventBanner.heading}</h2>
              <p className="home-event-banner__desc">{eventBanner.description}</p>
            </div>
            <Link to={eventBanner.button.to} className="btn btn--primary home-event-banner__btn" aria-label={eventBanner.button.ariaLabel}>
              {eventBanner.button.label}
            </Link>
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

      {/* ── MAPA DE COBERTURA ── */}
      <section className="home-map" aria-labelledby="map-title">
        <div className="container">
          <div className="section__header">
            <span className="section__label" aria-hidden="true">Dónde estamos</span>
            <h2 className="section__title" id="map-title">Nuestra ubicación</h2>
          </div>
          <div className="home-map__wrapper">
            <iframe
              src={mapEmbed}
              title={mapTitle}
              className="home-map__iframe"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              aria-label={mapTitle}
            />
          </div>
          <p className="home-map__caption">
            Carrera 12 # 13 - 70, Barrio Santo Domingo, Chiquinquirá, Boyacá · <Link to="/estaciones">Ver más información</Link>
          </p>
        </div>
      </section>

    </>
  );
}

/* Iconos para servicios */
function ServiceIcon({ type }) {
  const icons = {
    fire:   <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>,
    rescue: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>,
    hazmat: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L1 21h22L12 2zm0 3.5L19.5 19h-15L12 5.5zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z"/></svg>,
    flood:  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 16.99c-1.35 0-2.2.42-2.95.8-.65.33-1.18.6-2.05.6-.9 0-1.4-.25-2.05-.6-.75-.38-1.57-.8-2.95-.8s-2.2.42-2.95.8c-.65.33-1.17.6-2.05.6v1.95c1.35 0 2.2-.43 2.95-.8.65-.33 1.17-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.42 2.95-.8c.65-.33 1.18-.6 2.05-.6.9 0 1.4.25 2.05.6.75.38 1.57.8 2.95.8v-1.95c-.9 0-1.4-.25-2.05-.6-.75-.38-1.58-.8-2.95-.8zm0-4.45c-1.35 0-2.2.43-2.95.8-.65.32-1.18.6-2.05.6-.9 0-1.4-.27-2.05-.6-.75-.38-1.57-.8-2.95-.8s-2.2.43-2.95.8c-.65.32-1.17.6-2.05.6v1.95c1.35 0 2.2-.43 2.95-.8.65-.33 1.17-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.43 2.95-.8c.65-.33 1.18-.6 2.05-.6.9 0 1.4.25 2.05.6.75.38 1.57.8 2.95.8v-1.95c-.9 0-1.4-.27-2.05-.6-.75-.38-1.58-.8-2.95-.8zM12 1C8.96 1 6.21 2.23 4.22 4.22L12 13l7.78-8.78C17.79 2.23 15.04 1 12 1z"/></svg>,
  };
  return icons[type] || icons.fire;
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
