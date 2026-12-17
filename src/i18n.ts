import type { Locale } from './projects.ts';
export const copy = {
    en: {
        announcement: 'WASD.STUDIO — SOFTWARE, CREATIVE TOOLS & GAMES',
        primaryNav: 'Primary navigation', work: 'Work', projects: 'Projects', studio: 'Studio', openSource: 'Open Source', documentation: 'Documentation',
        exploreProjects: 'Explore projects', viewGithub: 'View on GitHub', language: 'Language', skip: 'Skip to content',
        eyebrow: 'INDEPENDENT SOFTWARE & GAME STUDIO',
        hero: 'Serious tools. <br>A playful spirit.',
        intro: 'We build software, creative tools and games with a point of view. Welcome to our little corner of the internet.',
        metaIndependent: 'Independent by design', metaPlatforms: 'Desktop & web', metaOpen: 'Open source',
        featured: 'Featured project', featuredKind: 'Creative tools', featuredCta: 'Explore project',
        projectsSection: 'Projects & software',
        projectIntro: 'Different ideas. <br>Same curious studio.', projectBody: 'Tools for creating. Software for everyday life. Room for whatever comes next.',
        filters: 'Filter projects', categoryAll: 'All', categoryCreative: 'Creative tools', categoryUtility: 'Utilities', categoryMedia: 'Media', categoryGames: 'Games', categoryResearch: 'Research', categoryExperiments: 'Experiments',
        empty: 'No projects in this category yet.', explore: 'Explore', viewAll: 'View all', page: 'Page', of: 'of',
        studioTitle: 'A small studio. <br>A lot to explore.',
        studioBody: 'WASD.Studio is where engineering and play meet. We like tools that get out of the way, ideas worth trying, and software with its own personality.',
        studioNote: 'Creative tools / desktop software / games / experiments', studioOpen: 'Follow the work in the open',
        footer: 'Made with curiosity. Built to be used.',
        command: 'Find a project or command', close: 'Close', noResults: 'No matching commands.', home: 'Home',
        back: 'All projects', source: 'Source', docs: 'Documentation', roadmap: 'Development state', releases: 'Release', changelog: 'Changelog',
        actual: 'About the project', status: 'Project status', capabilities: 'What it works on',
        more: 'More from the studio',
        notFound: 'This room is still empty.', notFoundBody: 'The page you are looking for is not here. The studio is just around the corner.', notFoundHome: 'Back to the studio', errorCode: 'OUT OF BOUNDS'
    },
    'pt-BR': {
        announcement: 'WASD.STUDIO — SOFTWARE, FERRAMENTAS CRIATIVAS & GAMES',
        primaryNav: 'Navegação principal', work: 'Trabalho', projects: 'Projetos', studio: 'Estúdio', openSource: 'Código aberto', documentation: 'Documentação',
        exploreProjects: 'Explorar projetos', viewGithub: 'Ver no GitHub', language: 'Idioma', skip: 'Pular para o conteúdo',
        eyebrow: 'ESTÚDIO INDEPENDENTE DE SOFTWARE & GAMES',
        hero: 'Ferramentas sérias. <br>Espírito curioso.',
        intro: 'Criamos software, ferramentas criativas e jogos com identidade própria. Bem-vindo ao nosso cantinho da internet.',
        metaIndependent: 'Independente por design', metaPlatforms: 'Desktop & web', metaOpen: 'Código aberto',
        featured: 'Projeto em destaque', featuredKind: 'Ferramentas criativas', featuredCta: 'Explorar projeto',
        projectsSection: 'Projetos & software',
        projectIntro: 'Ideias diferentes. <br>O mesmo estúdio curioso.', projectBody: 'Ferramentas para criar. Software para o dia a dia. Espaço para o que vem depois.',
        filters: 'Filtrar projetos', categoryAll: 'Tudo', categoryCreative: 'Ferramentas criativas', categoryUtility: 'Utilitários', categoryMedia: 'Mídia', categoryGames: 'Games', categoryResearch: 'Pesquisa', categoryExperiments: 'Experimentos',
        empty: 'Ainda não há projetos nesta categoria.', explore: 'Explorar', viewAll: 'Ver todos os', page: 'Página', of: 'de',
        studioTitle: 'Um pequeno estúdio. <br>Muito para explorar.',
        studioBody: 'WASD.Studio é onde engenharia e diversão se encontram. Gostamos de ferramentas que deixam você criar, ideias que merecem uma tentativa e software com personalidade.',
        studioNote: 'Ferramentas criativas / software desktop / games / experimentos', studioOpen: 'Acompanhe o trabalho em aberto',
        footer: 'Feito com curiosidade. Criado para usar.',
        command: 'Busque um projeto ou comando', close: 'Fechar', noResults: 'Nenhum comando encontrado.', home: 'Início',
        back: 'Todos os projetos', source: 'Código', docs: 'Documentação', roadmap: 'Estado de desenvolvimento', releases: 'Release', changelog: 'Changelog',
        actual: 'Sobre o projeto', status: 'Estado do projeto', capabilities: 'O que ele trabalha',
        more: 'Mais do estúdio',
        notFound: 'Esta sala ainda está vazia.', notFoundBody: 'A página que você procura não está aqui. O estúdio fica logo ao lado.', notFoundHome: 'Voltar ao estúdio', errorCode: 'FORA DOS LIMITES'
    }
} as const;
export const t = (locale: Locale) => copy[locale];
export const categoryLabel = (locale: Locale) => ({ 'creative-tools': t(locale).categoryCreative, utilities: t(locale).categoryUtility, media: t(locale).categoryMedia, games: t(locale).categoryGames, research: t(locale).categoryResearch, experiments: t(locale).categoryExperiments });
