import { Link } from 'react-router-dom';
import './Hero.css';

/**
 * Hero — Sección principal con título, descripción, CTAs y tarjeta 119.
 * Props: data (hero de content.js)
 */
export default function Hero({ data }) {
  const { title, subtitle, description, buttons, emergencyCard } = data;

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container">
        {/* Contenido principal */}
        <div className="hero__content">
          <div className="hero__eyebrow" aria-hidden="true">
            <span className="hero__eyebrow-badge">Oficial</span>
            <span className="hero__eyebrow-line" />
          </div>

          <h1 className="hero__title" id="hero-title">
            {title}
          </h1>

          <p className="hero__subtitle">{subtitle}</p>
          <p className="hero__description">{description}</p>

          <div className="hero__actions">
            {buttons.map(btn => (
              <Link
                key={btn.to}
                to={btn.to}
                className={`btn btn--${btn.variant === 'primary' ? 'primary' : 'secondary'}`}
                aria-label={btn.ariaLabel}
              >
                {btn.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Tarjeta de emergencia */}
        <div className="hero__emergency-card" role="complementary" aria-label="Número de emergencias">
          {/* Icono sirena */}
          <svg
            className="hero__emergency-icon"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 1 L14 7 L20 5 L16 10 L22 12 L16 14 L20 19 L14 17 L12 23 L10 17 L4 19 L8 14 L2 12 L8 10 L4 5 L10 7 Z" opacity="0"/>
            <path d="M11 23h2v-2h-2v2zm-5.657-2.343 1.414-1.414-1.414-1.414-1.414 1.414 1.414 1.414zm12.728 0 1.414-1.414-1.414-1.414-1.414 1.414 1.414 1.414zM12 5c-3.866 0-7 3.134-7 7h2c0-2.757 2.243-5 5-5s5 2.243 5 5h2c0-3.866-3.134-7-7-7zM1 12h2v-1H1v1zm20 0h2v-1h-2v1zM7 19H5v2h14v-2h-2v-2H7v2z"/>
          </svg>

          <p className="hero__emergency-label">{emergencyCard.label}</p>

          <p className="hero__emergency-number" aria-label={`Número ${emergencyCard.number}`}>
            {emergencyCard.number}
          </p>

          <p className="hero__emergency-desc">{emergencyCard.description}</p>

          <a
            href={emergencyCard.button.href}
            className="hero__emergency-btn"
            aria-label={emergencyCard.button.ariaLabel}
          >
            {emergencyCard.button.label}
          </a>
        </div>
      </div>
    </section>
  );
}
