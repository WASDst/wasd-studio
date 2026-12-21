import { readFileSync } from 'node:fs';
import { projects, listedProjects, projectPath } from '../src/projects.ts';
import { t, categoryLabel } from '../src/i18n.ts';

const e = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const arrow = '<span aria-hidden="true">↗</span>';
const pad = value => String(value).padStart(2, '0');
export const withBase = (html, base) => base ? html.replaceAll('href="/', `href="${base}/`).replaceAll('src="/', `src="${base}/`) : html;
const categories = [...new Set(listedProjects.map(project => project.category))];
export const craftStudios = JSON.parse(readFileSync(new URL('../public/craft/studios.json', import.meta.url), 'utf8'));

export function brand(locale) {
    return `<a class="brand" href="/${locale}/" aria-label="WASD"><span class="brand-keys" aria-hidden="true"><i>W</i><i>A</i><i>S</i><i>D</i></span><span class="brand-name">WASD<span class="brand-dot">.</span></span></a>`;
}

export function nav(locale, path) {
    const c = t(locale);
    const alternate = locale === 'en' ? 'pt-BR' : 'en';
    const projectsTarget = path === '/' ? '#projects' : `/${locale}/#projects`;
    const contribution = path === '/' ? '<span data-poppy-trigger></span>' : '';
    return `<a class="skip" href="#main">${e(c.skip)}</a><header class="header">${brand(locale)}<nav class="nav" aria-label="${e(c.primaryNav)}"><a class="nav-featured" href="/wasdcraft/">WASDcraft</a><a href="${projectsTarget}">${e(c.projects)}</a><a href="/${locale}/#studio">${e(c.studio)}</a><a href="https://github.com/wasdst">${e(c.openSource)} ${arrow}</a></nav><div class="header-actions">${contribution}<button class="icon-button command-trigger" data-open-command aria-label="${e(c.command)}"><span aria-hidden="true">⌕</span></button><a class="language" href="/${alternate}${path}" lang="${alternate}" aria-label="${e(c.language)}: ${alternate}">${locale === 'en' ? 'PT' : 'EN'}</a></div></header>`;
}

export function footer(locale, path) {
    const c = t(locale);
    const alternate = locale === 'en' ? 'pt-BR' : 'en';
    return `<footer class="footer"><div class="footer-brand">${brand(locale)}<p>${e(c.footer)}</p></div><div class="footer-links"><a href="/wasdcraft/">WASDcraft</a><a href="/${locale}/#projects">${e(c.projects)}</a><a href="https://github.com/wasdst">GitHub ${arrow}</a><a href="https://www.linkedin.com/in/raillen/">LinkedIn ${arrow}</a><a href="/${locale}/#studio">${e(c.studio)}</a><a href="/${alternate}${path}" lang="${alternate}">${locale === 'en' ? 'Português' : 'English'}</a></div><div class="footer-bottom"><span>© ${new Date().getUTCFullYear()} Raillen</span><span>Software / Games / Creative tools</span><span>${e(c.metaIndependent)}</span></div></footer>`;
}

export function palette(locale) {
    const c = t(locale);
    const commands = [
        { label: c.home, href: `/${locale}/` },
        { label: c.projects, href: `/${locale}/#projects` },
        { label: 'WASDcraft', href: '/wasdcraft/' },
        ...listedProjects.flatMap(project => [
            { label: project.name, href: projectPath(locale, project.slug) },
            { label: `${project.name} · ${e(c.docs)}`, href: project.links.docs },
            { label: `${project.name} · ${e(c.roadmap)}`, href: project.links.roadmap },
            ...(project.release ? [{ label: `${project.name} · ${e(c.releases)}`, href: project.release.url }] : [])
        ]),
        { label: 'GitHub · WASD', href: 'https://github.com/wasdst' },
        { label: 'LinkedIn · Raillen', href: 'https://www.linkedin.com/in/raillen/' },
        { label: c.studio, href: `/${locale}/#studio` }
    ];
    return `<dialog id="command-dialog" aria-labelledby="command-title"><div class="command-head"><h2 id="command-title">${e(c.command)}</h2><button class="icon-button" data-close-command aria-label="${e(c.close)}">×</button></div><label class="sr-only" for="command-search">${e(c.command)}</label><input id="command-search" type="search" autocomplete="off" placeholder="${e(c.command)}" aria-controls="command-results"><div id="command-results">${commands.map(command => `<a href="${e(command.href)}" class="command-item" data-command-label="${e(command.label.toLowerCase())}">${e(command.label)} ${arrow}</a>`).join('')}</div><p id="command-empty" hidden>${e(c.noResults)}</p><div class="command-foot"><span>↑ ↓ · Enter</span><kbd>Esc</kbd></div></dialog>`;
}

