import * as THREE from 'three';
/** Draw antialiased topology in the surface pass, keeping depth and occlusion intact. */
export function inspectionGeometry(geometry: THREE.BufferGeometry) {
    const surface = geometry.index ? geometry.toNonIndexed() : geometry;
    if (surface !== geometry)
        geometry.dispose();
    const count = surface.getAttribute('position').count;
    const barycentric = new Float32Array(count * 3);
    for (let i = 0; i < count; i++)
        barycentric[i * 3 + i % 3] = 1;
    surface.setAttribute('inspectionBarycentric', new THREE.BufferAttribute(barycentric, 3));
    return surface;
}
export function createWireInspection(materials: THREE.MeshStandardMaterial[]) {
    const enabled = { value: 0 };
    materials.forEach(material => {
        material.userData.inspection = enabled;
        material.onBeforeCompile = shader => {
            shader.uniforms.inspectionEnabled = enabled;
            shader.uniforms.inspectionInk = { value: new THREE.Color('#ecd5ad') };
            shader.vertexShader = `attribute vec3 inspectionBarycentric;
varying vec3 vInspectionBarycentric;
${shader.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\nvInspectionBarycentric = inspectionBarycentric;');
            shader.fragmentShader = `uniform float inspectionEnabled;
uniform vec3 inspectionInk;
varying vec3 vInspectionBarycentric;
${shader.fragmentShader}`.replace('#include <opaque_fragment>', `
if (inspectionEnabled > 0.5) {
    vec3 pixelDistance = vInspectionBarycentric / max(fwidth(vInspectionBarycentric), vec3(0.00001));
    vec3 coverage = smoothstep(vec3(0.25), vec3(1.05), pixelDistance);
    float edge = 1.0 - min(min(coverage.x, coverage.y), coverage.z);
    outgoingLight = mix(outgoingLight, inspectionInk, edge * 0.9);
}
#include <opaque_fragment>`);
        };
        material.customProgramCacheKey = () => 'petunia-surface-inspection-v1';
    });
    return { setEnabled(value: boolean) { enabled.value = value ? 1 : 0; } };
}
