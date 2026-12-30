/**
 * Fallback extractor for FluentUI .api.md files.
 *
 * When ts-morph fails (e.g., due to missing type dependencies), this
 * fallback extracts prop and slot information from the generated
 * .api.md files that FluentUI builds. These files follow a consistent
 * format with TypeScript declarations in markdown code blocks.
 *
 * @module scraper/extractors/api-extractor-fallback
 */

import { readFileSync, existsSync } from 'node:fs';
import { ts } from 'ts-morph';
import type { PropEntry, SlotEntry } from '../../../src/types/schema.js';

// ============================================================================
// Public API
// ============================================================================

/**
 * Extract props from the TypeScript declarations in an .api.md report.
 *
 * Extraction follows local declarations and Pick/Omit. Imported types
 * are intentionally left unresolved because their source may be unavailable.
 *
 * @param filePath - Absolute path to the .api.md file
 * @param componentName - Optional component name to select its Props declaration
 * @returns Array of extracted prop entries
 */
export function extractPropsFromApiMd(filePath: string, componentName?: string): PropEntry[] {
  const content = readFileSafe(filePath);
  if (!content) return [];

  const codeBlocks = [...content.matchAll(/^`{3}(?:ts|typescript)[ \t]*\r?\n([\s\S]*?)^`{3}[ \t]*\r?$/gm)];
  const code = codeBlocks.length > 0 ? codeBlocks.map((block) => block[1]).join('\n') : content;
  const source = ts.createSourceFile(filePath, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const declarations = source.statements.filter(isPropsDeclaration);
  const byName = new Map(declarations.map((declaration) => [declaration.name.text, declaration]));

  if (componentName !== undefined) {
    const declaration = byName.get(`${componentName}Props`);
    return declaration ? [...collectDeclarationProps(declaration, byName, new Set()).values()] : [];
  }

  return declarations
    .filter((declaration) => declaration.name.text.endsWith('Props') &&
      declaration.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword))
    .flatMap((declaration) => [...collectDeclarationProps(declaration, byName, new Set()).values()]);
}

/**
 * Extract slots from an .api.md file using regex patterns.
 *
 * @param filePath - Absolute path to the .api.md file
 * @returns Array of extracted slot entries
 */
export function extractSlotsFromApiMd(filePath: string): SlotEntry[] {
  const content = readFileSafe(filePath);
  if (!content) return [];

  const slots: SlotEntry[] = [];

  // Find all Slots type blocks
  const slotsBlockRegex = /export\s+type\s+(\w+Slots)\s*=\s*\{[^}]*\}/gm;

  let match: RegExpExecArray | null;
  while ((match = slotsBlockRegex.exec(content)) !== null) {
    const block = match[0]!;
    const blockSlots = parseSlotsFromBlock(block);
    slots.push(...blockSlots);
  }

  return slots;
}

// ============================================================================
// Internal Helpers
// ============================================================================

type PropsDeclaration = ts.TypeAliasDeclaration | ts.InterfaceDeclaration;
type PropsDeclarations = ReadonlyMap<string, PropsDeclaration>;

/** Identify declarations that can define prop shapes. */
function isPropsDeclaration(node: ts.Statement): node is PropsDeclaration {
  return ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node);
}

/** Collect available properties without following cycles or external imports. */
function collectDeclarationProps(
  declaration: PropsDeclaration,
  declarations: PropsDeclarations,
  ancestors: ReadonlySet<PropsDeclaration>,
): Map<string, PropEntry> {
  if (ancestors.has(declaration)) return new Map();
  const visited = new Set([...ancestors, declaration]);

  if (ts.isTypeAliasDeclaration(declaration)) {
    return collectTypeProps(declaration.type, declarations, visited);
  }

  const inherited = declaration.heritageClauses?.flatMap((clause) => clause.types) ?? [];
  return new Map([
    ...inherited.flatMap((base) => [...collectReferenceProps(base.expression, base.typeArguments, declarations, visited)]),
    ...collectMemberProps(declaration.members, visited),
  ]);
}

