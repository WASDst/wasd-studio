# WASD.Studio — wasd.lat

Website institucional de software, ferramentas criativas e games. Petunia3D é o flagship inicial; PhotoShow e HummSuite têm páginas próprias com maturidade documentada.

## Desenvolvimento

Requer Node.js 24 e npm. Nenhum segredo ou serviço de backend é necessário.

```sh
npm ci --ignore-scripts --include=dev
npm run build
npm run dev
```

Abra `http://localhost:3000`. O servidor de desenvolvimento aceita `--port` e os flags do preview supervisionado. Edite e rode `npm run build` para atualizar a saída. `dist/` é reconstruído do zero; não edite seus arquivos manualmente.

```sh
npm run format
npm run verify
```

`verify` executa formato, lint de sintaxe/segurança, TypeScript strict, testes Node e build. O lint é um verificador pequeno próprio, não ESLint. A formatação TypeScript usa o printer oficial do compilador. O único pacote é TypeScript 5.9.3, usado no desenvolvimento/build; não há dependências de runtime.

## Arquitetura

- `src/projects.ts`: registro de conteúdo, status, evidências, links, releases, tecnologias, imagens e capacidades.
- `src/i18n.ts`: catálogos de interface `en` e `pt-BR`.
- `src/geometry.ts`: geometria SVG compartilhada entre as etapas DRAW/POLY/PAINT/UV.
- `src/presence.ts`: contrato de presença, provider local, caps e política de reduced motion.
- `src/client.ts`: interações progressivas; nenhuma requisição de presença ou identificação.
- `src/styles.css`: tokens WASD, temas, projeto, controles e breakpoints.
- `scripts/build.mjs`: SSG e templates, metadata, sitemap, robots, CSP e configuração Vercel.
- `scripts/serve.mjs`: servidor de desenvolvimento; não faz parte do runtime publicado.
- `tests/`: regras de conteúdo, entidades, geometria, i18n, rotas, segurança e budgets.

Todos os documentos essenciais existem em HTML antes de executar JavaScript. Os módulos JS do navegador são gerados por TypeScript. SVG mantém a demonstração interativa sem WebGL, bibliotecas 3D ou loops contínuos.

## Por que SSG em TypeScript

A experiência inicial tem conteúdo de build e estado local de demonstração. Não necessita SSR por requisição, contas, banco ou Server Actions. SSG entrega SEO, URLs independentes e deploy estático nativo na Vercel com JavaScript pequeno. Next.js permanece uma opção quando surgirem necessidades reais de servidor; não é necessário para esta versão. Veja `docs/ARCHITECTURE.md`.

## Project Registry

Para adicionar um projeto, declare uma entrada em `projects.ts`, com conteúdo nos dois idiomas, links verificados e evidência de maturidade. As páginas, navegação, command palette, sitemap e explorer derivam do registro. Use `experience: 'showcase'` e `pageStyle: 'cinematic'` para games ou projetos com direção artística própria. `images` aceita assets locais, alt traduzido e dimensões explícitas. Categorias futuras já incluem games, research e experiments. Nenhuma seção vazia é publicada.

Status descritivos evitam transformar desenvolvimento, fundação ou release candidate em uma certificação de estabilidade. Apenas PhotoShow tem um download, apontando à release candidate realmente publicada.

## i18n e SEO

As rotas canônicas são `/en/` e `/pt-BR/`, com cada projeto em `/<locale>/projects/<slug>/`. `/` redireciona para `/en/`; `/projects/...` possui redirect para a versão inglesa. A troca de idioma conserva o projeto atual. Title, description, canonical, hreflang, OpenGraph, Twitter e JSON-LD são gerados por página; sitemap inclui ambos os idiomas. Não se inventa imagem de produto ou social card. As imagens atuais são estudos SVG autorais, não screenshots dos aplicativos.

## Efeitos e presença

