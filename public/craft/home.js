(() => {
  const root = document.documentElement;
  const themeBtn = document.querySelector('.js-theme-toggle');
  const modeLabel = document.getElementById('link-mode-label');
  const barActions = document.getElementById('suite-bar-actions');
  const choices = document.querySelector('[data-craft-choices]');

  if (barActions && window.WASDcraftPoppy) {
    barActions.prepend(window.WASDcraftPoppy.createPoppyTrigger());
  }

  if (modeLabel) modeLabel.textContent = location.hostname;

  if (document.querySelector('meta[name="wasdcraft-local-preview"]') !== null) {
    const base = document.querySelector('meta[name="wasdcraft-suite-base"]')?.content || '/';
    for (const link of document.querySelectorAll('a[data-studio]')) {
      link.href = `${base}${link.dataset.studio}/`;
    }
    for (const link of document.querySelectorAll('a[data-craft-open]')) {
      link.href = `${base}${link.dataset.craftOpen}/`;
    }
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

  if (!choices) return;

  const horizontalStep = { ArrowLeft: -1, ArrowRight: 1 };
  const verticalStep = { ArrowUp: -1, ArrowDown: 1 };
  const links = [...choices.querySelectorAll('[data-craft-choice]')];
  const tabs = [];

  for (const link of links) {
    const panel = document.getElementById(link.dataset.craftChoice || '');
    const preview = panel?.querySelector('.craft-preview');
    if (!panel?.hasAttribute('data-craft-panel') || !preview) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.id = link.id;
    button.setAttribute('style', link.getAttribute('style') || '');
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panel.id);
    tabs.push({ button, panel, preview });
  }

  const initial = tabs.find((tab) => !tab.panel.hidden);
  if (!initial) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let previewMotion = null;
  let selected = null;

  function revealPreview(tab, signal) {
    const clearState = () => { delete tab.panel.dataset.previewState; };
    tab.panel.dataset.previewState = 'loading';
    signal.addEventListener('abort', clearState, { once: true });
    tab.preview.decode().then(() => {
      if (signal.aborted) return;
      tab.preview.addEventListener('animationend', clearState, { once: true, signal });
      tab.panel.dataset.previewState = 'revealing';
    }, () => {
      if (!signal.aborted) clearState();
    });
  }

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) previewMotion?.abort();
  });

  const setTabStop = (active) => {
    for (const item of tabs) item.button.tabIndex = item === active ? 0 : -1;
  };

  const select = (tab) => {
    setTabStop(tab);
    if (selected === tab) return;
    previewMotion?.abort();
    previewMotion = null;
    selected = tab;
    for (const item of tabs) {
      item.button.setAttribute('aria-selected', String(item === selected));
      item.panel.hidden = item !== selected;
    }
    if (!reducedMotion.matches) {
      previewMotion = new AbortController();
      revealPreview(tab, previewMotion.signal);
    }
  };

  choices.setAttribute('role', 'tablist');
  choices.setAttribute('aria-labelledby', 'craft-studios-title');
  const compactLayout = window.matchMedia('(max-width: 820px)');
  const updateOrientation = () => {
    choices.setAttribute('aria-orientation', compactLayout.matches ? 'horizontal' : 'vertical');
  };
  compactLayout.addEventListener('change', updateOrientation);
  updateOrientation();

  tabs.forEach((tab, index) => {
    const link = links[index];
    tab.button.append(...link.childNodes);
    tab.panel.setAttribute('role', 'tabpanel');
    tab.panel.setAttribute('aria-labelledby', tab.button.id);
    tab.panel.tabIndex = 0;
    tab.button.addEventListener('click', () => select(tab));
    tab.button.addEventListener('keydown', (event) => {
      const steps = compactLayout.matches ? horizontalStep : verticalStep;
      const step = steps[event.key];
      if (!Number.isInteger(step) && event.key !== 'Home' && event.key !== 'End') return;
      event.preventDefault();
      const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1
        : (index + step + tabs.length) % tabs.length;
      const next = tabs[nextIndex];
      setTabStop(next);
      next.button.focus();
    });
    link.replaceWith(tab.button);
  });

  choices.addEventListener('focusout', (event) => {
    if (!(event.relatedTarget instanceof Node) || !choices.contains(event.relatedTarget)) {
      setTabStop(selected ?? initial);
    }
  });

  select(initial);
})();
