(() => {
  try {
    if (localStorage.getItem('wasdcraft-theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch {}
})();
