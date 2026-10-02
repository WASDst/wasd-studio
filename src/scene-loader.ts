import { guildText } from './guild-copy.ts';
import type { Locale } from './projects.ts';
import type { Effects } from './presence.ts';
/** Only the homepage fetches Three.js; Off keeps the authored still image. */
export function prepareGuildScene() {
    const world = document.querySelector<HTMLElement>('[data-guild-world]');
    if (!world)
        return;
    const copy = guildText(document.body.dataset.locale as Locale || 'en');
    const status = document.querySelector<HTMLElement>('[data-scene-status]');
    const hint = document.querySelector<HTMLElement>('[data-scene-hint]');
    let requested = false;
    const start = () => {
        const effects = document.documentElement.dataset.effects as Effects || 'full';
        if (requested || effects === 'off') {
            if (!requested && status)
                status.textContent = copy.unavailable;
            if (!requested && hint)
                hint.textContent = copy.staticHint;
            return;
        }
        requested = true;
        if (status)
            status.textContent = copy.loading;
        import('./petunia-scene.ts').then(module => module.mountPetunia(world, document.documentElement.dataset.effects as Effects || 'full')).catch(() => {
            world.closest<HTMLElement>('.guild-hero')!.dataset.scene = 'fallback';
            if (status)
                status.textContent = copy.unavailable;
        });
    };
    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting)
            start();
    }, { rootMargin: '80px' });
    observer.observe(world);
    document.addEventListener('wasd:effects', start);
    window.addEventListener('pagehide', event => {
        if (!event.persisted) {
            observer.disconnect();
            document.removeEventListener('wasd:effects', start);
        }
    });
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            reveal.unobserve(entry.target);
        }
    }), { threshold: .08 });
    document.querySelectorAll('.guild-chapter, .guild-projects, .guild-about, .guild-garden').forEach(element => { element.classList.add('reveal-section'); reveal.observe(element); });
}
