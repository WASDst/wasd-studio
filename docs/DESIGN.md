# Direção visual — oficina da guilda

## Tese

Uma oficina de criação de mundos, construída em pedra e madeira, com luz âmbar e uma petúnia violeta protagonista. A imagem fornecida pelo usuário orienta composição, materiais e atmosfera. A guilda apresenta WASD como estúdio de software e games; o destaque inicial continua sendo Petunia3D.

A oficina é uma imagem otimizada. A petúnia central possui modelo 3D procedural, com corola de cinco lóbulos, caule, folhas e vaso, renderizado por Three.js/WebGL2 ou por projeção Canvas. A imagem de apoio aparece antes da inicialização e quando os efeitos estão desativados. Não há um dragão 3D na bancada. A tela do computador e os artefatos de ambientação são parte da ilustração, não screenshots dos produtos.

## Linguagem

- Charcoal/verde escuro, marfim, dourado antigo e violeta floral.
- Manrope variável local; títulos fortes, texto legível, metadados discretos.
- Bancadas funcionam como navegação real para os três produtos atuais, com maturidade preservada.
- Cores, rotação e malha são ações explícitas. Movimento ambiente é lento, limitado e interrompido fora da tela. Sem áudio automático.
- No mobile, a narrativa, a flor e os controles ocupam faixas separadas; o menu conserva apenas ações que cabem.

## Assets e geração

Modo: ferramenta integrada image_gen. As imagens finais de produção foram codificadas em WebP sem mudanças semânticas, preservando transparência nos recortes. A fonte acompanha sua licença OFL.

| Asset final | Uso |
| --- | --- |
| `public/images/guild-workshop.webp` | Cenário desktop derivado da referência |
| `public/images/guild-workshop-mobile.webp` | Versão reduzida do mesmo cenário |
| `public/images/petunia-fallback.webp` | Arte de apoio da flor e miniatura Petunia |
| `public/images/photoshow-token.webp` | Miniatura de fotografias, sem texto |
| `public/images/hummsuite-token.webp` | Miniatura de mídia, sem texto |
| `public/fonts/manrope-latin-wght-normal.woff2` | Tipografia local |

### Prompt do cenário

Use case: precise-object-edit. Asset type: full-width game studio website environment background, 16:9 landscape. Use the supplied image as the composition/style reference and turn it into a CLEAN STANDALONE 3D ENVIRONMENT render without any website text or UI. Preserve the same rich professional low-poly fantasy guild workshop, warm amber lanterns, carved stone walls, heavy timber beams, shelves with geometric prototypes, trailing ivy, telescope and stone arch with a distant floating island landscape. Preserve the generous nearly-black negative space at LEFT for live HTML typography. Preserve the entire environment on the RIGHT. Remove ALL headers, logo, letters, menus, buttons, project cards and floating labels completely; never embed any typography, watermarks or UI. Remove the dragon completely. Leave a completely EMPTY circular luminous brass sculpting plinth in the lower-middle RIGHT at approximately 66% image width and 67% image height: the real interactive 3D petunia flower will be overlaid there by Three.js, so the plinth must be empty with ample negative space above it, no flower or character overlapping it. Keep two small low-poly artisans standing off to either side of the central workbench, admiring the EMPTY plinth. The main environment should feel like a lovingly authored high-end indie fantasy adventure: sharp faceted surfaces, rich warm wood, volumetric lamps, tactile stone, jewel green vines, clear silhouette. Stay as close as possible to the supplied composition and mood. Landscape panoramic scene suitable to crop responsively. No dragon, no flower, no text, no site UI.

### Prompt da flor de apoio

Asset type: transparent PNG fallback for a real interactive 3D flower in a fantasy guild workshop. Create a professional game-ready low-poly POTTED PETUNIA plant, isolated with genuinely transparent background, full subject unobstructed. A main large beautiful violet trumpet PETUNIA blossom with connected five rounded gently lobed petals and a very dark purple funnel throat, plus two smaller purple petunia trumpet blossoms facing slightly different angles. Petunia flowers are funnel-shaped, NOT daisy radial separated petals, not a rose. Faceted emerald broad pointed leaves and branching thin green stems growing from a small warm dark terracotta polygonal pot with a thin old-brass rim. Stylized authored 3D game asset, clean precise low-poly facets, elegant rich violet and lilac blossoms with subtle darker violet radial veins. Camera three-quarter view from slightly above, main flower faces toward camera, light warm gold key from upper right and soft cool ambient fill. Restrained magical mood. Plant fills 85% canvas, a cohesive compact upright silhouette. Full pot visible at bottom, no pedestal, no floor, no cast shadow outside silhouette, no text, no icons, no UI, no glow effect outside silhouette, transparent background.

### Prompt PhotoShow

Create a transparent isolated miniature 3D game asset icon for a fantasy studio website card: a small stack of two cream photo prints with warm brass edges, top photo showing a clean emerald mountain landscape and a small golden sun. Stylish low-poly faceted 3D, same visual language as a lovingly authored warm fantasy guild workshop. Three-quarter isometric camera, warm golden key light, dark green hills, tactile but clean. Compact composition all objects visible, 85% frame filled. No text, no logos, no dragon, no UI, no background, no floor, genuine transparent background.

### Prompt HummSuite

Create a transparent isolated miniature 3D game asset icon for a fantasy studio website card: one upright stylized black and deep-olive vinyl record leaning against a small old-brass hexagonal speaker, circular golden center label with no text. Stylish low-poly faceted 3D, same visual language as a lovingly authored warm fantasy guild workshop. Three-quarter isometric camera, warm amber key light, muted jewel green accents, tactile but clean. Compact cohesive silhouette all objects visible, 85% frame filled. No text, no letters, no logos, no dragon, no UI, no background, no floor, genuine transparent background.
