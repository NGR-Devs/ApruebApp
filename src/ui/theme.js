const THEME_KEY = 'apruebapp_theme';
const FONT_KEY = 'apruebapp_font_scale';

export const THEME_COLORS = {
  light: '#F7F6F2',
  dark: '#0E141B',
  night: '#0C0A08',
  oled: '#000000',
};

export const THEME_LABELS = {
  light: 'Claro',
  dark: 'Oscuro',
  night: 'Noche',
  oled: 'Negro',
};

export function getTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark' || attr === 'night' || attr === 'oled') return attr;
  return 'light';
}

export function setTheme(theme) {
  const safe = theme === 'dark' || theme === 'night' || theme === 'oled' ? theme : 'light';
  document.documentElement.setAttribute('data-theme', safe);
  try {
    localStorage.setItem(THEME_KEY, safe);
  } catch {
    // ignore storage errors
  }
  const meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', THEME_COLORS[safe]);

  // Notify Android WebView bridge to tint system bars harmoniously.
  try {
    if (window.ApruebAppAndroid && typeof window.ApruebAppAndroid.setTheme === 'function') {
      window.ApruebAppAndroid.setTheme(safe, THEME_COLORS[safe]);
    }
  } catch {
    // Web-only context
  }
}

export function getFontScale() {
  return document.documentElement.getAttribute('data-font-scale') === 'large' ? 'large' : 'normal';
}

export function setFontScale(scale) {
  if (scale === 'large') {
    document.documentElement.setAttribute('data-font-scale', 'large');
  } else {
    document.documentElement.removeAttribute('data-font-scale');
  }
  try {
    localStorage.setItem(FONT_KEY, scale === 'large' ? 'large' : 'normal');
  } catch {
    // ignore
  }
}

// Re-sync Android bar colors on initial load
export function syncInitialNativeTheme() {
  setTheme(getTheme());
}
