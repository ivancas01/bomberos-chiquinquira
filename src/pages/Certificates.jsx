import { certificatesData } from '../data/certificates.js';
import { usePageSetup } from '../hooks/usePageSetup.js';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb.jsx';
import PageHeader from '../components/PageHeader/PageHeader.jsx';
import CertificateForm from '../components/CertificateForm/CertificateForm.jsx';

import './Certificates.css';

/**
 * Certificates — Página /certificados.
 * Solo informativo: qué es, tipos, requisitos, cómo solicitar por tel/correo.
 * Sin formularios.
 */
export default function Certificates() {
  usePageSetup(certificatesData.meta.title);

  const { breadcrumb, pageTitle, pageSubtitle, intro, types, requirements, howToRequest, channels } = certificatesData;

  return (
    <div className="page-certificates">
      <div className="container">
        <Breadcrumb items={breadcrumb} />
        <PageHeader title={pageTitle} subtitle={pageSubtitle} />

        {/* Qué es */}
        <section className="cert-section" aria-labelledby="cert-intro-title">
          <h2 className="cert-section__title" id="cert-intro-title">{intro.heading}</h2>
          {intro.paragraphs.map((p, i) => (
            <p key={i} className="cert-section__text">{p}</p>
          ))}
        </section>

        {/* Tipos */}
        <section className="cert-section" aria-labelledby="cert-types-title">
          <h2 className="cert-section__title" id="cert-types-title">{types.heading}</h2>
          <div className="cert-types-grid">
            {types.items.map(t => (
              <div key={t.name} className="cert-type-card">
                <h3 className="cert-type-card__name">{t.name}</h3>
                <p className="cert-type-card__desc">{t.description}</p>
                <p className="cert-type-card__for"><strong>Dirigido a:</strong> {t.forWhom}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Requisitos */}
        <section className="cert-section" aria-labelledby="cert-req-title">
          <h2 className="cert-section__title" id="cert-req-title">{requirements.heading}</h2>
          <div className="cert-note-box" role="note">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            <span>{requirements.note}</span>
          </div>
          <ol className="cert-req-list" aria-label="Lista de requisitos generales">
            {requirements.items.map((item, i) => (
              <li key={i} className="cert-req-item">
                <span className="cert-req-item__num" aria-hidden="true">{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Cómo solicitar */}
        <section className="cert-section" aria-labelledby="cert-how-title">
          <h2 className="cert-section__title" id="cert-how-title">{howToRequest.heading}</h2>
          <p className="cert-section__text">{howToRequest.intro}</p>

          <ol className="cert-steps" aria-label="Pasos para solicitar certificado">
            {howToRequest.steps.map(step => (
              <li key={step.num} className="cert-step">
                <span className="cert-step__num" aria-hidden="true">{step.num}</span>
                <div className="cert-step__body">
                  <p>{step.text}</p>
                  {step.href && (
                    <a href={step.href} className="cert-step__link" aria-label={step.hrefLabel}>
                      {step.hrefLabel}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {/* Canales de contacto */}
          <div className="cert-channels" aria-label="Canales de contacto para certificados">
            {channels.map(ch => (
              <div key={ch.type} className="cert-channel-item">
                <span className="cert-channel-item__label">{ch.label}:</span>
                <a href={ch.href} aria-label={`${ch.label}: ${ch.value}`}>{ch.value}</a>
              </div>
            ))}
          </div>
        </section>

        {/* Formulario de solicitud */}
        <section className="cert-section" aria-labelledby="cert-form-title">
          <h2 className="cert-section__title" id="cert-form-title">Solicitar certificado en línea</h2>
          <p className="cert-section__text">Complete el formulario con sus datos y el motivo de la solicitud. Un funcionario se comunicará con usted para coordinar la visita de inspección.</p>
          <CertificateForm />
        </section>
      </div>
    </div>
  );
}
