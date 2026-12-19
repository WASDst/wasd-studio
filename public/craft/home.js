(() => {
  const root = document.documentElement;
  const cards = [...document.querySelectorAll('.studio-card')];
  const themeBtn = document.querySelector('.js-theme-toggle');
  const modeLabel = document.getElementById('link-mode-label');
  const barActions = document.getElementById('suite-bar-actions');
  if (barActions && window.WASDcraftPoppy) {
    barActions.prepend(window.WASDcraftPoppy.createPoppyTrigger());
  }

  if (document.querySelector('meta[name="wasdcraft-local-preview"]') !== null) {
    for (const card of cards) card.href = `/${card.dataset.studio}/`;
    if (modeLabel) modeLabel.textContent = 'Prévia local';
  }

  function syncThemeButton() {
    const isDark = root.classList.contains('dark');
    if (!themeBtn) return;
    themeBtn.title = isDark ? 'Ativar tema claro' : 'Ativar tema escuro';
    themeBtn.setAttribute('aria-label', themeBtn.title);
  }

  syncThemeButton();
  themeBtn?.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    syncThemeButton();
    try {
      localStorage.setItem('wasdcraft-theme', isDark ? 'dark' : 'light');
    } catch {}
  });

  // Subtle 3D tilt + specular sheen when motion is allowed
  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    for (const card of cards) {
      card.addEventListener('pointerenter', () => card.classList.add('is-tilting'));
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        card.style.setProperty('--rx', `${((0.5 - py) * 5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((px - 0.5) * 6).toFixed(2)}deg`);
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('is-tilting');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
        card.style.removeProperty('--gx');
        card.style.removeProperty('--gy');
      });
    }
  }
})();
