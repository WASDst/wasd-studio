import { readFile, writeFile, readdir } from 'node:fs/promises';
import ts from 'typescript';
const check = process.argv.includes('--check');
const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
let failures = 0;
for (const directory of ['src', 'scripts', 'tests']) for (const file of await readdir(directory)) {
  if (!/\.(ts|mjs|css)$/.test(file)) continue;
  const path = `${directory}/${file}`;
  const source = await readFile(path, 'utf8');
  const canonical = file.endsWith('.ts') ? printer.printFile(ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)) : source.replace(/[\t ]+$/gm, '').replace(/\n*$/, '\n');
  if (source !== canonical) { if (check) { console.error(`Formatting: ${path}`); failures++; } else await writeFile(path, canonical); }
}
if (failures) process.exitCode = 1; else console.log(check ? 'Formatting clean' : 'Formatting applied');
