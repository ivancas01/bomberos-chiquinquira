import { attentionData } from '../data/attention.js';
import { usePageSetup } from '../hooks/usePageSetup.js';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb.jsx';
import PageHeader from '../components/PageHeader/PageHeader.jsx';
import ContactForm from '../components/ContactForm/ContactForm.jsx';

import './Attention.css';

/**
 * Attention — Página /atencion-al-ciudadano.
 * Solo informativo: qué es PQRS, canales, tiempos de respuesta.
 * Sin formularios.
 */
export default function Attention() {
  usePageSetup(attentionData.meta.title);

  const { breadcrumb, pageTitle, pageSubtitle, intro, pqrs, channels, responseTime } = attentionData;

  return (
    <div className="page-attention">
      <div className="container">
        <Breadcrumb items={breadcrumb} />
        <PageHeader title={pageTitle} subtitle={pageSubtitle} />

        {/* Introducción */}
        <section className="att-section" aria-labelledby="att-intro-title">
          <h2 className="att-section__title" id="att-intro-title">{intro.heading}</h2>
          {intro.paragraphs.map((p, i) => (
            <p key={i} className="att-section__text">{p}</p>
          ))}
        </section>

        {/* ¿Qué es una PQRS? */}
        <section className="att-section" aria-labelledby="att-pqrs-title">
          <h2 className="att-section__title" id="att-pqrs-title">{pqrs.heading}</h2>
          <div className="att-pqrs-grid">
            {pqrs.items.map(item => (
              <div key={item.letter} className="att-pqrs-item">
                <span className="att-pqrs-item__letter" aria-hidden="true">{item.letter}</span>
                <div>
                  <h3 className="att-pqrs-item__word">{item.word}</h3>
                  <p className="att-pqrs-item__def">{item.definition}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Canales */}
        <section className="att-section" aria-labelledby="att-channels-title">
          <h2 className="att-section__title" id="att-channels-title">{channels.heading}</h2>
          <div className="att-channels-grid">
            {channels.items.map(ch => (
              <div key={ch.heading} className="att-channel-card">
                <div className="att-channel-card__icon" aria-hidden="true">
                  <ChannelIcon type={ch.icon} />
                </div>
                <h3 className="att-channel-card__heading">{ch.heading}</h3>
                {ch.lines.map((line, i) => (
                  <p key={i} className="att-channel-card__line">{line}</p>
                ))}
                <p className="att-channel-card__hint">{ch.hint}</p>
                <a href={ch.href} className="att-channel-card__link" aria-label={ch.hrefLabel}>{ch.hrefLabel}</a>
              </div>
            ))}
          </div>
        </section>

        {/* Tiempos de respuesta */}
        <section className="att-section" aria-labelledby="att-time-title">
          <h2 className="att-section__title" id="att-time-title">{responseTime.heading}</h2>
          <div className="att-table-wrapper">
            <table className="att-table" aria-label="Tiempos de respuesta para PQRS">
              <thead>
                <tr>
                  <th scope="col">Tipo de solicitud</th>
                  <th scope="col">Plazo máximo</th>
                  <th scope="col">Fundamento</th>
                </tr>
              </thead>
              <tbody>
                {responseTime.items.map(item => (
                  <tr key={item.type}>
                    <td>{item.type}</td>
                    <td>{item.days}</td>
                    <td>{item.norm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Formulario de contacto PQRS */}
        <section className="att-section" aria-labelledby="att-form-title">
          <h2 className="att-section__title" id="att-form-title">Envíe su solicitud en línea</h2>
          <p className="att-section__text">
            Complete el siguiente formulario para radicar su petición, queja, reclamo, sugerencia o denuncia. Recibirá respuesta dentro de los plazos establecidos por la ley.
          </p>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}

function ChannelIcon({ type }) {
  const icons = {
    email: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>,
    phone: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>,
    location: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>,
  };
  return icons[type] || icons.email;
}
