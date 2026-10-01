import { readFile, readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import ts from 'typescript';
let failed = false;
for (const directory of ['src', 'scripts', 'public']) for (const name of await readdir(directory)) {
  if (!/\.(ts|mjs|js)$/.test(name)) continue;
  const path = `${directory}/${name}`; const source = await readFile(path, 'utf8');
  if (/\beval\s*\(|new Function\s*\(|\.innerHTML\s*=\s*(?:location|search|query)\b/.test(source)) { console.error(`Unsafe execution or HTML input: ${path}`); failed = true; }
  if (name.endsWith('.ts')) {
    const output = ts.transpileModule(source, { reportDiagnostics: true, compilerOptions: { target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext } });
    if (output.diagnostics?.length) { console.error(output.diagnostics); failed = true; }
  } else if (spawnSync(process.execPath, ['--check', path], { encoding: 'utf8' }).status) { console.error(`Syntax error: ${path}`); failed = true; }
}
if (failed) process.exitCode = 1; else console.log('Syntax and security lint clean');
