import { enableCraftShowcase } from './craft-showcase.ts';
import { t } from './i18n.ts';
import type { Locale } from './projects.ts';
const locale: Locale = document.body.dataset.locale === 'pt-BR' ? 'pt-BR' : 'en';
const c = t(locale);
const $ = <T extends Element = HTMLElement>(selector: string): T | null => document.querySelector<T>(selector);
const $$ = <T extends Element = HTMLElement>(selector: string): T[] => [...document.querySelectorAll<T>(selector)];
const announce = (text: string) => {
    const target = $('#announcer');
    if (target)
        target.textContent = text;
};
const dialog = $<HTMLDialogElement>('#command-dialog');
const search = $<HTMLInputElement>('#command-search');
let commandOpener: HTMLElement | null = null;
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
function openCommand() {
    if (!dialog || !search)
        return;
    commandOpener = document.activeElement as HTMLElement;
    search.value = '';
    filterCommands();
    dialog.showModal();
    search.focus();
}
function closeCommand() {
    dialog?.close();
    commandOpener?.focus();
}
$$('[data-open-command]').forEach(button => button.addEventListener('click', openCommand));
$('[data-close-command]')?.addEventListener('click', closeCommand);
search?.addEventListener('input', filterCommands);
dialog?.addEventListener('click', event => {
    if (event.target !== dialog)
        return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)
        closeCommand();
});
dialog?.addEventListener('close', () => commandOpener?.focus());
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
const craftChoices = $('[data-craft-choices]');
if (craftChoices)
    enableCraftShowcase(craftChoices);
