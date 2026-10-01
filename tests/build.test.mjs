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
test('Budgets: initial JS under 30KB gzip, CSS under 16KB gzip, HTML under 25KB gzip', async () => {
  let js = 0;
  for (const file of ['client.js', 'projects.js', 'i18n.js', 'presence.js', 'geometry.js', 'theme.js']) js += gzipSync(await readFile(`dist/${file}`)).length;
  assert.ok(js < 30000, `JS ${js} bytes`);
  assert.ok(gzipSync(await readFile('dist/styles.css')).length < 16000);
  assert.ok(gzipSync(await readFile('dist/en/index.html')).length < 25000);
});
test('Vercel redirects, security headers and JSON-LD hashes are configured', async () => {
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  assert.equal(config.outputDirectory, 'dist');
  assert.ok(config.redirects.find(r => r.source === '/' && r.destination === '/en/'));
  assert.ok(config.redirects.find(r => r.has?.[0].value === 'www.wasd.lat'));
  const csp = config.headers[0].headers.find(h => h.key === 'Content-Security-Policy').value;
  assert.ok(csp.includes("object-src 'none'")); assert.ok(csp.includes("'sha256-"));
  assert.ok(!csp.includes('unsafe-eval'));
});
