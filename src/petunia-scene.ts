import * as THREE from 'three';
import { createPetunia } from './petunia-model.ts';
import type { FlowerColor } from './petunia-model.ts';
import { guildText } from './guild-copy.ts';
import type { Locale } from './projects.ts';
import type { Effects } from './presence.ts';
import { SoftwareRenderer } from './software-renderer.ts';
export function mountPetunia(world: HTMLElement, initialEffects: Effects) {
    const stage = world.querySelector<HTMLElement>('[data-flower-stage]')!;
    const canvas = stage?.querySelector<HTMLCanvasElement>('canvas')!;
    if (!stage || !canvas)
        throw new Error('Missing flower stage');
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
        renderer.toneMappingExposure = 1.18;
    }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(31, 1, .1, 30);
    camera.position.set(3.1, 3.8, 7.3);
    camera.lookAt(0, 1.61, 0);
    const petunia = createPetunia();
    scene.add(petunia.root);
    scene.add(new THREE.HemisphereLight('#dad7f6', '#534321', 2.3));
    const key = new THREE.DirectionalLight('#ffe5b1', 3.4);
    key.position.set(3, 6, 3);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#af91ff', 1.7);
    rim.position.set(-4, 3, -3);
    scene.add(rim);
    const glow = new THREE.PointLight('#ffc566', 6, 7, 2);
    glow.position.set(0, .15, 1);
    scene.add(glow);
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
    let frame = 0;
    let previousTime = 0;
    let activeTime = 0;
    let wire = false;
    const canAnimate = () => !disposed && !lost && !document.hidden && visible && effects === 'full' && !userPaused && !wire;
    const render = () => {
        if (!disposed && !lost && !document.hidden && visible)
            renderer.render(scene, camera);
    };
    const updateStatus = () => {
        const still = effects !== 'full' || userPaused || wire;
        status.textContent = still ? copy.still : copy.live;
        pause.setAttribute('aria-pressed', String(userPaused));
        pause.setAttribute('aria-label', userPaused ? copy.play : copy.pause);
        pauseIcon.textContent = userPaused ? '▷' : 'Ⅱ';
        pause.disabled = effects !== 'full' || wire;
        hero.classList.toggle('scene-paused', still);
    };
    function tick(time: number) {
        frame = 0;
        if (!canAnimate())
            return;
        const delta = previousTime ? time - previousTime : 34;
        if (delta >= 1000 / (software ? 15 : 30)) {
            activeTime += Math.min(delta, 100) / 1000;
            previousTime = time;
            angle += (targetAngle - angle) * .13;
            petunia.plant.rotation.y = angle + Math.sin(activeTime * .25) * .055;
            petunia.plant.rotation.z = Math.sin(activeTime * .72) * .018;
            petunia.halo.rotation.z = activeTime * .025;
            world.style.setProperty('--parallax-x', `${pointerX * 5}px`);
            world.style.setProperty('--parallax-y', `${pointerY * 3}px`);
            camera.position.x += (3.1 + pointerX * .16 - camera.position.x) * .08;
            camera.position.y += (3.8 - pointerY * .1 - camera.position.y) * .08;
            camera.lookAt(0, 1.61, 0);
            render();
        }
        frame = requestAnimationFrame(tick);
    }
    function sync() {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
        if (!canAnimate()) {
            world.style.setProperty('--parallax-x', '0px');
            world.style.setProperty('--parallax-y', '0px');
            petunia.plant.rotation.z = 0;
            petunia.plant.rotation.y = targetAngle;
            if (wire) {
                camera.position.set(3.1, 3.8, 7.3);
                camera.lookAt(0, 1.61, 0);
            }
        }
        updateStatus();
        render();
        if (canAnimate())
            frame = requestAnimationFrame(tick);
    }
    function size() {
        const width = world.clientWidth;
        const height = world.clientHeight;
        const scale = Math.max(width / 1600, height / 1000);
        const imageWidth = 1600 * scale;
        const imageHeight = 1000 * scale;
        const mobile = matchMedia('(max-width:900px)').matches;
        const canvasWidth = (mobile ? Math.min(width * .94, 440) : imageWidth * .34) * .7;
        const canvasHeight = (mobile ? 355 : imageHeight * .4) * .7;
        const plinthX = mobile ? width * .57 : (width - imageWidth) / 2 + imageWidth * .57;
        const plinthY = mobile ? height * .495 : (height - imageHeight) / 2 + imageHeight * .495;
        stage.style.width = `${canvasWidth}px`;
        stage.style.height = `${canvasHeight}px`;
        stage.style.left = `${plinthX - canvasWidth / 2}px`;
        stage.style.top = `${plinthY - canvasHeight * .84}px`;
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.5));
        renderer.setSize(Math.round(canvasWidth), Math.round(canvasHeight), false);
        camera.aspect = canvasWidth / canvasHeight;
        camera.updateProjectionMatrix();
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
    const pointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'touch') {
            const bounds = hero.getBoundingClientRect();
            pointerX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
            pointerY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
        }
        if (dragging) {
            targetAngle += (event.clientX - lastX) * .012;
            lastX = event.clientX;
            angle = targetAngle;
            petunia.plant.rotation.y = angle;
            render();
        }
    };
    hero.addEventListener('pointermove', pointerMove);
    const pointerDown = (event: PointerEvent) => {
        if (event.button !== 0 || effects === 'off')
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
                petunia.setColor(button.dataset.flowerColor as FlowerColor);
                controls.filter(b => b.dataset.flowerColor).forEach(b => b.setAttribute('aria-pressed', String(b === button)));
            }
            else {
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
                        petunia.setWire(wire);
                        button.setAttribute('aria-pressed', String(wire));
                        sync();
                        break;
                    case 'reset':
                        targetAngle = -.18;
                        break;
                }
            }
            if (!canAnimate()) {
                angle = targetAngle;
                petunia.plant.rotation.y = angle;
            }
            render();
        };
        button.addEventListener('click', action);
        handlers.push(() => button.removeEventListener('click', action));
    });
    const contextLost = (event: Event) => { event.preventDefault(); lost = true; cancelAnimationFrame(frame); stage.classList.remove('scene-ready'); status.textContent = copy.unavailable; controls.forEach(b => b.disabled = true); };
    const contextRestored = () => { lost = false; size(); stage.classList.add('scene-ready'); controls.forEach(b => b.disabled = false); sync(); };
    canvas.addEventListener('webglcontextlost', contextLost);
    canvas.addEventListener('webglcontextrestored', contextRestored);
    size();
    renderer.render(scene, camera);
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
        hero.removeEventListener('pointermove', pointerMove);
        canvas.removeEventListener('pointerdown', pointerDown);
        canvas.removeEventListener('pointerup', pointerUp);
        canvas.removeEventListener('pointercancel', pointerUp);
        canvas.removeEventListener('webglcontextlost', contextLost);
        canvas.removeEventListener('webglcontextrestored', contextRestored);
        window.removeEventListener('pagehide', pageHide);
        petunia.dispose();
        renderer.dispose();
    }
    const pageHide = (event: PageTransitionEvent) => {
        if (!event.persisted)
            dispose();
    };
    window.addEventListener('pagehide', pageHide);
    return { dispose };
}
