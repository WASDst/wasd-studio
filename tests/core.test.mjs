import { test } from 'node:test';
import assert from 'node:assert/strict';
import { projects, locales } from '../src/projects.ts';
import { copy, categoryLabel } from '../src/i18n.ts';
import { withBase } from '../scripts/templates.mjs';

test('Project registry has unique routes, reviewed evidence and truthful release links', async () => {
    assert.equal(new Set(projects.map(project => project.slug)).size, projects.length);
    for (const project of projects) {
        assert.match(project.slug, /^[a-z0-9-]+$/);
        assert.ok(project.evidence.length);
        assert.ok(project.links.source.startsWith('https://github.com/raillen/'));
        for (const locale of locales) {
            assert.ok(project.description[locale]); assert.ok(project.note[locale]); assert.ok(project.tagline[locale]);
        }
        assert.equal(project.capabilities.download, !!project.release);
        if (project.release) assert.equal(project.release.url, project.links.releases);
    }
    assert.equal(projects.find(project => project.slug === 'hummsuite').release, undefined);
});

test('i18n catalogs are complete and use the same keys', () => {
    assert.deepEqual(Object.keys(copy.en).sort(), Object.keys(copy['pt-BR']).sort());
    for (const key of Object.keys(copy.en)) assert.ok(String(copy.en[key]).length && String(copy['pt-BR'][key]).length, key);
});

test('Every registered category has a localized singular label', () => {
    for (const locale of locales) for (const project of projects) assert.ok(categoryLabel(locale)[project.category], `${locale}: ${project.category}`);
});

test('Base path prefixes only root-absolute page and asset URLs', () => {
    const html = '<a href="/en/">page</a><img src="/art.webp"><a href="https://github.com/raillen">GitHub</a>';
    assert.equal(withBase(html, '/wasd-studio'), '<a href="/wasd-studio/en/">page</a><img src="/wasd-studio/art.webp"><a href="https://github.com/raillen">GitHub</a>');
    assert.equal(withBase(html, ''), html);
});
