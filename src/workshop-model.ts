import * as THREE from 'three';
import { createPetunia } from './petunia-model.ts';
/** Hand-built spatial props placed against the workshop's painted environment. */
export function createWorkshop() {
    const root = new THREE.Group();
    const meshes: THREE.Mesh[] = [];
    const materials: THREE.Material[] = [];
    const material = (color: string, emissive = 0, transparent = false) => {
        const result = new THREE.MeshStandardMaterial({
            color, emissive: color, emissiveIntensity: emissive, flatShading: true,
            metalness: color === '#cda664' ? .55 : .08, roughness: .62,
            side: THREE.DoubleSide, transparent, opacity: transparent ? .76 : 1,
        });
        materials.push(result);
        return result;
    };
    const brass = material('#cda664', .16);
    const gold = material('#f5d38b', .9);
    const timber = material('#6c452e');
    const dark = material('#2d2926');
    const lens = material('#8fc8bd', .5);
    const lilac = material('#ad8ed0', .65, true);
    const p = (x: number, imageY: number, z = 0) => new THREE.Vector3(x, 1000 - imageY, z);
    const add = (geometry: THREE.BufferGeometry, surface: THREE.Material, parent: THREE.Object3D = root) => {
        const object = new THREE.Mesh(geometry, surface);
        parent.add(object);
        meshes.push(object);
        return object;
    };
    const cylinder = (x: number, y: number, z: number, top: number, bottom: number, height: number, surface: THREE.Material, sides = 10, parent: THREE.Object3D = root) => {
        const object = add(new THREE.CylinderGeometry(top, bottom, height, sides), surface, parent);
        object.position.set(x, y, z);
        return object;
    };
    // The petunia is modeled petal by petal, with an editable corolla and stable wire inspection.
    const petunia = createPetunia();
    petunia.root.scale.setScalar(54);
    petunia.root.position.copy(p(915, 512, 84));
    root.add(petunia.root);
    // A quiet inlay underneath the plant echoes the workbench's drawn construction circle.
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
    // Brass telescope: barrel, lens, focus knobs and the articulated support are separate meshes.
    const scope = new THREE.Group();
    scope.position.copy(p(1112, 179, 75));
    scope.rotation.z = -.075;
    scope.visible = false;
    root.add(scope);
    const barrel = cylinder(0, 0, 0, 21, 27, 235, timber, 12, scope);
    barrel.rotation.z = Math.PI / 2;
    for (const x of [-110, -73, 46, 105]) {
        cylinder(x, 0, 0, 29, 29, 9, brass, 12, scope).rotation.z = Math.PI / 2;
    }
    cylinder(-127, 0, 0, 17, 18, 19, dark, 12, scope).rotation.z = Math.PI / 2;
    cylinder(119, 0, 0, 25, 25, 5, lens, 12, scope).rotation.z = Math.PI / 2;
    cylinder(-7, -28, 0, 9, 12, 32, brass, 8, scope);
    cylinder(-7, -54, 0, 8, 11, 28, timber, 8, scope);
    cylinder(0, -105, -7, 8, 12, 65, brass, 8, scope);
    for (const x of [-33, 33]) {
        const leg = cylinder(x, -163, -7, 5, 8, 78, timber, 6, scope);
        leg.rotation.z = x > 0 ? -.28 : .28;
    }
    // The portal sits inside the painted arch. Depth, halos and moving facets appear on activation.
    const portal = new THREE.Group();
    portal.position.copy(p(1386, 284, 52));
    root.add(portal);
    const portalRings = new THREE.Group();
    portal.add(portalRings);
    for (const [radius, tube, surface] of [[87, 2.4, brass], [78, 1.7, lilac], [65, .9, gold]] as const) {
        const ring = add(new THREE.TorusGeometry(radius, tube, 4, 64), surface, portalRings);
        ring.scale.y = 1.67;
    }
    const shards: THREE.Mesh[] = [];
    for (let i = 0; i < 11; i++) {
        const a = i * 2.4;
        const shard = add(new THREE.OctahedronGeometry(3.2 + i % 3 * 1.6, 0), i % 2 ? gold : lilac, portal);
        shard.position.set(Math.cos(a) * (42 + i % 4 * 9), Math.sin(a) * (64 + i % 3 * 15), 9 + i % 3 * 5);
        shards.push(shard);
    }
    portalRings.visible = false;
    shards.forEach(shard => { shard.visible = false; });
    // A small faceted study comes out of the workstation screen.
    const study = add(new THREE.IcosahedronGeometry(22, 0), lens);
    study.position.copy(p(635, 263, 42));
    const studyBase = add(new THREE.TorusGeometry(31, 1.2, 4, 32), brass);
    studyBase.position.copy(p(635, 263, 37));
    studyBase.scale.y = .34;
    // Lantern facets lift off the painted fixture when the lighting changes.
    const lamp = new THREE.Group();
    lamp.position.copy(p(1105, 135, 58));
    root.add(lamp);
    const glass = add(new THREE.OctahedronGeometry(12, 0), gold, lamp);
    add(new THREE.TorusGeometry(19, 2, 4, 8), brass, lamp).rotation.z = Math.PI / 8;
    cylinder(0, 20, 0, 4, 4, 25, brass, 6, lamp);
    const motes: THREE.Mesh[] = [];
    for (let i = 0; i < 18; i++) {
        const mote = add(new THREE.OctahedronGeometry(1.6 + i % 3, 0), i % 5 ? gold : lilac);
        mote.position.copy(p(765 + i * 23 + Math.sin(i * 3) * 46, 260 + (i * 73) % 290, 38 + i % 4 * 12));
        motes.push(mote);
    }
    const anchors = {
        flower: p(915, 350, 84), portal: p(1386, 284, 52),
        telescope: p(1112, 179, 75), lamp: p(1105, 135, 58),
    };
    let night = false;
    let portalOpen = false;
    return {
        root, petunia, anchors,
        setCompact(compact: boolean, narrow: boolean) {
            portal.position.x = narrow ? 1258 : compact ? 1348 : 1386;
            portal.scale.setScalar(narrow ? .5 : compact ? .64 : 1);
            anchors.portal.x = portal.position.x;
        },
        animate(time: number) {
            study.rotation.set(time * .17, time * .45, time * .1);
            study.position.y = p(0, 263).y + Math.sin(time * 1.1) * 3;
            glass.rotation.y = time * .4;
            portalRings.rotation.z = time * .045;
            shards.forEach((shard, i) => { shard.rotation.set(time * .3 + i, time * .23, 0); });
            motes.forEach((mote, i) => { mote.position.y += Math.sin(time * .5 + i) * .04; });
        },
        toggleLamp() {
            night = !night;
            glass.scale.setScalar(night ? 1.45 : 1);
            return night;
        },
        togglePortal() {
            portalOpen = !portalOpen;
            portalRings.visible = portalOpen;
            shards.forEach(shard => { shard.visible = portalOpen; });
            return portalOpen;
        },
        moveTelescope() {
            scope.visible = !scope.visible;
            scope.rotation.z = scope.visible ? .045 : -.075;
            return scope.visible;
        },
        dispose() {
            meshes.forEach(object => object.geometry.dispose());
            materials.forEach(surface => surface.dispose());
            petunia.dispose();
        },
    };
}
