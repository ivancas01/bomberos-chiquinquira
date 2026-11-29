import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import './Header.css';

/**
 * Header — Encabezado con logo, navegación (NavLink con aria-current) y CTA.
 * El menú hamburguesa cierra al navegar, con Escape o clic fuera.
 * Props: data (header de site.js)
 */
export default function Header({ data }) {
  const { logo, entityName, entitySubtitle, navLinks, ctaButton } = data;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const hamburgerRef = useRef(null);
  const location = useLocation();

  // Cerrar menú al cambiar de ruta
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Cerrar con Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  // Cerrar al clic fuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !hamburgerRef.current?.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const toggleMenu = () => setMenuOpen(prev => !prev);

  return (
    <header className="site-header">
      <div className="container">
        {/* Logo + identidad */}
        <Link to="/" className="header__brand" aria-label={`${entityName} — Ir al inicio`}>
          <img
            src={logo.src}
            alt={logo.alt}
            className="header__logo"
            width="48"
            height="48"
          />
          <div className="header__identity">
            <span className="header__name">{entityName}</span>
            <span className="header__subtitle">{entitySubtitle}</span>
          </div>
        </Link>

        {/* Nav escritorio */}
        <nav className="header__nav" aria-label="Navegación principal">
          <ul className="header__nav-list" role="list">
            {navLinks.map(link => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `header__nav-link${isActive ? ' header__nav-link--active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="header__cta">
            <Link
              to={ctaButton.to}
              className="btn btn--outline btn--sm"
              aria-label={ctaButton.ariaLabel}
            >
              {ctaButton.label}
            </Link>
          </div>
        </nav>

        {/* Hamburguesa (móvil) */}
        <button
          ref={hamburgerRef}
          className={`header__hamburger${menuOpen ? ' header__hamburger--open' : ''}`}
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Menú móvil */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={`header__mobile-menu${menuOpen ? ' header__mobile-menu--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="header__mobile-nav" aria-label="Menú de navegación móvil">
          <ul className="header__mobile-nav-list" role="list">
            {navLinks.map(link => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `header__mobile-nav-link${isActive ? ' header__mobile-nav-link--active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="header__mobile-cta">
            <Link
              to={ctaButton.to}
              className="btn btn--primary"
              aria-label={ctaButton.ariaLabel}
              style={{ display: 'block', textAlign: 'center' }}
            >
              {ctaButton.label}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
