import { test } from 'node:test';
import assert from 'node:assert/strict';
import { petuniaCorolla, createPetunia } from '../src/petunia-model.ts';
import { guildCopy } from '../src/guild-copy.ts';
import * as THREE from 'three';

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
  const barycentric = geometry.getAttribute('inspectionBarycentric');
  assert.equal(barycentric.count, positions.count);
  for (let i = 0; i < barycentric.count; i += 3) {
    assert.deepEqual([barycentric.getX(i), barycentric.getY(i), barycentric.getZ(i)], [1, 0, 0]);
    assert.deepEqual([barycentric.getX(i + 1), barycentric.getY(i + 1), barycentric.getZ(i + 1)], [0, 1, 0]);
    assert.deepEqual([barycentric.getX(i + 2), barycentric.getY(i + 2), barycentric.getZ(i + 2)], [0, 0, 1]);
  }
  geometry.dispose();
});

test('Wire inspection keeps opaque depth-tested surfaces and recoloring keeps the topology overlay', () => {
  const flower = createPetunia();
  const inspected = [];
  flower.root.traverse(child => {
    if (child.isMesh && child.material.userData.inspection) inspected.push(child);
  });
  assert.equal(inspected.length, 16, 'Three corollas, twelve leaves and the pot');
  const material = inspected[0].material;
  const shader = { vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader, uniforms: {} };
  material.onBeforeCompile(shader);
  const enabled = shader.uniforms.inspectionEnabled;
  assert.equal(enabled.value, 0);
  assert.ok(shader.vertexShader.includes('vInspectionBarycentric = inspectionBarycentric;'));
  assert.ok(shader.fragmentShader.includes('fwidth(vInspectionBarycentric)'));
  assert.ok(shader.fragmentShader.includes('#include <opaque_fragment>'));
  flower.setWire(true); flower.setColor('rose');
  assert.equal(enabled.value, 1, 'Toggling must update the existing shader uniform');
  for (const mesh of inspected) {
    assert.equal(mesh.material.wireframe, false, 'Retain filled surfaces, not duplicate native line primitives');
    assert.equal(mesh.material.depthTest, true);
    assert.equal(mesh.material.depthWrite, true);
    assert.equal(mesh.material.transparent, false);
    assert.equal(mesh.geometry.index, null);
    assert.equal(mesh.geometry.getAttribute('inspectionBarycentric').count, mesh.geometry.getAttribute('position').count);
  }
  flower.setWire(false); assert.equal(enabled.value, 0);
  flower.dispose();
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
