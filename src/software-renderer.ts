import * as THREE from 'three';
/** Painter's algorithm for this small opaque diorama when WebGL2 is unavailable. */
export class SoftwareRenderer {
    private context: CanvasRenderingContext2D;
    private width = 1;
    private height = 1;
    private ratio = 1;
    constructor(private canvas: HTMLCanvasElement) {
        const context = canvas.getContext('2d', { alpha: true });
        if (!context)
            throw new Error('Canvas unavailable');
        this.context = context;
    }
    setPixelRatio(ratio: number) { this.ratio = Math.min(ratio, 1.25); }
    setSize(width: number, height: number) {
        this.width = width;
        this.height = height;
        this.canvas.width = Math.round(width * this.ratio);
        this.canvas.height = Math.round(height * this.ratio);
    }
    render(scene: THREE.Scene, camera: THREE.Camera) {
        const context = this.context;
        context.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
        context.clearRect(0, 0, this.width, this.height);
        if (scene.background instanceof THREE.Color) {
            context.fillStyle = scene.background.getStyle();
            context.fillRect(0, 0, this.width, this.height);
        }
        scene.updateMatrixWorld(true);
        camera.updateMatrixWorld(true);
        const view = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
        const a = new THREE.Vector3();
        const b = new THREE.Vector3();
        const c = new THREE.Vector3();
        const edge = new THREE.Vector3();
        const normal = new THREE.Vector3();
        const center = new THREE.Vector3();
        const direction = new THREE.Vector3();
        const color = new THREE.Color();
        const key = new THREE.Vector3(3, 6, 3).normalize();
        const rim = new THREE.Vector3(-4, 3, -3).normalize();
        const faces: {
            depth: number;
            points: number[];
            color: string;
            inspection: boolean;
        }[] = [];
        scene.traverse(object => {
            if (!(object instanceof THREE.Mesh) || !object.visible)
                return;
            for (let ancestor = object.parent; ancestor; ancestor = ancestor.parent)
                if (!ancestor.visible)
                    return;
            const geometry = object.geometry as THREE.BufferGeometry;
            const material = object.material as THREE.MeshStandardMaterial;
            const positions = geometry.getAttribute('position');
            const colors = geometry.getAttribute('color');
            const indices = geometry.index;
            const count = indices?.count || positions.count;
            for (let i = 0; i < count; i += 3) {
                const ia = indices ? indices.getX(i) : i;
                const ib = indices ? indices.getX(i + 1) : i + 1;
                const ic = indices ? indices.getX(i + 2) : i + 2;
                a.fromBufferAttribute(positions, ia).applyMatrix4(object.matrixWorld);
                b.fromBufferAttribute(positions, ib).applyMatrix4(object.matrixWorld);
                c.fromBufferAttribute(positions, ic).applyMatrix4(object.matrixWorld);
                normal.subVectors(b, a).cross(edge.subVectors(c, a)).normalize();
                center.copy(a).add(b).add(c).multiplyScalar(1 / 3);
                direction.subVectors(camera.position, center);
                const front = normal.dot(direction) > 0;
                if (!front && material.side !== THREE.DoubleSide)
                    continue;
                if (!front)
                    normal.negate();
                const shade = .65 + Math.max(0, normal.dot(key)) * .7 + Math.max(0, normal.dot(rim)) * .15;
                color.copy(material.color);
                if (material.vertexColors && colors)
                    color.setRGB((colors.getX(ia) + colors.getX(ib) + colors.getX(ic)) / 3, (colors.getY(ia) + colors.getY(ib) + colors.getY(ic)) / 3, (colors.getZ(ia) + colors.getZ(ib) + colors.getZ(ic)) / 3);
                color.multiplyScalar(shade);
                color.r = Math.min(.95, color.r);
                color.g = Math.min(.95, color.g);
                color.b = Math.min(.95, color.b);
                const css = color.getStyle();
                a.applyMatrix4(view);
                b.applyMatrix4(view);
                c.applyMatrix4(view);
                if ([a.z, b.z, c.z].some(z => z < -1 || z > 1))
                    continue;
                faces.push({ depth: (a.z + b.z + c.z) / 3, points: [(a.x + 1) * this.width / 2, (1 - a.y) * this.height / 2, (b.x + 1) * this.width / 2, (1 - b.y) * this.height / 2, (c.x + 1) * this.width / 2, (1 - c.y) * this.height / 2], color: css, inspection: material.userData.inspection?.value === 1 });
            }
        });
        faces.sort((a, b) => b.depth - a.depth);
        for (const face of faces) {
            const p = face.points;
            context.beginPath();
            context.moveTo(p[0], p[1]);
            context.lineTo(p[2], p[3]);
            context.lineTo(p[4], p[5]);
            context.closePath();
            context.fillStyle = face.color;
            context.fill();
            if (face.inspection) {
                // Each edge occupies its own triangle: no overlapping duplicate strokes.
                context.save();
                context.clip();
                context.strokeStyle = '#ecd5ad';
                context.lineWidth = 1.4;
                context.stroke();
                context.restore();
            }
            else {
                context.strokeStyle = face.color;
                context.lineWidth = .35;
                context.stroke();
            }
        }
    }
    dispose() { this.context.clearRect(0, 0, this.width, this.height); }
}
