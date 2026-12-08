import { useState, useEffect } from 'react';
import { certificatesData } from '../data/certificates.js';
import { usePageSetup } from '../hooks/usePageSetup.js';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb.jsx';
import PageHeader from '../components/PageHeader/PageHeader.jsx';
import CertificateForm from '../components/CertificateForm/CertificateForm.jsx';

import './Certificates.css';

const PROCESO_FASES = [
  {
    num: 1,
    titulo: 'Preparación y documentación previa',
    subtitulo: '15 a 30 días antes del evento',
    items: [
      {
        bold: 'Carta de solicitud:',
        text: 'Presentar una carta formal dirigida al Cuerpo de Bomberos Voluntarios del municipio de Chiquinquirá, solicitando la inspección y el concepto de seguridad.',
      },
      {
        bold: 'Concepto previo del CGRM:',
        text: 'Expedido por el Consejo Municipal de Gestión del Riesgo Municipal para la realización de eventos masivos.',
      },
      {
        bold: 'Plan de Emergencia y Contingencia:',
        text: 'Elaborar y firmar por el representante legal y un profesional en SST/Seguridad en papel membretado. Debe contener: nombre del evento, fecha, horario y descripción; cronograma de actividades; aforo máximo y sistema de control de ingreso; autorización del propietario del lugar; inventario de amenazas y análisis de riesgos.',
      },
    ],
  },
  {
    num: 2,
    titulo: 'Seguridad Humana y Medios de Evacuación',
    subtitulo: null,
    items: [
      {
        bold: 'Planos del recinto:',
        text: 'Entregar planos a escala que señalen ubicación y dimensiones de salidas de emergencia, ancho de pasillos y distribución de silletería, señalización e iluminación de emergencia.',
      },
      {
        bold: 'Capacidad y flujo:',
        text: 'Verificar que los tiempos de evacuación cumplan con la normativa de seguridad humana (NFPA 101 / norma local aplicable).',
      },
    ],
  },
  {
    num: 3,
    titulo: 'Protección Contra Incendios y Equipos',
    subtitulo: null,
    items: [
      {
        bold: 'Inventario de extintores:',
        text: 'Listar tipo (multipropósito, CO2, etc.), capacidad, ubicación exacta y fecha de recarga vigente.',
      },
      {
        bold: 'Red contra incendio:',
        text: 'Si aplica, certificar el funcionamiento de hidrantes, gabinetes y bombas contra incendio.',
      },
      {
        bold: 'Pirotecnia y efectos especiales:',
        text: 'Si se usa pólvora o gases inflamables, adjuntar permisos especiales, plan de manejo y distancia de seguridad.',
      },
    ],
  },
  {
    num: 4,
    titulo: 'Inspección Técnica en Terreno',
    subtitulo: null,
    items: [
      {
        bold: null,
        text: 'Bomberos realiza una visita de inspección al sitio antes del evento para constatar que las salidas estén despejadas, que los extintores estén señalizados y accesibles, y que el personal logístico y de primeros auxilios esté en sus puestos.',
      },
    ],
  },
  {
    num: 5,
    titulo: 'Emisión del Concepto',
    subtitulo: null,
    items: [
      {
        bold: null,
        text: 'Tras la revisión documental y la inspección física, el Cuerpo de Bomberos emite el Concepto Técnico de Seguridad Humana favorable, requisito indispensable para que la Alcaldía o Secretaría de Gobierno otorgue el permiso definitivo del evento.',
      },
    ],
  },
];

export default function Certificates() {
  usePageSetup(certificatesData.meta.title);

  const [modalOpen, setModalOpen] = useState(false);
  const { breadcrumb, pageTitle, pageSubtitle, intro, types, requirements, pricing, howToRequest, channels } = certificatesData;

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [modalOpen]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') setModalOpen(false); };
    if (modalOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalOpen]);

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

          {/* Botón proceso eventos masivos */}
          <div className="cert-proceso-banner">
            <div className="cert-proceso-banner__body">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>
              <div>
                <p className="cert-proceso-banner__title">¿Va a realizar un evento masivo?</p>
                <p className="cert-proceso-banner__desc">Conozca el proceso completo para obtener el Certificado de Seguridad Humana Bomberil para eventos masivos.</p>
              </div>
            </div>
            <button
              className="btn btn--outline"
              onClick={() => setModalOpen(true)}
              aria-haspopup="dialog"
            >
              Ver proceso paso a paso
            </button>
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

        {/* Tarifas */}
        {pricing && (
          <section className="cert-section" aria-labelledby="cert-pricing-title">
            <h2 className="cert-section__title" id="cert-pricing-title">{pricing.heading}</h2>
            <p className="cert-section__text cert-pricing__acta">{pricing.acta}</p>
            <div className="cert-pricing-wrap">
              <table className="cert-pricing-table" aria-label="Tabla de tarifas por nivel e impacto">
                <thead>
                  <tr>
                    <th className="cert-pricing-table__corner">
                      <span className="cert-pricing-table__corner-impacto">Impacto →</span>
                      <span className="cert-pricing-table__corner-nivel">↓ Nivel</span>
                    </th>
                    {pricing.impactos.map(imp => (
                      <th key={imp.col} className="cert-pricing-table__col-head">
                        <span className="cert-pricing-table__col-num">{imp.col}</span>
                        <span className="cert-pricing-table__col-range">{imp.range}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pricing.niveles.map(row => (
                    <tr key={row.nivel} className={`cert-pricing-table__row cert-pricing-table__row--nivel${row.nivel}`}>
                      <td className="cert-pricing-table__nivel-cell">{row.nivel}</td>
                      {row.tarifas.map((val, i) => (
                        <td key={i} className="cert-pricing-table__val">{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="cert-pricing__label">Tabla de nivel e impacto para la jurisdicción de Chiquinquirá, Boyacá</p>
          </section>
        )}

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
          <div className="cert-channels" aria-label="Canales de contacto para certificados">
            {channels.map(ch => (
              <div key={ch.type} className="cert-channel-item">
                <span className="cert-channel-item__label">{ch.label}:</span>
                {ch.href
                  ? <a href={ch.href} aria-label={`${ch.label}: ${ch.value}`}>{ch.value}</a>
                  : <span>{ch.value}</span>
                }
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

      {/* Modal proceso eventos masivos */}
      {modalOpen && (
        <div
          className="cert-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}
        >
          <div className="cert-modal">
            <div className="cert-modal__header">
              <div>
                <p className="cert-modal__eyebrow">Certificado de seguridad humana bomberil</p>
                <h2 className="cert-modal__title" id="modal-title">Proceso para eventos masivos</h2>
              </div>
              <button
                className="cert-modal__close"
                onClick={() => setModalOpen(false)}
                aria-label="Cerrar"
              >
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>

            <div className="cert-modal__body">
              {PROCESO_FASES.map(fase => (
                <div key={fase.num} className="cert-modal__fase">
                  <div className="cert-modal__fase-header">
                    <span className="cert-modal__fase-num">{fase.num}</span>
                    <div>
                      <h3 className="cert-modal__fase-title">{fase.titulo}</h3>
                      {fase.subtitulo && <p className="cert-modal__fase-sub">{fase.subtitulo}</p>}
                    </div>
                  </div>
                  <ul className="cert-modal__fase-items">
                    {fase.items.map((item, i) => (
                      <li key={i}>
                        {item.bold && <strong>{item.bold} </strong>}
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="cert-modal__footer-note">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>
                <span>Información: <strong>314 462 4952</strong> · <strong>312 464 3336</strong> · bomberoschiquinquira@hotmail.com</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
