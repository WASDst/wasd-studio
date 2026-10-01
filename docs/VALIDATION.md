# Validação local — 01/10/2026

## Gates

`npm run verify` passou: formato, lint de sintaxe/segurança, TypeScript strict, 11 testes e build. Build produz 10 rotas HTML, páginas 404 e assets locais.

| Recurso inicial | Gzip medido | Budget |
| --- | ---: | ---: |
| JS e módulos, somados por recurso | 13.830 bytes | 30.000 bytes |
| CSS | 7.710 bytes | 16.000 bytes |
| HTML da home inglesa | 5.569 bytes | 25.000 bytes |

Esses valores são tamanhos de payload comprimido em build, não Core Web Vitals ou medições de rede remota. Nenhum valor de LCP/CLS/INP de produção foi obtido.

## Navegador

Validação no preview interno em Chrome, viewport desktop de aproximadamente 1348 px e iframe de 390 px (375 px úteis descontando scrollbar). O iframe de QA existiu só durante os testes e não está incluído na saída final. O servidor de desenvolvimento permite iframe de mesma origem; Vercel mantém `frame-ancestors 'none'`.

- Home carregou com conteúdo, imagens SVG e navegação acessível.
- Command Palette: busca por Petunia e Enter navegaram ao produto.
- DRAW: slider por teclado alterou roundness para 100.
- POLY: slider por teclado alterou depth para 0.
- PAINT: seleção Coral e botão Petal 1 modificaram a pétala.
- UV: Pack islands reposicionou ilhas; Island 1 destacou a correspondência.
- Mobile: home e Petunia sem overflow horizontal; tabs e visual legíveis; seleção PAINT funcionou.
- Effects Off: 0 visitantes e convite desativado. Reduced: 2 visitantes estáticos.
- Desktop: 15 convites conservaram o hard cap de 8.
- Tema dark aplicado (`rgb(29, 33, 29)`) e persistido após reload.
- Explorer: filtro Utilities mostrou 1 projeto; Everything mostrou 3.
- PhotoShow: rotação mudou transform para 90°; crop guide apareceu.
- HummSuite: estado Foundation 0.1.0 presente.
- Não houve erro de aplicação ou CSP nos logs observados. Ocorreram mensagens da extensão do navegador, fora da origem do site; não foram tratadas como defeito do produto.

## Verificações de código

Testes garantem caps mobile/desktop após 500 inserções, privacidade do payload, política effectiveEffects com prefers-reduced-motion, paridade i18n, cinco pétalas/ilhas com materiais compartilhados, rotas e links internos resolvíveis, metadata, região segura separada e CSP sem unsafe-eval.

## Limites

Não foi feita auditoria formal de leitor de tela ou Lighthouse. A verificação mobile utiliza viewport embutida, não um aparelho físico. `prefers-reduced-motion` foi validado pela lógica e CSS; a emulação nativa do sistema operacional não estava disponível pela interface de navegador desta sessão. Validação de Preview/produção, HTTPS, domínio, headers remotos e telemetria de campo dependem do acesso de publicação.
