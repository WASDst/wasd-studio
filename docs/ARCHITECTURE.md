# Decisões de arquitetura

1. **WASD primeiro, conteúdo primeiro.** A home apresenta o estúdio, o projeto em destaque e o catálogo completo. O layout editorial claro privilegia texto, status e links verificáveis.
2. **Taxonomia universal `/projects/`.** Software, games, libs e pesquisa compartilham descoberta e metadata. Categoria e capabilities determinam apresentação. Evita duplicar registros em `/games/` e `/software/`.
3. **SSG sem backend.** O site tem conteúdo de build e nenhuma necessidade de SSR por requisição, contas, banco ou Server Actions. A Vercel serve `dist/` diretamente. Next.js só entra quando houver uma necessidade real de servidor.
4. **Um registro, várias projeções.** Home, catálogo, páginas de projeto, command palette, filtros e sitemap consomem `src/projects.ts`. Nenhuma API do GitHub é chamada do navegador; mudanças de maturidade exigem revisão da evidência e novo build.
5. **Privacidade por ausência.** Não há analytics, cookies, presença em tempo real ou identificação. O único script do navegador é o bundle local `client.js` para filtros e palette.
6. **Sem 3D nesta revisão.** A oficina 3D, a presença simulada e as demos SVG foram arquivadas na tag `archive/guild-v2` (veja `docs/ARCHIVE.md`). A reconstrução reduz o bundle inicial a um único arquivo pequeno e mantém todas as informações disponíveis sem JavaScript.
7. **Cards tipográficos.** Sem imagens de projeto nesta revisão: cada card traz nome, categoria, estágio, descrição, tecnologias e links. As imagens geradas por IA foram removidas da árvore ativa e permanecem no histórico git (`archive/guild-v2`).

## Design system

Tokens semânticos em `:root`: `--paper`, `--surface`, `--surface-muted`, `--ink`, `--muted`, `--line`, `--line-strong`, `--radius`, `--max`, `--gutter` e `--font`. O layout é claro por padrão e não depende de tema escuro. Cada projeto carrega um `accent` no registro, reservado para futuras projeções visuais; os cards atuais não exibem imagens.

A fonte variável Manrope é servida localmente a partir de `public/fonts`, com `font-display: swap`. Títulos são uppercase com tracking negativo; labels e metadados usam caixa alta com tracking positivo. Cards brancos, bordas de 1px e barras de seção em cinza quente reproduzem a linguagem editorial da referência visual fornecida.

## Limites atuais

- Não há imagens de projeto no site nesta revisão.
- Não há backend compartilhado, conta, loja, pagamento ou infraestrutura de multiplayer.
- Os conteúdos listados foram revisados no GitHub em 01/10/2026; a maturidade futura exige nova consulta.
