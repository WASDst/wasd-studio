import * as THREE from 'three';
import type { FlowerColor } from './petunia-model.ts';
import { createWorkshop } from './workshop-model.ts';
import { guildText } from './guild-copy.ts';
import type { Locale } from './projects.ts';
import type { Effects } from './presence.ts';
import { SoftwareRenderer } from './software-renderer.ts';
export function mountPetunia(world: HTMLElement, initialEffects: Effects) {
    const stage = world.querySelector<HTMLElement>('[data-flower-stage]')!;
    const canvas = stage.querySelector<HTMLCanvasElement>('canvas')!;
    const hero = world.closest<HTMLElement>('.guild-hero')!;
    const copy = guildText(document.body.dataset.locale as Locale || 'en');
    const status = hero.querySelector<HTMLElement>('[data-scene-status]')!;
    const hint = hero.querySelector<HTMLElement>('[data-scene-hint]');
    if (hint)
        hint.textContent = copy.sceneHint;
    const controls = [...hero.querySelectorAll<HTMLButtonElement>('[data-flower-color], [data-flower-action]')];
    const pause = hero.querySelector<HTMLButtonElement>('[data-flower-action="pause"]')!;
    const pauseIcon = pause.querySelector<HTMLElement>('[data-pause-icon]')!;
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
    const renderer = context ? new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true }) : new SoftwareRenderer(canvas);
    const software = renderer instanceof SoftwareRenderer;
    hero.dataset.renderer = software ? 'canvas3d' : 'webgl2';
    if (renderer instanceof THREE.WebGLRenderer) {
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.27;
    }
    const scene = new THREE.Scene();
    scene.background = null;
    const camera = new THREE.OrthographicCamera(-800, 800, 500, -500, .1, 3000);
    const workshop = createWorkshop();
    scene.add(workshop.root);
    scene.add(new THREE.HemisphereLight('#d8dfd2', '#3d3b2d', 2.35));
    const key = new THREE.DirectionalLight('#ffe1ac', 3.3);
    key.position.set(300, 800, 600);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#9daac2', 1.65);
    rim.position.set(-400, 500, -400);
    scene.add(rim);
    const lantern = new THREE.PointLight('#ffd18a', 5, 700, 2);
    lantern.position.set(1105, 865, 80);
    scene.add(lantern);
    let effects = initialEffects;
    let userPaused = false;
    let visible = true;
    let lost = false;
    let disposed = false;
    let angle = -.18;
    let targetAngle = -.18;
    let pointerX = 0;
    let pointerY = 0;
    let dragging = false;
    let lastX = 0;
    let imageX = 0;
    let imageY = 0;
    let artScale = 1;
    let frame = 0;
    let previousTime = 0;
    let activeTime = 0;
    let wire = false;
    let mobile = false;
    let base = new THREE.Vector3();
    let look = new THREE.Vector3();
    const target = new THREE.Vector3();
    const desired = new THREE.Vector3();
    const canAnimate = () => !disposed && !lost && !document.hidden && visible && effects === 'full' && !userPaused && !wire;
    function cameraPose(instant = false) {
        const enabled = effects === 'full' && !mobile && matchMedia('(hover:hover) and (pointer:fine)').matches;
        if (!enabled) {
            imageX = 0;
            imageY = 0;
        }
        else if (!userPaused && !wire) {
            imageX += (pointerX - imageX) * (instant ? 1 : .08);
            imageY += (pointerY - imageY) * (instant ? 1 : .08);
        }
        world.style.setProperty('--parallax-x', `${-imageX * 12}px`);
        world.style.setProperty('--parallax-y', `${-imageY * 8}px`);
        world.style.setProperty('--artisan-left-x', `${-imageX * 16}px`);
        world.style.setProperty('--artisan-left-y', `${-imageY * 10}px`);
        world.style.setProperty('--artisan-right-x', `${-imageX * 20}px`);
        world.style.setProperty('--artisan-right-y', `${-imageY * 12}px`);
        desired.copy(base);
        target.copy(look);
        const shiftX = imageX * 14 / artScale;
        const shiftY = -imageY * 9 / artScale;
        desired.x += shiftX;
        target.x += shiftX;
        desired.y += shiftY;
        target.y += shiftY;
        camera.position.copy(desired);
        camera.lookAt(target);
    }
    function render() {
        if (disposed || lost || document.hidden || !visible)
            return;
        renderer.render(scene, camera);
    }
    function updateStatus() {
        const still = effects !== 'full' || userPaused || wire;
        status.textContent = effects === 'off' ? copy.unavailable : still ? copy.still : copy.live;
        if (hint)
            hint.textContent = effects === 'off' ? copy.staticHint : copy.sceneHint;
        controls.forEach(button => { button.disabled = effects === 'off'; });
        pause.setAttribute('aria-pressed', String(userPaused));
        pause.setAttribute('aria-label', userPaused ? copy.play : copy.pause);
        pause.title = userPaused ? copy.play : copy.pause;
        pauseIcon.innerHTML = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${userPaused ? '<path d="m8 4 12 8-12 8Z"/>' : '<path d="M8 5v14M16 5v14"/>'}</svg>`;
        pause.disabled = effects !== 'full' || wire;
        hero.classList.toggle('scene-paused', still);
    }
    function tick(time: number) {
        frame = 0;
        if (!canAnimate())
            return;
        const delta = previousTime ? time - previousTime : 34;
        if (delta >= 1000 / (software ? 12 : 30)) {
            activeTime += Math.min(delta, 100) / 1000;
            previousTime = time;
            angle += (targetAngle - angle) * .13;
            workshop.petunia.plant.rotation.y = angle + Math.sin(activeTime * .25) * .04;
            workshop.petunia.plant.rotation.z = Math.sin(activeTime * .72) * .016;
            workshop.petunia.halo.rotation.z = activeTime * .025;
            workshop.animate(activeTime);
            cameraPose();
            render();
        }
        frame = requestAnimationFrame(tick);
    }
    function sync() {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
        if (!canAnimate()) {
            workshop.petunia.plant.rotation.z = 0;
            workshop.petunia.plant.rotation.y = targetAngle;
            cameraPose(true);
        }
        updateStatus();
        render();
        if (canAnimate())
            frame = requestAnimationFrame(tick);
    }
    function size() {
        const width = world.clientWidth;
        const height = world.clientHeight;
        if (!width || !height)
            return;
        mobile = matchMedia('(max-width:900px)').matches;
        const scale = Math.max(width / 1600, height / 1000);
        artScale = scale * 1.035;
        const imageWidth = 1600 * scale;
        const centerX = (width / 2 - (width - imageWidth) * (width <= 380 ? .75 : mobile ? .8 : .5)) / scale;
        base = new THREE.Vector3(centerX, 500, 1300);
        look = new THREE.Vector3(centerX, 500, 0);
        renderer.setPixelRatio(software ? 1 : Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.5));
        renderer.setSize(width, height, false);
        camera.left = -width / (2 * artScale);
        camera.right = width / (2 * artScale);
        camera.top = height / (2 * artScale);
        camera.bottom = -height / (2 * artScale);
        camera.updateProjectionMatrix();
        cameraPose(true);
        render();
    }
    const resize = new ResizeObserver(size);
    resize.observe(world);
    const intersection = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }, { threshold: .03 });
    intersection.observe(world);
    const visibility = () => sync();
    document.addEventListener('visibilitychange', visibility);
    const onEffects = (event: Event) => { effects = (event as CustomEvent<Effects>).detail; sync(); };
    document.addEventListener('wasd:effects', onEffects);
    const flowerPoint = new THREE.Vector3();
    const overFlower = (event: PointerEvent) => {
        const bounds = canvas.getBoundingClientRect();
        flowerPoint.copy(workshop.anchors.flower).project(camera);
        const flowerX = bounds.left + (flowerPoint.x + 1) * bounds.width / 2;
        const flowerY = bounds.top + (1 - flowerPoint.y) * bounds.height / 2;
        return Math.hypot(event.clientX - flowerX, event.clientY - flowerY) < (mobile ? 105 : 125);
    };
    const pointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'touch') {
            const bounds = world.getBoundingClientRect();
            pointerX = THREE.MathUtils.clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1);
            pointerY = THREE.MathUtils.clamp((event.clientY - bounds.top) / bounds.height * 2 - 1, -1, 1);
            canvas.classList.toggle('can-rotate', effects !== 'off' && overFlower(event));
        }
        if (dragging) {
            const dx = event.clientX - lastX;
            lastX = event.clientX;
            targetAngle += dx * .012;
            angle = targetAngle;
            workshop.petunia.plant.rotation.y = angle;
            cameraPose(true);
            render();
        }
    };
    world.addEventListener('pointermove', pointerMove);
    const pointerLeave = () => { pointerX = 0; pointerY = 0; canvas.classList.remove('can-rotate'); };
    world.addEventListener('pointerleave', pointerLeave);
    const pointerDown = (event: PointerEvent) => {
        if (event.button !== 0 || effects === 'off')
            return;
        if (!overFlower(event))
            return;
        dragging = true;
        lastX = event.clientX;
        canvas.setPointerCapture(event.pointerId);
        canvas.classList.add('is-dragging');
    };
    const pointerUp = () => { dragging = false; canvas.classList.remove('is-dragging'); };
    canvas.addEventListener('pointerdown', pointerDown);
    canvas.addEventListener('pointerup', pointerUp);
    canvas.addEventListener('pointercancel', pointerUp);
    const handlers: (() => void)[] = [];
    controls.forEach(button => {
        button.disabled = false;
        const action = () => {
            if (button.dataset.flowerColor) {
                workshop.petunia.setColor(button.dataset.flowerColor as FlowerColor);
                controls.filter(item => item.dataset.flowerColor).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
            }
            else
                switch (button.dataset.flowerAction) {
                    case 'left':
                        targetAngle -= Math.PI / 6;
                        break;
                    case 'right':
                        targetAngle += Math.PI / 6;
                        break;
                    case 'pause':
                        userPaused = !userPaused;
                        sync();
                        break;
                    case 'wire':
                        wire = !wire;
                        workshop.petunia.setWire(wire);
                        button.setAttribute('aria-pressed', String(wire));
                        sync();
                        break;
                    case 'reset':
                        targetAngle = -.18;
                        break;
                }
            if (!canAnimate()) {
                angle = targetAngle;
                workshop.petunia.plant.rotation.y = angle;
            }
            render();
        };
        button.addEventListener('click', action);
        handlers.push(() => button.removeEventListener('click', action));
    });
    const contextLost = (event: Event) => {
        event.preventDefault();
        lost = true;
        cancelAnimationFrame(frame);
        stage.classList.remove('scene-ready');
        hero.dataset.scene = 'fallback';
        status.textContent = copy.unavailable;
        controls.forEach(button => { button.disabled = true; });
    };
    const contextRestored = () => {
        lost = false;
        size();
        stage.classList.add('scene-ready');
        hero.dataset.scene = 'ready';
        controls.forEach(button => { button.disabled = false; });
        sync();
    };
    canvas.addEventListener('webglcontextlost', contextLost);
    canvas.addEventListener('webglcontextrestored', contextRestored);
    size();
    stage.classList.add('scene-ready');
    hero.dataset.scene = 'ready';
    sync();
    function dispose() {
        if (disposed)
            return;
        disposed = true;
        cancelAnimationFrame(frame);
        resize.disconnect();
        intersection.disconnect();
        handlers.forEach(remove => remove());
        document.removeEventListener('visibilitychange', visibility);
        document.removeEventListener('wasd:effects', onEffects);
        world.removeEventListener('pointermove', pointerMove);
        world.removeEventListener('pointerleave', pointerLeave);
        canvas.removeEventListener('pointerdown', pointerDown);
        canvas.removeEventListener('pointerup', pointerUp);
        canvas.removeEventListener('pointercancel', pointerUp);
        canvas.removeEventListener('webglcontextlost', contextLost);
        canvas.removeEventListener('webglcontextrestored', contextRestored);
        window.removeEventListener('pagehide', pageHide);
        workshop.dispose();
        renderer.dispose();
    }
    const pageHide = (event: PageTransitionEvent) => {
        if (!event.persisted)
            dispose();
    };
    window.addEventListener('pagehide', pageHide);
    return { dispose };
}
