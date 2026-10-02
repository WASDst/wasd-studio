import { readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

await build({
  entryPoints: ['prototype/full-scene.ts'],
  outfile: 'dist/full3d.js',
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2023',
});
const page = await readFile('dist/pt-BR/index.html', 'utf8');
const style = `<style>
body.prototype .guild-backdrop,body.prototype .guild-motes{display:none!important}
body.prototype .guild-world{background:#212a29}
body.prototype .guild-flower{inset:0;width:100%;height:100%}
body.prototype .flower-canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y}
body.prototype .world-marker{display:none!important}
body.prototype .prototype-badge{position:absolute;z-index:9;top:100px;right:4.2vw;padding:8px 11px;border:1px solid #d9b87588;background:#1b211ddd;color:#f5d599;font:700 10px Manrope,Arial,sans-serif;letter-spacing:.16em;border-radius:4px}
@media(max-width:900px){body.prototype .prototype-badge{top:485px;right:22px;font-size:8px}}
</style>`;
const preview = page
  .replace('<body data-page=', '<body class="prototype" data-page=')
  .replace('<script type="module" src="/client.js"></script>', '<script type="module" src="/full3d.js"></script>' + style + '<meta name="robots" content="noindex">')
  .replace('<section class="guild-hero"', '<section class="guild-hero"')
  .replace('<div class="guild-shade"', '<span class="prototype-badge">ESTUDO · 100% MALHAS 3D</span><div class="guild-shade"')
  .replace('<title>Uma guilda para criar mundos. · WASD.Studio</title>', '<title>Estudo da oficina 100% 3D · WASD.Studio</title>');
await writeFile('dist/full3d.html', preview);
console.log('Preview built at /full3d.html');
