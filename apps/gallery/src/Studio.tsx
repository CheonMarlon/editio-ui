import { useEffect, useState } from "react";
import { Input, RadioGroup } from "@editio-ui/react";
import { copyText, load, save } from "./hooks";

const THEMES = [
  { id: "mono", name: "Mono", note: "White, grey, black" },
  { id: "graphite", name: "Graphite", note: "Black, grey, off-white" },
  { id: "bone", name: "Bone", note: "Warm grey, soft black" },
  { id: "slate", name: "Slate", note: "Cool grey, blue-grey" },
  { id: "oxide", name: "Oxide", note: "Warm paper, brick" },
];

const COLORS: [string, string][] = [
  ["--ed-p-paper", "Paper"],
  ["--ed-p-ink", "Ink"],
  ["--ed-p-accent", "Accent"],
];

const SLIDERS: { v: string; label: string; min: number; max: number; step: number }[] = [
  { v: "--ed-dot", label: "Halftone dot", min: 3, max: 16, step: 1 },
  { v: "--ed-hair", label: "Hairline rule", min: 0.5, max: 2.5, step: 0.5 },
  { v: "--ed-thick", label: "Heavy rule", min: 2, max: 9, step: 1 },
  { v: "--ed-radius", label: "Corner radius", min: 0, max: 16, step: 1 },
];

const FONTS = {
  "--ed-font-display": [
    ["Archivo, extended grotesque", `"Archivo Variable", "Archivo", "Helvetica Neue", Arial, sans-serif`],
    ["Inter Tight, neutral grotesque", `"Inter Tight Variable", "Inter Tight", "Helvetica Neue", Arial, sans-serif`],
    ["Anton, condensed poster", `"Anton", "Archivo Variable", Impact, sans-serif`],
    ["Playfair Display, high contrast", `"Playfair Display Variable", "Playfair Display", Didot, Georgia, serif`],
    ["Fraunces, soft serif", `"Fraunces Variable", "Fraunces", Georgia, serif`],
    ["Newsreader, text serif", `"Newsreader Variable", "Newsreader", Georgia, serif`],
    ["Libre Caslon, old-style roman", `"Libre Caslon Text", Georgia, serif`],
  ],
  "--ed-font-swash": [
    ["Bodoni Moda italic", `"Bodoni Moda Variable", "Bodoni Moda", Didot, Georgia, serif`],
    ["Playfair Display italic", `"Playfair Display Variable", "Playfair Display", Didot, Georgia, serif`],
    ["Instrument Serif italic", `"Instrument Serif", "Bodoni Moda Variable", Georgia, serif`],
    ["Fraunces italic", `"Fraunces Variable", "Fraunces", Georgia, serif`],
    ["Libre Caslon italic", `"Libre Caslon Text", Georgia, serif`],
    ["Newsreader italic", `"Newsreader Variable", "Newsreader", Georgia, serif`],
  ],
  "--ed-font-text": [
    ["Newsreader", `"Newsreader Variable", "Newsreader", Georgia, serif`],
    ["Source Serif 4", `"Source Serif 4 Variable", "Source Serif 4", Georgia, serif`],
    ["Libre Caslon Text", `"Libre Caslon Text", Georgia, serif`],
    ["Fraunces", `"Fraunces Variable", "Fraunces", Georgia, serif`],
    ["Archivo (sans body)", `"Archivo Variable", "Archivo", Arial, sans-serif`],
    ["Inter Tight (sans body)", `"Inter Tight Variable", "Inter Tight", Arial, sans-serif`],
  ],
} as const;
const FONT_LABEL: Record<string, string> = {
  "--ed-font-display": "Display",
  "--ed-font-swash": "Swash italic",
  "--ed-font-text": "Text",
};

const MANAGED = [
  ...COLORS.map(([v]) => v),
  "--ed-p-on-accent",
  ...SLIDERS.map((s) => s.v),
  ...Object.keys(FONTS),
];
const EXPORTED = [...COLORS.map(([v]) => v), "--ed-p-on-accent", "--ed-hot", "--ed-font-display", "--ed-font-swash", "--ed-font-text", "--ed-hair", "--ed-thick", "--ed-radius", "--ed-dot"];

