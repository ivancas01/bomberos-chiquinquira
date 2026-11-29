import { Link } from 'react-router-dom';
import './Breadcrumb.css';

/**
 * Breadcrumb — Migas de pan simples.
 * Props: items — array de { label, to? }. El último no tiene `to` (página actual).
 */
export default function Breadcrumb({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <nav className="breadcrumb" aria-label="Ruta de navegación">
      <ol className="breadcrumb__list">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label} className="breadcrumb__item">
              {i > 0 && <span className="breadcrumb__sep" aria-hidden="true">/</span>}
              {isLast ? (
                <span className="breadcrumb__current" aria-current="page">{item.label}</span>
              ) : (
                <Link to={item.to} className="breadcrumb__link">{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
