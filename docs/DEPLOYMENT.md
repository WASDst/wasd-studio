# Publicação pendente — registro verificável

## Estado

| Etapa | Estado |
| --- | --- |
| Implementação e SSG | Realizado |
| Formato, lint, strict typecheck, testes e build | Realizado |
| Navegador local desktop/mobile | Realizado |
| Preview Deployment Vercel | Pendente |
| Validação de deployment remoto | Pendente |
| Production Deployment | Pendente |
| Repositório GitHub independente e push | Pendente |
| Domínio wasd.lat/www | Pendente |
| Analytics/Speed Insights remotos | Pendente |

A consulta à Vercel encontrou a equipe `raillens-projects`. Operações de leitura funcionam. `deploy_to_vercel` retornou `McpServerError: Tool deploy_to_vercel not found`. Não há CLI Vercel autenticada nesta sessão; a operação de criar um repositório GitHub não está disponível no conector. Nenhum token foi extraído de ferramentas ou sessões.

O projeto existente `petunia3d` na Vercel é VitePress, com documentação, e não foi alterado. Publicar a plataforma exige um novo projeto independente.

## Sequência ao restabelecer acesso

1. Criar `wasd-lat/wasd-studio` ou vincular o repositório oficial indicado; enviar o histórico local preservado, sem secrets.
2. Importar esse repositório na equipe `raillens-projects`, projeto `wasd-studio`, framework Other, Node 24, build `npm run build`, output `dist`.
3. Gerar um Preview do commit final. Conservar proteção do Preview; usar share URL autorizada ou autenticação do serviço, nunca desabilitar proteção para QA.
4. Testar todas as 10 rotas no deployment, idiomas, links, módulos, favicon, palette, temas, efeitos, DRAW/POLY/PAINT/UV, limites, mobile e erros 404.
5. Verificar CSP no deployment real, nenhum 404 de assets, nenhuma falha de console, metadata, canonical, sitemap, redirects e resposta de 404.
6. Medir Lighthouse/lab CWV em desktop/mobile, apontando métricas de laboratório como laboratório. Não afirmar INP de campo sem dados de uso.
7. Promover o Preview validado a produção. Registrar deployment ID, URL real e SHA do commit aqui.
8. Associar `wasd.lat`/`www.wasd.lat`. Aplicar os registros DNS informados pela Vercel com acesso autorizado; confirmar HTTPS e redirect canônico.
9. Ativar observabilidade nativa se disponível. Obter o caminho de script do painel, adicioná-lo sem dados pessoais e validar CSP e endpoints antes de novo deploy.
10. Testar a URL de produção e o domínio depois da propagação. Revisar logs e confirmar que o source publicado corresponde ao commit declarado.

Até essas etapas serem realizadas, o trabalho **não atende ao Definition of Done de produção** do briefing.
