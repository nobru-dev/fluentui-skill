/** Build the offline property lookup from the same package used to check recipes. */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import ts from 'typescript';
import type { FluentUISchema } from '../../src/types/schema.js';

const schema: FluentUISchema = JSON.parse(readFileSync('data/v9/fluentui-schema.json', 'utf8'));
const root = resolve('node_modules/@fluentui/react-components');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
if (pkg.version !== schema.sources.fluentui.packageVersion) {
  throw new Error('The installed Fluent UI version and scraped release differ. Refresh both before generating the API index.');
}
const entry = resolve(root, pkg.types ?? pkg.typings);
const program = ts.createProgram([entry], {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  skipLibCheck: true,
});
const checker = program.getTypeChecker();
const mod = program.getSourceFile(entry);
const symbol = mod && checker.getSymbolAtLocation(mod);
if (!symbol) throw new Error('Cannot read the public Fluent UI type declarations.');
const members = new Map(checker.getExportsOfModule(symbol).map((member) => [member.name, member]));

/** Some public components expose a call signature without a named Props alias. */
function propsOf(name: string): ts.Type {
  const component = members.get(name);
  if (!component) throw new Error('Missing public export ' + name);
  const alias = members.get(name + 'Props');
  if (alias) return checker.getDeclaredTypeOfSymbol(alias);
  const signature = checker.getTypeOfSymbol(component).getCallSignatures()[0];
  const parameter = signature?.getParameters()[0];
  if (!parameter) throw new Error('Missing component props for ' + name);
  return checker.getTypeOfSymbol(parameter);
}

/**
 * Check simple prop labels against the owner, including native attributes
 * and all union branches. Compound labels can describe a composition.
 */
function checkGuidance(name: string, type: ts.Type, labels: string[]): void {
  const variants = type.isUnion() ? type.types : [type];
  for (const label of labels) {
    if (!/^[\w-]+$/.test(label) || label.startsWith('data-') || label === 'ref') continue;
    const supported = variants.some(variant => {
      const prop = variant.getProperty(label);
      return prop && !(checker.getNonNullableType(checker.getTypeOfSymbol(prop)).flags & ts.TypeFlags.Never);
    });
    if (!supported) throw new Error(name + ' has guidance for an unsupported prop: ' + label);
  }
}

const enhanced: FluentUISchema = JSON.parse(readFileSync('data/v9/fluentui-schema-enhanced.json', 'utf8'));
const labels = new Map(enhanced.components.map(c => [c.name, c.enhanced?.propGuidance?.map(item => item.prop)]));
const lines = [
  '# Fluent UI React ' + pkg.version + ' public prop and slot names',
  '',
  'Look up the control here, then open its page for examples. Derived from the installed React components package.',
  'The list omits native React DOM attributes, refs and disallowed never props. Union variants can narrow the permitted combinations. Use the application compiler to check the exact types.',
  '',
  '| Component | Public names |',
  '| --- | --- |',
];
for (const { name, id } of schema.components) {
  const type = propsOf(name);
  checkGuidance(name, type, labels.get(name) ?? []);
  const props = type.getProperties().filter((prop) =>
    prop.name !== 'ref' && prop.declarations?.some((node) =>
      !node.getSourceFile().fileName.replaceAll('\\', '/').includes('/@types/react/')) &&
    !(checker.getNonNullableType(checker.getTypeOfSymbol(prop)).flags & ts.TypeFlags.Never),
  ).map((prop) => prop.name).sort();
  lines.push('| [' + name + '](../references/components/' + id + '.md) | ' +
    (props.length ? props.map((p) => '`' + p + '`').join(', ') : 'See inherited attributes and component type') + ' |');
}
const path = '.agents/skills/fluentui/assets/public-api.md';
const output = lines.join('\n') + '\n';
if (process.argv.includes('--check')) {
  if (readFileSync(path, 'utf8') !== output) throw new Error('Public props changed. Run npm run skill:generate.');
} else {
  writeFileSync(path, output);
}
console.log('Checked ' + schema.components.length + ' components against Fluent UI ' + pkg.version);
