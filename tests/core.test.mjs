import { test } from 'node:test';
import assert from 'node:assert/strict';
import { projects, locales } from '../src/projects.ts';
import { copy } from '../src/i18n.ts';
import { visitorCap, LocalPresence, boundedVisitors, effectiveEffects } from '../src/presence.ts';
import { petalPoints, plantSvg, uvSvg } from '../src/geometry.ts';
test('Project registry has unique routes, reviewed evidence and truthful release links', () => {
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length);
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9-]+$/); assert.ok(p.evidence.length);
    assert.ok(p.links.source.startsWith('https://github.com/wasd-lat/'));
    for (const locale of locales) { assert.ok(p.description[locale]); assert.ok(p.note[locale]); assert.ok(p.tagline[locale]); }
    assert.equal(p.capabilities.download, !!p.release);
    if (p.release) assert.equal(p.release.url, p.links.releases);
  }
  assert.equal(projects.find(p => p.slug === 'photoshow').release.prerelease, true);
  assert.equal(projects.find(p => p.slug === 'hummsuite').release, undefined);
});
test('i18n catalogs are complete and use the same keys', () => { assert.deepEqual(Object.keys(copy.en).sort(), Object.keys(copy['pt-BR']).sort()); });
test('Visitor lifecycle never exceeds desktop or mobile hard caps', () => {
  const provider = new LocalPresence();
  for (const width of [320, 390, 599, 600, 900, 1000, 1920]) {
    let visitors = [];
    for (let i = 0; i < 500; i++) visitors = boundedVisitors([...visitors, provider.next(width, () => .8)], width);
    assert.equal(visitors.length, visitorCap(width));
    assert.ok(visitors.every(v => v.x >= 8 && v.x <= 80));
    assert.equal(new Set(visitors.map(v => v.id)).size, visitors.length);
  }
  assert.equal(visitorCap(390), 3); assert.equal(visitorCap(1920), 8);
});
test('Reduced motion always overrides full effects and never overrides off', () => {
  assert.equal(effectiveEffects('full', true), 'reduced');
  assert.equal(effectiveEffects('off', true), 'off');
  assert.equal(effectiveEffects('full', false), 'full');
});
test('Rare portal behavior is bounded and visitor payload is nonpersonal', () => {
  const v = new LocalPresence().next(1200, () => .98);
  assert.equal(v.behavior, 'portal');
  assert.deepEqual(Object.keys(v).sort(), ['behavior', 'color', 'id', 'x']);
});
test('Shape changes affect geometry; UV uses the same five petals and material colors', () => {
  assert.notDeepEqual(petalPoints(0, 0), petalPoints(0, 100));
  const colors = ['#eb9e86', '#91c9b3', '#b58cff', '#dfd497', '#b58cff'];
  const plant = plantSvg({ colors, depth: 10 });
  assert.notEqual(plant, plantSvg({ colors, depth: 100 }));
  const uv = uvSvg(true, colors, 2, 'UV');
  assert.equal((plant.match(/data-petal=/g) || []).length, 5);
  assert.equal((uv.match(/data-island=/g) || []).length, 5);
  for (const color of colors) assert.ok(uv.includes(color));
  assert.notEqual(uv, uvSvg(false, colors, 2, 'UV'));
});
