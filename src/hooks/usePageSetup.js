import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * usePageSetup — Ejecuta 3 acciones al cambiar de ruta:
 * 1. Scroll al inicio de la página.
 * 2. Mover el foco al contenido principal (#main-content).
 * 3. Actualizar document.title.
 */
export function usePageSetup(title) {
  const { pathname } = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    // Scroll al inicio
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    // Foco al contenido principal
    const main = mainRef.current || document.getElementById('main-content');
    if (main) {
      main.focus({ preventScroll: true });
    }

    // Actualizar título del documento
    if (title) {
      document.title = title;
    }
  }, [pathname, title]);

  return mainRef;
}
