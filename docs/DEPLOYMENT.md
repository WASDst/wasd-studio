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

## Checklist de publicação da revisão

1. Confirmar gates do commit: formato, lint, TypeScript, 14 testes e build.
2. Publicar Preview no projeto `wasd-studio`, conferindo SHA e assets/chunks/fontes locais.
3. Confirmar home EN/PT, navegação, project pages e 404.
4. Confirmar cores, giro, malha, pausa, Full/Reduced/Off e alternativas de renderização. Medir GPU/WebGL em um navegador que disponibilize o contexto.
5. Confirmar responsividade, foco/teclado, headers, canonical, sitemap, ausência de erro CSP ou assets 404.
6. Promover a revisão validada e verificar a URL pública. Registrar SHA, deployment ID e data aqui.
7. Domínio e analytics permanecem tarefas independentes de administração; não inventar registros DNS ou habilitação de telemetria.

**Estado desta revisão:** validação local concluída; envio e novo deployment serão confirmados separadamente por evidência do serviço.
