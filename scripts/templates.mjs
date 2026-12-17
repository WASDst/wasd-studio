import { projects, projectPath } from '../src/projects.ts';
import { t, categoryLabel } from '../src/i18n.ts';

const e = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const arrow = '<span aria-hidden="true">↗</span>';
const pad = value => String(value).padStart(2, '0');
export const withBase = (html, base) => base ? html.replaceAll('href="/', `href="${base}/`).replaceAll('src="/', `src="${base}/`) : html;
const categories = [...new Set(projects.map(project => project.category))];

export function brand(locale) {
    return `<a class="brand" href="/${locale}/" aria-label="WASD"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 64 64" width="28" height="28" focusable="false"><rect width="64" height="64" rx="14" fill="#272a24"/><path d="M10 18H19L23 38L28 25H36L41 38L45 18H54L47 47H38L32 34L26 47H17Z" fill="#d0dc8b"/></svg></span><span class="brand-name">WASD<span class="brand-dot">.</span></span><span class="brand-tag">/ Software + Games</span></a>`;
}

export function announcement(locale) {
    return `<div class="announcement"><span>${e(t(locale).announcement)}</span></div>`;
}

export function nav(locale, path) {
    const c = t(locale);
    const alternate = locale === 'en' ? 'pt-BR' : 'en';
    const projectsActive = path.startsWith('/projects/');
    return `<a class="skip" href="#main">${e(c.skip)}</a>${announcement(locale)}<header class="header">${brand(locale)}<nav class="nav" aria-label="${e(c.primaryNav)}"><a href="/${locale}/#work">${e(c.work)}</a><a href="/${locale}/projects/"${projectsActive ? ' aria-current="page"' : ''}>${e(c.projects)}</a><a href="/${locale}/#studio">${e(c.studio)}</a><a href="https://github.com/wasdst">${e(c.openSource)} ${arrow}</a></nav><div class="header-actions"><button class="icon-button command-trigger" data-open-command aria-label="${e(c.command)}"><span aria-hidden="true">⌕</span></button><a class="header-link" href="https://www.linkedin.com/in/raillen/">LinkedIn ${arrow}</a><a class="button button-dark header-cta" href="/${locale}/projects/">${e(c.exploreProjects)} <span aria-hidden="true">→</span></a><a class="language" href="/${alternate}${path}" lang="${alternate}" aria-label="${e(c.language)}: ${alternate}">${locale === 'en' ? 'PT' : 'EN'}</a></div></header>`;
}

export function footer(locale, path) {
    const c = t(locale);
    const alternate = locale === 'en' ? 'pt-BR' : 'en';
    return `<footer class="footer"><div class="footer-brand">${brand(locale)}<p>${e(c.footer)}</p></div><div class="footer-links"><a href="/${locale}/projects/">${e(c.projects)}</a><a href="https://github.com/wasdst">GitHub ${arrow}</a><a href="https://www.linkedin.com/in/raillen/">LinkedIn ${arrow}</a><a href="/${locale}/#studio">${e(c.studio)}</a><a href="/${alternate}${path}" lang="${alternate}">${locale === 'en' ? 'Português' : 'English'}</a></div><div class="footer-bottom"><span>© ${new Date().getUTCFullYear()} Raillen</span><span>Software / Games / Creative tools</span><span>${e(c.metaIndependent)}</span></div></footer>`;
}

