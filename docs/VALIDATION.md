# Validação da revisão da guilda

## Gates e payload

14 testes incluem conteúdo/rotas/i18n, privacidade e caps, fluxo SVG, geometria de petúnia, recolor/wireframe e budgets. TypeScript strict valida o modelo, os renderers e os controles. O build continua produzindo 10 rotas estáticas. Formato/lint/build são gates de `npm run verify`.

| Recurso | Medido |
| --- | ---: |
| JS inicial, incluindo imports estáticos e theme | 14.165 bytes gzip |
| Chunk 3D carregado sob demanda | 144.174 bytes gzip |
| CSS total | 13.824 bytes gzip |
| HTML home EN | 4.785 bytes gzip |
| Cenário desktop WebP | 171.150 bytes |
| Cenário mobile WebP | 84.928 bytes |

Valores de payload de build; não representam LCP/CLS/INP ou experiência de campo.

## Navegador local

- Desktop: composição, flor sobre a bancada, texto e links legíveis, sem overflow horizontal.
- 390 e 320 px: árvore responsiva e medidas de body iguais à largura disponível; não há scroll horizontal. O menu e a flor foram reposicionados após QA.
- 768 px: layout de tablet sem overflow; modelo e fundo compartilham o breakpoint.
- Modelo real: renderer Canvas 3D inicializou, três cores responderam, giro por botões e arraste mudou a vista, pausa atualizou estado, malha alterou o material.
- Mobile: cor Marfim, giro e Effects Reduced responderam. Reduced deixou a flor estática e desabilitou a pausa contínua.
- Off inicial, após reload: prévia de imagem, controles 3D indisponíveis, zero visitantes e convite desativado.
- A presença é simulada localmente e continua limitada pelo tamanho da safe zone.
- Os antigos testes do fluxo DRAW/POLY/PAINT/UV e links de produtos foram preservados. Palette foi revalidada por Ctrl+K, filtro e Enter abrindo Petunia3D; filtros do catálogo e navegação seguem progressivos.

## Limites

O Chrome remoto não disponibiliza WebGL2. A verificação visual/interativa foi realizada com a mesma geometria projetada no renderer Canvas; a iluminação PBR/GPU precisa de confirmação em navegador com WebGL2. A primeira tentativa revelou a limitação e foi substituída por detecção de capacidade e fallback funcional, evitando erros de inicialização.

Mobile foi testado em iframe de mesma origem com 320/390/768 px, não em aparelho físico. Fixtures de QA não são parte do build final. Não houve auditoria formal de leitor de tela ou Lighthouse. `prefers-reduced-motion` é coberto por política/CSS e testes; Full/Reduced/Off foram operados na UI. Não se afirmam métricas de campo nem performance medida em GPU.

Publicação remota só pode ser declarada depois da confirmação do novo deployment e do SHA. Consulte `DEPLOYMENT.md`.