Full / Reduced / Off são preferências locais. `prefers-reduced-motion` força Reduced quando a preferência é Full. Off continua Off. A preferência de tema é independente.

Os personagens são **simulados localmente**, e isso aparece no site. Caps: 3 em regiões menores que 600 px, 6 entre 600 e 999 px e 8 acima disso. Eles existem apenas na safe zone do Studio Floor. A zona não contém controles ou links; slots espaçados evitam sobreposição. Ações esparsas usam animações CSS finitas. Um comportamento raro troca o sprite pixel por uma pequena representação poligonal. Não é uma contagem de pessoas reais.

IntersectionObserver e visibilitychange suspendem o agendamento; ResizeObserver reaplica o cap. Reduced é estático e Off remove as entidades. Não se coleta IP, nome, email, localização, fingerprint, cookie ou identificador compartilhado. O ID dos sprites só existe em memória.

## Acessibilidade

HTML semântico, skip link, foco visível, dialog nativo com retorno de foco, tablist com setas/Home/End, controles nomeados e alternativas por botão para pintura/UV. Command palette: Ctrl/Cmd+K ou `/` fora de inputs, busca, setas, Enter e Esc. Informação de projeto e links permanecem disponíveis sem JS. Nenhum gesto de arrasto é necessário. Seletores de tema/efeitos têm alvo de toque confortável.

## Performance

Budgets de CI: JS inicial <30 KB gzip, CSS <16 KB gzip, HTML da home <25 KB gzip. Sem fontes remotas, vídeo, WebGL, parallax, blur pesado ou requisições de APIs no carregamento. SVG define suas dimensões; o asset mantém a mesma moldura durante interações.

Dados de campo LCP/CLS/INP só podem ser declarados depois de publicar e medir tráfego real. As medições locais e limites estão em `docs/VALIDATION.md`.

## Vercel e produção

`vercel.json` é gerado no build para incluir os hashes CSP corretos de JSON-LD. Framework: Other; build: `npm run build`; output: `dist`; Node: 24. O arquivo gerado é versionado para permitir inspeção. Não edite headers gerados: altere a fonte no build.

Depois de autenticar a CLI e criar/vincular o projeto correto:

```sh
vercel link --scope raillens-projects
vercel deploy
# Validar o deployment real antes da próxima operação.
vercel promote <preview-url>
```

Conecte o repositório GitHub independente do site: branches/PRs geram Preview, main é a branch de produção. A CI roda os gates. Não reutilize o projeto `petunia3d` da Vercel: ele hospeda documentação VitePress.

Associe `wasd.lat` e `www.wasd.lat` ao projeto novo. O redirect de www é gerado. Use os registros DNS que a Vercel indicar para esse projeto; não presuma valores históricos nem altere uma zona sem acesso. Veja `docs/DEPLOYMENT.md` para checklist de validação.

## Variáveis e observabilidade

`SITE_URL` é opcional no build: o default é `https://wasd.lat`; só aceita origem HTTPS confiável. Não é um segredo. `.env.example` documenta esse valor. Não há variáveis públicas ou tokens necessários à interface.

Analytics não foi ativado em uma conta remota. A primeira versão não coleta telemetria. Antes de habilitar Web Analytics ou Speed Insights, ative o recurso no projeto Vercel e use o caminho de script que o painel indicar, validando endpoint, CSP e ausência de 404 no deployment. Prefira coleta mínima e não adicione eventos com dados pessoais. A ausência de acesso de escrita está registrada em `docs/DEPLOYMENT.md`.

## Estado da entrega

Implementação, build e testes locais realizados. **Preview Vercel, Production, domínio e push ao GitHub ainda não realizados**: a ferramenta de deploy do conector retornou `Tool deploy_to_vercel not found`; não havia CLI autenticada nem operação de criar repositório no conector GitHub disponível. Não existe uma URL pública nova a declarar. O código e a saída compilada devem permanecer preservados até a autorização do caminho de publicação.
