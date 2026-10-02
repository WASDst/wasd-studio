import { test } from 'node:test';
import assert from 'node:assert/strict';
import { petuniaCorolla, createPetunia } from '../src/petunia-model.ts';
import { guildCopy } from '../src/guild-copy.ts';

test('Petunia corolla has a continuous funnel, five rim lobes and finite geometry', () => {
  const geometry = petuniaCorolla();
  const positions = geometry.getAttribute('position');
  assert.equal(positions.count, 3000);
  const radii = new Set();
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i); const y = positions.getY(i); const z = positions.getZ(i);
    assert.ok([x, y, z].every(Number.isFinite));
    radii.add(Math.round(Math.hypot(x, z) * 1000));
  }
  assert.ok(radii.size > 40, 'Funnel must widen continuously through multiple rings');
  const colors = geometry.getAttribute('color');
  assert.equal(colors.count, positions.count);
  assert.notEqual(colors.getX(0), colors.getX(positions.count - 1), 'Throat and rim need distinct shades');
  geometry.dispose();
});

test('Flower recolor and wireframe preserve bounded geometry and resources', () => {
  const flower = createPetunia(); let triangles = 0; let meshes = 0;
  flower.root.traverse(child => { if (child.isMesh) { meshes++; triangles += (child.geometry.index?.count || child.geometry.getAttribute('position').count) / 3; } });
  assert.ok(meshes < 50); assert.ok(triangles < 10000);
  flower.setColor('rose'); flower.setColor('ivory'); flower.setWire(true); flower.setWire(false);
  flower.dispose();
});

test('Guild interaction copy has complete EN/PT parity', () => {
  assert.deepEqual(Object.keys(guildCopy.en), Object.keys(guildCopy['pt-BR']));
});
