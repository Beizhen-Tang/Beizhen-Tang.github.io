const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let theme;

try {
  theme = localStorage.getItem('theme');
} catch {
  // System preference is available when storage is blocked.
}

function updateTheme() {
  const dark = theme === 'dark' || (theme !== 'light' && systemTheme.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('.theme-toggle')?.setAttribute('aria-pressed', String(dark));
}

updateTheme();
systemTheme.addEventListener('change', updateTheme);

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.theme-toggle');
  toggle.hidden = false;
  updateTheme();

  toggle.addEventListener('click', () => {
    theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // The current page can still switch themes.
    }
    updateTheme();
  });
});
