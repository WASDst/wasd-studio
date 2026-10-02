import * as THREE from 'three';
import { createPetunia } from './petunia-model.ts';
/** Quiet spatial details placed against the illustrated workshop. */
export function createWorkshop() {
    const root = new THREE.Group();
    const meshes: THREE.Mesh[] = [];
    const materials: THREE.Material[] = [];
    const material = (color: string, emissive = 0) => {
        const result = new THREE.MeshStandardMaterial({
            color, emissive: color, emissiveIntensity: emissive, flatShading: true,
            metalness: color === '#cda664' ? .55 : .08, roughness: .62, side: THREE.DoubleSide,
        });
        materials.push(result);
        return result;
    };
    const brass = material('#cda664', .16);
    const gold = material('#f5d38b', .9);
    const lens = material('#8fc8bd', .5);
    const p = (x: number, imageY: number, z = 0) => new THREE.Vector3(x, 1000 - imageY, z);
    const add = (geometry: THREE.BufferGeometry, surface: THREE.Material, parent: THREE.Object3D = root) => {
        const object = new THREE.Mesh(geometry, surface);
        parent.add(object);
        meshes.push(object);
        return object;
    };
    const petunia = createPetunia();
    petunia.root.scale.setScalar(54);
    petunia.root.position.copy(p(915, 512, 84));
    root.add(petunia.root);
    const inlay = new THREE.Group();
    inlay.position.copy(p(915, 491, 22));
    inlay.scale.y = .36;
    root.add(inlay);
    add(new THREE.TorusGeometry(80, 1.7, 4, 64), brass, inlay);
    add(new THREE.TorusGeometry(69, .8, 3, 48), gold, inlay);
    for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        const tick = add(new THREE.BoxGeometry(14, 1.8, 1.5), brass, inlay);
        tick.position.set(Math.cos(a) * 76, Math.sin(a) * 76, 1);
        tick.rotation.z = a;
    }
    const study = add(new THREE.IcosahedronGeometry(22, 0), lens);
    study.position.copy(p(635, 263, 42));
    const studyBase = add(new THREE.TorusGeometry(31, 1.2, 4, 32), brass);
    studyBase.position.copy(p(635, 263, 37));
    studyBase.scale.y = .34;
    const lamp = new THREE.Group();
    lamp.position.copy(p(1105, 135, 58));
    root.add(lamp);
    const glass = add(new THREE.OctahedronGeometry(12, 0), gold, lamp);
    add(new THREE.TorusGeometry(19, 2, 4, 8), brass, lamp).rotation.z = Math.PI / 8;
    const stem = add(new THREE.CylinderGeometry(4, 4, 25, 6), brass, lamp);
    stem.position.y = 20;
    return {
        root, petunia, anchors: { flower: p(915, 350, 84) },
        animate(time: number) {
            study.rotation.set(time * .17, time * .45, time * .1);
            study.position.y = p(0, 263).y + Math.sin(time * 1.1) * 3;
            glass.rotation.y = time * .4;
        },
        dispose() {
            meshes.forEach(object => object.geometry.dispose());
            materials.forEach(surface => surface.dispose());
            petunia.dispose();
        },
    };
}
