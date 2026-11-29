import { useState, useEffect, useCallback } from 'react';

/**
 * useAccessibility — Gestiona todos los controles de accesibilidad.
 * Persiste las preferencias en localStorage.
 * Para V2: sincronizar con perfil de usuario si existe sesión.
 */

const STORAGE_KEY = 'bomberos-a11y';

function loadPrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* noop */ }
  return null;
}

function savePrefs(prefs) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); }
  catch { /* noop */ }
}

const DEFAULTS = {
  fontSize:       100,
  theme:          'default',
  underlineLinks: false,
  readableFont:   false,
};

export function useAccessibility() {
  const initial = loadPrefs() || DEFAULTS;

  const [fontSize, setFontSize]           = useState(initial.fontSize);
  const [theme, setTheme]                 = useState(initial.theme);
  const [underlineLinks, setUnderlineLinks] = useState(initial.underlineLinks);
  const [readableFont, setReadableFont]   = useState(initial.readableFont);

  // Persistir en localStorage
  useEffect(() => {
    savePrefs({ fontSize, theme, underlineLinks, readableFont });
  }, [fontSize, theme, underlineLinks, readableFont]);

  // Aplicar tamaño de fuente al root
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`;
  }, [fontSize]);

  // Aplicar tema (data-theme) al root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Clases de accesibilidad en body
  useEffect(() => {
    document.body.classList.toggle('a11y-underline', underlineLinks);
  }, [underlineLinks]);

  useEffect(() => {
    document.body.classList.toggle('a11y-readable', readableFont);
  }, [readableFont]);

  const increaseFontSize = useCallback(() => {
    setFontSize(prev => Math.min(prev + 10, 150));
  }, []);

  const decreaseFontSize = useCallback(() => {
    setFontSize(prev => Math.max(prev - 10, 70));
  }, []);

  const toggleHighContrast = useCallback(() => {
    setTheme(prev => (prev === 'high-contrast' ? 'default' : 'high-contrast'));
  }, []);

  const toggleGrayscale = useCallback(() => {
    setTheme(prev => (prev === 'grayscale' ? 'default' : 'grayscale'));
  }, []);

  const toggleUnderlineLinks = useCallback(() => {
    setUnderlineLinks(prev => !prev);
  }, []);

  const toggleReadableFont = useCallback(() => {
    setReadableFont(prev => !prev);
  }, []);

  const reset = useCallback(() => {
    setFontSize(DEFAULTS.fontSize);
    setTheme(DEFAULTS.theme);
    setUnderlineLinks(DEFAULTS.underlineLinks);
    setReadableFont(DEFAULTS.readableFont);
  }, []);

  return {
    fontSize, theme, underlineLinks, readableFont,
    increaseFontSize, decreaseFontSize,
    toggleHighContrast, toggleGrayscale,
    toggleUnderlineLinks, toggleReadableFont,
    reset,
  };
}
