import './PageHeader.css';

/**
 * PageHeader — h1 + subtítulo reutilizable para cada página.
 */
export default function PageHeader({ title, subtitle, id }) {
  return (
    <div className="page-header">
      <h1 className="page-header__title" id={id}>{title}</h1>
      {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
    </div>
  );
}
