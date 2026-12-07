import { Link } from 'react-router-dom';
import './Footer.css';

/**
 * Footer — Pie de página con identidad, contacto, enlaces (Link de router) y legales.
 * Props: data (footer de site.js), logoSrc, logoAlt
 */
export default function Footer({ data, logoSrc, logoAlt }) {
  const {
    entityName, entitySlogan, contact,
    quickLinks, legalLinks, copyright, developedBy, nit,
  } = data;

  return (
    <footer className="site-footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Pie de página</h2>
      <div className="container">
        <div className="footer__main">
          {/* Identidad */}
          <div className="footer__brand">
            <div className="footer__logo-row">
              <img src={logoSrc} alt={logoAlt} className="footer__logo" width="48" height="48" loading="lazy" />
              <span className="footer__entity-name">{entityName}</span>
            </div>

            {entitySlogan && <p className="footer__slogan">&ldquo;{entitySlogan}&rdquo;</p>}
            {nit && <p className="footer__nit">{nit}</p>}

            {/* Contacto */}
            <address className="footer__contact" style={{ fontStyle: 'normal' }}>
              <div className="footer__contact-item">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
                <a href={contact.emergency.href} aria-label={`${contact.emergency.label}: ${contact.emergency.value}`}>
                  <strong style={{ color: '#fff' }}>Emergencias:</strong> {contact.emergency.value}
                </a>
              </div>
              {contact.phone.value && (
                <div className="footer__contact-item">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>
                  <a href={contact.phone.href} aria-label={`${contact.phone.label}: ${contact.phone.value}`}>{contact.phone.value}</a>
                </div>
              )}
              {contact.commander?.value && (
                <div className="footer__contact-item">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>
                  <a href={contact.commander.href} aria-label={`${contact.commander.label}: ${contact.commander.value}`}>{contact.commander.value} <span style={{fontSize:'0.8em',opacity:0.8}}>(Comandante)</span></a>
                </div>
              )}
              {contact.email.value && (
                <div className="footer__contact-item">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
                  <a href={contact.email.href} aria-label={`${contact.email.label}: ${contact.email.value}`}>{contact.email.value}</a>
                </div>
              )}
            </address>
          </div>

          {/* Accesos rápidos */}
          <nav aria-label="Accesos rápidos del pie de página">
            <p className="footer__col-title">Accesos rápidos</p>
            <ul className="footer__links" role="list">
              {quickLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Barra inferior */}
        <div className="footer__bottom">
          <p className="footer__copyright">{copyright}</p>
          <nav aria-label="Vínculos legales">
            <ul className="footer__legal" role="list">
              {legalLinks.map(link => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        {developedBy && <span className="footer__dev-note">{developedBy}</span>}
      </div>
    </footer>
  );
}
