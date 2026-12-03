// Pulls individual `/* @variant id */ … /* @end */` blocks out of editorial.css,
// so each plate can offer exactly the CSS it needs.

export function parseBlocks(css: string): Map<string, string> {
  const blocks = new Map<string, string>();
  const re = /\/\*\s*@variant\s+([\w/-]+)\s*\*\/([\s\S]*?)\/\*\s*@end\s*\*\//g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(css))) blocks.set(m[1] as string, (m[2] as string).trim());
  return blocks;
}

export function cssFor(blocks: Map<string, string>, ids: string[]): string {
  return ids
    .map((id) => blocks.get(id))
    .filter((b): b is string => Boolean(b))
    .join("\n\n");
}
