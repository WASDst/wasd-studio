import { mkdir, readFile, writeFile, rm, cp } from 'node:fs/promises';
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { projects, locales } from '../src/projects.ts';
import { t } from '../src/i18n.ts';
import { nav, footer, palette, home, explorer, detail, notFound, withBase, craftStudios } from './templates.mjs';

const origin = process.env.SITE_URL || 'https://wasd.lat';
if (!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(origin)) throw new Error('SITE_URL must be a trusted HTTPS origin without a path.');
const base = (process.env.BASE_PATH || '').replace(/\/+$/, '');
if (base && !/^\/[a-z0-9._-]+(\/[a-z0-9._-]+)*$/i.test(base)) throw new Error('BASE_PATH must be a URL path such as /repo-name.');
const site = `${origin}${base}`;
const out = new URL('../dist/', import.meta.url);
const e = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const hashes = new Set();
const jsonScript = data => {
    const json = JSON.stringify(data).replaceAll('<', '\\u003c');
    hashes.add(`'sha256-${createHash('sha256').update(json).digest('base64')}'`);
    return `<script type="application/ld+json">${json}</script>`;
};
const schemaType = project => project && project.category === 'games' ? 'VideoGame' : 'SoftwareApplication';
const applicationCategory = project => ({ 'creative-tools': 'DesignApplication', utilities: 'UtilitiesApplication', media: 'MultimediaApplication', games: 'GameApplication' })[project.category] || 'MultimediaApplication';

const shareImage = locale => `<meta property="og:image" content="${site}/share.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${e(t(locale).shareImageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${site}/share.jpg">`;

