import './TopBar.css';

/**
 * TopBar — Barra de emergencias y datos de contacto
 * Props: data (topBar de content.js)
 */
export default function TopBar({ data }) {
  const { emergency, phone, email } = data;
  const hasContacts = phone.number || email.address;

  return (
    <div className="topbar" role="complementary" aria-label="Información de emergencias y contacto">
      <div className="container">
        <div className="topbar__emergency">
          <span className="topbar__emergency-label">{emergency.label}:</span>
          <a
            href={emergency.href}
            className="topbar__emergency-link"
            aria-label={`Llamar al número de emergencias ${emergency.number}`}
          >
            {emergency.number}
          </a>
        </div>

        {hasContacts && (
          <div className="topbar__contacts" aria-label="Datos de contacto">
            {phone.number && (
              <div className="topbar__contact-item">
                <svg className="topbar__icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                </svg>
                <a href={phone.href} aria-label={`${phone.label}: ${phone.number}`}>{phone.number}</a>
              </div>
            )}

            {phone.number && email.address && <span className="topbar__sep" aria-hidden="true" />}

            {email.address && (
              <div className="topbar__contact-item">
                <svg className="topbar__icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <a href={email.href} aria-label={`${email.label}: ${email.address}`}>{email.address}</a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
