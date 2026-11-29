import { Link } from 'react-router-dom';
import { usePageSetup } from '../hooks/usePageSetup.js';
import './NotFound.css';

/**
 * NotFound — Página 404.
 */
export default function NotFound() {
  usePageSetup('Página no encontrada | Bomberos Chiquinquirá');

  return (
    <div className="page-not-found">
      <div className="container">
        <div className="not-found__content">
          <span className="not-found__code" aria-hidden="true">404</span>
          <h1 className="not-found__title">Página no encontrada</h1>
          <p className="not-found__text">
            La página que busca no existe o ha sido trasladada. Verifique la dirección o regrese al inicio.
          </p>
          <Link to="/" className="btn btn--primary not-found__btn">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
