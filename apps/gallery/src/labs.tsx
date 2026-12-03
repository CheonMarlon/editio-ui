import { useEffect, useRef, useState, type CSSProperties, type DragEvent, type ReactNode } from "react";

// Two plates are interactive instead of static: the halftone image lab and the
// type tester. Each hook returns the live stage, its controls, the markup that
// reproduces the current settings, and (for the tester) the CSS to go with it.

export type Lab = {
  html: string;
  css?: string;
  stage: ReactNode;
  controls: ReactNode;
  preview: ReactNode;
};

const px = (n: number) => `${+(n / 16).toFixed(3)}rem`;

/* ------------------------------------------------------------------ halftone */

const TONES = [
  ["accent", "Accent"],
  ["paper", "Paper"],
  ["hot", "Hot"],
] as const;
const RATIOS = ["4 / 3", "4 / 5", "1 / 1", "16 / 9"] as const;
type Tone = (typeof TONES)[number][0];

export function useHalftoneLab(): Lab {
  const [src, setSrc] = useState("plate.jpg");
  const [name, setName] = useState<string | null>(null);
  const [dot, setDot] = useState(8);
  const [contrast, setContrast] = useState(26);
  const [bright, setBright] = useState(1);
  const [tone, setTone] = useState<Tone>("accent");
  const [ratio, setRatio] = useState<string>("4 / 3");
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const blob = useRef<string | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => () => void (blob.current && URL.revokeObjectURL(blob.current)), []);

  function take(file?: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("That file is not an image.");
      return;
    }
    setError("");
    if (blob.current) URL.revokeObjectURL(blob.current);
    blob.current = URL.createObjectURL(file);
    setSrc(blob.current);
    setName(file.name);
  }

  function reset() {
    if (blob.current) URL.revokeObjectURL(blob.current);
    blob.current = null;
    setSrc("plate.jpg");
    setName(null);
    setError("");
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    take(e.dataTransfer.files[0]);
  };

  const figVars = [
    ratio !== "4 / 3" && `--ed-ratio: ${ratio}`,
    contrast !== 26 && `--ed-ht-contrast: ${contrast}`,
    bright !== 1 && `--ed-ht-bright: ${bright}`,
  ].filter(Boolean) as string[];

  const html = `<div class="ed-duo"${tone === "accent" ? "" : ` data-tone="${tone}"`} style="--ed-dot: ${dot}px">
  <figure class="ed-halftone"${figVars.length ? ` style="${figVars.join("; ")}"` : ""}>
    <img src="your-image.jpg" alt="" />
  </figure>
</div>`;

  const plate = (
    <div className="ed-duo" data-tone={tone === "accent" ? undefined : tone} style={{ "--ed-dot": `${dot}px` } as CSSProperties}>
      <figure
        className="ed-halftone"
        style={{ "--ed-ratio": ratio, "--ed-ht-contrast": contrast, "--ed-ht-bright": bright } as CSSProperties}
      >
        <img src={src} alt={name ? `Your image, ${name}, as a halftone` : "Studio-lit spheres as a halftone"} />
      </figure>
    </div>
  );

  const stage = (
    <div
      className="lab-drop"
      data-drag={drag ? "" : undefined}
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={onDrop}
    >
      {plate}
      <span className="lab-drop-msg" aria-hidden="true">Drop to halftone</span>
    </div>
  );

  const controls = (
    <div className="lab">
      <div className="lab-file">
        <input ref={input} type="file" accept="image/*" hidden onChange={(e) => take(e.target.files?.[0])} />
        <button type="button" className="lab-btn" data-primary onClick={() => input.current?.click()}>
          Choose image
        </button>
        {name && (
          <button type="button" className="lab-btn" onClick={reset}>
            Use sample
          </button>
        )}
        <span className="lab-name">{error || name || "Sample photo · or drop a file on the plate"}</span>
      </div>
      <Range label="Dot size" value={dot} min={3} max={20} step={1} unit="px" onChange={setDot} />
      <Range label="Contrast" value={contrast} min={8} max={40} step={1} onChange={setContrast} />
      <Range label="Brightness" value={bright} min={0.5} max={1.8} step={0.05} onChange={setBright} />
      <Select label="Plate" value={tone} onChange={(v) => setTone(v as Tone)} options={TONES.map(([v, l]) => [v, l])} />
      <Select label="Crop" value={ratio} onChange={setRatio} options={RATIOS.map((r) => [r, r.replace(" / ", " : ")])} />
    </div>
  );

  return { html, stage, controls, preview: plate };
}

/* --------------------------------------------------------------- type tester */

