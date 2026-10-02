import * as THREE from 'three';
import { createWireInspection, inspectionGeometry } from './wire-inspection.ts';
export type FlowerColor = 'violet' | 'rose' | 'ivory';
export const flowerPalette: Record<FlowerColor, readonly [
    string,
    string,
    string
]> = {
    violet: ['#291344', '#8751c5', '#c193f0'],
    rose: ['#47142b', '#c75683', '#ef9cad'],
    ivory: ['#71502b', '#dec595', '#fff0d2'],
};
/** A continuous five-lobed corolla: rings widen from the throat to the scalloped rim. */
export function petuniaCorolla(palette: FlowerColor = 'violet') {
    const rings = 10;
    const segments = 50;
    const positions: number[] = [];
    const colors: number[] = [];
    const indices: number[] = [];
    const [throat, mid, rim] = flowerPalette[palette].map(color => new THREE.Color(color));
    for (let j = 0; j <= rings; j++) {
        const t = j / rings;
        for (let i = 0; i <= segments; i++) {
            const angle = i / segments * Math.PI * 2;
            const lobes = Math.cos(angle * 5);
            const radius = (.065 + Math.pow(t, 1.65) * 1.04) * (1 + .125 * lobes * Math.pow(t, 3));
            const y = -.62 + t * 1.17 - Math.pow(t, 4) * .3 + Math.sin(angle * 5 + .3) * .045 * Math.pow(t, 4);
            positions.push(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
            const color = t < .55 ? throat.clone().lerp(mid, t / .55) : mid.clone().lerp(rim, (t - .55) / .45);
            const vein = Math.pow(Math.max(0, Math.cos(angle * 5)), 18) * .24 * (1 - t * .7);
            color.multiplyScalar(1 - vein + Math.sin(i * 7 + j * 3) * .035);
            colors.push(color.r, color.g, color.b);
            if (j < rings && i < segments) {
                const a = j * (segments + 1) + i;
                indices.push(a, a + 1, a + segments + 1, a + 1, a + segments + 2, a + segments + 1);
            }
        }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const faceted = geometry.toNonIndexed();
    geometry.dispose();
    return inspectionGeometry(faceted);
}
function leafGeometry() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute([
        0, 0, 0, -.27, .33, .1, 0, .39, .2,
        0, 0, 0, 0, .39, .2, .27, .33, .1,
        -.27, .33, .1, -.2, .72, .05, 0, .82, .15,
        -.27, .33, .1, 0, .82, .15, 0, .39, .2,
        0, .39, .2, 0, .82, .15, .27, .33, .1,
        .27, .33, .1, 0, .82, .15, .2, .72, .05,
        -.2, .72, .05, 0, 1.12, -.05, 0, .82, .15,
        0, .82, .15, 0, 1.12, -.05, .2, .72, .05,
    ], 3));
    geometry.computeVertexNormals();
    return geometry;
}
export function createPetunia() {
    const root = new THREE.Group();
    root.name = 'WASD / Petunia';
    const plant = new THREE.Group();
    root.add(plant);
    const materials: THREE.Material[] = [];
    const material = (options: THREE.MeshStandardMaterialParameters) => {
        const m = new THREE.MeshStandardMaterial({ flatShading: true, roughness: .8, ...options });
        materials.push(m);
        return m;
    };
    const clay = material({ color: '#a85f3e', roughness: .9 });
    const brass = material({ color: '#c89a48', metalness: .65, roughness: .35 });
    const soil = material({ color: '#2c251c' });
    const stemMaterial = material({ color: '#5c7934' });
    const leafMaterial = material({ color: '#588a42', side: THREE.DoubleSide });
    const petals = material({ vertexColors: true, side: THREE.DoubleSide, roughness: .7 });
    const pollenMaterial = material({ color: '#ffe0a1', emissive: '#875414', emissiveIntensity: .2 });
    const inspection = createWireInspection([petals, leafMaterial, clay]);
    const pot = new THREE.Mesh(inspectionGeometry(new THREE.CylinderGeometry(.59, .38, .68, 10, 1)), clay);
    pot.position.y = .36;
    plant.add(pot);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(.62, .6, .1, 10, 1, true), brass);
    rim.position.y = .68;
    plant.add(rim);
    const earth = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .025, 10), soil);
    earth.position.y = .715;
    plant.add(earth);
    const stem = (points: THREE.Vector3[], radius = .035) => {
        const mesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 10, radius, 5, false), stemMaterial);
        plant.add(mesh);
    };
    const stems: [
        number,
        number,
        number,
        number
    ][] = [[.04, 2.65, 0, 1], [-.84, 1.94, .22, .64], [.83, 1.82, -.08, .59]];
    const blooms: THREE.Mesh[] = [];
    stems.forEach(([x, y, z, scale], index) => {
        const flower = new THREE.Group();
        flower.position.set(x, y, z);
        const direction = new THREE.Vector3(index === 1 ? -.55 : index === 2 ? .75 : .15, .55, 1).normalize();
        const attachment = flower.position.clone().addScaledVector(direction, -.61 * scale);
        stem([new THREE.Vector3(0, .7, 0), new THREE.Vector3(x * .25, 1.16, z * .3), new THREE.Vector3(x * .7, y - .65, z), attachment]);
        flower.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
        flower.scale.setScalar(scale);
        const bloom = new THREE.Mesh(petuniaCorolla(), petals);
        flower.add(bloom);
        blooms.push(bloom);
        const throat = new THREE.Mesh(new THREE.CylinderGeometry(.072, .058, .12, 10), material({ color: '#372344' }));
        throat.position.y = -.6;
        flower.add(throat);
        for (let i = 0; i < 3; i++) {
            const stamen = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .34, 4), pollenMaterial);
            stamen.position.set((i - 1) * .045, -.36, .025 * Math.cos(i));
            flower.add(stamen);
            const tip = new THREE.Mesh(new THREE.IcosahedronGeometry(.033, 0), pollenMaterial);
            tip.position.copy(stamen.position);
            tip.position.y += .18;
            flower.add(tip);
        }
        plant.add(flower);
    });
    for (let i = 0; i < 12; i++) {
        const angle = i * 2.4;
        const leaf = new THREE.Mesh(inspectionGeometry(leafGeometry()), leafMaterial);
        const height = .72 + i % 5 * .21;
        leaf.position.set(Math.cos(angle) * .09, height, Math.sin(angle) * .09);
        leaf.rotation.set(.65 + i % 3 * .25, angle, i % 2 ? -.88 : .88);
        leaf.scale.setScalar(.75 + i % 3 * .1);
        plant.add(leaf);
    }
    const haloMaterial = material({ color: '#ebbc63', emissive: '#ffb342', emissiveIntensity: 1.1, metalness: .45, roughness: .4 });
    const halo = new THREE.Mesh(new THREE.TorusGeometry(.78, .017, 4, 50), haloMaterial);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = .03;
    root.add(halo);
    const innerHalo = new THREE.Mesh(new THREE.TorusGeometry(.71, .008, 4, 40), haloMaterial);
    innerHalo.rotation.x = Math.PI / 2;
    innerHalo.position.y = .03;
    root.add(innerHalo);
    return {
        root, plant, halo,
        setColor(color: FlowerColor) {
            blooms.forEach(bloom => { const old = bloom.geometry; bloom.geometry = petuniaCorolla(color); old.dispose(); });
        },
        setWire(wire: boolean) { inspection.setEnabled(wire); },
        dispose() {
            root.traverse(child => {
                if (child instanceof THREE.Mesh)
                    child.geometry.dispose();
            });
            materials.forEach(m => m.dispose());
        },
    };
}
