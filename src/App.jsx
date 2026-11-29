import { Outlet } from 'react-router-dom';
import { siteData } from './data/site.js';
import { useAccessibility } from './hooks/useAccessibility.js';

import AccessibilityBar from './components/AccessibilityBar/AccessibilityBar.jsx';
import TopBar from './components/TopBar/TopBar.jsx';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import FloatingEmergency from './components/FloatingEmergency/FloatingEmergency.jsx';

import './App.css';

/**
 * App — Layout compartido por todas las rutas.
 * Encabezado, barra de accesibilidad y pie de página persisten.
 * El contenido de cada página se inyecta con <Outlet />.
 *
 * Para V2: agregar contexto de autenticación y provider de datos.
 */
function App() {
  const a11y = useAccessibility();

  return (
    <>
      {/* Skip link */}
      <a href="#main-content" className="skip-link">
        Ir al contenido principal
      </a>

      {/* Barra de accesibilidad */}
      <AccessibilityBar
        theme={a11y.theme}
        underlineLinks={a11y.underlineLinks}
        readableFont={a11y.readableFont}
        onIncrease={a11y.increaseFontSize}
        onDecrease={a11y.decreaseFontSize}
        onHighContrast={a11y.toggleHighContrast}
        onGrayscale={a11y.toggleGrayscale}
        onUnderline={a11y.toggleUnderlineLinks}
        onReadable={a11y.toggleReadableFont}
        onReset={a11y.reset}
      />

      {/* Barra superior de emergencias */}
      <TopBar data={siteData.topBar} />

      {/* Encabezado con navegación (NavLink) */}
      <Header data={siteData.header} />

      {/* Contenido principal — cada página se renderiza aquí */}
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>

      {/* Pie de página */}
      <Footer
        data={siteData.footer}
        logoSrc={siteData.header.logo.src}
        logoAlt={siteData.header.logo.alt}
      />

      {/* Botón flotante 119 (solo móvil) */}
      <FloatingEmergency />
    </>
  );
}

export default App;