function chips(project, locale) {
    const label = categoryLabel(locale)[project.category];
    return `<div class="chips"><span>${e(label)}</span><span>${e(project.stage[locale])}</span>${project.release ? `<span>v${e(project.release.version)}</span>` : ''}</div>`;
}

function card(project, locale) {
    const c = t(locale);
    const href = projectPath(locale, project.slug);
    return `<article class="project-card" data-category="${project.category}" style="--project-accent:${project.accent}"><div class="card-body"><div class="card-heading"><h3><a href="${href}">${e(project.name)}</a></h3><span class="card-arrow" aria-hidden="true">↗</span></div>${chips(project, locale)}<p class="card-description">${e(project.description[locale])}</p><div class="card-foot"><span class="card-tech">${project.technologies.map(e).join(' · ')}</span><span class="card-links"><a href="${project.links.source}">GitHub ${arrow}</a><a href="${href}">${e(c.explore)} →</a></span></div></div></article>`;
}

function filterBar(locale) {
    const c = t(locale);
    const labels = categoryLabel(locale);
    const counts = Object.fromEntries(categories.map(category => [category, listedProjects.filter(project => project.category === category).length]));
    return `<div class="filter-bar" role="group" aria-label="${e(c.filters)}"><button data-filter="all" aria-pressed="true">${e(c.categoryAll)} (${listedProjects.length})</button>${categories.map(category => `<button data-filter="${category}" aria-pressed="false">${e(labels[category])} (${counts[category]})</button>`).join('')}</div>`;
}

function sectionBar(locale, id) {
    const c = t(locale);
    return `<div class="section-bar"${id ? ` id="${id}"` : ''}><div class="section-heading"><h2>${e(c.projectsSection)}</h2></div>${filterBar(locale)}</div>`;
}

function craftStudioEntries(locale) {
    return Object.keys(craftStudios).map(identifier => ({
        identifier,
        ...t(locale).craftStudios[identifier],
        path: `/wasdcraft/${identifier}/`
    }));
}

function craftShowcase(locale) {
    const c = t(locale);
    const studios = craftStudioEntries(locale);
    const links = studios.map(({ identifier, name, path }) =>
        `<a class="craft-choice" id="craft-choice-${identifier}" href="${path}" data-craft-choice="craft-panel-${identifier}"><img src="/wasdcraft/logos/${identifier}.svg" alt="" width="20" height="20"><span>${e(name)}</span></a>`
    ).join('');
    const panels = studios.map(({ identifier, name, description, alt, path }) => {
        const isFeatured = identifier === 'retro';
        return `<div class="craft-panel" id="craft-panel-${identifier}" data-craft-panel${isFeatured ? '' : ' hidden'}>
        <figure class="craft-preview-stage">
            <img class="craft-preview" src="/wasdcraft/previews/${identifier}.webp" alt="${e(alt)}" width="1152" height="720" decoding="async"${isFeatured ? ' fetchpriority="high"' : ' loading="lazy"'}>
        </figure>
        <div class="craft-detail">
            <h3>${e(name)}</h3>
            <p>${e(description)}</p>
            <a class="craft-open" href="${path}" aria-label="${e(c.craftEdit)} · ${e(name)}">${e(c.craftEdit)} ${arrow}</a>
        </div>
    </div>`;
    }).join('');
    return `<section class="craft-hero" id="projects" aria-labelledby="craft-title">
        <div class="craft-masthead">
            <h1 id="craft-title">WASDcraft</h1>
            <div class="craft-intro">
                <p>${e(c.craftTagline)}</p>
                <a class="craft-suite" href="/wasdcraft/">${e(c.craftSuite)} ${arrow}</a>
            </div>
        </div>
        <div class="craft-showcase" id="craft-studios">
            <div class="craft-selector">
                <h2 id="craft-studios-title">${e(c.craftBrowse)}</h2>
                <div class="craft-choices" data-craft-choices>${links}</div>
            </div>
            ${panels}
        </div>
    </section>`;
}

function homeProjects(locale) {
    const c = t(locale);
    const links = listedProjects.map(project => `<li><a href="${projectPath(locale, project.slug)}"><span>${e(project.name)}</span><span>${e(categoryLabel(locale)[project.category])} ${arrow}</span></a></li>`).join('');
    return `<section class="home-projects" id="work" aria-labelledby="home-projects-title"><h2 id="home-projects-title">${e(c.otherProjects)}</h2><ul>${links}</ul></section>`;
}

