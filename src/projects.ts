export type Locale = 'en' | 'pt-BR';
export type Localized = Record<Locale, string>;
export type Category = 'creative-tools' | 'utilities' | 'media' | 'games' | 'research' | 'experiments';
export interface Project {
    id: string;
    slug: string;
    name: string;
    category: Category;
    accent: string;
    stage: Localized;
    tagline: Localized;
    description: Localized;
    note: Localized;
    technologies: string[];
    capabilities: {
        experience: 'shape-to-asset' | 'photo-viewer' | 'media-suite' | 'showcase';
        download: boolean;
    };
    pageStyle?: 'editorial' | 'cinematic';
    images?: {
        src: string;
        alt: Localized;
        width: number;
        height: number;
    }[];
    links: {
        source: string;
        docs: string;
        roadmap?: string;
        releases?: string;
        changelog: string;
    };
    release?: {
        version: string;
        prerelease: boolean;
        url: string;
    };
    features: {
        title: Localized;
        body: Localized;
    }[];
    evidence: {
        path: string;
        reviewed: string;
    }[];
}
const l = (en: string, pt: string): Localized => ({ en, 'pt-BR': pt });
const repo = (slug: string) => `https://github.com/wasd-lat/${slug}`;
export const projects: Project[] = [
    {
        id: 'petunia3d', slug: 'petunia3d', name: 'Petunia3D', category: 'creative-tools', accent: '#b58cff',
        stage: l('In development', 'Em desenvolvimento'),
        tagline: l('Start with a shape. Make it yours.', 'Comece pela forma. Crie do seu jeito.'),
        description: l('A shape-first 3D creation tool. Draw silhouettes, build geometry and work on color and surface in a connected workflow.', 'Uma ferramenta de criação 3D shape-first. Desenhe silhuetas, construa geometria e trabalhe cor e superfície em um fluxo conectado.'),
        note: l('The Slint interface is under conformance review. This web study illustrates the workflow; it is not the desktop app. UV preparation belongs to PAINT in the latest baseline.', 'A interface Slint está em revisão de conformidade. Este estudo web ilustra o fluxo; não é o aplicativo desktop. Na baseline mais recente, a preparação UV pertence ao PAINT.'),
        technologies: ['Rust', 'Slint', 'WGPU'],
        capabilities: { experience: 'shape-to-asset', download: false },
        links: { source: repo('petunia3d'), docs: `${repo('petunia3d')}/tree/main/docs/bible`, changelog: `${repo('petunia3d')}/blob/main/CHANGELOG.md`, roadmap: `${repo('petunia3d')}/blob/main/PROJECT_STATE.md` },
        features: [
            { title: l('Form before topology', 'Forma antes da topologia'), body: l('DRAW works with profiles, curves and regions. Build the silhouette before editing individual mesh components.', 'DRAW trabalha com perfis, curvas e regiões. Construa a silhueta antes de editar os componentes da malha.') },
            { title: l('Geometry with intent', 'Geometria com intenção'), body: l('POLY brings component editing, Poly Pen, extrusion and bevel. A shared command system keeps operations coherent.', 'POLY reúne edição de componentes, Poly Pen, extrusão e bevel. Um sistema compartilhado de comandos organiza as operações.') },
            { title: l('Color meets surface', 'Cor encontra superfície'), body: l('PAINT connects 3D painting and a 2D canvas. Prepare UV islands and work with brushes, selections and layers.', 'PAINT conecta pintura 3D e canvas 2D. Prepare ilhas UV e trabalhe com pincéis, seleções e camadas.') }
        ],
        evidence: [{ path: 'PROJECT_STATE.md', reviewed: '2026-10-01' }, { path: 'docs/architecture/adr/007-workspaces-draw-poly-e-gramatica-unica.md', reviewed: '2026-10-01' }, { path: 'docs/bible/foundations/36-ui-baseline-temas-plugin-panels.md', reviewed: '2026-10-01' }]
    },
    {
        id: 'photoshow', slug: 'photoshow', name: 'PhotoShow', category: 'utilities', accent: '#ffb86c',
        stage: l('Release candidate · 0.1.0-rc1', 'Release candidate · 0.1.0-rc1'),
        tagline: l('Your photos. A little less friction.', 'Suas fotos. Um pouco menos de atrito.'),
        description: l('A native photo viewer with light editing. Open a folder, explore your images, crop and rotate. Local files, no cloud or database.', 'Um visualizador nativo de fotos com edição leve. Abra uma pasta, explore suas imagens, recorte e gire. Arquivos locais, sem nuvem ou banco de dados.'),
        note: l('Reliability and performance hardening is underway. Real-hardware memory and frame-time evidence and release installation smoke tests remain open.', 'O projeto passa por reforço de confiabilidade e performance. Evidências de memória e frame-time em hardware real e testes de instalação da release seguem pendentes.'),
        technologies: ['Rust', 'egui', 'eframe'],
        capabilities: { experience: 'photo-viewer', download: true },
        links: { source: repo('photoshow'), docs: `${repo('photoshow')}/blob/main/README.md`, roadmap: `${repo('photoshow')}/blob/main/ROADMAP.md`, releases: `${repo('photoshow')}/releases/tag/v0.1.0-rc1`, changelog: `${repo('photoshow')}/blob/main/CHANGELOG.md` },
        release: { version: '0.1.0-rc1', prerelease: true, url: `${repo('photoshow')}/releases/tag/v0.1.0-rc1` },
        features: [
            { title: l('Open a folder', 'Abra uma pasta'), body: l('Browse a folder tree, favorites and a thumbnail gallery. JPG, PNG, WebP, TIFF, BMP and GIF are documented formats.', 'Navegue por pastas, favoritas e uma galeria de miniaturas. JPG, PNG, WebP, TIFF, BMP e GIF são formatos documentados.') },
            { title: l('Small edits, close at hand', 'Pequenas edições, sempre à mão'), body: l('Crop, rotate, undo and redo, with preview before saving. Zoom and pan keep the image in focus.', 'Recorte, gire, desfaça e refaça, com preview antes de salvar. Zoom e pan mantêm o foco na imagem.') },
            { title: l('Built for the desktop', 'Feito para o desktop'), body: l('The published release candidate includes Linux and Windows packages. Review installation instructions and limitations on GitHub.', 'A release candidate publicada inclui pacotes Linux e Windows. Consulte instruções de instalação e limitações no GitHub.') }
        ], evidence: [{ path: 'README.md', reviewed: '2026-10-01' }, { path: 'PROJECT_STATE.md', reviewed: '2026-10-01' }, { path: 'releases/tag/v0.1.0-rc1', reviewed: '2026-10-01' }]
    },
    {
        id: 'hummsuite', slug: 'hummsuite', name: 'HummSuite', category: 'media', accent: '#86c8bb',
        stage: l('Foundation · 0.1.0', 'Fundação · 0.1.0'),
        tagline: l('Media, on your terms.', 'Mídia, nos seus termos.'),
        description: l('A desktop media workspace: HummTube, HummIPTV and HummMusic. Independent applications that share libraries, with separate storage and application boundaries.', 'Um ecossistema de mídia desktop: HummTube, HummIPTV e HummMusic. Aplicativos independentes que compartilham bibliotecas, com armazenamento e fronteiras separados.'),
        note: l('PROJECT_STATE records the foundation phase. The README describes the wider product vision; it does not certify a stable commercial release.', 'PROJECT_STATE registra a fase de fundação. O README descreve a visão mais ampla do produto; isso não certifica uma release comercial estável.'),
        technologies: ['Go', 'Wails v3', 'Svelte', 'SQLite'],
        capabilities: { experience: 'media-suite', download: false },
        links: { source: repo('hummsuite'), docs: `${repo('hummsuite')}/blob/main/ATLAS.md`, roadmap: `${repo('hummsuite')}/blob/main/PROJECT_STATE.md`, changelog: `${repo('hummsuite')}/blob/main/CHANGELOG.md` },
        features: [
            { title: l('HummTube', 'HummTube'), body: l('The YouTube desktop client at the heart of the repository, with a Go core and a Svelte interface.', 'O cliente YouTube desktop no centro do repositório, com núcleo Go e interface Svelte.') },
            { title: l('HummIPTV', 'HummIPTV'), body: l('A separate IPTV executable. Shares libraries with the suite, not databases, keyrings or RPC surfaces.', 'Um executável IPTV separado. Compartilha bibliotecas com a suíte, não bancos de dados, keyrings ou superfícies RPC.') },
            { title: l('HummMusic', 'HummMusic'), body: l('An independent music application in the same workspace, prepared for future extraction into its own repository.', 'Um aplicativo de música independente no mesmo workspace, preparado para futura extração para seu próprio repositório.') }
        ], evidence: [{ path: 'README.md', reviewed: '2026-10-01' }, { path: 'PROJECT_STATE.md', reviewed: '2026-10-01' }]
    }
];
export const locales: Locale[] = ['en', 'pt-BR'];
export const projectBySlug = (slug: string) => projects.find(project => project.slug === slug);
export const projectPath = (locale: Locale, slug: string) => `/${locale}/projects/${slug}/`;
