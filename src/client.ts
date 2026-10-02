import { t } from './i18n.ts';
import type { Locale } from './projects.ts';
import { projectPath } from './projects.ts';
import { LocalPresence, visitorCap, boundedVisitors, effectiveEffects } from './presence.ts';
import type { Effects, Visitor } from './presence.ts';
import { plantSvg, uvSvg } from './geometry.ts';
import type { Workspace } from './geometry.ts';
import { prepareGuildScene } from './scene-loader.ts';
const locale: Locale = document.body.dataset.locale === 'pt-BR' ? 'pt-BR' : 'en';
const c = t(locale);
const $ = <T extends Element = HTMLElement>(selector: string): T | null => document.querySelector<T>(selector);
const $$ = <T extends Element = HTMLElement>(selector: string): T[] => [...document.querySelectorAll<T>(selector)];
const save = (key: string, value: string) => {
    try {
        localStorage.setItem(key, value);
    }
    catch { /* preferences are optional */ }
};
const read = (key: string) => {
    try {
        return localStorage.getItem(key);
    }
    catch {
        return null;
    }
};
const announce = (text: string) => {
    const target = $('#announcer');
    if (target)
        target.textContent = text;
};
function switchTheme() {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    save('wasd-theme', theme);
}
$('#theme')?.addEventListener('click', switchTheme);
const mediaQuery = matchMedia('(prefers-reduced-motion: reduce)');
let preference: Effects = (['full', 'reduced', 'off'].includes(read('wasd-effects') || '') ? read('wasd-effects') : 'full') as Effects;
const effectsSelect = $<HTMLSelectElement>('#effects');
function setEffects(value: Effects) {
    preference = value;
    save('wasd-effects', value);
    applyEffects();
}
function applyEffects() {
    const actual = effectiveEffects(preference, mediaQuery.matches);
    document.documentElement.dataset.effects = actual;
    document.dispatchEvent(new CustomEvent('wasd:effects', { detail: actual }));
    if (effectsSelect)
        effectsSelect.value = actual;
    updatePresence();
}
effectsSelect?.addEventListener('change', () => setEffects(effectsSelect.value as Effects));
mediaQuery.addEventListener('change', applyEffects);
const dialog = $<HTMLDialogElement>('#command-dialog');
const search = $<HTMLInputElement>('#command-search');
let commandOpener: HTMLElement | null = null;
function openCommand() {
    if (!dialog || !search)
        return;
    commandOpener = document.activeElement as HTMLElement;
    search.value = '';
    filterCommands();
    dialog.showModal();
    search.focus();
}
function closeCommand() { dialog?.close(); commandOpener?.focus(); }
function filterCommands() {
    const query = (search?.value || '').toLocaleLowerCase(locale).normalize('NFD').replace(/\p{Diacritic}/gu, '');
    let visible = 0;
    $$('[data-command-label]').forEach(item => {
        const label = (item.dataset.commandLabel || '').normalize('NFD').replace(/\p{Diacritic}/gu, '');
        item.hidden = !label.includes(query);
        if (!item.hidden)
            visible++;
    });
    const empty = $('#command-empty');
    if (empty)
        empty.hidden = visible > 0;
}
$$('[data-open-command]').forEach(button => button.addEventListener('click', openCommand));
$('[data-close-command]')?.addEventListener('click', closeCommand);
dialog?.addEventListener('click', event => {
    if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)
            closeCommand();
    }
});
dialog?.addEventListener('close', () => commandOpener?.focus());
search?.addEventListener('input', filterCommands);
dialog?.addEventListener('keydown', event => {
    const commands = $$<HTMLElement>('.command-item').filter(item => !item.hidden);
    const index = commands.indexOf(document.activeElement as HTMLElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (!commands.length)
            return;
        const next = event.key === 'ArrowDown' ? (index + 1) % commands.length : index < 0 ? commands.length - 1 : (index - 1 + commands.length) % commands.length;
        commands[next].focus();
    }
    else if (event.key === 'Enter' && event.target === search && commands.length) {
        event.preventDefault();
        commands[0].click();
    }
});
document.addEventListener('keydown', event => {
    const target = event.target as HTMLElement;
    const editing = target.matches('input,textarea,select') || target.isContentEditable;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' || event.key === '/' && !editing && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        if (dialog?.open)
            closeCommand();
        else
            openCommand();
    }
});
$$('[data-action]').forEach(button => button.addEventListener('click', () => {
    const action = button.dataset.action;
    closeCommand();
    if (action === 'theme')
        switchTheme();
    if (action === 'effects')
        setEffects(({ full: 'reduced', reduced: 'off', off: 'full' } as const)[preference]);
    if (action === 'wire') {
        if ($('[data-demo]')) {
            setView(state.mode === 'wire' ? 'material' : 'wire');
            $('#experience')?.scrollIntoView({ behavior: 'instant' });
        }
        else
            location.href = projectPath(locale, 'petunia3d') + '?view=wire#experience';
    }
}));
$$<HTMLButtonElement>('[data-filter]').forEach(button => button.addEventListener('click', () => {
    $$('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    $$('[data-category]').forEach(item => {
        item.hidden = button.dataset.filter !== 'all' && item.dataset.category !== button.dataset.filter;
        if (!item.hidden)
            count++;
    });
    const empty = $('#filter-empty');
    if (empty)
        empty.hidden = count > 0;
    announce(`${count} ${c.projects}`);
}));
const state = { workspace: 'draw' as Workspace, roundness: 50, depth: 50, colors: Array<string>(5).fill('#b58cff'), color: '#b58cff', mode: 'silhouette', guides: true, layer: true, packed: false, selected: -1 };
const titles = { draw: c.drawTitle, poly: c.polyTitle, paint: c.paintTitle, uv: c.uvTitle };
const bodies = { draw: c.drawBody, poly: c.polyBody, paint: c.paintBody, uv: c.uvBody };
function renderPlant() {
    const view = $('#plant-view');
    if (!view)
        return;
    const colors = state.layer ? state.colors : Array(5).fill('#a8a6a3');
    view.innerHTML = plantSvg({ roundness: state.roundness, depth: state.depth, colors, mode: state.mode, guides: state.guides && state.workspace === 'draw', selected: state.selected, interactive: state.workspace === 'paint', label: titles[state.workspace] });
    const uv = $('#uv-view');
    if (uv) {
        uv.innerHTML = uvSvg(state.packed, colors, state.selected, c.uvTitle);
        uv.hidden = state.workspace !== 'uv';
    }
    view.classList.toggle('split-view', state.workspace === 'uv');
    $$('[data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === state.mode)));
    $$('[data-island-button]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.islandButton) === state.selected)));
}
function setView(mode: string) { state.mode = mode; renderPlant(); }
function workspace(mode: Workspace) {
    state.workspace = mode;
    state.selected = -1;
    state.mode = mode === 'draw' ? 'silhouette' : mode === 'poly' ? 'solid' : 'material';
    $$<HTMLButtonElement>('[data-workspace]').forEach(button => { const active = button.dataset.workspace === mode; button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1; });
    $$('[data-controls]').forEach(control => control.hidden = control.dataset.controls !== mode);
    const panel = $('#workspace-panel');
    panel?.setAttribute('aria-labelledby', `tab-${mode}`);
    const title = $('#context-title');
    if (title)
        title.textContent = titles[mode];
    const body = $('#context-body');
    if (body)
        body.textContent = bodies[mode];
    const context = $('#context-mode');
    if (context)
        context.textContent = mode.toUpperCase();
    const label = $('#mode-label');
    if (label)
        label.textContent = mode.toUpperCase() + (mode === 'uv' ? ' / PAINT' : '');
    const hint = $('#demo-hint');
    if (hint)
        hint.textContent = mode === 'paint' ? c.paintHint : mode === 'uv' ? c.uvHint : titles[mode];
    renderPlant();
}
$$<HTMLButtonElement>('[data-workspace]').forEach(button => {
    button.addEventListener('click', () => workspace(button.dataset.workspace as Workspace));
    button.addEventListener('keydown', event => {
        const tabs = $$<HTMLButtonElement>('[data-workspace]');
        const index = tabs.indexOf(button);
        let next = index;
        if (event.key === 'ArrowRight')
            next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft')
            next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home')
            next = 0;
        else if (event.key === 'End')
            next = tabs.length - 1;
        else
            return;
        event.preventDefault();
        workspace(tabs[next].dataset.workspace as Workspace);
        tabs[next].focus();
    });
});
$$('[data-view]').forEach(button => button.addEventListener('click', () => setView(button.dataset.view || 'material')));
for (const key of ['roundness', 'depth'] as const)
    $<HTMLInputElement>(`#${key}`)?.addEventListener('input', event => {
        state[key] = Number((event.target as HTMLInputElement).value);
        const output = $(`#${key}-output`);
        if (output)
            output.textContent = String(state[key]);
        renderPlant();
    });
$<HTMLInputElement>('#guides')?.addEventListener('change', event => { state.guides = (event.target as HTMLInputElement).checked; renderPlant(); });
$<HTMLInputElement>('#paint-layer')?.addEventListener('change', event => { state.layer = (event.target as HTMLInputElement).checked; renderPlant(); });
$$('[data-color]').forEach(button => button.addEventListener('click', () => {
    state.color = button.dataset.color || '#b58cff';
    $$('[data-color]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
}));
function paintPetal(index: number) { state.colors[index] = state.color; state.selected = index; renderPlant(); announce(`${c.color} · ${index + 1}`); }
function selectIsland(index: number) { state.selected = index; renderPlant(); }
$('#plant-view')?.addEventListener('click', event => {
    const target = (event.target as Element).closest<SVGElement>('[data-paint]');
    if (target && state.workspace === 'paint')
        paintPetal(Number(target.dataset.paint));
});
$('#uv-view')?.addEventListener('click', event => {
    const target = (event.target as Element).closest<SVGElement>('[data-island]');
    if (target)
        selectIsland(Number(target.dataset.island));
});
$$('[data-petal-button]').forEach(button => button.addEventListener('click', () => paintPetal(Number(button.dataset.petalButton))));
$$('[data-island-button]').forEach(button => button.addEventListener('click', () => selectIsland(Number(button.dataset.islandButton))));
$('#pack')?.addEventListener('click', () => { state.packed = !state.packed; renderPlant(); announce(c.pack); });
$('#reset-demo')?.addEventListener('click', () => {
    Object.assign(state, { roundness: 50, depth: 50, colors: Array(5).fill('#b58cff'), color: '#b58cff', guides: true, layer: true, packed: false, selected: -1 });
    for (const key of ['roundness', 'depth']) {
        const input = $<HTMLInputElement>(`#${key}`);
        if (input)
            input.value = '50';
        const output = $(`#${key}-output`);
        if (output)
            output.textContent = '50';
    }
    for (const key of ['guides', 'paint-layer']) {
        const input = $<HTMLInputElement>(`#${key}`);
        if (input)
            input.checked = true;
    }
    $$('[data-color]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.color === '#b58cff')));
    workspace('draw');
    announce(c.reset);
});
if ($('[data-demo]') && new URLSearchParams(location.search).get('view') === 'wire') {
    workspace('poly');
    setView('wire');
}
let rotation = 0;
$$('[data-photo]').forEach(button => button.addEventListener('click', () => {
    const photo = $('#photo-landscape');
    const guide = $('.crop-guide');
    const crop = $('[data-photo="crop"]');
    if (button.dataset.photo === 'rotate') {
        rotation = (rotation + 90) % 360;
        if (photo)
            photo.style.transform = `rotate(${rotation}deg) scale(${rotation % 180 ? .68 : 1})`;
    }
    else if (button.dataset.photo === 'crop' && guide) {
        guide.hidden = !guide.hidden;
        crop?.setAttribute('aria-pressed', String(!guide.hidden));
    }
    else if (button.dataset.photo === 'reset') {
        rotation = 0;
        if (photo)
            photo.style.transform = '';
        if (guide)
            guide.hidden = true;
        crop?.setAttribute('aria-pressed', 'false');
    }
}));
const safeZone = $('[data-safe-zone]');
const visitorContainer = $('.visitors');
const provider = new LocalPresence();
let visitors: Visitor[] = [];
let visible = false;
let timer: ReturnType<typeof setTimeout> | undefined;
const width = () => safeZone?.clientWidth || innerWidth;
const pixelSprite = (color: string) => `<svg viewBox="0 0 16 24" xmlns="http://www.w3.org/2000/svg" class="pixel-sprite"><path d="M5 1H11V3H13V9H11V11H5V9H3V3H5Z" fill="#e2b48e"/><path d="M3 3H5V1H11V3H13V5H5V6H3Z" fill="#34352f"/><path d="M9 6H11V8H9Z" fill="#34352f"/><path d="M4 11H12V13H14V19H12V21H4V19H2V13H4Z" fill="${color}"/><path d="M2 15H4V19H2ZM12 15H14V19H12Z" fill="#e2b48e"/><path d="M4 21H7V24H3V23H4ZM9 21H12V23H13V24H9Z" fill="#34352f"/></svg>`;
const polySprite = (color: string) => `<svg class="poly-sprite" viewBox="0 0 32 48" xmlns="http://www.w3.org/2000/svg"><polygon points="10,4 22,2 27,13 17,21 6,15" fill="#e2b48e"/><polygon points="10,4 22,2 17,21" fill="#f5cda8"/><polygon points="6,20 24,19 29,36 5,36" fill="${color}"/><polygon points="6,20 24,19 15,36" fill="#e8deff" opacity=".3"/><path d="M7 36H14V47H5ZM18 36H25L27 47H19Z" fill="#454a3b"/></svg>`;
function renderVisitors() {
    if (!visitorContainer)
        return;
    visitorContainer.innerHTML = visitors.map((v, i) => `<div class="visitor behavior-${v.behavior}" style="--x:${8 + i / Math.max(1, visitors.length - 1) * 70 + (v.x - 44) * .025}%;--visitor-color:${v.color}">${pixelSprite(v.color)}${v.behavior === 'portal' ? polySprite(v.color) : ''}<span class="visitor-prop"></span></div>`).join('');
    const counter = $('#visitor-count');
    if (counter)
        counter.textContent = String(visitors.length);
}
function updatePresence() {
    if (!safeZone)
        return;
    clearTimeout(timer);
    timer = undefined;
    const effect = effectiveEffects(preference, mediaQuery.matches);
    const invite = $<HTMLButtonElement>('#invite');
    if (invite)
        invite.disabled = effect === 'off';
    safeZone.classList.toggle('paused', document.hidden || !visible || effect !== 'full');
    if (effect === 'off') {
        visitors = [];
        renderVisitors();
        return;
    }
    if (!visitors.length)
        visitors = Array.from({ length: effect === 'reduced' ? 2 : 3 }, () => provider.next(width()));
    visitors = boundedVisitors(visitors, width());
    renderVisitors();
    if (effect === 'full' && visible && !document.hidden)
        timer = setTimeout(tickPresence, 13000 + Math.random() * 7000);
}
function tickPresence() {
    if (!safeZone || document.hidden || !visible)
        return;
    visitors = boundedVisitors([...visitors, provider.next(width())], width());
    renderVisitors();
    const candidates = $$('.visitor');
    const actor = candidates[Math.floor(Math.random() * candidates.length)];
    if (actor) {
        actor.classList.add('active-behavior');
        actor.addEventListener('animationend', () => actor.classList.remove('active-behavior'), { once: true });
    }
    timer = setTimeout(updatePresence, 17000 + Math.random() * 9000);
}
$('#invite')?.addEventListener('click', () => {
    if (effectiveEffects(preference, mediaQuery.matches) === 'off')
        return;
    visitors = boundedVisitors([...visitors, provider.next(width())], width());
    renderVisitors();
    announce(`${c.gardenLocal}: ${visitors.length} / ${visitorCap(width())}`);
});
if (safeZone) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; updatePresence(); }, { threshold: .1 }).observe(safeZone);
    new ResizeObserver(() => { visitors = boundedVisitors(visitors, width()); renderVisitors(); }).observe(safeZone);
    document.addEventListener('visibilitychange', updatePresence);
}
applyEffects();
prepareGuildScene();