function studio(locale) {
    const c = t(locale);
    return `<section class="studio" id="studio" aria-labelledby="studio-title">
        <h2 id="studio-title">${e(c.studio)}</h2>
        <div class="studio-copy">
            <p>${e(c.studioBody)}</p>
            <div class="studio-links">
                <a class="text-link" href="https://github.com/wasdst">GitHub ${arrow}</a>
                <a class="text-link" href="https://www.linkedin.com/in/raillen/">LinkedIn ${arrow}</a>
            </div>
        </div>
    </section>`;
}

export function home(locale) {
    return craftShowcase(locale) + homeProjects(locale) + studio(locale);
}

export function explorer(locale) {
    const c = t(locale);
    const studioLinks = craftStudioEntries(locale).map(({ name, path }) => `<a href="${path}">${e(name)}</a>`).join('');
    return `<header class="page-heading"><p class="eyebrow"><span>01</span> / ${e(c.projectsSection)}</p><h1>${c.projectIntro}</h1><p>${e(c.projectBody)}</p></header><nav class="more-projects" aria-label="WASDcraft"><a href="/wasdcraft/">WASDcraft ${arrow}</a>${studioLinks}</nav><section class="projects projects-index" id="work">${sectionBar(locale, 'project-filters')}<div class="project-grid">${listedProjects.map(project => card(project, locale)).join('')}</div><p id="filter-empty" class="filter-empty" hidden>${e(c.empty)}</p></section>`;
}

export function detail(project, locale) {
    const c = t(locale);
    const index = pad(projects.findIndex(item => item.slug === project.slug) + 1);
    const actions = [project.links.source && `<a class="button button-dark" href="${project.links.source}">GitHub ${arrow}</a>`, `<a class="button button-outline" href="${project.links.docs}">${e(c.docs)} ${arrow}</a>`, project.release ? `<a class="button button-outline" href="${project.release.url}">${e(c.releases)} · ${e(project.release.version)} ${arrow}</a>` : `<a class="button button-outline" href="${project.links.roadmap}">${e(c.roadmap)} ${arrow}</a>`].filter(Boolean).join('');
    return `<nav class="breadcrumb"><a href="/${locale}/projects/">← ${e(c.back)}</a><span>${e(project.name)} / ${index}</span></nav><header class="project-heading" style="--project-accent:${project.accent}"><div class="project-heading-copy"><p class="eyebrow"><span>${index}</span> / ${e(categoryLabel(locale)[project.category])}</p><h1>${e(project.name)}</h1><p class="project-tagline">${e(project.tagline[locale])}</p><p class="project-lede">${e(project.description[locale])}</p><div class="chips"><span>${e(project.stage[locale])}</span>${project.technologies.map(tech => `<span>${e(tech)}</span>`).join('')}</div><div class="project-actions">${actions}</div></div></header><section class="project-info"><div class="section-bar"><div class="section-heading"><h2>${e(c.actual)}</h2></div><span class="section-note">${e(c.capabilities)}</span></div><div class="feature-grid">${project.features.map((feature, featureIndex) => `<article><span class="feature-index">${pad(featureIndex + 1)}</span><h3>${e(feature.title[locale])}</h3><p>${e(feature.body[locale])}</p></article>`).join('')}</div><aside class="status-note"><div><span class="eyebrow">${e(c.status)}</span><h3>${e(project.stage[locale])}</h3></div><p>${e(project.note[locale])}</p></aside><div class="resource-row"><a href="${project.links.docs}">${e(c.docs)} ${arrow}</a><a href="${project.links.roadmap}">${e(c.roadmap)} ${arrow}</a><a href="${project.links.changelog}">${e(c.changelog)} ${arrow}</a>${project.release ? `<a href="${project.release.url}">${e(c.releases)} · v${e(project.release.version)} ${arrow}</a>` : ''}</div></section><nav class="more-projects" aria-label="${e(c.more)}"><span>${e(c.more)}</span>${listedProjects.filter(item => item.slug !== project.slug).map(item => `<a href="${projectPath(locale, item.slug)}">${e(item.name)} ${arrow}</a>`).join('')}</nav>`;
}

export function notFound(locale) {
    const c = t(locale);
    return `<section class="not-found"><p class="eyebrow"><span>404</span> / ${e(c.errorCode)}</p><h1>${e(c.notFound)}</h1><p>${e(c.notFoundBody)}</p><a class="button button-dark" href="/${locale}/">${e(c.notFoundHome)} <span aria-hidden="true">→</span></a></section>`;
}
