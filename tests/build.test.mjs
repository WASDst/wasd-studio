import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { projects, locales } from '../src/projects.ts';
import { spawnSync } from 'node:child_process';
assert.equal(spawnSync(process.execPath, ['scripts/build.mjs'], { encoding: 'utf8' }).status, 0);
test('All project pages are static, indexed, bilingual and canonical', async () => {
  for (const locale of locales) for (const p of projects) {
    const html = await readFile(`dist/${locale}/projects/${p.slug}/index.html`, 'utf8');
    assert.ok(html.includes(`<html lang="${locale}">`));
    assert.ok(html.includes(`<title>${p.name} · WASD.Studio</title>`));
    assert.ok(html.includes(`https://wasd.lat/${locale}/projects/${p.slug}/`));
    assert.ok(html.includes('hreflang="pt-BR"'));
    assert.ok(html.includes(p.links.source)); assert.ok(html.includes(p.note[locale]));
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
    assert.ok(html.includes('application/ld+json'));
  }
});
test('HTML is usable without scripting, and all internal hrefs resolve', async () => {
  const manifest = JSON.parse(await readFile('dist/build-manifest.json', 'utf8'));
  assert.equal(manifest.routes.length, 10);
  for (const route of manifest.routes) {
    const html = await readFile(`dist${route}index.html`, 'utf8');
    for (const match of html.matchAll(/href="(\/(?:en|pt-BR)\/[^"#?]*)/g)) await stat(`dist${match[1]}index.html`);
    assert.ok(html.includes('id="main"')); assert.ok(html.includes('<footer'));
  }
});
test('Safe zone is a separate decoration region and does not contain links or controls', async () => {
  const html = await readFile('dist/en/index.html', 'utf8');
  const zone = html.split('data-safe-zone')[1].split('garden-caption')[0];
  assert.ok(zone.includes('class="visitors"')); assert.ok(!/<a[ >]|<button[ >]|<input[ >]/.test(zone));
  assert.ok(html.includes('Local simulated visitors'));
});
test('Budgets: initial JS under 35KB, deferred 3D under 190KB, CSS under 25KB gzip', async () => {
  let js = 0;
  const stats = JSON.parse(await readFile('dist/bundle-stats.json', 'utf8'));
  const initial = new Set(['dist/client.js']);
  function staticImports(file) {
    for (const item of stats.outputs[file]?.imports || []) if (item.kind === 'import-statement' && !initial.has(item.path)) {
      initial.add(item.path); staticImports(item.path);
    }
  }
  staticImports('dist/client.js'); initial.add('dist/theme.js');
  for (const file of initial) js += gzipSync(await readFile(file)).length;
  assert.ok(js < 35000, `Initial JS ${js} bytes`);
  const chunks = Object.keys(stats.outputs).filter(path => path.endsWith('.js') && !initial.has(path));
  assert.ok(chunks.length > 0, '3D must be deferred to a separate chunk');
  let deferred = 0;
  for (const file of chunks) deferred += gzipSync(await readFile(file)).length;
  assert.ok(deferred < 190000, `Deferred JS ${deferred} bytes`);
  assert.ok(gzipSync(await readFile('dist/styles.css')).length < 25000);
  assert.ok(gzipSync(await readFile('dist/en/index.html')).length < 25000);
  const artisans = (await stat('dist/images/guild-artisan-left.webp')).size + (await stat('dist/images/guild-artisan-right.webp')).size;
  assert.ok((await stat('dist/images/guild-workshop-layered.webp')).size + artisans < 220000);
  assert.ok((await stat('dist/images/guild-workshop-layered-mobile.webp')).size + artisans < 110000);
});
test('Vercel locale redirects preserve the request origin and CSP stays restricted', async () => {
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  assert.equal(config.outputDirectory, 'dist');
  assert.ok(config.redirects.find(r => r.source === '/' && r.destination === '/en/'));
  for (const origin of ['https://www.wasd.lat', 'https://wasd.lat', 'https://wasd-studio.vercel.app']) {
    for (const redirect of config.redirects) assert.equal(new URL(redirect.destination, origin).origin, origin, 'Application redirects must not move assets to another host');
  }
  const csp = config.headers[0].headers.find(h => h.key === 'Content-Security-Policy').value;
  assert.ok(csp.includes("object-src 'none'")); assert.ok(csp.includes("'sha256-"));
  for (const directive of ["default-src 'self'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'"]) assert.ok(csp.includes(directive));
  assert.ok(!csp.includes('unsafe-eval'));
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
  assert.ok(assets.has('/theme.js') && assets.has('/client.js') && assets.has('/styles.css'));
  for (const path of assets) await stat(`dist${path}`);
});
