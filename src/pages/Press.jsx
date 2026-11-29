import { usePageSetup } from '../hooks/usePageSetup.js';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb.jsx';
import PageHeader from '../components/PageHeader/PageHeader.jsx';
import ComingSoon from '../components/ComingSoon/ComingSoon.jsx';

import './Press.css';

export default function Press() {
  usePageSetup('Prensa | Bomberos Chiquinquirá');

  return (
    <div className="page-press">
      <div className="container">
        <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: 'Prensa' }]} />
        <PageHeader
          title="Noticias y actividades"
          subtitle="Comunicados y operativos del Cuerpo de Bomberos Voluntarios de Chiquinquirá."
        />
        <ComingSoon text="La sección de noticias estará disponible próximamente." />
      </div>
    </div>
  );
}
