import { useMemo, useState, type MouseEvent, type ReactNode } from "react";
import editorialCss from "@editio-ui/react/editorial.css?raw";
import type { CodeView } from "./CodeModal";
import type { Variant } from "./data";
import { categories } from "./data";
import { reactSnippet } from "./convert";
import { cssFor, parseBlocks } from "./cssblocks";
import { copyText } from "./hooks";
import { useHalftoneLab, useTesterLab } from "./labs";

const blocks = parseBlocks(editorialCss);
export const knownBlocks = blocks;
const tokensCss = blocks.get("tokens") ?? "";

type Kind = "html" | "css" | "react";
type Props = { v: Variant; no: number; span: number; onCode: (view: CodeView) => void };
type FrameProps = Props & {
  lab?: boolean;
  html: string;
  css: string;
  stage: ReactNode;
  preview: ReactNode;
  controls?: ReactNode;
  /** Restarts an entrance animation. */
  onReplay?: () => void;
};

function Frame({ v, no, span, onCode, lab, html, css, stage, controls, preview, onReplay }: FrameProps) {
  const [copied, setCopied] = useState<Kind | "fail" | null>(null);
  const react = useMemo(() => reactSnippet(html), [html]);
  const code = { html, css, react };
  const id = v.id.replace("/", "-");

  async function copy(k: Kind) {
    const ok = await copyText(code[k]);
    setCopied(ok ? k : "fail");
    window.setTimeout(() => setCopied(null), 1600);
  }

  function open() {
    const cat = categories.find((c) => c.id === v.cat)?.label ?? v.cat;
    onCode({
      title: v.name,
      path: [cat, v.name],
      preview,
      files: [
        { id: "html", name: "index.html", lang: "html", code: html },
        {
          id: "css",
          name: "styles.css",
          lang: "css",
          code: css || "/* No component CSS: this plate only uses the tokens. */",
          note: "Needs tokens.css as well: every value here reads those custom properties.",
        },
        { id: "react", name: "Example.tsx", lang: "tsx", code: react },
        { id: "tokens", name: "tokens.css", lang: "css", code: tokensCss, note: "Theme tokens. Change a value and every component follows." },
      ],
    });
  }

  // Previews are real HTML. Keep links from navigating the page.
  function guard(e: MouseEvent<HTMLElement>) {
    if ((e.target as HTMLElement).closest("a")) e.preventDefault();
  }

  const label = (k: Kind) => (k === "react" ? "React" : k.toUpperCase());

  return (
    <article className="plate" id={id} style={{ gridColumn: `span ${span}` }}>
      <header className="plate-head">
        <span className="plate-no">{String(no).padStart(2, "0")}</span>
        <h3>{v.name}</h3>
      </header>

      <div
        className="stage"
        data-bare={v.bare ? "" : undefined}
        data-fill={v.fill ? "" : undefined}
        data-lab={lab ? "" : undefined}
        data-tall={v.tall ? "" : undefined}
        data-span={span}
        onClick={guard}
        onSubmit={(e) => e.preventDefault()}
      >
        {stage}
      </div>

      {controls}

      <p className="plate-note">{v.note}</p>

      <div className="plate-bar" role="toolbar" aria-label={`${v.name} code`}>
        <button type="button" className="tool" data-primary onClick={open}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4" />
          </svg>
          View code
        </button>
        {(["html", "css", "react"] as const).map((k) => (
          <button key={k} type="button" className="tool" onClick={() => copy(k)}>
            {copied === k ? "Copied" : `Copy ${label(k)}`}
          </button>
        ))}
        {onReplay && (
          <button type="button" className="tool" onClick={onReplay}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M13.5 8a5.5 5.5 0 1 1-1.8-4.07M13 1.5v3h-3" />
            </svg>
            Replay
          </button>
        )}
        <span className="sr-only" role="status">
          {copied === "fail" ? "Copy failed" : copied ? "Copied to clipboard" : ""}
        </span>
      </div>
    </article>
  );
}

function Static(p: Props) {
  const css = useMemo(() => cssFor(blocks, p.v.css), [p.v]);
  // Entrance animations run once. Changing the key remounts the markup so they run again.
  const [run, setRun] = useState(0);
  const markup = <div className="stage-in" key={run} dangerouslySetInnerHTML={{ __html: p.v.html }} />;
  return (
    <Frame
      {...p}
      html={p.v.html}
      css={css}
      stage={markup}
      preview={markup}
      onReplay={p.v.replay ? () => setRun((n) => n + 1) : undefined}
    />
  );
}

function HalftonePlate(p: Props) {
  const lab = useHalftoneLab();
  const css = useMemo(() => cssFor(blocks, p.v.css), [p.v]);
  return <Frame {...p} lab html={lab.html} css={css} stage={lab.stage} controls={lab.controls} preview={lab.preview} />;
}

function TesterPlate(p: Props) {
  const lab = useTesterLab();
  return <Frame {...p} lab html={lab.html} css={(lab.css ?? "").trim()} stage={lab.stage} controls={lab.controls} preview={lab.preview} />;
}

export function Plate(p: Props) {
  if (p.v.lab === "halftone") return <HalftonePlate {...p} />;
  if (p.v.lab === "tester") return <TesterPlate {...p} />;
  return <Static {...p} />;
}
