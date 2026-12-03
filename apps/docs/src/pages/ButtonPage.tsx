import { useState } from "react";
import { Button } from "@editio-ui/react";
import { entries } from "../registry";
import { Block, Code, KeysTable, PageHeader, PropsTable } from "../ui";

type DressingId = "bare" | "underline" | "offset" | "pill";
type Dressing = { label: string; className: string | undefined; css: string };

// The CSS strings below must match the real rules in styles.css.
const dressings: Record<DressingId, Dressing> = {
  bare: { label: "Bare", className: undefined, css: `/* No class. This is the browser's own button. */` },
  underline: {
    label: "Underline",
    className: "dress-underline",
    css: `.dress-underline {
  font: italic 400 2.5rem/1 serif;
  background: none;
  border: 0;
  border-bottom: 2px solid currentColor;
  padding: 0 0 0.15em;
}`,
  },
  offset: {
    label: "Offset",
    className: "dress-offset",
    css: `.dress-offset {
  background: white;
  border: 2px solid black;
  box-shadow: 6px 6px 0 black;
  padding: 0.9rem 1.6rem;
}
.dress-offset:active {
  transform: translate(6px, 6px);
  box-shadow: none;
}`,
  },
  pill: {
    label: "Pill",
    className: "dress-pill",
    css: `.dress-pill {
  background: navy;
  color: white;
  border: 0;
  border-radius: 999px;
  padding: 0.9rem 2rem;
}`,
  },
};
const order: DressingId[] = ["bare", "underline", "offset", "pill"];

function DressingRoom() {
  const [id, setId] = useState<DressingId>("underline");
  const [disabled, setDisabled] = useState(false);
  const [presses, setPresses] = useState(0);
  const current = dressings[id];
  const jsx = `<Button${current.className ? ` className="${current.className}"` : ""}${disabled ? "\n  disabled" : ""}
  onClick={save}
>
  Save changes
</Button>`;

  return (
    <Block id="dressing" title="One button, four dressings">
      <p className="lede">
        Every button below is the same component. Only the <code>className</code>{" "}
        changes. Pick one and press it.
      </p>
      <div className="room">
        <fieldset className="picker">
          <legend>Dressing</legend>
          {order.map((key) => (
            <span className="choice" key={key}>
              <input type="radio" name="dressing" id={`dress-${key}`} value={key} checked={id === key} onChange={() => setId(key)} />
              <label htmlFor={`dress-${key}`}>{dressings[key].label}</label>
            </span>
          ))}
        </fieldset>
        <div className="stage">
          <Button className={current.className} disabled={disabled} onClick={() => setPresses((n) => n + 1)}>
            Save changes
          </Button>
          <p className="status" role="status">
            {presses === 0 ? "Not pressed yet" : `Pressed ${presses} ${presses === 1 ? "time" : "times"}`}
          </p>
          <div className="toggle">
            <input type="checkbox" id="disabled-toggle" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
            <label htmlFor="disabled-toggle">Disabled</label>
          </div>
        </div>
      </div>
      <div className="codepair">
        <figure>
          <figcaption>What you write</figcaption>
          <Code>{jsx}</Code>
        </figure>
        <figure>
          <figcaption>What styles it</figcaption>
          <Code>{current.css}</Code>
        </figure>
      </div>
    </Block>
  );
}

export function ButtonPage() {
  const entry = entries.find((e) => e.slug === "button")!;
  return (
    <>
      <PageHeader name={entry.name} summary={entry.summary} />
      <DressingRoom />
      <Block id="usage" title="Usage">
        <Code>{entry.usage}</Code>
      </Block>
      <Block id="reference" title="Reference">
        <PropsTable rows={entry.props} />
      </Block>
      <Block id="accessibility" title="Accessibility">
        <KeysTable rows={entry.keys} />
        <ul className="notes">
          {entry.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </Block>
      <Block id="styling" title="Styling hooks">
        <Code>{entry.styling}</Code>
      </Block>
    </>
  );
}
