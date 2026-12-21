# Publicação

## Cloudflare Pages

O domínio `wasd.lat` usa o projeto `wasd-studio` no Cloudflare Pages. Rode `npm run verify` e use `dist/` como base da implantação. O build gera `_headers` e `_redirects` junto com as páginas PT/EN.

Nunca publique `dist/` sozinho no `wasd.lat`: sem os editores, `/wasdcraft/<estúdio>/` contém só um redirecionamento para esse mesmo endereço e a página recarrega sem parar. Nas cópias da Vercel e do GitHub Pages, esse redirecionamento leva ao `wasd.lat`.

Para publicar os editores no mesmo domínio, compile os sete estúdios com `--base=./` e inclua cada saída em `dist/wasdcraft/<estúdio>/`. O HTML de cada editor precisa apontar para a base `/wasdcraft/` da suíte e carregar o mesmo `poppy-support.js` da página inicial. Teste a prévia de Pages antes de enviar a pasta completa para produção.

## Base observada

- Repositório oficial: `wasdst/wasd-studio`.
- Projeto Vercel: `wasd-studio` (`prj_Ma40yXyun7SYnz11EysF1MYP9Dv5`), equipe `raillens-projects`.
- URL existente informada pelo usuário e confirmada na configuração: https://wasd-studio.vercel.app/.
- Deployment original READY/production: `dpl_JkFiQ5LUZmXcoU5y7h15dJrntZcn`, source `cli`, sem metadata Git na resposta.
- Domínios observados: `wasd-studio.vercel.app` e `wasd-studio-raillens-projects.vercel.app`. `wasd.lat` ainda não foi confirmado nesse projeto.

O histórico completo da revisão anterior está arquivado em `archive/guild-v2` (`docs/DEPLOYMENT.md` daquela versão).

## Configuração

Framework Other; Node 24; build `npm run build`; output `dist`; instalação `npm ci --ignore-scripts --include=dev`. `vercel.json` é gerado pelo build para atualizar os hashes CSP de JSON-LD. Não há secrets necessários para a interface. `SITE_URL` controla canonical e sitemap; o default permanece https://wasd.lat para a marca oficial.

Os assets usam caminhos relativos à origem da requisição. O código não redireciona hosts: `www`, domínio sem `www` e previews servem seus próprios scripts, CSS, imagens e fontes, respeitando a CSP `self`. Se houver preferência por um domínio principal, configurar o redirecionamento de domínio completo em **Vercel → Settings → Domains**. `SITE_URL` altera os metadados de SEO e não a origem dos assets.

A regra de redirecionamento de host foi removida do gerador e de `vercel.json`; continuam apenas os redirecionamentos locais de idioma e rotas antigas.

## Checklist de publicação desta revisão

1. Confirmar os gates do commit: `npm run verify` (formato, lint, TypeScript, 9 testes e build de 10 rotas).
2. Publicar Preview no projeto `wasd-studio`, conferindo SHA, assets, CSS, fontes e imagens locais.
3. Confirmar home EN/PT, catálogo, páginas de projeto e 404; filtros e command palette com JavaScript.
4. Confirmar responsividade (320–1440 px), foco/teclado, headers, canonical, hreflang, sitemap, ausência de erro CSP e de 404 de assets.
5. Promover a revisão validada e verificar a URL pública. Registrar SHA, deployment ID e data.
6. Domínio e analytics permanecem tarefas independentes de administração; não inventar registros DNS nem habilitação de telemetria.

## Estado

**Publicação:** a última publicação confirmada é o deployment original citado acima. Esta revisão editorial foi validada localmente, mas ainda não há evidência de deployment novo. Não declarar produção atualizada sem confirmar SHA e deployment na Vercel.
