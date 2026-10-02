# Validação da revisão da guilda

## Gates e payload

15 testes incluem conteúdo/rotas/i18n, privacidade e caps, fluxo SVG, geometria de petúnia, recolor/wireframe e budgets. TypeScript strict valida o modelo, os renderers e os controles. O build continua produzindo 10 rotas estáticas. Formato/lint/build são gates de `npm run verify`.

| Recurso | Medido |
| --- | ---: |
| JS inicial, incluindo imports estáticos e theme | 14.248 bytes gzip |
| Chunk 3D carregado sob demanda | 146.430 bytes gzip |
| CSS total | 15.695 bytes gzip |
| HTML home EN | 5.362 bytes gzip |
| Fundo desktop e dois artesãos WebP | 138.364 bytes |
| Fundo mobile e dois artesãos WebP | 89.382 bytes |

Valores de payload de build; não representam LCP/CLS/INP ou experiência de campo.

## Ajuste da composição mobile — 02/10/2026

- EN e PT-BR em 320/390/768 px: título centralizado em duas linhas, com quebras naturais e tipografia proporcional. Largura útil e scrollWidth coincidem em cada iframe; não há overflow horizontal. Desktop em 1363 × 900 conserva as três linhas e o alinhamento à esquerda.
- A hero mobile acompanha a altura do conteúdo. Em 390 px, os botões terminam em y=428, a cena começa em y=448 e as bancadas em y=960. Em 320 px, os botões empilham, terminam em y=472, a cena começa em y=492 e as bancadas em y=952. Controles e cards não sobrepõem as ações.
- O recorte da cena limita o parallax ao próprio painel e elimina a faixa de imagem que escapava sobre a transição abaixo dos botões.
- Marfim em PT-BR/320 e pausa em EN/PT-BR/390 responderam na UI. Os sete controles continuam localizados e cabem em uma linha. Nenhum erro da aplicação foi capturado na prévia.
- A revisão foi feita no deployment de preview do commit `28979f97685d7bde5bc6682773c55654b8ac86b5`, com documentos da hero em iframes da mesma origem. A fixture temporária é removida antes do merge e não integra o build final. Mantêm-se os limites de teste remoto/Canvas descritos abaixo.

## Revisão da hero híbrida — 02/10/2026

- A home permanece ilustrada, com a flor e poucos detalhes em 3D. O experimento de sala totalmente modelada não integra esta revisão.
- EN em 1363 px: ações terminam em y=624 e bancadas começam em y=722. Em 1783 × 913, a hero cresce conforme o texto; ações terminam em y=688 e bancadas começam em y=783, sem sobreposição. Em 1024 px, o intervalo continua superior a 110 px.
- Iframes de 320/360/390 px confirmaram body e scrollWidth iguais (305/345/375 px úteis). Os sete controles cabem em uma linha, sem textos visíveis; rótulos e títulos continuam localizados.
- A etiqueta Petunia3D ficou acima das cabeças no desktop e em y=660 no celular. O recorte móvel foi refeito após detectar sobreposição na posição anterior.
- Fundo e artesãos transparentes têm movimentos independentes. Arraste real confirmou deslocamentos distintos: fundo −2,56 px, artesão esquerdo −3,42 px e direito −4,27 px no mesmo instante.
- Rosa/Marfim, giro, pausa e malha responderam na UI. Reduced oculta as partículas, neutraliza o parallax e desabilita a pausa contínua. Os marcadores e handlers do portal/telescópio foram removidos.
- `npm run verify` passou: formatação, lint, TypeScript, 15 testes e build de 10 rotas. O orçamento de imagem agora cobre o fundo atual e ambos os artesãos, em vez de apenas as imagens antigas.
- Nenhum erro da aplicação apareceu na revisão. O navegador remoto usa o renderer Canvas; WebGL2 não foi verificado nesta sessão.

## Histórico de revisão no navegador

- Desktop: composição, flor sobre a bancada, texto e links legíveis, sem overflow horizontal.
- 390 e 320 px: árvore responsiva e medidas de body iguais à largura disponível; não há scroll horizontal. O menu e a flor foram reposicionados após QA.
- 768 px: layout de tablet sem overflow; modelo e fundo compartilham o breakpoint.
- Modelo real: renderer Canvas 3D inicializou, três cores responderam, giro por botões e arraste mudou a vista, pausa atualizou estado, malha alterou o material.
- Mobile: cor Marfim, giro e Effects Reduced responderam. Reduced deixou a flor estática e desabilitou a pausa contínua.
- Off inicial, após reload: prévia de imagem, controles 3D indisponíveis, zero visitantes e convite desativado.
- A presença é simulada localmente e continua limitada pelo tamanho da safe zone.
- Os antigos testes do fluxo DRAW/POLY/PAINT/UV e links de produtos foram preservados. Palette foi revalidada por Ctrl+K, filtro e Enter abrindo Petunia3D; filtros do catálogo e navegação seguem progressivos.

## Correção de escala e wireframe

- Flor e canvas reduzidos a 70% do tamanho anterior, preservando a posição da bancada. O fallback de imagem acompanha a redução; o enquadramento mobile tem limite de 308 px de largura.
- Inspeção desenha a topologia antialias no mesmo passe das superfícies opacas, sem trocar os materiais por primitivas de linha. Atributos baricêntricos continuam presentes após recolorir.
- Wireframe suspende sway, órbita automática e parallax; giro manual e troca de cor continuam disponíveis. Desativar a inspeção respeita a pausa escolhida pelo usuário.
- Regressão cobre shader padrão do Three.js, atualização do uniforme sem recompilar, profundidade/opacidade e conservação da geometria na troca de cor.
- QA desktop confirmou a escala, ativação da malha, pausa automática, recoloração Rosa e giro pelas setas no renderer Canvas. GPU/WebGL2 segue indisponível neste navegador.
- QA em 320/390/768 px confirmou larguras de body/scroll iguais (305/375/753 px disponíveis) e flor limitada a 308 px. Marfim, giro e malha responderam no tablet. Ativar/desativar a malha preservou uma pausa escolhida manualmente.

## Limites

O Chrome remoto não disponibiliza WebGL2. A verificação visual/interativa foi realizada com a mesma geometria projetada no renderer Canvas; a iluminação PBR/GPU precisa de confirmação em navegador com WebGL2. A primeira tentativa revelou a limitação e foi substituída por detecção de capacidade e fallback funcional, evitando erros de inicialização.

Mobile foi testado em iframe de mesma origem com 320/390/768 px, não em aparelho físico. Fixtures de QA não são parte do build final. Não houve auditoria formal de leitor de tela ou Lighthouse. `prefers-reduced-motion` é coberto por política/CSS e testes; Full/Reduced/Off foram operados na UI. Não se afirmam métricas de campo nem performance medida em GPU.

Publicação remota só pode ser declarada depois da confirmação do novo deployment e do SHA. Consulte `DEPLOYMENT.md`.
