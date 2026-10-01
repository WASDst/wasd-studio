# Evidência de produtos — 01/10/2026

## Petunia3D

Repositório: https://github.com/wasd-lat/petunia3d

- `PROJECT_STATE.md`, atualizado em 30/09: frontend de produção Slint, egui legado; conformidade visual/manual ainda em revisão. Alegações históricas de Waves 0–10 completas não certificam a interface atual.
- ADR 007, de 29/09: DRAW/POLY substituem MODEL; gramática comum ToolSession; Parts integra Inspector; Blender.svg é histórico.
- Capítulo 36, revisão de 30/09: PAINT/UV unificados, UV em “Preparar superfície”, claro oficial, dark padrão, acento floral, ícones próprios e motion reduzido.
- Capítulo 24: tokens semânticos, estados, controles, foco e contraste como contrato.
- O README ainda contém referências MODEL/PAINT/UV. A versão mais recente explicitamente canônica foi preferida para a narrativa.
- A existência do host Lua não certifica ponte de plugins ao shell Slint; o site não anuncia plugins como recurso pronto.

## PhotoShow

Repositório: https://github.com/wasd-lat/photoshow

- README: visualizador nativo Rust/egui com edição leve, crop, rotate, undo/redo e arquivos locais.
- `PROJECT_STATE.md`: P01 de confiabilidade, performance e arquitetura; medições de RSS/frame-time reais e smoke de instalação permanecem pendentes.
- Releases consultadas: `v0.1.0-rc1`, prerelease, publicada em 19/09/2026; pacotes Linux e Windows existentes.
- O site usa “Release candidate”, nunca “stable”; download vai para a release existente, sem inventar binários próprios.

## HummSuite

Repositório: https://github.com/wasd-lat/hummsuite

- README: Go/Wails v3/Svelte/SQLite; HummTube, HummIPTV e HummMusic independentes, bibliotecas compartilhadas sem banco/keyring/RPC comum.
- Código: `cmd/hummtube`, `cmd/hummiptv`, `cmd/hummmusic` presentes; nomes `nano*` mantidos para compatibilidade.
- `PROJECT_STATE.md`: 0.1.0, P00 Foundation. Isso prevalece sobre a linguagem promocional do README para maturidade.
- O site descreve componentes e arquitetura; não promete release comercial estável nem downloads não verificados.

## Site existente e infraestrutura

A consulta pública à conta `wasd-lat` encontrou os três produtos, sem repositório de website. A Vercel tem um projeto `petunia3d` com framework VitePress; foi preservado como documentação. Nenhum projeto WASD foi criado ou substituído. O anexo desta tarefa contém somente texto, sem imagem atual do viewport.
