document.documentElement.dataset.theme = 'dark';
try {
  const preference = localStorage.getItem('wasd-theme');
  if (preference === 'dark' || preference === 'light') document.documentElement.dataset.theme = preference;
  const effects = localStorage.getItem('wasd-effects');
  const allowed = ['full', 'reduced', 'off'].includes(effects) ? effects : 'full';
  document.documentElement.dataset.effects = allowed === 'off' ? 'off' : matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduced' : allowed;
} catch {
  document.documentElement.dataset.effects = 'reduced';
}
