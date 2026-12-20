type StudioTab = {
    button: HTMLButtonElement;
    panel: HTMLElement;
    preview: HTMLImageElement;
};
const horizontalStep: Readonly<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };
const verticalStep: Readonly<Record<string, number>> = { ArrowUp: -1, ArrowDown: 1 };
function revealPreview({ panel, preview }: StudioTab, signal: AbortSignal): void {
    const clearState = () => { delete panel.dataset.previewState; };
    panel.dataset.previewState = 'loading';
    signal.addEventListener('abort', clearState, { once: true });
    void preview.decode().then(() => {
        if (signal.aborted)
            return;
        preview.addEventListener('animationend', clearState, { once: true, signal });
        panel.dataset.previewState = 'revealing';
    }, () => {
        if (!signal.aborted)
            clearState();
    });
}
export function enableCraftShowcase(choices: HTMLElement): void {
    const links = [...choices.querySelectorAll<HTMLAnchorElement>('[data-craft-choice]')];
    const focusedIndex = links.findIndex(link => link === document.activeElement);
    const tabs: StudioTab[] = [];
    for (const link of links) {
        const panel = document.getElementById(link.dataset.craftChoice ?? '');
        const preview = panel?.querySelector<HTMLImageElement>('.craft-preview');
        if (!panel?.hasAttribute('data-craft-panel') || !preview)
            return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = link.className;
        button.id = link.id;
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-controls', panel.id);
        tabs.push({ button, panel, preview });
    }
    const initial = tabs.find(tab => !tab.panel.hidden);
    if (!initial)
        return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let previewMotion: AbortController | undefined;
    let selected: StudioTab | undefined;
    reducedMotion.addEventListener('change', () => {
        if (reducedMotion.matches)
            previewMotion?.abort();
    });
    const setTabStop = (tab: StudioTab) => {
        for (const item of tabs)
            item.button.tabIndex = item === tab ? 0 : -1;
    };
    const select = (tab: StudioTab) => {
        setTabStop(tab);
        if (selected === tab)
            return;
        previewMotion?.abort();
        previewMotion = undefined;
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
    const updateOrientation = () => choices.setAttribute('aria-orientation', compactLayout.matches ? 'horizontal' : 'vertical');
    compactLayout.addEventListener('change', updateOrientation);
    updateOrientation();
    tabs.forEach((tab, index) => {
        const link = links[index];
        tab.button.append(...link.childNodes);
        tab.panel.setAttribute('role', 'tabpanel');
        tab.panel.setAttribute('aria-labelledby', tab.button.id);
        tab.panel.tabIndex = 0;
        tab.button.addEventListener('click', () => select(tab));
        tab.button.addEventListener('keydown', event => {
            const steps = compactLayout.matches ? horizontalStep : verticalStep;
            const step = steps[event.key];
            if (!Number.isInteger(step) && event.key !== 'Home' && event.key !== 'End')
                return;
            event.preventDefault();
            const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1
                : (index + step + tabs.length) % tabs.length;
            const next = tabs[nextIndex];
            setTabStop(next);
            next.button.focus();
        });
        link.replaceWith(tab.button);
    });
    choices.addEventListener('focusout', event => {
        if (!(event.relatedTarget instanceof Node) || !choices.contains(event.relatedTarget))
            setTabStop(selected ?? initial);
    });
    select(initial);
    const focused = tabs[focusedIndex];
    if (focused) {
        setTabStop(focused);
        focused.button.focus();
    }
}
