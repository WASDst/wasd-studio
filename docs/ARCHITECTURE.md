# Decisões de arquitetura

1. **WASD primeiro.** A oficina da guilda apresenta o estúdio; a flor protagonista destaca o Petunia. PhotoShow usa ilustração editorial e HummSuite uma linguagem musical. Games podem usar `showcase` cinematográfico e assets próprios.
2. **Taxonomia universal `/projects/`.** Software, games, libs e pesquisa compartilham descoberta e metadata. Categoria e capabilities determinam apresentação. Evita duplicar registros em `/games/` e `/software/`.
3. **SSG sem backend.** Tipo de experiência atual justifica documentos estáticos e JS progressivo. Vercel suporta a saída diretamente. Next.js acrescentaria runtime/bundle sem uma necessidade presente; migração pode acontecer quando houver recursos de servidor.
4. **Um registro, várias projeções.** Home, explorer, páginas, palette e sitemap consomem o mesmo registro. Nenhuma API do GitHub é chamada do navegador; mudanças de maturidade exigem revisão da evidência e novo build.
5. **Presença honesta e limitada.** O provider local não diz que pessoas reais estão online. Para presença real, uma futura implementação separada deve entregar apenas entidades efêmeras anônimas, TTL curto e quantidade limitada, com rate limit no servidor. O cliente continua impondo seu próprio cap. Não adicionar identificadores persistentes ou transmitir dados da navegação para caracterizar personagens.
6. **UV dentro de PAINT.** As quatro abas são etapas do estudo web. A anotação UV ↳ PAINT preserva a revisão canônica de 30/09/2026, sem fingir que há um workspace UV separado no aplicativo atual.
7. **SVG deliberado.** O asset é uma ilustração transformável. Shape modifica coordenadas reais; Push/Pull modifica o volume do vaso; pintura muda material por pétala; UV usa a mesma lista de cores e índices. Não promete equivalência geométrica ou operações reais do kernel Petunia.

## Design system

Tokens semânticos em `:root`: background, surface, foreground, muted, border, accent, viewport, radius, espaço, motion e largura. Temas claros e escuros preservam layout. Acento WASD âmbar/dourado, Petunia violeta floral, PhotoShow verde paisagem e HummSuite oliva. A fonte variável Manrope é servida localmente, com fallback de sistema e font-display swap. Elementos de ferramenta ficam dentro do produto; cabeçalho e rodapé preservam a identidade WASD.

## Limites atuais

- Não há screenshot atual dos aplicativos anexado. A referência anexada é um conceito da oficina; a arte de apresentação e os estudos SVG não são screenshots de produto.
- Demos não editam/exportam arquivos nem executam o código dos produtos.
- Não há backend compartilhado, conta, loja, pagamento ou infraestrutura de multiplayer.
- Os três conteúdos iniciais foram revisados no GitHub em 01/10/2026; a maturidade futura exige nova consulta.

## Revisão da guilda (outubro de 2026)

A infraestrutura SSG e o registro de projetos permanecem. esbuild gera um entry bundle ESM e chunks de importação dinâmica. `guild-template.mjs` gera o HTML da home; `guild-copy.ts` centraliza EN/PT. A oficina usa um fundo WebP e dois sprites transparentes de artesãos. A flor, os aros da bancada e pequenos detalhes do monitor e da luminária são renderizados em tempo real. O telescópio e o arco não têm controles ou modelos ativados por clique.

Three.js contém a geometria procedural e a câmera. A corola usa dez anéis e cinquenta segmentos com borda modulada em cinco lóbulos; gradientes de vértice distinguem garganta e borda. Materiais, geometria, observers e eventos têm cleanup; trocar cor descarta a geometria anterior. O modelo completo fica abaixo de dez mil triângulos e cinquenta meshes.

Quando WebGL2 não existe, `SoftwareRenderer` projeta a mesma geometria com Canvas 2D, ordena triângulos por profundidade e aplica iluminação facetada simples. Essa alternativa foi testada no navegador remoto, que não disponibiliza GPU. Ela é específica deste pequeno diorama opaco; não é um renderer genérico para cenas transparentes ou intersectantes complexas. Falha também de Canvas ou carregamento mantém a oficina ilustrada e desabilita controles indisponíveis.

Full limita o renderer WebGL a 30 FPS (Canvas a 12), DPR a 1,5 no desktop e 1,25 nas larguras menores. Reduced não possui loop, partículas ou parallax. Off inicial não importa o módulo 3D; a oficina ilustrada permanece, e o canvas fica oculto. Interações explícitas renderizam uma única pose. `visibilitychange` e IntersectionObserver suspendem o loop. Fundo, personagens e câmera usam a mesma escala de enquadramento. Parallax só opera em desktop com ponteiro fino e hover; os artesãos deslocam-se até oito pixels a mais que o fundo. A pausa e a inspeção da malha congelam o movimento e as partículas.

Manrope é copiada com sua licença OFL para `public/fonts`. A interface permanece independente de CDN, analytics ou API externa. CSP mantém script self e hashes dos JSON-LD, sem unsafe-eval.
