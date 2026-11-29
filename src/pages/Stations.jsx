import { stationsData } from '../data/stations.js';
import { usePageSetup } from '../hooks/usePageSetup.js';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb.jsx';
import PageHeader from '../components/PageHeader/PageHeader.jsx';
import StationCard from '../components/StationCard/StationCard.jsx';

import './Stations.css';

/**
 * Stations — Página /estaciones.
 * Mapa embebido (placeholder) + tarjetas de estaciones.
 */
export default function Stations() {
  usePageSetup(stationsData.meta.title);

  const { breadcrumb, pageTitle, pageSubtitle, mapEmbed, mapTitle, items } = stationsData;

  return (
    <div className="page-stations">
      <div className="container">
        <Breadcrumb items={breadcrumb} />
        <PageHeader title={pageTitle} subtitle={pageSubtitle} />

        <div className="stations__layout">
          <div className="stations__map-wrapper">
            <iframe
              className="stations__map"
              src={mapEmbed}
              title={mapTitle}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              aria-label={mapTitle}
            />
          </div>

          <div className="stations__list" role="list" aria-label="Lista de estaciones">
            {items.map(station => (
              <div key={station.id} role="listitem">
                <StationCard station={station} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
