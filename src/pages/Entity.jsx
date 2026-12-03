import { entityData } from '../data/entity.js';
import { usePageSetup } from '../hooks/usePageSetup.js';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb.jsx';
import PageHeader from '../components/PageHeader/PageHeader.jsx';

import './Entity.css';

/**
 * Entity — Página /entidad.
 * Quiénes somos, misión, visión, valores, organigrama y consejo de oficiales.
 */
export default function Entity() {
  usePageSetup(entityData.meta.title);

  const { breadcrumb, pageTitle, whoWeAre, mission, vision, values, orgChart, officers } = entityData;

  return (
    <div className="page-entity">
      <div className="container">
        <Breadcrumb items={breadcrumb} />
        <PageHeader title={pageTitle} />

        {/* Quiénes somos */}
        <section className="entity-section" aria-labelledby="who-title">
          <h2 className="entity-section__title" id="who-title">{whoWeAre.heading}</h2>
          {whoWeAre.paragraphs.map((p, i) => (
            <p key={i} className="entity-section__text">{p}</p>
          ))}
        </section>

        {/* Misión y Visión */}
        <div className="entity-cards">
          <div className="entity-card">
            <div className="entity-card__icon-row">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
              <h2 className="entity-card__heading">{mission.heading}</h2>
            </div>
            <p className="entity-card__text">{mission.text}</p>
          </div>

          <div className="entity-card">
            <div className="entity-card__icon-row">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
              <h2 className="entity-card__heading">{vision.heading}</h2>
            </div>
            <p className="entity-card__text">{vision.text}</p>
          </div>
        </div>

        {/* Valores */}
        <section className="entity-section" aria-labelledby="values-title">
          <h2 className="entity-section__title" id="values-title">{values.heading}</h2>
          <div className="entity-values-grid">
            {values.items.map(v => (
              <div key={v.label} className="entity-value-item">
                <h3 className="entity-value-item__label">{v.label}</h3>
                <p className="entity-value-item__desc">{v.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Organigrama */}
        <section className="entity-section" aria-labelledby="org-title">
          <h2 className="entity-section__title" id="org-title">{orgChart.heading}</h2>
          {orgChart.imageSrc ? (
            <img
              src={orgChart.imageSrc}
              alt={orgChart.imageAlt}
              className="entity-org-img"
              loading="lazy"
            />
          ) : (
            <div className="entity-placeholder-box" role="note">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
              <span>{orgChart.placeholderNote}</span>
            </div>
          )}
        </section>

        {/* Consejo de Oficiales */}
        <section className="entity-section" aria-labelledby="officers-title">
          <h2 className="entity-section__title" id="officers-title">{officers.heading}</h2>
          <p className="entity-section__text">{officers.description}</p>

          <div className="entity-officers-grid">
            {officers.items.map((off, i) => {
              const initials = off.name.split(' ').slice(0, 2).map(w => w[0]).join('');
              return (
                <div key={i} className="entity-officer-card">
                  <div className="entity-officer-card__photo-wrap">
                    {off.photo
                      ? <img src={off.photo} alt={`Foto de ${off.name}`} className="entity-officer-card__photo" loading="lazy" />
                      : <span className="entity-officer-card__avatar" aria-hidden="true">{initials}</span>
                    }
                  </div>
                  <span className="entity-officer-card__rank">{off.rank}</span>
                  <span className="entity-officer-card__name">{off.name}</span>
                  <span className="entity-officer-card__role">{off.role}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
