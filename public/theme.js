try {
  const preference = localStorage.getItem('wasd-theme');
  if (preference === 'dark' || preference === 'light') document.documentElement.dataset.theme = preference;
  const effects = localStorage.getItem('wasd-effects');
  document.documentElement.dataset.effects = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduced' : effects || 'full';
} catch {
  document.documentElement.dataset.effects = 'reduced';
}
