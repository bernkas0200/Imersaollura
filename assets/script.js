const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeStorageKey = 'netflix_theme_mode';

function updateTheme(mode) {
  const isLight = mode === 'light';
  body.classList.toggle('light-mode', isLight);
  themeToggle.textContent = isLight ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isLight ? 'Alternar para modo escuro' : 'Alternar para modo claro');
}

function getInitialTheme() {
  const saved = localStorage.getItem(themeStorageKey);
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function initTheme() {
  if (!themeToggle) return;

  const initialTheme = getInitialTheme();
  updateTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    const activeMode = body.classList.contains('light-mode') ? 'light' : 'dark';
    const nextMode = activeMode === 'light' ? 'dark' : 'light';
    updateTheme(nextMode);
    localStorage.setItem(themeStorageKey, nextMode);
  });
}

function initProfileSelection() {
  const profileLinks = document.querySelectorAll('.profiles-list .profile');

  profileLinks.forEach(link => {
    link.addEventListener('click', () => {
      const nameEl = link.querySelector('span');
      const imgEl = link.querySelector('img');

      if (nameEl && imgEl) {
        localStorage.setItem('perfilAtivoNome', nameEl.textContent.trim());
        localStorage.setItem('perfilAtivoImagem', imgEl.src);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initProfileSelection();
});
