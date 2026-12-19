export function normalizeSearchText(raw, lang = 'tr') {
  if (!raw) return '';
  let text = String(raw);
  if (lang === 'tr') {
    text = text.toLocaleLowerCase('tr-TR');
  } else {
    text = text.toLowerCase();
  }
  // Normalize Arabic hamza forms, ta marbuta, alif maqsura, diacritics & tatweel
  text = text
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
  return text;
}

export function safeReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function safeWriteJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota or privacy restrictions
  }
}

export function runViewTransition(updateFn) {
  if (
    typeof document !== 'undefined' &&
    typeof document.startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    document.startViewTransition(() => {
      updateFn();
    });
    return;
  }
  updateFn();
}

export function getInitialTheme() {
  try {
    const saved = localStorage.getItem('hajj_app_theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

export function getInitialFontScale() {
  try {
    const saved = localStorage.getItem('hajj_app_font_scale');
    if (saved === 'normal' || saved === 'large' || saved === 'xl') return saved;
  } catch {
    // ignore
  }
  return 'normal';
}

export function applyThemeToDocument(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.getElementById('theme-color-meta');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#0f1412' : '#0b3b2e');
  }
  try {
    localStorage.setItem('hajj_app_theme', theme);
  } catch {
    // ignore
  }
}

export function applyFontScaleToDocument(scale) {
  document.documentElement.dataset.fontScale = scale;
  try {
    localStorage.setItem('hajj_app_font_scale', scale);
  } catch {
    // ignore
  }
}

export function copyTextSafely(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      resolve();
    } catch (err) {
      reject(err);
    }
  });
}
