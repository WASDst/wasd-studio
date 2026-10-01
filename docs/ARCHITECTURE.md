# Decisões de arquitetura

1. **WASD primeiro.** Shell neutro com identidade independente; viewport floral é específico do Petunia. PhotoShow usa ilustração editorial e HummSuite uma linguagem musical. Games podem usar `showcase` cinematográfico e assets próprios.
2. **Taxonomia universal `/projects/`.** Software, games, libs e pesquisa compartilham descoberta e metadata. Categoria e capabilities determinam apresentação. Evita duplicar registros em `/games/` e `/software/`.
3. **SSG sem backend.** Tipo de experiência atual justifica documentos estáticos e JS progressivo. Vercel suporta a saída diretamente. Next.js acrescentaria runtime/bundle sem uma necessidade presente; migração pode acontecer quando houver recursos de servidor.
4. **Um registro, várias projeções.** Home, explorer, páginas, palette e sitemap consomem o mesmo registro. Nenhuma API do GitHub é chamada do navegador; mudanças de maturidade exigem revisão da evidência e novo build.
5. **Presença honesta e limitada.** O provider local não diz que pessoas reais estão online. Para presença real, uma futura implementação separada deve entregar apenas entidades efêmeras anônimas, TTL curto e quantidade limitada, com rate limit no servidor. O cliente continua impondo seu próprio cap. Não adicionar identificadores persistentes ou transmitir dados da navegação para caracterizar personagens.
6. **UV dentro de PAINT.** As quatro abas são etapas do estudo web. A anotação UV ↳ PAINT preserva a revisão canônica de 30/09/2026, sem fingir que há um workspace UV separado no aplicativo atual.
7. **SVG deliberado.** O asset é uma ilustração transformável. Shape modifica coordenadas reais; Push/Pull modifica o volume do vaso; pintura muda material por pétala; UV usa a mesma lista de cores e índices. Não promete equivalência geométrica ou operações reais do kernel Petunia.

## Design system

Tokens semânticos em `:root`: background, surface, foreground, muted, border, accent, viewport, radius, espaço, motion e largura. Temas claros e escuros preservam layout. Acento WASD amarelo-verde, Petunia violeta floral `#B58CFF`, PhotoShow pêssego, HummSuite verde-água. Tipografia usa fontes do sistema para estabilidade no primeiro paint. Elementos de ferramenta ficam dentro do produto; cabeçalho e rodapé preservam a identidade WASD.

## Limites atuais

- Não há screenshot atual de viewport anexado; os assets usados são estudos vetoriais autorais.
- Demos não editam/exportam arquivos nem executam o código dos produtos.
- Não há backend compartilhado, conta, loja, pagamento ou infraestrutura de multiplayer.
- Os três conteúdos iniciais foram revisados no GitHub em 01/10/2026; a maturidade futura exige nova consulta.
