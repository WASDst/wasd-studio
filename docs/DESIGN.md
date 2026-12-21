# Direção visual

A home da WASD abre com o WASDcraft. O título e a promessa curta apresentam a suíte, o seletor mostra um exemplo do estúdio escolhido e a ação abre seu editor. Os demais projetos aparecem em uma lista compacta com links para páginas próprias. O catálogo mantém os filtros.

## Composição e marca

- Abertura editorial clara, navegação em carvão e uma superfície verde elétrico que reúne a descrição e a ação do estúdio selecionado. Os tokens `--craft-*` concentram as cores da vitrine.
- Barlow Condensed local nos títulos da vitrine, Manrope nos controles e textos, e marca WASD no cabeçalho. Cada estúdio tem ícone e cor próprios dentro da mesma grade.
- Cada imagem mostra um modelo gerado localmente com o motor do seu estúdio e renderizado a 1152 × 720 em WebP. O Retrô abre a vitrine com um mago e sua malha. O seletor fica ao lado da mídia em telas largas e acima dela em telas compactas.
- O botão **Abrir a suíte completa** fica ao lado do título e leva a `/wasdcraft/`. Dentro dos editores, o seletor de estúdios traz o link **Ver toda a suíte**.
- Cabeçalho em carvão, cantos retos e títulos em Barlow Condensed valem para todas as páginas do site.
- **Projetos** leva à vitrine da home. O catálogo com endereço próprio também dá acesso à suíte e aos sete editores. O registro `listedProjects` governa as listas, os filtros e a busca interna.
- A inspiração vem do *Graphic Realism*, especialmente do contraste entre superfícies de leitura, cor funcional e imagens que demonstram o assunto. [Kurppa Hosk, caso Bungie](https://www.kurppahosk.com/work/bungie) · [karakter, Graphic Realism](https://karakter.artstation.com/projects/BaoXOm)

## Seletor de estúdios

O HTML estático expõe links para os sete editores. O módulo `src/craft-showcase.ts` aprimora os links como abas com uma prévia ativa. As setas seguem a orientação das abas. Home e End movem o foco para a primeira e a última opção. Enter e Espaço abrem a prévia focada. O Tab segue para o painel e para “Abrir editor”. Somente a prévia inicial recebe prioridade alta.

O catálogo, os detalhes e a página de erro adotam as superfícies claras e os componentes existentes. O site serve conteúdo em português e inglês, com foco visível e suporte a movimento reduzido.

## Movimento da vitrine

Na entrada e a cada mudança de estúdio, a prévia passa por uma montagem em faixas, blocos de sinal e uma varredura única antes de mostrar o render em cores. O efeito começa após a decodificação da própria imagem. A troca de descrição e do destino do editor é imediata. A espera tem uma grade estática, e uma imagem indisponível volta ao texto alternativo. Em movimento reduzido, a prévia aparece direto. [Abertura do alfa de Marathon](https://www.youtube.com/watch?v=N4Jv5H3_yAo) · [Análise dos menus por bearki](https://www.youtube.com/watch?v=KlsiX2bf_vs)

## Assets

| Asset | Uso |
| --- | --- |
| `public/fonts/manrope-latin-wght-normal.woff2` | Corpo e controles (OFL) |
| `public/fonts/barlow-condensed-latin-800.woff2` | Títulos da vitrine (OFL) |
| `public/favicon.svg` | Marca WASD |
| `public/share.jpg` | Imagem de compartilhamento (1200 × 630) |
| `public/craft/logos/` | Ícones dos estúdios |
| `public/craft/previews/` | Exemplos renderizados pelos editores |

As imagens da antiga versão permanecem no histórico Git, na tag `archive/guild-v2`.