const ROLES = {
  display: { label: "Display", token: "--ed-font-display", size: 56, weight: 800, width: 116, track: -0.02, upper: true, italic: false, lead: 0.95 },
  swash: { label: "Swash", token: "--ed-font-swash", size: 64, weight: 500, width: 100, track: -0.01, upper: false, italic: true, lead: 1 },
  text: { label: "Text", token: "--ed-font-text", size: 32, weight: 400, width: 100, track: 0, upper: false, italic: false, lead: 1.3 },
  mono: { label: "Mono", token: "--ed-font-mono", size: 28, weight: 500, width: 100, track: 0.04, upper: false, italic: false, lead: 1.3 },
} as const;
type Role = keyof typeof ROLES;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function useTesterLab(): Lab {
  const [role, setRole] = useState<Role>("display");
  const [text, setText] = useState("Set in print");
  const [size, setSize] = useState<number>(ROLES.display.size);
  const [weight, setWeight] = useState<number>(ROLES.display.weight);
  const [width, setWidth] = useState<number>(ROLES.display.width);
  const [track, setTrack] = useState<number>(ROLES.display.track);
  const [upper, setUpper] = useState<boolean>(ROLES.display.upper);
  const [italic, setItalic] = useState<boolean>(ROLES.display.italic);

  function pick(r: Role) {
    const p = ROLES[r];
    setRole(r);
    setSize(p.size);
    setWeight(p.weight);
    setWidth(p.width);
    setTrack(p.track);
    setUpper(p.upper);
    setItalic(p.italic);
  }

  const r = ROLES[role];
  const style: CSSProperties = {
    fontFamily: `var(${r.token})`,
    fontSize: `${size}px`,
    fontWeight: weight,
    fontStretch: `${width}%`,
    fontStyle: italic ? "italic" : "normal",
    lineHeight: r.lead,
    letterSpacing: `${track}em`,
    textTransform: upper ? "uppercase" : "none",
  };

  const css = [
    ".specimen {",
    "  margin: 0;",
    `  font-family: var(${r.token});`,
    `  font-size: ${px(size)};`,
    `  font-weight: ${weight};`,
    width !== 100 ? `  font-stretch: ${width}%;` : "",
    italic ? "  font-style: italic;" : "",
    `  line-height: ${r.lead};`,
    track !== 0 ? `  letter-spacing: ${track}em;` : "",
    upper ? "  text-transform: uppercase;" : "",
    "}",
  ]
    .filter(Boolean)
    .join("\n");

  const html = `<p class="specimen">${esc(text.trim() || "Set in print").replace(/\n/g, "<br />")}</p>`;
  const shown = (
    <p className="specimen-out" style={style}>
      {(text || " ").split("\n").map((line, i, a) => (
        <span key={i}>
          {line}
          {i < a.length - 1 && <br />}
        </span>
      ))}
    </p>
  );

  const stage = (
    <div className="tester">
      <textarea
        className="tester-area"
        style={style}
        value={text}
        rows={2}
        spellCheck={false}
        aria-label="Specimen text"
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );

  const controls = (
    <div className="lab">
      <div className="lab-seg" role="group" aria-label="Font role">
        {(Object.keys(ROLES) as Role[]).map((k) => (
          <button key={k} type="button" aria-pressed={role === k} onClick={() => pick(k)}>
            {ROLES[k].label}
          </button>
        ))}
      </div>
      <Range label="Size" value={size} min={12} max={160} step={1} unit="px" onChange={setSize} />
      <Range label="Weight" value={weight} min={100} max={900} step={50} onChange={setWeight} />
      {role === "display" && <Range label="Width" value={width} min={62} max={125} step={1} unit="%" onChange={setWidth} />}
      <Range label="Tracking" value={track} min={-0.08} max={0.3} step={0.01} unit="em" onChange={setTrack} />
      <div className="lab-toggles">
        <label><input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /> Capitals</label>
        <label><input type="checkbox" checked={italic} onChange={(e) => setItalic(e.target.checked)} /> Italic</label>
      </div>
    </div>
  );

  return { html, css, stage, controls, preview: shown };
}

/* -------------------------------------------------------------- small inputs */

function Range(p: { label: string; value: number; min: number; max: number; step: number; unit?: string; onChange: (n: number) => void }) {
  return (
    <label className="lab-field">
      <span>
        {p.label}
        <b>{+p.value.toFixed(2)}{p.unit ?? ""}</b>
      </span>
      <input type="range" min={p.min} max={p.max} step={p.step} value={p.value} onChange={(e) => p.onChange(Number(e.target.value))} />
    </label>
  );
}

function Select(p: { label: string; value: string; options: (readonly [string, string])[]; onChange: (v: string) => void }) {
  return (
    <label className="lab-field">
      <span>{p.label}</span>
      <select value={p.value} onChange={(e) => p.onChange(e.target.value)}>
        {p.options.map(([v, l]) => (
          <option key={v} value={v}>{l}</option>
        ))}
      </select>
    </label>
  );
}
