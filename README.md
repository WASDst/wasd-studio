# WASD.Studio — wasd.lat

Website institucional de software, ferramentas criativas e games. Petunia3D e HummSuite têm páginas próprias com maturidade documentada.

Esta é a terceira versão do site: um layout editorial claro, focado em conteúdo. A versão anterior (oficina da guilda com flor 3D) está arquivada em `archive/guild-v2`; consulte `docs/ARCHIVE.md`.

## Desenvolvimento

Requer Node.js 24 e npm. Nenhum segredo ou serviço de backend é necessário.

```sh
npm ci --ignore-scripts --include=dev
npm run build
npm run dev
```

Abra `http://localhost:3000`. O servidor de desenvolvimento aceita `--port`. Edite e rode `npm run build` para atualizar a saída. `dist/` é reconstruído do zero; não edite seus arquivos manualmente.

```sh
npm run format
npm run verify
```

`verify` executa formato, lint de sintaxe/segurança, TypeScript strict, testes Node e build. O lint é um verificador pequeno próprio, não ESLint. A formatação TypeScript usa o printer oficial do compilador. TypeScript e esbuild cuidam do build, e Manrope é servida localmente. Não há runtime de servidor.

## Arquitetura

- `src/projects.ts`: registro de conteúdo, status, evidências, links, releases, tecnologias e capacidades.
- `src/i18n.ts`: catálogos de interface `en` e `pt-BR`.
- `src/client.ts`: command palette e filtros progressivos do catálogo.
- `src/styles.css`: sistema editorial claro (papel, tinta, hairlines, acentos por projeto).
- `scripts/templates.mjs`: header, hero, cards, páginas de projeto, rodapé e palette.
- `scripts/build.mjs`: SSG, metadata, sitemap, robots, CSP e configuração Vercel.
- `scripts/serve.mjs`: servidor de desenvolvimento; não faz parte do runtime publicado.
- `tests/`: regras de conteúdo, i18n, rotas, acessibilidade mínima, segurança e budgets.

Todos os documentos essenciais existem em HTML antes de executar JavaScript. O JavaScript do navegador é um único bundle pequeno: sem 3D, sem telemetria e sem requisições de presença. Os cards são tipográficos (nome, categoria, estágio, descrição e links), sem imagens nesta revisão.

## Por que SSG em TypeScript

O site tem conteúdo de build e nenhuma necessidade de SSR por requisição, contas, banco ou Server Actions. SSG entrega SEO, URLs independentes e deploy estático nativo na Vercel com JavaScript pequeno. Next.js permanece uma opção quando surgirem necessidades reais de servidor. Veja `docs/ARCHITECTURE.md`.

## Project Registry

Para adicionar um projeto, declare uma entrada em `projects.ts`, com conteúdo nos dois idiomas, links verificados e evidência de maturidade. As páginas, navegação, command palette, filtros, sitemap e cards derivam do registro. Nenhuma seção vazia é publicada.

Status descritivos evitam transformar desenvolvimento ou fundação em uma certificação de estabilidade. Nenhum download de produto é oferecido nesta revisão.

## i18n e SEO

As rotas canônicas são `/en/` e `/pt-BR/`, com cada projeto em `/<locale>/projects/<slug>/`. `/` redireciona para `/en/`; `/projects/...` possui redirect para a versão inglesa. A troca de idioma conserva a página atual. Title, description, canonical, hreflang, OpenGraph, Twitter e JSON-LD são gerados por página; o sitemap inclui ambos os idiomas. Não se inventa imagem de produto ou social card.

## Acessibilidade

HTML semântico, skip link, um único `h1` por página, foco visível, dialog nativo com retorno de foco, navegação da palette por setas/Enter/Esc, filtros com `aria-pressed`, controles nomeados e informação de projeto disponível sem JavaScript. Nenhum gesto de arrasto é necessário.

## Performance

Budgets de CI: JS inicial < 20 KB gzip, CSS < 20 KB gzip e HTML da home < 30 KB gzip. Fonte local, imagens WebP, sem vídeo, sem 3D e sem bibliotecas de UI. Dados de campo LCP/CLS/INP só podem ser declarados depois de publicar e medir tráfego real.

## Vercel e produção

`vercel.json` é gerado no build para incluir os hashes CSP corretos de JSON-LD. Framework: Other; build: `npm run build`; output: `dist`; Node: 24. O arquivo gerado é versionado para permitir inspeção. Não edite headers gerados: altere a fonte no build.

Depois de autenticar a CLI e criar/vincular o projeto correto:

```sh
vercel link --scope raillens-projects
vercel deploy
vercel promote <preview-url>
```

Projeto oficial: `wasd-studio` na equipe `raillens-projects`. Conecte `raillen/wasd-studio` ao projeto: branches/PRs geram Preview, main é a branch de produção. A CI roda os gates. Não reutilize o projeto `petunia3d` da Vercel: ele hospeda documentação VitePress.

`SITE_URL` é opcional no build: o default é `https://wasd.lat`; só aceita origem HTTPS confiável. Não é um segredo. `.env.example` documenta esse valor. Não há variáveis públicas ou tokens necessários à interface, e a primeira versão não coleta telemetria.

## Estado da entrega

O site anterior foi arquivado na tag `archive/guild-v2`. Esta revisão editorial é validada localmente por `npm run verify`; publicação remota só pode ser declarada depois de um deployment novo confirmado. Veja `docs/DEPLOYMENT.md` e `docs/VALIDATION.md`.
