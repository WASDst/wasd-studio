export type Workspace = 'draw' | 'poly' | 'paint' | 'uv';
export interface Point {
    x: number;
    y: number;
}
export const petalCount = 5;
export function petalPoints(index: number, roundness = 50): Point[] {
    const angle = index * Math.PI * 2 / petalCount - Math.PI / 2;
    const spread = 26 + roundness * .25;
    const along = (radius: number, offset: number) => ({ x: 320 + Math.cos(angle) * radius + Math.cos(angle + Math.PI / 2) * offset, y: 177 + Math.sin(angle) * radius + Math.sin(angle + Math.PI / 2) * offset });
    return [along(16, 0), along(58, -spread), along(112, -spread * .65), along(135, 0), along(112, spread * .65), along(58, spread)];
}
export const pointsString = (points: Point[]) => points.map(point => `${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(' ');
export function shade(hex: string, amount: number): string {
    return '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) + amount)).toString(16).padStart(2, '0')).join('');
}
export function plantSvg(options: {
    roundness?: number;
    depth?: number;
    colors?: string[];
    mode?: string;
    guides?: boolean;
    selected?: number;
    interactive?: boolean;
    label?: string;
} = {}): string {
    const { roundness = 50, depth = 50, colors = Array(5).fill('#b58cff'), mode = 'material', guides = false, selected = -1, interactive = false, label = 'Stylized low-poly flower' } = options;
    const wire = mode === 'wire';
    const silhouette = mode === 'silhouette';
    const fill = (color: string) => silhouette ? '#b58cff' : mode === 'solid' ? '#a8a6a3' : color;
    const petals = Array.from({ length: 5 }, (_, i) => {
        const p = petalPoints(i, roundness);
        const center = { x: p.reduce((n, v) => n + v.x, 0) / 6, y: p.reduce((n, v) => n + v.y, 0) / 6 };
        return `<g class="petal ${selected === i ? 'selected-petal' : ''}" data-petal="${i}">${p.map((a, j) => `<polygon points="${pointsString([a, p[(j + 1) % 6], center])}" fill="${wire ? 'none' : fill(shade(colors[i], [0, 10, 25, 15, -12, -25][j]))}" stroke="${wire ? '#b58cff' : fill(shade(colors[i], [0, 10, 25, 15, -12, -25][j]))}" stroke-width="${wire ? 1.3 : .6}"/>`).join('')}${interactive ? `<path class="petal-hit" data-paint="${i}" d="M${pointsString(p).replaceAll(' ', ' L')} Z" fill="transparent"/>` : ''}${guides ? `<polygon points="${pointsString(p)}" fill="none" stroke="#e7dbff" stroke-dasharray="4 5"/>${p.map(a => `<circle cx="${a.x}" cy="${a.y}" r="3" fill="#ded0f5"/>`).join('')}` : ''}</g>`;
    }).join('');
    const base = 396;
    const top = base - 60 - depth * .72;
    return `<svg class="plant-art" viewBox="0 0 640 480" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><ellipse cx="327" cy="414" rx="135" ry="22" fill="#000" opacity=".18"/><g fill="none" stroke="#47454b" stroke-width=".6" opacity=".7"><path d="M30 387L330 275L610 387M30 414L330 302L610 414M30 440L330 328L610 440M90 452L390 339M175 466L475 354M255 478L555 369M22 368L321 480M100 340L480 480M182 308L610 466"/></g><path d="M317 352L314 180L324 180L329 352Z" fill="${fill('#7eae82')}"/><polygon points="320,296 261,265 243,230 291,246" fill="${fill('#8cbea0')}"/><polygon points="320,296 291,246 300,279" fill="${fill('#68957a')}"/><polygon points="323,260 372,233 391,203 342,215" fill="${fill('#9dcc88')}"/><polygon points="323,260 342,215 337,246" fill="${fill('#6a9c76')}"/><g class="pot" stroke="${wire ? '#b58cff' : 'none'}" fill="${wire ? 'none' : fill('#d69d79')}"><polygon points="261,${top} 375,${top} 365,${base} 280,${base}"/><polygon points="318,${top} 375,${top} 365,${base} 324,${base}" fill="${wire ? 'none' : fill('#a96d59')}"/><polygon points="250,${top - 10} 323,${top - 25} 387,${top - 10} 374,${top + 6} 318,${top + 16} 262,${top + 6}" fill="${wire ? 'none' : fill('#e7b993')}"/><polygon points="262,${top - 9} 322,${top - 20} 373,${top - 9} 320,${top + 2}" fill="${wire ? 'none' : fill('#544946')}"/></g>${petals}<polygon points="304,166 325,155 341,171 335,192 312,198 298,182" fill="${fill('#dfd497')}"/><polygon points="304,166 325,155 321,178 298,182" fill="${fill('#f2e6ad')}"/>${guides ? '<path d="M320 35V420M176 177H464" stroke="#b58cff" stroke-width=".8" stroke-dasharray="3 5" opacity=".4"/>' : ''}</svg>`;
}
export function uvSvg(packed: boolean, colors: string[], selected: number, label: string): string {
    const islands = Array.from({ length: 5 }, (_, i) => {
        const x = packed ? 74 + i % 3 * 100 : 60 + i * 44;
        const y = packed ? 80 + Math.floor(i / 3) * 135 : 55 + i * 51;
        return `<g data-island="${i}" class="uv-island ${i === selected ? 'selected-island' : ''}"><polygon points="${x},${y} ${x + 32},${y - 18} ${x + 61},${y} ${x + 50},${y + 55} ${x + 17},${y + 72} ${x - 8},${y + 38}" fill="${colors[i]}" fill-opacity=".48" stroke="${i === selected ? '#f0e6ff' : '#b58cff'}" stroke-width="${i === selected ? 3 : 1.5}"/><path d="M${x},${y}L${x + 27},${y + 27}L${x + 61},${y}M${x + 27},${y + 27}L${x + 17},${y + 72}M${x - 8},${y + 38}L${x + 50},${y + 55}" stroke="#c9b3ef" fill="none"/></g>`;
    }).join('');
    return `<svg viewBox="0 0 400 340" role="img" aria-label="${label}" class="uv-art" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="uv-grid" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#303039"/><rect width="10" height="10" fill="#3b3b45"/><rect x="10" y="10" width="10" height="10" fill="#3b3b45"/></pattern></defs><rect x="30" y="30" width="340" height="280" rx="3" fill="url(#uv-grid)" stroke="#77717e"/>${islands}</svg>`;
}
