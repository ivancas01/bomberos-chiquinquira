import { transparencyData } from '../data/transparency.js';
import { certificatesData } from '../data/certificates.js';
import { usePageSetup } from '../hooks/usePageSetup.js';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb.jsx';
import PageHeader from '../components/PageHeader/PageHeader.jsx';

import './Transparency.css';

export default function Transparency() {
  usePageSetup(transparencyData.meta.title);

  const { breadcrumb, pageTitle, pageSubtitle } = transparencyData;
  const { pricing } = certificatesData;

  return (
    <div className="page-transparency">
      <div className="container">
        <Breadcrumb items={breadcrumb} />
        <PageHeader title={pageTitle} subtitle={pageSubtitle} />

        {/* Tabla de tarifas */}
        {pricing && (
          <section className="trans-pricing" aria-labelledby="trans-pricing-title">
            <h2 className="trans-pricing__title" id="trans-pricing-title">{pricing.heading}</h2>
            <p className="trans-pricing__acta">{pricing.acta}</p>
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

        {/* Banner próximamente */}
        <div className="trans-coming-soon" aria-label="Módulo en construcción">
          <div className="trans-coming-soon__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>
          </div>
          <h2 className="trans-coming-soon__title">Módulo en construcción</h2>
          <p className="trans-coming-soon__desc">
            Próximamente habilitaremos el módulo completo de Transparencia y Acceso a la Información Pública, con todos los documentos institucionales disponibles para descarga, conforme a lo establecido en la <strong>Ley 1712 de 2014</strong>.
          </p>
          <span className="trans-coming-soon__badge">Próximamente disponible</span>
        </div>
      </div>
    </div>
  );
}
