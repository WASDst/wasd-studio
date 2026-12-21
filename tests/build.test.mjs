import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { projects, listedProjects, locales } from '../src/projects.ts';
import { spawnSync } from 'node:child_process';

assert.equal(spawnSync(process.execPath, ['scripts/build.mjs'], { encoding: 'utf8' }).status, 0);

test('All project pages are static, indexed, bilingual and canonical', async () => {
    for (const locale of locales) for (const project of projects) {
        const html = await readFile(`dist/${locale}/projects/${project.slug}/index.html`, 'utf8');
        assert.ok(html.includes(`<html lang="${locale}">`));
        assert.ok(html.includes(`<title>${project.name} · WASD</title>`));
        assert.ok(html.includes(`https://wasd.lat/${locale}/projects/${project.slug}/`));
        assert.ok(html.includes('hreflang="pt-BR"'));
        assert.ok(html.includes(project.links.source));
        assert.ok(html.includes(project.note[locale]));
        assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
        assert.ok(html.includes('application/ld+json'));
        assert.ok(html.includes('id="main"'));
        assert.ok(html.includes('<footer'));
    }
});

test('Every route is usable without scripting and all internal hrefs resolve', async () => {
    const manifest = JSON.parse(await readFile('dist/build-manifest.json', 'utf8'));
    assert.equal(manifest.routes.length, locales.length * (2 + projects.length));
    for (const route of manifest.routes) {
        const html = await readFile(`dist${route}index.html`, 'utf8');
        for (const match of html.matchAll(/href="(\/(?:en|pt-BR)\/[^"#?]*)/g)) await stat(`dist${match[1]}index.html`);
        assert.ok(html.includes('id="main"')); assert.ok(html.includes('<footer'));
        assert.ok(html.includes('class="skip"'));
        assert.equal((html.match(/<h1[ >]/g) || []).length, 1, route);
    }
    for (const locale of locales) {
        const notFound = await readFile(`dist/${locale}/404.html`, 'utf8');
        assert.ok(notFound.includes('name="robots" content="noindex"'));
    }
});

test('The site root forwards to the English home', async () => {
    const html = await readFile('dist/index.html', 'utf8');
    assert.ok(html.includes('http-equiv="refresh" content="0; url=/en/"'));
    assert.ok(html.includes('href="/en/"'));
    assert.match(html, /<meta property="og:title" content="[^"]+ · WASD">/);
    assert.match(html, /<meta property="og:description" content="[^"]+">/);
    for (const route of ['index.html', 'en/index.html', 'pt-BR/index.html']) {
        assert.ok((await readFile(`dist/${route}`, 'utf8')).includes('<meta property="og:image" content="https://wasd.lat/share.jpg">'), route);
    }
    assert.ok((await stat('dist/share.jpg')).size < 300_000, 'Chat apps skip heavy share images');
});
test('Both home pages feature WASDcraft first and keep the other project links', async () => {
    const studios = JSON.parse(await readFile('public/craft/studios.json', 'utf8'));
    for (const locale of locales) {
        const html = await readFile(`dist/${locale}/index.html`, 'utf8');
        assert.match(html, /<h1 id="craft-title">WASDcraft<\/h1>/);
        assert.ok(html.includes(locale === 'pt-BR'
            ? 'Gere e personalize assets 3D procedurais.'
            : 'Generate and customize procedural 3D assets.'));
        assert.match(html, /<a class="craft-suite" href="\/wasdcraft\/">/);
        assert.ok(html.includes('<script src="/wasdcraft/poppy-support.js" defer></script>'));
        assert.equal((html.match(/data-poppy-trigger/g) || []).length, 1);
        assert.ok(html.indexOf('id="craft-title"') < html.indexOf('id="work"'));
        assert.equal((html.match(/data-craft-panel>/g) || []).length, 1);
        assert.equal((html.match(/fetchpriority="high"/g) || []).length, 1);
        assert.equal((html.match(/class="craft-preview-stage"/g) || []).length, Object.keys(studios).length);
        assert.ok(!html.includes('data-preview-state'), 'Static previews must be visible without the motion script');
        for (const [id, studio] of Object.entries(studios)) {
            assert.ok(html.includes(`href="/wasdcraft/${id}/" data-craft-choice="craft-panel-${id}"`));
            assert.ok(html.includes(`id="craft-panel-${id}" data-craft-panel`));
            const fallback = await readFile(`dist/wasdcraft/${id}/index.html`, 'utf8');
            assert.ok(fallback.includes(studio.url));
        }
        assert.match(html, /<nav class="nav"[^>]*>.*href="#projects"/);
        assert.match(html, /<section class="craft-hero" id="projects"/);
        for (const project of listedProjects) assert.ok(html.includes(`href="/${locale}/projects/${project.slug}/"`));
        const catalog = await readFile(`dist/${locale}/projects/index.html`, 'utf8');
        assert.ok(catalog.includes('href="/wasdcraft/"'));
        for (const identifier of Object.keys(studios)) assert.ok(catalog.includes(`href="/wasdcraft/${identifier}/"`));
        for (const project of projects.filter(item => item.listed === false)) {
            assert.ok(!html.includes(project.name));
            assert.ok(!catalog.includes(project.name));
        }
    }
});

test('Budgets: initial JS under 20KB, CSS under 20KB and home HTML under 30KB gzip', async () => {
    const stats = JSON.parse(await readFile('dist/bundle-stats.json', 'utf8'));
    const scripts = Object.keys(stats.outputs).filter(path => path.endsWith('.js'));
    assert.deepEqual(scripts, ['dist/client.js'], 'No deferred JavaScript chunks are expected');
    assert.ok(gzipSync(await readFile('dist/client.js')).length < 20000);
    assert.ok(gzipSync(await readFile('dist/styles.css')).length < 20000);
    assert.ok(gzipSync(await readFile('dist/en/index.html')).length < 30000);
});

test('Vercel redirects preserve the request origin and CSP stays restricted', async () => {
    const config = JSON.parse(await readFile('vercel.json', 'utf8'));
    assert.equal(config.outputDirectory, 'dist');
    assert.ok(config.redirects.find(redirect => redirect.source === '/' && redirect.destination === '/en/'));
    for (const origin of ['https://www.wasd.lat', 'https://wasd.lat', 'https://wasd-studio.vercel.app']) {
        for (const redirect of config.redirects) assert.equal(new URL(redirect.destination, origin).origin, origin, 'Application redirects must not move assets to another host');
    }
    const csp = config.headers[0].headers.find(header => header.key === 'Content-Security-Policy').value;
    assert.ok(csp.includes("object-src 'none'")); assert.ok(csp.includes("'sha256-"));
    for (const directive of ["default-src 'self'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'"]) assert.ok(csp.includes(directive));
    assert.ok(!csp.includes('unsafe-eval'));
    assert.ok(!/script-src[^;]*unsafe-inline/.test(csp));
});

test('Page assets resolve locally on custom domains and preview origins', async () => {
    const manifest = JSON.parse(await readFile('dist/build-manifest.json', 'utf8'));
    const assets = new Set();
    for (const route of manifest.routes) {
        const html = await readFile(`dist${route}index.html`, 'utf8');
        for (const match of html.matchAll(/<(script|img|source|link)\b[^>]*>/g)) {
            const attributes = Object.fromEntries([...match[0].matchAll(/\b(src|srcset|href|rel)="([^"]*)"/g)].map(attribute => [attribute[1], attribute[2]]));
            if (match[1] === 'link' && !['stylesheet', 'preload', 'modulepreload', 'icon'].includes(attributes.rel)) continue;
            const sources = [attributes.src, attributes.href, ...(attributes.srcset?.split(',').map(source => source.trim().split(/\s+/)[0]) || [])].filter(Boolean);
            for (const source of sources) {
                assert.match(source, /^\/(?!\/)/, `Asset must be relative to the request origin: ${source}`);
                for (const origin of ['https://www.wasd.lat', 'https://wasd.lat', 'https://preview.vercel.app']) {
                    const asset = new URL(source, origin + route);
                    assert.equal(asset.origin, origin);
                    assets.add(asset.pathname);
                }
            }
        }
    }
    assert.ok(assets.has('/client.js') && assets.has('/styles.css') && assets.has('/fonts/manrope-latin-wght-normal.woff2'));
    for (const path of assets) await stat(`dist${path}`);
});
