import * as THREE from 'three';
import { createPetunia } from '../src/petunia-model.ts';
import { SoftwareRenderer } from '../src/software-renderer.ts';

// Isolated reconstruction of the discarded all-mesh workshop study.
// This file is deliberately outside the site's production build.
const world = document.querySelector<HTMLElement>('[data-guild-world]')!;
const stage = world.querySelector<HTMLElement>('[data-flower-stage]')!;
const canvas = stage.querySelector<HTMLCanvasElement>('canvas')!;
const hero = world.closest<HTMLElement>('.guild-hero')!;
const status = hero.querySelector<HTMLElement>('[data-scene-status]')!;
const hint = hero.querySelector<HTMLElement>('[data-scene-hint]')!;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#212a29');
const camera = new THREE.PerspectiveCamera(43, 1, .1, 55);
const gl = canvas.getContext('webgl2', { antialias: true, powerPreference: 'low-power' });
const renderer = gl ? new THREE.WebGLRenderer({ canvas, context: gl, antialias: true }) : new SoftwareRenderer(canvas);
if (renderer instanceof THREE.WebGLRenderer) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.27;
}
hero.dataset.renderer = renderer instanceof SoftwareRenderer ? 'canvas3d' : 'webgl2';
const root = new THREE.Group();
scene.add(root);
const material = (color: string, glow = 0) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: glow, roughness: .85, flatShading: true, side: THREE.DoubleSide });
const stone = material('#686c58');
const darkStone = material('#434b42');
const mortar = material('#323b36');
const paleStone = material('#a39a78');
const wood = material('#8d603e');
const woodDark = material('#49382f');
const brass = material('#c29b5f', .15);
const light = material('#f8ce83', .75);
const leaf = material('#668352');
const plum = material('#71617c');
const sky = material('#afc4b9', .15);
const hills = [material('#8b9f94'), material('#647c76'), material('#4f6d64')];
function add(geometry: THREE.BufferGeometry, surface: THREE.Material, parent: THREE.Object3D = root) {
    const mesh = new THREE.Mesh(geometry, surface);
    parent.add(mesh);
    return mesh;
}
function box(x: number, y: number, z: number, w: number, h: number, d: number, surface: THREE.Material, parent: THREE.Object3D = root) {
    const mesh = add(new THREE.BoxGeometry(w, h, d), surface, parent);
    mesh.position.set(x, y, z);
    return mesh;
}
function cyl(x: number, y: number, z: number, t: number, b: number, h: number, surface: THREE.Material, sides = 8, parent: THREE.Object3D = root) {
    const mesh = add(new THREE.CylinderGeometry(t, b, h, sides), surface, parent);
    mesh.position.set(x, y, z);
    return mesh;
}
function polygon(points: [number, number][], z: number, surface: THREE.Material) {
    const shape = new THREE.Shape();
    shape.moveTo(...points[0]);
    points.slice(1).forEach(point => shape.lineTo(...point));
    shape.closePath();
    add(new THREE.ShapeGeometry(shape), surface).position.z = z;
}
// Stone floor, rear and side walls, and exposed timber roof.
box(0, -.2, .1, 13.5, .4, 8, mortar);
for (let row = 0; row < 8; row++) for (let col = 0; col < 13; col++) {
    box(col - 6 + (row % 2 ? .43 : 0), .02, row - 3.45, .92, .05, .92, (row * 3 + col * 5) % 4 ? stone : paleStone);
}
box(0, 2.9, -3.95, 13.6, 6.1, .3, darkStone);
box(-6.5, 2.7, 0, .3, 5.6, 8.1, darkStone);
for (let y = 1.2; y < 5.8; y += 1) for (let i = 0; i < 14; i++) {
    const x = -6.3 + i * .97 + (Math.round(y) % 2 ? .3 : 0);
    if (x > .75 && x < 4.65 && y < 4.8) continue;
    box(x, y, -3.76, .88, .83, .07, i % 5 ? darkStone : stone);
}
for (const x of [-6.1, -2.9, .25, 5.7]) {
    box(x, 3.1, -3.36, .28, 5.7, .7, woodDark);
    box(x, .32, -3.3, .66, .65, .82, stone);
    box(x, 5.82, -.9, .22, .25, 5.5, woodDark);
}
box(0, 5.87, -3.18, 13.4, .32, .6, woodDark);
// The portal is geometry all the way through: masonry, sky, hills and tower.
const arch: [number, number][] = [[.91, .96], [4.42, .96], [4.42, 4.13]];
for (let i = 0; i <= 16; i++) {
    const angle = i * Math.PI / 16;
    arch.push([2.665 + Math.cos(angle) * 1.755, 4.13 + Math.sin(angle) * 1.55]);
}
arch.push([.91, 4.13]);
polygon(arch, -3.68, sky);
polygon([[.91, 1], [1.4, 2.45], [2.2, 1.82], [3.05, 2.98], [4.42, 1.3], [4.42, 1]], -3.59, hills[0]);
polygon([[.91, 1], [1.72, 1.77], [2.12, 1.37], [2.89, 2.28], [3.62, 1.42], [4.42, 1.95], [4.42, 1]], -3.54, hills[1]);
polygon([[.91, .99], [1.58, 1.45], [2.31, 1.13], [2.96, 1.7], [3.68, 1.2], [4.42, 1.57], [4.42, .99]], -3.48, hills[2]);
cyl(3.23, 1.58, -3.42, .28, .37, 1.25, paleStone, 6);
add(new THREE.ConeGeometry(.5, .72, 6), plum).position.set(3.23, 2.55, -3.42);
for (const x of [1.08, 4.25]) {
    box(x, 2.38, -3.31, .55, 3.8, .72, stone);
    box(x, 1.05, -3.27, .76, .28, .82, paleStone);
    box(x, 4.23, -3.27, .8, .25, .85, paleStone);
}
for (let i = 0; i < 11; i++) {
    const angle = Math.PI - i * Math.PI / 10;
    box(2.665 + Math.cos(angle) * 1.62, 4.1 + Math.sin(angle) * 1.56, -3.25, .55, .43, .82, i % 3 ? stone : paleStone).rotation.z = angle - Math.PI / 2;
}
for (let i = 0; i < 5; i++) box(2.665, .18 + i * .13, -2.72 + i * .32, 3.8 + i * .13, .11, .27, i % 2 ? stone : paleStone);
// Left craft shelves, colored books, and banners.
for (const y of [1.3, 2.4, 3.5, 4.6]) box(-4.7, y, -3.05, 2.2, .14, .82, wood);
for (const x of [-5.85, -3.55]) box(x, 2.75, -3.05, .16, 3.8, .8, woodDark);
for (let i = 0; i < 21; i++) {
    const x = -5.57 + (i % 7) * .28;
    const y = 1.42 + Math.floor(i / 7) * 1.1;
    box(x, y + .26, -3, .17, .51 + i % 4 * .065, .3, [plum, leaf, paleStone, material('#b57462')][i % 4]);
}
for (const [x, surface] of [[-2.7, plum], [5.38, leaf]] as const) {
    box(x, 4.48, -3.31, .9, 1.8, .1, surface);
    box(x, 5.43, -3.18, 1.1, .12, .3, brass);
}
// Heavy trestle table, drawers, flower, drawing studies and tokens.
for (const x of [-1.45, 2.1]) for (const z of [.22, 1.77]) box(x, .58, z, .29, 1.13, .32, woodDark);
box(.31, 1.17, 1, 4.4, .33, 2.13, woodDark);
box(.31, 1.41, 1, 4.58, .15, 2.2, wood);
for (let i = 0; i < 6; i++) box(-1.53 + i * .74, 1.49, 1, .012, .015, 2.18, woodDark);
box(.31, .85, 2.1, 3.5, .5, .14, woodDark);
for (const x of [-.65, .4, 1.45]) {
    box(x, .85, 2.19, .72, .36, .03, wood);
    cyl(x, .85, 2.23, .035, .035, .04, brass).rotation.x = Math.PI / 2;
}
cyl(.12, 1.58, .87, .91, .95, .15, woodDark, 12);
cyl(.12, 1.69, .87, .83, .9, .08, brass, 12);
const flower = createPetunia();
flower.root.scale.setScalar(.57);
flower.root.position.set(.12, 1.73, .87);
root.add(flower.root);
const board = box(-1.1, 1.53, .75, .8, .045, .86, paleStone);
board.rotation.y = -.15;
for (let i = 0; i < 4; i++) cyl(-1.44 + i * .09, 1.55, .28, .015, .015, .5, i % 2 ? brass : leaf, 5).rotation.x = Math.PI / 2;
const crystal = add(new THREE.IcosahedronGeometry(.25, 0), material('#8aabaa', .16));
crystal.position.set(1.5, 1.76, .35);
cyl(1.5, 1.56, .35, .33, .35, .08, brass);
// Star-gazing telescope, gramophone and workshop crates.
const scope = new THREE.Group();
scope.position.set(4.55, 2.58, .42);
root.add(scope);
cyl(0, 0, 0, .28, .31, 1.83, woodDark, 12, scope).rotation.z = Math.PI / 2;
for (const x of [-.82, -.48, .56, .82]) cyl(x, 0, 0, .32, .32, .08, brass, 12, scope).rotation.z = Math.PI / 2;
cyl(.94, 0, 0, .24, .24, .045, material('#a0bdb8', .25), 12, scope).rotation.z = Math.PI / 2;
cyl(4.55, 1.92, .42, .12, .17, .72, brass);
for (const x of [-.42, 0, .42]) cyl(4.55 + x, 1.02, .6 + Math.abs(x) * .34, .05, .075, 1.45, wood, 6).rotation.z = x * .54;
box(5.14, 1.11, 2.24, 2.6, .16, 1.04, wood);
for (const x of [4.08, 6.15]) box(x, .54, 2.35, .16, 1.05, .62, woodDark);
cyl(5.54, 1.28, 2.21, .49, .49, .05, woodDark, 16);
cyl(5.54, 1.32, 2.21, .34, .34, .02, mortar, 16);
cyl(5.54, 1.34, 2.21, .05, .05, .03, light);
cyl(4.53, 1.47, 2.1, .04, .04, .62, brass);
add(new THREE.ConeGeometry(.36, .6, 10, 1, true), brass).position.set(4.53, 1.89, 2.1);
for (let i = 0; i < 3; i++) box(3.5 + i * .45, .3 + i * .2, 2.85, .55, .48, .55, i % 2 ? wood : woodDark);
// Apprentice and lanterns, for scale and the warm guild atmosphere.
const apprentice = new THREE.Group();
apprentice.position.set(-2.23, 0, .68);
root.add(apprentice);
cyl(0, .39, 0, .29, .39, .76, woodDark, 6, apprentice);
cyl(0, 1.14, 0, .23, .31, .76, plum, 7, apprentice);
add(new THREE.IcosahedronGeometry(.23, 1), material('#bd9b79'), apprentice).position.y = 1.66;
add(new THREE.ConeGeometry(.36, .44, 7), woodDark, apprentice).position.y = 1.92;
cyl(.37, 1.1, .15, .085, .085, .73, plum, 6, apprentice).rotation.z = -.8;
for (const x of [-3.2, 5.65]) {
    box(x, 3.85, -3.04, .14, .95, .18, woodDark);
    box(x, 3.4, -2.91, .45, .09, .3, brass);
    add(new THREE.OctahedronGeometry(.22, 0), light).position.set(x, 3.55, -2.9);
    add(new THREE.ConeGeometry(.32, .34, 6), brass).position.set(x, 3.96, -2.9);
}
const motes: THREE.Mesh[] = [];
for (let i = 0; i < 18; i++) {
    const mote = add(new THREE.OctahedronGeometry(.018 + i % 3 * .012, 0), light);
    mote.position.set(-2.4 + (i * 3.17) % 8.1, 1.6 + (i * 1.37) % 3.35, -.8 + (i * 2.11) % 3.6);
    motes.push(mote);
}
scene.add(new THREE.HemisphereLight('#d8dfd2', '#3d3b2d', 2.35));
const sun = new THREE.DirectionalLight('#ffe1ac', 3.3);
sun.position.set(3, 8, 6);
scene.add(sun);
const rim = new THREE.DirectionalLight('#9daac2', 1.65);
rim.position.set(-4, 5, -4);
scene.add(rim);
let paused = false;
let wire = false;
let flowerAngle = -.18;
let orbit = 0;
let pointerX = 0;
let mobile = false;
let dragging = false;
let lastX = 0;
let time = 0;
let lastFrame = 0;
function pose() {
    camera.position.set(mobile ? 7.2 : 10.5, mobile ? 5.75 : 8.3, mobile ? 10.2 : 15.6);
    camera.position.x += orbit * (mobile ? 1.45 : 2.35) + pointerX * .18;
    camera.lookAt(mobile ? 1.45 : 0, mobile ? 2.55 : 2.55, -.15);
}
function draw() { renderer.render(scene, camera); }
function resize() {
    const width = world.clientWidth;
    const height = world.clientHeight;
    if (!width || !height) return;
    mobile = matchMedia('(max-width:900px)').matches;
    renderer.setPixelRatio(renderer instanceof SoftwareRenderer ? 1 : Math.min(devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    pose();
    draw();
}
function tick(ms: number) {
    requestAnimationFrame(tick);
    if (paused || wire || document.hidden || ms - lastFrame < (renderer instanceof SoftwareRenderer ? 85 : 32)) return;
    lastFrame = ms;
    time = ms * .001;
    flower.plant.rotation.y = flowerAngle + Math.sin(time * .25) * .055;
    flower.plant.rotation.z = Math.sin(time * .72) * .016;
    flower.halo.rotation.z = time * .025;
    crystal.rotation.y = time * .28;
    scope.rotation.y = Math.sin(time * .45) * .035;
    motes.forEach((mote, i) => { mote.rotation.y = time * .2 + i; });
    pose();
    draw();
}
const buttons = [...hero.querySelectorAll<HTMLButtonElement>('[data-flower-action],[data-flower-color]')];
buttons.forEach(button => {
    button.disabled = false;
    button.addEventListener('click', () => {
        if (button.dataset.flowerColor) {
            flower.setColor(button.dataset.flowerColor as 'violet' | 'rose' | 'ivory');
            buttons.filter(item => item.dataset.flowerColor).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        }
        else switch (button.dataset.flowerAction) {
            case 'left': flowerAngle -= Math.PI / 6; break;
            case 'right': flowerAngle += Math.PI / 6; break;
            case 'pause': paused = !paused; button.setAttribute('aria-pressed', String(paused)); break;
            case 'wire': wire = !wire; flower.setWire(wire); button.setAttribute('aria-pressed', String(wire)); break;
        }
        flower.plant.rotation.y = flowerAngle;
        status.textContent = paused || wire ? 'Protótipo 3D pausado' : 'Oficina inteiramente em malhas 3D';
        draw();
    });
});
canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    dragging = true;
    lastX = event.clientX;
    canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener('pointermove', event => {
    if (!dragging) return;
    const delta = event.clientX - lastX;
    lastX = event.clientX;
    const bounds = canvas.getBoundingClientRect();
    if (event.clientX < bounds.left + bounds.width * .62) flowerAngle += delta * .01;
    else orbit = THREE.MathUtils.clamp(orbit + delta * .002, -.6, .6);
    flower.plant.rotation.y = flowerAngle;
    pose();
    draw();
});
canvas.addEventListener('pointerup', () => { dragging = false; });
canvas.addEventListener('pointercancel', () => { dragging = false; });
world.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const bounds = world.getBoundingClientRect();
    pointerX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
});
stage.querySelectorAll<HTMLButtonElement>('[data-world-action]').forEach(marker => { marker.hidden = true; });
hero.dataset.scene = 'ready';
stage.classList.add('scene-ready');
status.textContent = 'Oficina inteiramente em malhas 3D';
hint.textContent = 'Arraste a cena para explorar; gire e pinte a petúnia';
new ResizeObserver(resize).observe(world);
resize();
requestAnimationFrame(tick);
