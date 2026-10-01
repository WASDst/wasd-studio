export type Effects = 'full' | 'reduced' | 'off';
export type Behavior = 'walk' | 'observe' | 'sit' | 'draw' | 'carry' | 'flower' | 'portal';
export interface Visitor {
    id: number;
    x: number;
    color: string;
    behavior: Behavior;
}
export interface PresenceProvider {
    next(width: number, random?: () => number): Visitor;
}
export const visitorCap = (width: number): number => width < 600 ? 3 : width < 1000 ? 6 : 8;
export const effectiveEffects = (preference: Effects, reducedMotion: boolean): Effects => reducedMotion && preference === 'full' ? 'reduced' : preference;
const colors = ['#b58cff', '#e8ac7e', '#80c6b4', '#cbd879', '#de93ab'];
export class LocalPresence implements PresenceProvider {
    private sequence = 0;
    next(_width: number, random: () => number = Math.random): Visitor {
        const r = Math.min(.9999, Math.max(0, random()));
        const behaviors: Behavior[] = ['observe', 'sit', 'draw', 'carry', 'flower', 'walk'];
        return { id: ++this.sequence, x: 8 + r * 72, color: colors[this.sequence % colors.length], behavior: r > .97 ? 'portal' : behaviors[Math.floor(r * behaviors.length)] };
    }
}
export function boundedVisitors(visitors: Visitor[], width: number): Visitor[] { return visitors.slice(-visitorCap(width)); }
