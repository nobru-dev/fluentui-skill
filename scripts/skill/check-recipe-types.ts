/** Strictly type-check complete TypeScript examples from generated recipes. */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import ts from 'typescript';

import { extractExamples, type ExampleBlock } from './validate-examples.js';

/** Identify examples that import React or a Fluent UI package. */
function importsUi(code: string): boolean {
  return ts.preProcessFile(code).importedFiles.some(({ fileName }) =>
    fileName === 'react' ||
    fileName.startsWith('react/') ||
    fileName === 'react-dom' ||
    fileName.startsWith('react-dom/') ||
    fileName.startsWith('@fluentui/'),
  );
}

/**
 * Write each independent example in its own directory. Named fences use
 * `file=Name.ts` or `file=Name.tsx` and share a directory within a recipe so
 * their relative imports resolve normally.
 */
function writeExamples(skillDir: string, scratch: string): Map<string, ExampleBlock> {
  const sources = new Map<string, ExampleBlock>();
  let currentFile = '';
  let lines: string[] = [];

  for (const block of extractExamples(skillDir)) {
    const isRecipe = block.file.startsWith('references/recipes/');
    const isAsset = block.file === 'assets/authoring.md' || block.file.startsWith('assets/templates/');
    if (!block.fullCheck || (!isRecipe && !isAsset)) {
      continue;
    }
    if (currentFile !== block.file) {
      currentFile = block.file;
      lines = readFileSync(join(skillDir, currentFile), 'utf8').split(/\r\n?|\n/);
    }
    const filename = /\sfile=(\S*)/.exec(lines[block.line - 1])?.[1];
    if (filename === undefined && !importsUi(block.code)) {
      continue;
    }
    if (
      filename !== undefined &&
      (!/^[\w-]+(?:\.[\w-]+)*\.tsx?$/.test(filename) ||
        !filename.endsWith(`.${block.language}`))
    ) {
      throw new Error(`${block.file}:${block.line} has an invalid example filename: ${filename}`);
    }

    const directory = join(scratch, block.file, filename === undefined ? String(block.line) : 'files');
    const path = join(directory, filename ?? `example.${block.language}`);
    if (sources.has(path)) {
      throw new Error(`${block.file}:${block.line} repeats example filename ${filename}`);
    }
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, block.code);
    sources.set(path, block);
  }
  return sources;
}

/** Report compiler diagnostics against their original Markdown locations. */
function checkRecipeTypes(skillDir: string): number {
  const cacheDir = resolve('.cache');
  mkdirSync(cacheDir, { recursive: true });
  const scratch = mkdtempSync(join(cacheDir, 'recipe-types-'));

  try {
    const sources = writeExamples(skillDir, scratch);
    if (sources.size === 0) {
      throw new Error(`No complete TypeScript recipe examples found in ${skillDir}.`);
    }
    const program = ts.createProgram([...sources.keys()], {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      moduleDetection: ts.ModuleDetectionKind.Force,
      jsx: ts.JsxEmit.ReactJSX,
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      lib: ['lib.es2022.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
      types: ['react'],
    });

    const diagnostics = ts.getPreEmitDiagnostics(program);
    for (const { code, file, start, messageText } of diagnostics) {
      const message = ts.flattenDiagnosticMessageText(messageText, '\n');
      const block = file && sources.get(file.fileName);
      if (block && file && start !== undefined) {
        const { line, character } = file.getLineAndCharacterOfPosition(start);
        process.stderr.write(`${block.file}:${block.line + line + 1}:${character + 1} TS${code}: ${message}\n`);
      } else {
        process.stderr.write(`TS${code}: ${message}\n`);
      }
    }
    if (diagnostics.length > 0) {
      return 1;
    }
    process.stdout.write(`Type-checked ${sources.size} recipe and design example modules.\n`);
    return 0;
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.length !== 0 && !(args.length === 2 && args[0] === '--skill-dir')) {
    process.stderr.write('Usage: check-recipe-types.ts [--skill-dir PATH]\n');
    process.exitCode = 1;
  } else {
    try {
      process.exitCode = checkRecipeTypes(resolve(args[1] ?? '.agents/skills/fluentui'));
    } catch (error) {
      process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
      process.exitCode = 1;
    }
  }
}
