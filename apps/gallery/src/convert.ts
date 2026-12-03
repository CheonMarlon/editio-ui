// Turns a variant's HTML into the same markup written with Editio's React
// components. The snippets are authored in a strict XHTML style (self-closed
// void tags, double-quoted attributes) so a small tokenizer is enough.

const VOID = new Set(["input", "hr", "img", "br", "path", "circle", "rect", "line"]);

const RENAME: Record<string, string> = {
  class: "className",
  for: "htmlFor",
  maxlength: "maxLength",
  readonly: "readOnly",
  tabindex: "tabIndex",
  autocomplete: "autoComplete",
  datetime: "dateTime",
  colspan: "colSpan",
  rowspan: "rowSpan",
};
const NUMERIC = new Set(["rows", "cols", "maxLength", "tabIndex"]);

type Attr = [name: string, value: string | null];

function parseAttrs(src: string): Attr[] {
  const out: Attr[] = [];
  const re = /([^\s=/"]+)(?:="([^"]*)")?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) out.push([m[1] as string, m[2] ?? null]);
  return out;
}

const get = (attrs: Attr[], name: string) => attrs.find(([n]) => n === name)?.[1];
const has = (attrs: Attr[], name: string) => attrs.some(([n]) => n === name);
const camel = (s: string) => s.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

function styleObject(value: string): string {
  let custom = false;
  const pairs = value
    .split(";")
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      const i = p.indexOf(":");
      const prop = p.slice(0, i).trim();
      if (prop.startsWith("--")) custom = true;
      const key = prop.startsWith("--") ? JSON.stringify(prop) : camel(prop);
      return `${key}: ${JSON.stringify(p.slice(i + 1).trim())}`;
    });
  // Custom properties are not in CSSProperties, so TypeScript needs the cast.
  return custom ? `{{ ${pairs.join(", ")} } as CSSProperties}` : `{{ ${pairs.join(", ")} }}`;
}

function printAttrs(attrs: Attr[]): string {
  return attrs
    .map(([rawName, value]) => {
      let name = rawName;
      if (RENAME[name]) name = RENAME[name] as string;
      else if (name.includes("-") && !name.startsWith("aria-") && !name.startsWith("data-")) name = camel(name);
      if (value === null) return name;
      if (name === "style") return `style=${styleObject(value)}`;
      if (NUMERIC.has(name)) return `${name}={${value}}`;
      return `${name}="${value}"`;
    })
    .join(" ");
}

export type Converted = { jsx: string; components: string[] };

export function htmlToReact(html: string): Converted {
  const used = new Set<string>();
  const stack: string[] = [];

  // Radios: the group owns the value, so find the checked item first.
  const checkedRadio = /<input[^>]*type="radio"[^>]*\schecked[\s/>][^>]*>/.exec(html);
  const defaultRadio = checkedRadio ? /\svalue="([^"]*)"/.exec(checkedRadio[0])?.[1] : undefined;

  const parts = html.split(/(<\/?[a-zA-Z][^>]*>)/);
  let out = "";
  for (const part of parts) {
    if (!part.startsWith("<")) {
      out += part;
      continue;
    }
    const closing = part.startsWith("</");
    const m = /^<\/?([a-zA-Z][\w:-]*)([\s\S]*?)(\/?)>$/.exec(part);
    if (!m) {
      out += part;
      continue;
    }
    const tag = m[1] as string;
    const body = (m[2] as string).trim();
    const selfClose = m[3] === "/" || VOID.has(tag);

    if (closing) {
      if (VOID.has(tag)) continue;
      out += `</${stack.pop() ?? tag}>`;
      continue;
    }

    let attrs = parseAttrs(body);
    let name = tag;
    const type = get(attrs, "type");
    const role = get(attrs, "role");
    const drop = (...names: string[]) => (attrs = attrs.filter(([n]) => !names.includes(n)));

    if (tag === "button") name = "Button";
    else if (tag === "textarea") name = "Textarea";
    else if (tag === "hr") name = "Separator";
    else if (tag === "input" && type === "checkbox") {
      name = role === "switch" ? "Switch" : "Checkbox";
      drop("type", "role");
      attrs = attrs.map(([n, v]) => (n === "checked" ? ["defaultChecked", v] : [n, v]));
    } else if (tag === "input" && type === "radio") {
      name = "RadioGroup.Item";
      drop("type", "name", "checked");
    } else if (tag === "input") name = "Input";
    else if (tag === "div" && role === "radiogroup") {
      name = "RadioGroup.Root";
      drop("role");
      if (defaultRadio) attrs.push(["defaultValue", defaultRadio]);
    } else if (tag === "div" && role === "separator") {
      name = "Separator";
      const vertical = get(attrs, "aria-orientation") === "vertical";
      drop("role", "aria-orientation");
      if (vertical) attrs.unshift(["orientation", "vertical"]);
    }

    if (name !== tag) used.add(name.split(".")[0] as string);
    const printed = printAttrs(attrs);
    out += `<${name}${printed ? " " + printed : ""}${selfClose ? " />" : ">"}`;
    if (!selfClose) stack.push(name);
  }

  // Elements that were authored as an empty open/close pair become self-closing.
  out = out.replace(/<(Separator|Textarea)([^>]*)><\/\1>/g, "<$1$2 />");

  return { jsx: out.trim(), components: [...used].sort() };
}

export function reactSnippet(html: string): string {
  const { jsx, components } = htmlToReact(html);
  const wrapped =
    countRoots(jsx) > 1
      ? `<>\n${jsx.split("\n").map((l) => "  " + l).join("\n")}\n</>`
      : jsx;
  const body = wrapped.split("\n").map((l, i) => (i === 0 ? l : "    " + l)).join("\n");
  const typeImport = jsx.includes("as CSSProperties") ? `import type { CSSProperties } from "react";\n` : "";
  const imports = components.length ? `import { ${components.join(", ")} } from "@editio-ui/react";\n` : "";
  return `${typeImport}${imports}import "@editio-ui/react/editorial.css";\n\nexport function Example() {\n  return (\n    ${body}\n  );\n}\n`;
}

/** Number of top-level elements in a JSX string. */
function countRoots(jsx: string): number {
  let depth = 0;
  let roots = 0;
  for (const m of jsx.matchAll(/<(\/?)([A-Za-z][\w.]*)[^>]*?(\/?)>/g)) {
    const closing = m[1] === "/";
    const self = m[3] === "/";
    if (closing) depth -= 1;
    else {
      if (depth === 0) roots += 1;
      if (!self) depth += 1;
    }
  }
  return roots;
}
