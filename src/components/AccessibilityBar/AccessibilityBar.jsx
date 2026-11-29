import { useState, useRef, useEffect } from 'react';
import './AccessibilityBar.css';

export default function AccessibilityBar({
  theme,
  underlineLinks,
  readableFont,
  onIncrease,
  onDecrease,
  onHighContrast,
  onGrayscale,
  onUnderline,
  onReadable,
  onReset,
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const handleClick = (e) => {
      if (
        open &&
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        !triggerRef.current?.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClick);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClick);
    };
  }, [open]);

  return (
    <div className="a11y-float">
      {/* Botón disparador */}
      <button
        ref={triggerRef}
        className={`a11y-trigger${open ? ' a11y-trigger--open' : ''}`}
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label={open ? 'Cerrar opciones de accesibilidad' : 'Abrir opciones de accesibilidad'}
        title="Accesibilidad"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20">
          <path d="M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm8 3H4a1 1 0 0 0 0 2h3.5l1.86 5H7a1 1 0 0 0-.95.68l-2 6a1 1 0 0 0 1.9.64L7.72 14h2.43l-1.08 7h1.98l.95-6.3.95 6.3h1.98l-1.08-7h2.43l1.77 5.32a1 1 0 0 0 1.9-.64l-2-6A1 1 0 0 0 17 14h-2.36l1.86-5H20a1 1 0 0 0 0-2z"/>
        </svg>
      </button>

      {/* Panel */}
      <div
        id="a11y-panel"
        ref={panelRef}
        className={`a11y-panel${open ? ' a11y-panel--open' : ''}`}
        role="toolbar"
        aria-label="Controles de accesibilidad"
        aria-hidden={!open}
      >
        <p className="a11y-panel__title">Accesibilidad</p>

        <div className="a11y-panel__group">
          <span className="a11y-panel__group-label">Tamaño de texto</span>
          <div className="a11y-panel__row">
            <button className="a11y-btn" onClick={onIncrease} aria-label="Aumentar tamaño del texto" title="Aumentar texto">A+</button>
            <button className="a11y-btn" onClick={onDecrease} aria-label="Disminuir tamaño del texto" title="Disminuir texto">A−</button>
          </div>
        </div>

        <div className="a11y-panel__group">
          <span className="a11y-panel__group-label">Color</span>
          <button
            className={`a11y-btn a11y-btn--block${theme === 'high-contrast' ? ' a11y-btn--active' : ''}`}
            onClick={onHighContrast}
            aria-pressed={theme === 'high-contrast'}
            aria-label="Activar alto contraste"
          >
            Alto contraste
          </button>
          <button
            className={`a11y-btn a11y-btn--block${theme === 'grayscale' ? ' a11y-btn--active' : ''}`}
            onClick={onGrayscale}
            aria-pressed={theme === 'grayscale'}
            aria-label="Activar escala de grises"
          >
            Escala de grises
          </button>
        </div>

        <div className="a11y-panel__group">
          <span className="a11y-panel__group-label">Lectura</span>
          <button
            className={`a11y-btn a11y-btn--block${underlineLinks ? ' a11y-btn--active' : ''}`}
            onClick={onUnderline}
            aria-pressed={underlineLinks}
            aria-label="Subrayar enlaces"
          >
            Subrayar enlaces
          </button>
          <button
            className={`a11y-btn a11y-btn--block${readableFont ? ' a11y-btn--active' : ''}`}
            onClick={onReadable}
            aria-pressed={readableFont}
            aria-label="Fuente legible"
          >
            Fuente legible
          </button>
        </div>

        <button
          className="a11y-btn a11y-btn--block a11y-btn--reset"
          onClick={onReset}
          aria-label="Restablecer opciones de accesibilidad"
        >
          Restablecer
        </button>
      </div>
    </div>
  );
}