export function palette(locale) {
    const c = t(locale);
    const commands = [
        { label: c.home, href: `/${locale}/` },
        { label: c.projects, href: `/${locale}/projects/` },
        ...projects.flatMap(project => [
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
    const counts = Object.fromEntries(categories.map(category => [category, projects.filter(project => project.category === category).length]));
    return `<div class="filter-bar" role="group" aria-label="${e(c.filters)}"><button data-filter="all" aria-pressed="true">${e(c.categoryAll)} (${projects.length})</button>${categories.map(category => `<button data-filter="${category}" aria-pressed="false">${e(labels[category])} (${counts[category]})</button>`).join('')}</div>`;
}

function sectionBar(locale, id) {
    const c = t(locale);
    return `<div class="section-bar"${id ? ` id="${id}"` : ''}><div class="section-heading"><span class="section-index">02</span><h2>${e(c.projectsSection)}</h2></div>${filterBar(locale)}</div>`;
}

function hero(locale) {
    const c = t(locale);
    const featured = projects.find(project => project.slug === 'petunia3d') ?? projects[0];
    const href = projectPath(locale, featured.slug);
    return `<section class="hero"><div class="hero-copy"><p class="eyebrow"><span>01</span> / ${e(c.eyebrow)}</p><h1>${c.hero}</h1><p class="hero-intro">${e(c.intro)}</p><div class="hero-actions"><a class="button button-dark" href="/${locale}/projects/">${e(c.exploreProjects)} <span aria-hidden="true">→</span></a><a class="button button-outline" href="https://github.com/wasdst">${e(c.viewGithub)} <span aria-hidden="true">↓</span></a></div><p class="hero-meta"><span>${e(c.metaIndependent)}</span><span>${e(c.metaPlatforms)}</span><span>${pad(projects.length)} ${e(c.projects)}</span><span>${e(c.metaOpen)}</span></p></div><article class="featured-card" style="--project-accent:${featured.accent}"><div class="featured-content"><span class="badge">${e(c.featured)} // ${e(categoryLabel(locale)[featured.category])}</span><h2><a href="${href}">${e(featured.name)}</a></h2><p class="featured-tagline">${e(featured.tagline[locale])}</p><p class="featured-description">${e(featured.description[locale])}</p><div class="featured-tags"><span>${e(featured.stage[locale])}</span><span>${featured.technologies.map(e).join(' · ')}</span></div><div class="featured-foot"><a class="featured-link" href="${href}">${e(c.featuredCta)} <span aria-hidden="true">→</span></a></div></div></article></section>`;
}

function projectsSection(locale) {
    const c = t(locale);
    return `<section class="projects" id="work">${sectionBar(locale, 'project-filters')}<div class="project-grid">${projects.map(project => card(project, locale)).join('')}</div><p id="filter-empty" class="filter-empty" hidden>${e(c.empty)}</p><a class="view-all" href="/${locale}/projects/"><span>${e(c.page)} 1 ${e(c.of)} 1</span><span>${e(c.viewAll)} ${projects.length} ${c.projects.toLowerCase()} <span aria-hidden="true">→</span></span></a></section>`;
}

function studio(locale) {
    const c = t(locale);
    return `<section class="studio" id="studio"><div class="studio-heading"><p class="eyebrow"><span>03</span> / ${e(c.studio)}</p><h2>${c.studioTitle}</h2></div><div class="studio-copy"><p>${e(c.studioBody)}</p><p class="studio-note">${e(c.studioNote)}</p><a class="text-link" href="https://github.com/wasdst">${e(c.studioOpen)} ${arrow}</a> <a class="text-link" href="https://www.linkedin.com/in/raillen/">LinkedIn ${arrow}</a></div></section>`;
}

export function home(locale) {
    return hero(locale) + projectsSection(locale) + studio(locale);
}

export function explorer(locale) {
    const c = t(locale);
    return `<header class="page-heading"><p class="eyebrow"><span>01</span> / ${e(c.projectsSection)}</p><h1>${c.projectIntro}</h1><p>${e(c.projectBody)}</p></header><section class="projects projects-index" id="work">${sectionBar(locale, 'project-filters')}<div class="project-grid">${projects.map(project => card(project, locale)).join('')}</div><p id="filter-empty" class="filter-empty" hidden>${e(c.empty)}</p></section>`;
}

export function detail(project, locale) {
    const c = t(locale);
    const index = pad(projects.findIndex(item => item.slug === project.slug) + 1);
    const actions = [project.links.source && `<a class="button button-dark" href="${project.links.source}">GitHub ${arrow}</a>`, `<a class="button button-outline" href="${project.links.docs}">${e(c.docs)} ${arrow}</a>`, project.release ? `<a class="button button-outline" href="${project.release.url}">${e(c.releases)} · ${e(project.release.version)} ${arrow}</a>` : `<a class="button button-outline" href="${project.links.roadmap}">${e(c.roadmap)} ${arrow}</a>`].filter(Boolean).join('');
    return `<nav class="breadcrumb"><a href="/${locale}/projects/">← ${e(c.back)}</a><span>${e(project.name)} / ${index}</span></nav><header class="project-heading" style="--project-accent:${project.accent}"><div class="project-heading-copy"><p class="eyebrow"><span>${index}</span> / ${e(categoryLabel(locale)[project.category])}</p><h1>${e(project.name)}</h1><p class="project-tagline">${e(project.tagline[locale])}</p><p class="project-lede">${e(project.description[locale])}</p><div class="chips"><span>${e(project.stage[locale])}</span>${project.technologies.map(tech => `<span>${e(tech)}</span>`).join('')}</div><div class="project-actions">${actions}</div></div></header><section class="project-info"><div class="section-bar"><div class="section-heading"><span class="section-index">02</span><h2>${e(c.actual)}</h2></div><span class="section-note">${e(c.capabilities)}</span></div><div class="feature-grid">${project.features.map((feature, featureIndex) => `<article><span class="feature-index">${pad(featureIndex + 1)}</span><h3>${e(feature.title[locale])}</h3><p>${e(feature.body[locale])}</p></article>`).join('')}</div><aside class="status-note"><div><span class="eyebrow">${e(c.status)}</span><h3>${e(project.stage[locale])}</h3></div><p>${e(project.note[locale])}</p></aside><div class="resource-row"><a href="${project.links.docs}">${e(c.docs)} ${arrow}</a><a href="${project.links.roadmap}">${e(c.roadmap)} ${arrow}</a><a href="${project.links.changelog}">${e(c.changelog)} ${arrow}</a>${project.release ? `<a href="${project.release.url}">${e(c.releases)} · v${e(project.release.version)} ${arrow}</a>` : ''}</div></section><nav class="more-projects" aria-label="${e(c.more)}"><span>${e(c.more)}</span>${projects.filter(item => item.slug !== project.slug).map(item => `<a href="${projectPath(locale, item.slug)}">${e(item.name)} ${arrow}</a>`).join('')}</nav>`;
}

export function notFound(locale) {
    const c = t(locale);
    return `<section class="not-found"><p class="eyebrow"><span>404</span> / ${e(c.errorCode)}</p><h1>${e(c.notFound)}</h1><p>${e(c.notFoundBody)}</p><a class="button button-dark" href="/${locale}/">${e(c.notFoundHome)} <span aria-hidden="true">→</span></a></section>`;
}
