# Publicação — revisão da guilda

## Base observada

- Repositório oficial: `raillen/wasd-studio`, private, branch `main`.
- Commit original observado: `c0956e9c6493fbd138386a366ad8b4bd51d80f6d`.
- Projeto Vercel: `wasd-studio` (`prj_Ma40yXyun7SYnz11EysF1MYP9Dv5`), equipe `raillens-projects`.
- URL existente informada pelo usuário e confirmada na configuração: https://wasd-studio.vercel.app/.
- Deployment original READY/production: `dpl_JkFiQ5LUZmXcoU5y7h15dJrntZcn`, source `cli`, sem metadata Git na resposta.
- Domínios observados: `wasd-studio.vercel.app` e `wasd-studio-raillens-projects.vercel.app`. `wasd.lat` ainda não foi confirmado nesse projeto.

## Revisão

O redesenho é enviado ao repositório oficial após validação. Não presumir que um push publica na Vercel: o deployment original foi criado por CLI. É necessário verificar um deployment novo com o SHA final, ou autenticar a CLI no projeto correto. Nunca modificar o projeto `petunia3d`, que contém documentação VitePress.

A CLI desta sessão respondeu Logged out. O conector Vercel permite leitura, mas a operação de deploy anteriormente retornou Tool deploy_to_vercel not found. Não foram extraídos tokens de sessões. Não desabilitar a proteção de deployments para testar: usar fetch autenticado, share URL temporária autorizada ou `vercel curl`.

## Configuração

Framework Other; Node 24; build `npm run build`; output `dist`; instalação `npm ci --ignore-scripts --include=dev`. esbuild usa o pacote binário opcional da plataforma, incluído no lockfile. `vercel.json` é gerado pelo build para atualizar hashes CSP. Não há secrets necessários para a interface. `SITE_URL` controla canonical e sitemap; o default permanece https://wasd.lat para a marca oficial.

Os assets usam caminhos relativos à origem da requisição. O código não redireciona hosts: `www`, domínio sem `www` e previews servem seus próprios scripts, CSS, imagens, fontes e chunks, respeitando a CSP `self`. Se houver preferência por um domínio principal, configurar o redirecionamento de domínio completo em **Vercel → Settings → Domains**. `SITE_URL` altera os metadados de SEO e não a origem dos assets.

## Correção de origem — 03/10/2026

- Antes da correção, `https://www.wasd.lat/en/` respondia 200, mas `/theme.js` no mesmo host respondia 308 com destino `https://wasd.lat/theme.js`. A página e os assets ficavam em origens distintas, reproduzindo o bloqueio CSP informado pelo usuário.
- A regra de host foi removida do gerador e de `vercel.json`. Continuam os redirecionamentos locais de idioma e rotas antigas. A política CSP e os hashes de JSON-LD permanecem restritos à origem da página.
- A regressão verifica os assets das 10 rotas, sua existência local e a resolução em domínios com/sem `www` e previews. O domínio observado nos testes HTTP é `www.wasd.lat`.

## Checklist de publicação da revisão

1. Confirmar gates do commit: formato, lint, TypeScript, 16 testes e build.
2. Publicar Preview no projeto `wasd-studio`, conferindo SHA e assets/chunks/fontes locais.
3. Confirmar home EN/PT, navegação, project pages e 404.
4. Confirmar cores, giro, malha, pausa, Full/Reduced/Off e alternativas de renderização. Medir GPU/WebGL em um navegador que disponibilize o contexto.
5. Confirmar responsividade, foco/teclado, headers, canonical, sitemap, ausência de erro CSP ou assets 404.
6. Promover a revisão validada e verificar a URL pública. Registrar SHA, deployment ID e data aqui.
7. Domínio e analytics permanecem tarefas independentes de administração; não inventar registros DNS ou habilitação de telemetria.

## Registro de entrega — 2026-10-02 UTC

- Revisão salva na branch `codex/guild-redesign-20261002` do repositório oficial.
- Commit do redesenho: `47222bf1855a2e747235e3703c10cd4f51aac054`.
- PR de revisão: https://github.com/raillen/wasd-studio/pull/1.
- GitHub Actions do commit concluído com sucesso: run `36947074588`.
- Os 27 blobs do commit foram conferidos contra os hashes dos arquivos locais.
- A primeira tentativa de merge foi rejeitada pela revisão automática de aprovação. Após autorização explícita do usuário, o PR #1 foi integrado à `main`, commit `5d92c64cc4abee652f0cb8093a27cc7df7353594`.
- O conector retornou novamente `Tool deploy_to_vercel not found`. A CLI oficial 62.1.0 informou que deployments temporários não estavam disponíveis nesta tentativa e exigiu login; nenhuma autenticação foi concluída.
- A última consulta à Vercel ainda mostrou somente o deployment original. Não há novo deployment confirmado.

**Publicação:** o usuário assumiu o deploy na Vercel. Alterações são integradas ao repositório após validação; não declarar a produção atualizada sem evidência de deployment novo. A prévia visual corresponde ao build local validado.

A correção seguinte reduz a flor em 30% e substitui wireframe de linhas por topologia antialias na superfície, com movimento automático suspenso durante inspeção. O build de correção passou em `npm run verify` com 15 testes.
