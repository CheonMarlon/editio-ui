import type { ReactNode } from "react";

// A small tokenizer for the three languages the code viewer shows. It is not a
// parser: it only has to colour Editio's own snippets and the CSS blocks.

export type Lang = "html" | "css" | "tsx";
type Tok = [cls: string, text: string];

function html(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  let inTag = false;
  while (i < src.length) {
    const rest = src.slice(i);
    let m: RegExpExecArray | null;
    if (!inTag) {
      if ((m = /^<!--[\s\S]*?-->/.exec(rest))) out.push(["com", m[0]]);
      else if ((m = /^(<\/?)([A-Za-z][\w.:-]*)/.exec(rest))) {
        out.push(["pun", m[1]!], ["tag", m[2]!]);
        inTag = true;
      } else if ((m = /^[^<]+|^</.exec(rest))) out.push(["txt", m[0]]);
    } else if ((m = /^\/?>/.exec(rest))) {
      out.push(["pun", m[0]]);
      inTag = false;
    } else if ((m = /^"[^"]*"|^'[^']*'/.exec(rest))) out.push(["str", m[0]]);
    else if ((m = /^[\w:-]+/.exec(rest))) out.push(["att", m[0]]);
    else if ((m = /^\s+/.exec(rest))) out.push(["txt", m[0]]);
    else {
      m = /^[\s\S]/.exec(rest);
      out.push(["pun", m![0]]);
    }
    i += m![0].length;
  }
  return out;
}

/** Index of the first `{`, `;` or `}` outside quotes and parentheses, or -1. */
function stop(src: string, from: number): number {
  let quote = "";
  let depth = 0;
  for (let i = from; i < src.length; i++) {
    const c = src[i]!;
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
    } else if (c === '"' || c === "'") quote = c;
    else if (c === "(") depth++;
    else if (c === ")") depth--;
    else if (depth <= 0 && (c === "{" || c === ";" || c === "}")) return i;
  }
  return -1;
}

function selector(text: string): Tok[] {
  const out: Tok[] = [];
  const re = /(\.[\w-]+)|(#[\w-]+)|(::?[\w-]+(?:\([^)]*\))?)|(\[[^\]]*\])|(@[\w-]+)|([\s\S])/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m[1]) out.push(["cls", m[1]]);
    else if (m[2]) out.push(["cls", m[2]]);
    else if (m[3]) out.push(["fn", m[3]]);
    else if (m[4]) out.push(["att", m[4]]);
    else if (m[5]) out.push(["kw", m[5]]);
    else out.push(["txt", m[6]!]);
  }
  return out;
}

function value(text: string): Tok[] {
  const out: Tok[] = [];
  const re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|%|deg|s|ms|vw|vh|fr|ch)?\b)|(--[\w-]+)|([\w-]+)(?=\()|([\s\S])/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m[1]) out.push(["str", m[1]]);
    else if (m[2] || m[3]) out.push(["num", (m[2] || m[3])!]);
    else if (m[4]) out.push(["var", m[4]]);
    else if (m[5]) out.push(["fn", m[5]]);
    else out.push(["txt", m[6]!]);
  }
  return out;
}

function css(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const rest = src.slice(i);
    let m: RegExpExecArray | null;
    if ((m = /^\s+/.exec(rest))) out.push(["txt", m[0]]);
    else if ((m = /^\/\*[\s\S]*?\*\//.exec(rest))) out.push(["com", m[0]]);
    else if ((m = /^[{};]/.exec(rest))) out.push(["pun", m[0]]);
    else {
      const end = stop(src, i);
      const chunk = src.slice(i, end === -1 ? src.length : end);
      if (end !== -1 && src[end] === "{") out.push(...selector(chunk));
      else {
        const colon = chunk.indexOf(":");
        if (colon === -1) out.push(["txt", chunk]);
        else {
          const name = chunk.slice(0, colon);
          out.push([name.trim().startsWith("--") ? "var" : "prop", name], ["pun", ":"], ...value(chunk.slice(colon + 1)));
        }
      }
      i += chunk.length;
      continue;
    }
    i += m![0].length;
  }
  return out;
}

function tsx(src: string): Tok[] {
  const out: Tok[] = [];
  const re =
    /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(<\/?)([A-Za-z][\w.]*)|(\b(?:import|from|export|function|return|const|let|type|default|as)\b)|([A-Za-z-]+)(?==)|(\b\d+\b)|([\s\S])/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m[1]) out.push(["com", m[1]]);
    else if (m[2]) out.push(["str", m[2]]);
    else if (m[3]) out.push(["pun", m[3]], [/^[A-Z]/.test(m[4]!) ? "cls" : "tag", m[4]!]);
    else if (m[5]) out.push(["kw", m[5]]);
    else if (m[6]) out.push(["att", m[6]]);
    else if (m[7]) out.push(["num", m[7]]);
    else out.push(["txt", m[8]!]);
  }
  return out;
}

const tokenizers: Record<Lang, (s: string) => Tok[]> = { html, css, tsx };

/** One array of React nodes per line, so the viewer can number them. */
export function highlight(code: string, lang: Lang): ReactNode[][] {
  const lines: ReactNode[][] = [[]];
  let key = 0;
  for (const [cls, text] of tokenizers[lang](code)) {
    const parts = text.split("\n");
    parts.forEach((part, i) => {
      if (i > 0) lines.push([]);
      if (part) lines[lines.length - 1]!.push(<span key={key++} className={`tk-${cls}`}>{part}</span>);
    });
  }
  // A trailing newline should not render as an extra empty line.
  if (lines.length > 1 && lines[lines.length - 1]!.length === 0) lines.pop();
  return lines;
}