function page(locale, path, title, description, content, project) {
    const support = path === '/' ? '<script src="/wasdcraft/poppy-support.js" defer></script>' : '';
    const schema = project
        ? { '@context': 'https://schema.org', '@type': schemaType(project), name: project.name, description, applicationCategory: applicationCategory(project), url: `${site}/${locale}${path}`, codeRepository: project.links.source, ...(project.release ? { softwareVersion: project.release.version } : {}) }
        : { '@context': 'https://schema.org', '@type': 'Person', name: 'Raillen', url: site, sameAs: ['https://github.com/wasdst', 'https://www.linkedin.com/in/raillen/'], description };
    return `<!doctype html><html lang="${locale}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${e(title)} · WASD</title><meta name="description" content="${e(description)}"><link rel="canonical" href="${site}/${locale}${path}">${locales.map(item => `<link rel="alternate" hreflang="${item}" href="${site}/${item}${path}">`).join('')}<link rel="alternate" hreflang="x-default" href="${site}/en${path}"><meta property="og:type" content="website"><meta property="og:title" content="${e(title)} · WASD"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${site}/${locale}${path}"><meta property="og:site_name" content="WASD"><meta property="og:locale" content="${locale === 'en' ? 'en_US' : 'pt_BR'}">${project ? '<meta name="twitter:card" content="summary">' : shareImage(locale)}<meta name="twitter:title" content="${e(title)} · WASD"><meta name="twitter:description" content="${e(description)}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css">${jsonScript(schema)}<script type="module" src="/client.js"></script>${support}</head><body data-locale="${locale}"${project ? ` data-project="${project.slug}"` : ''}>${nav(locale, path)}<main id="main">${content}</main>${footer(locale, path)}${palette(locale)}<div class="sr-only" id="announcer" aria-live="polite"></div></body></html>`;
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(new URL('../public/', import.meta.url), out, { recursive: true });
const styles = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');
await writeFile(new URL('styles.css', out), base ? styles.replaceAll("url('/", `url('${base}/`) : styles);
const bundle = await build({ entryPoints: ['src/client.ts'], outdir: 'dist', bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2022', chunkNames: 'chunks/[name]-[hash]', metafile: true, legalComments: 'external', logLevel: 'warning' });
await writeFile(new URL('bundle-stats.json', out), JSON.stringify(bundle.metafile, null, 2));

const routes = [];
const sitemapPaths = [];
for (const locale of locales) {
    const c = t(locale);
    const pages = [
        { path: '/', title: c.shareTitle, description: c.shareDescription, content: home(locale) },
        { path: '/projects/', title: c.projects, description: c.projectBody, content: explorer(locale) },
        ...projects.map(project => ({ path: `/projects/${project.slug}/`, title: project.name, description: project.description[locale], content: detail(project, locale), project }))
    ];
    for (const item of pages) {
        const directory = new URL(`${locale}${item.path}`, out);
        await mkdir(directory, { recursive: true });
        await writeFile(new URL('index.html', directory), withBase(page(locale, item.path, item.title, item.description, item.content, item.project), base));
        routes.push(`/${locale}${item.path}`);
        sitemapPaths.push(item.path);
    }
    const content = notFound(locale);
    const html = withBase(page(locale, '/404/', '404', c.notFoundBody, content), base).replace('<meta name="description"', '<meta name="robots" content="noindex"><meta name="description"');
    await writeFile(new URL(`${locale}/404.html`, out), html);
}
await cp(new URL('en/404.html', out), new URL('404.html', out));
await cp(new URL('craft/', out), new URL('wasdcraft/', out), { recursive: true });
for (const [identifier, studio] of Object.entries(craftStudios)) {
    if (!/^[a-z]+$/.test(identifier) || new URL(studio.url).protocol !== 'https:') throw new Error(`Invalid WASDcraft studio: ${identifier}`);
    const directory = new URL(`wasdcraft/${identifier}/`, out);
    await mkdir(directory, { recursive: true });
    const destination = e(studio.url);
    await writeFile(new URL('index.html', directory), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${destination}"><title>${e(studio.name)} · WASDcraft</title><a href="${destination}">${e(studio.name)}</a></html>`);
}
const localeRedirect = `const languages = navigator.languages.length ? navigator.languages : [navigator.language];const portuguese = languages.some(language => /^pt(?:-|$)/i.test(language));location.replace('${base}/'+(portuguese?'pt-BR':'en')+'/');`;
// Link previews read this page without running the redirect script.
const shareTitle = `${e(t('en').shareTitle)} · WASD`;
const shareDescription = e(t('en').shareDescription);
const rootRedirect = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${site}/en/"><link rel="alternate" hreflang="en" href="${site}/en/"><link rel="alternate" hreflang="pt-BR" href="${site}/pt-BR/"><title>${shareTitle}</title><meta name="description" content="${shareDescription}"><meta property="og:type" content="website"><meta property="og:title" content="${shareTitle}"><meta property="og:description" content="${shareDescription}"><meta property="og:url" content="${site}/"><meta property="og:site_name" content="WASD">${shareImage('en')}<script>${localeRedirect}</script><noscript><meta http-equiv="refresh" content="0; url=${base}/en/"></noscript></head><body><p><a href="${base}/en/">English</a> · <a href="${base}/pt-BR/">Português</a></p></body></html>`;
hashes.add(`'sha256-${createHash('sha256').update(localeRedirect).digest('base64')}'`);
await writeFile(new URL('index.html', out), rootRedirect);
await writeFile(new URL('robots.txt', out), `User-agent: *\nAllow: /\nDisallow: /en/404\nDisallow: /pt-BR/404\nSitemap: ${site}/sitemap.xml\n`);
await writeFile(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${[...new Set(sitemapPaths)].map(path => locales.map(locale => `<url><loc>${site}/${locale}${path}</loc>${locales.map(item => `<xhtml:link rel="alternate" hreflang="${item}" href="${site}/${item}${path}"/>`).join('')}</url>`).join('')).join('')}</urlset>`);
const csp = `default-src 'self'; script-src 'self' ${[...hashes].join(' ')}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; upgrade-insecure-requests`;
// Serve assets on each request origin; domain redirects belong in Vercel's domain settings.
const config = { $schema: 'https://openapi.vercel.sh/vercel.json', framework: null, installCommand: 'npm ci --ignore-scripts --include=dev', buildCommand: 'npm run build', outputDirectory: 'dist', cleanUrls: true, trailingSlash: true, redirects: [{ source: '/', destination: '/en/', permanent: false }, { source: '/projects/:path*', destination: '/en/projects/:path*', permanent: true }], headers: [{ source: '/(.*)', headers: [{ key: 'Content-Security-Policy', value: csp }, { key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }] }, { source: '/(.*).(js|css|svg)', headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }] }] };
await writeFile(new URL('../vercel.json', import.meta.url), JSON.stringify(config, null, 2) + '\n');
const headerLines = config.headers[0].headers.map(({ key, value }) => `  ${key}: ${value}`).join('\n');
const pageHeaders = ['/', '/en/*', '/pt-BR/*', '/404.html'].map(path => `${path}\n${headerLines}`).join('\n\n');
await writeFile(new URL('_headers', out), pageHeaders + '\n');
await writeFile(new URL('_redirects', out), [
    '/craft /wasdcraft/ 301',
    '/craft/* /wasdcraft/:splat 301',
    '/projects /en/projects/ 301',
    '/projects/* /en/projects/:splat 301',
].join('\n') + '\n');
await writeFile(new URL('build-manifest.json', out), JSON.stringify({ routes, generatedAt: new Date().toISOString() }, null, 2));
console.log(`Built ${routes.length} static routes. No server runtime. Canonical: ${site}`);