/** Resolve the declaration forms used in component reports. */
function collectTypeProps(
  type: ts.TypeNode,
  declarations: PropsDeclarations,
  ancestors: ReadonlySet<PropsDeclaration>,
): Map<string, PropEntry> {
  if (ts.isTypeLiteralNode(type)) return collectMemberProps(type.members, ancestors);
  if (ts.isParenthesizedTypeNode(type)) return collectTypeProps(type.type, declarations, ancestors);
  if (ts.isIntersectionTypeNode(type)) {
    return new Map(type.types.flatMap((member) => [...collectTypeProps(member, declarations, ancestors)]));
  }
  if (ts.isTypeReferenceNode(type)) {
    return collectReferenceProps(type.typeName, type.typeArguments, declarations, ancestors);
  }
  return new Map();
}

/** Resolve a local declaration or literal-key Pick/Omit applied to it. */
function collectReferenceProps(
  name: ts.Node,
  typeArguments: readonly ts.TypeNode[] | undefined,
  declarations: PropsDeclarations,
  ancestors: ReadonlySet<PropsDeclaration>,
): Map<string, PropEntry> {
  if (!ts.isIdentifier(name)) return new Map();
  const declaration = declarations.get(name.text);
  if (declaration) return collectDeclarationProps(declaration, declarations, ancestors);

  const [base, keys] = typeArguments ?? [];
  if ((name.text !== 'Pick' && name.text !== 'Omit') || !base || !keys) return new Map();

  const keyTypes = ts.isUnionTypeNode(keys) ? keys.types : [keys];
  const pickedKeys = keyTypes.flatMap((key) =>
    ts.isLiteralTypeNode(key) && ts.isStringLiteral(key.literal) ? [key.literal.text] : []);
  if (pickedKeys.length !== keyTypes.length) return new Map();
  const names = new Set(pickedKeys);

  const props = collectTypeProps(base, declarations, ancestors);
  return new Map([...props].filter(([key]) => names.has(key) === (name.text === 'Pick')));
}

/** Convert only immediate named properties to schema entries. */
function collectMemberProps(
  members: readonly ts.TypeElement[],
  ancestors: ReadonlySet<PropsDeclaration>,
): Map<string, PropEntry> {
  const source = [...ancestors].at(-1)?.name.text ?? '';
  const inherited = ancestors.size > 1;
  const props = new Map<string, PropEntry>();
  for (const member of members) {
    if (!ts.isPropertySignature(member) || !member.type) continue;
    if (!ts.isIdentifier(member.name) && !ts.isStringLiteral(member.name)) continue;

    const name = member.name.text;
    if (name.startsWith('_')) continue;
    props.set(name, {
      name,
      type: member.type.getText(),
      required: !member.questionToken,
      description: '',
      deprecated: ts.getJSDocDeprecatedTag(member) !== undefined,
      inherited,
      source,
    });
  }
  return props;
}

/**
 * Parse slot entries from a Slots type block.
 */
function parseSlotsFromBlock(block: string): SlotEntry[] {
  const slots: SlotEntry[] = [];

  // Match slot lines: "  slotName?: Slot<'element'>;"
  const slotRegex = /^\s+(\w+)(\?)?\s*:\s*(.+?)\s*;/gm;

  let match: RegExpExecArray | null;
  while ((match = slotRegex.exec(block)) !== null) {
    const name = match[1]!;
    const isOptional = match[2] === '?';
    const typeText = match[3]!.trim();

    // Extract element from Slot<'element'>
    const elementMatch = typeText.match(/Slot<['"]([^'"]+)['"]/);
    const isNonNullable = typeText.includes('NonNullable');

    slots.push({
      name,
      type: elementMatch ? elementMatch[1]! : 'unknown',
      required: isNonNullable || !isOptional,
    });
  }

  return slots;
}

/**
 * Safely read a file, returning null on any error.
 */
function readFileSafe(filePath: string): string | null {
  try {
    if (!existsSync(filePath)) return null;
    return readFileSync(filePath, 'utf-8');
  } catch {
    return null;
  }
}
