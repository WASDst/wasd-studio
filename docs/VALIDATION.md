# Validação da revisão editorial

## Gates

`npm run verify` cobre formato, lint de sintaxe/segurança, TypeScript strict, testes Node e build. A suíte tem 9 testes e o build produz 8 rotas estáticas (4 por idioma: home, catálogo e as páginas de Petunia3D e HummSuite) mais as páginas 404.

| Recurso | Medido |
| --- | ---: |
| JS inicial (`client.js`, único bundle) | 2.737 bytes gzip |
| CSS total | 4.120 bytes gzip |
| HTML da home EN | 2.761 bytes gzip |
| HTML da home PT-BR | 2.904 bytes gzip |
| HTML da página Petunia3D | 2.516 bytes gzip |

Valores de payload de build; não representam LCP/CLS/INP ou experiência de campo.

## QA de layout

Medido em navegador headless com o build servido localmente:

- Sem overflow horizontal em 320, 390, 820, 1024 e 1440 px (largura do documento igual à largura visível em todas).
- A home mantém duas barras de navegação em mobile, hero e card em destaque, barra de projetos, dois cards e rodapé na ordem esperada.
- O conteúdo do card em destaque permanece dentro do card em todas as larguras testadas.
- O grid usa `auto-fit`: em 1440 px os dois cards ocupam 671 px cada, sem célula vazia; em mobile vira uma coluna.
- Nenhuma imagem é renderizada (`document.images` vazio).
- Filtros exibem `ALL (2)`, `CREATIVE TOOLS (1)` e `MEDIA (1)`; o filtro "Creative tools" oculta o card de HummSuite e atualiza `aria-pressed`.
- Contraste de texto amostrado: introdução da hero 4.8:1, descrição de card 5.43:1, filtros 4.55:1, rodapé 4.8:1, links de card 18.44:1. Todos atendem AA para texto normal.
- Páginas de projeto, catálogo e 404 avaliadas nos dois idiomas; nenhum erro de console.

## Limites

- A verificação visual foi feita por métricas de DOM/layout em navegador headless, não por inspeção de um designer humano.
- Não houve auditoria formal de leitor de tela nem Lighthouse.
- WebGL e 3D não fazem parte desta revisão; o site anterior está arquivado em `archive/guild-v2`.
- Publicação remota só pode ser declarada depois da confirmação de um deployment novo e seu SHA. Consulte `DEPLOYMENT.md`.
