import './ComingSoon.css';

/**
 * ComingSoon — Aviso informativo "próximamente" para funciones V2.
 * Props: text (string)
 */
export default function ComingSoon({ text }) {
  return (
    <div className="coming-soon" role="note" aria-live="polite">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>
      <span className="coming-soon__text">{text}</span>
    </div>
  );
}