const root = () => document.documentElement;
// The CSS build may shorten #ffffff to #fff; colour inputs and the hex check want six digits.
const full = (s: string) => (/^#[0-9a-f]{3}$/i.test(s) ? "#" + [...s.slice(1)].map((c) => c + c).join("") : s);
const read = (name: string) => full(getComputedStyle(root()).getPropertyValue(name).trim());
const num = (s: string) => parseFloat(s) || 0;

function onColor(hex: string): string {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.45 ? "#0b0b0a" : "#ffffff";
}

type Saved = { theme: string; over: Record<string, string> };
const KEY = "editio.studio.v2"; // v2: themes were renamed, so old saves are ignored

export function applySaved() {
  const s = load<Saved>(KEY, { theme: "mono", over: {} });
  root().dataset.edTheme = s.theme;
  for (const [k, v] of Object.entries(s.over)) root().style.setProperty(k, v);
}

export function Studio({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [saved, setSaved] = useState<Saved>(() => load<Saved>(KEY, { theme: "mono", over: {} }));
  const [, force] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function commit(next: Saved) {
    setSaved(next);
    save(KEY, next);
    force((n) => n + 1);
  }

  function setVar(name: string, value: string, extra: Record<string, string> = {}) {
    const over = { ...saved.over, [name]: value, ...extra };
    for (const [k, v] of Object.entries(over)) root().style.setProperty(k, v);
    commit({ ...saved, over });
  }

  function setTheme(id: string) {
    for (const m of MANAGED) root().style.removeProperty(m);
    root().dataset.edTheme = id;
    commit({ theme: id, over: {} });
  }

  async function copyTokens() {
    const lines = EXPORTED.map((v) => `  ${v}: ${read(v)};`).join("\n");
    const ok = await copyText(`:root {\n${lines}\n}\n`);
    setCopied(ok);
    window.setTimeout(() => setCopied(false), 1600);
  }

  const fontIndex = (v: keyof typeof FONTS) => {
    const cur = saved.over[v];
    const i = FONTS[v].findIndex(([, stack]) => stack === cur);
    return i;
  };

  return (
    <aside className="studio" data-open={open ? "" : undefined} aria-label="Theme studio" aria-hidden={!open} inert={!open}>
      <header className="studio-head">
        <div>
          <p className="st-eyebrow">Theme studio</p>
          <h2 className="studio-title">Theme</h2>
        </div>
        <button type="button" className="tool" onClick={onClose}>Close</button>
      </header>

      <div className="studio-body">
        <section aria-labelledby="st-themes">
          <h3 className="st-h" id="st-themes">Preset</h3>
          <RadioGroup.Root aria-label="Theme" value={saved.theme} onValueChange={setTheme} className="themes">
            {THEMES.map((t) => (
              <label className="theme" key={t.id} data-ed-theme={t.id}>
                <RadioGroup.Item className="theme-in" value={t.id} />
                <span className="theme-sw" aria-hidden="true">
                  <b>Aa</b>
                  <i />
                </span>
                <span className="theme-t"><b>{t.name}</b><small>{t.note}</small></span>
              </label>
            ))}
          </RadioGroup.Root>
        </section>

        <section>
          <h3 className="st-h">Colour</h3>
          <div className="colors">
            {COLORS.map(([v, label]) => {
              const val = read(v);
              return (
                <label className="color" key={v}>
                  <span className="st-label">{label}</span>
                  <span className="color-in">
                    <input
                      type="color"
                      value={/^#[0-9a-f]{6}$/i.test(val) ? val : "#000000"}
                      onChange={(e) =>
                        setVar(v, e.target.value, v === "--ed-p-accent" ? { "--ed-p-on-accent": onColor(e.target.value) } : {})
                      }
                      aria-label={label}
                    />
                    <Input
                      className="st-hex"
                      aria-label={`${label} hex`}
                      value={val}
                      onValueChange={(t) => /^#[0-9a-f]{6}$/i.test(t) && setVar(v, t, v === "--ed-p-accent" ? { "--ed-p-on-accent": onColor(t) } : {})}
                    />
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        <section>
          <h3 className="st-h">Type</h3>
          <div className="selects">
            {(Object.keys(FONTS) as (keyof typeof FONTS)[]).map((v) => (
              <label key={v} className="sel">
                <span className="st-label">{FONT_LABEL[v]}</span>
                <select
                  value={fontIndex(v)}
                  onChange={(e) => {
                    const i = Number(e.target.value);
                    if (i < 0) {
                      root().style.removeProperty(v);
                      const over = { ...saved.over };
                      delete over[v];
                      commit({ ...saved, over });
                    } else setVar(v, FONTS[v][i]![1]);
                  }}
                >
                  <option value={-1}>Theme default</option>
                  {FONTS[v].map(([name], i) => (
                    <option key={name} value={i}>{name}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </section>

        <section>
          <h3 className="st-h">Print</h3>
          <div className="sliders">
            {SLIDERS.map((s) => {
              const val = num(read(s.v));
              return (
                <label key={s.v} className="slider">
                  <span className="st-label">{s.label}<b>{val}px</b></span>
                  <input type="range" min={s.min} max={s.max} step={s.step} value={val} onChange={(e) => setVar(s.v, `${e.target.value}px`)} />
                </label>
              );
            })}
          </div>
        </section>
      </div>

      <footer className="studio-foot">
        <button type="button" className="tool" data-primary onClick={copyTokens}>{copied ? "Copied" : "Copy tokens"}</button>
        <button type="button" className="tool" onClick={() => setTheme(saved.theme)}>Reset</button>
      </footer>
    </aside>
  );
}
