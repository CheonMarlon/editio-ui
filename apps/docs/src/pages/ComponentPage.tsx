import { useState } from "react";
import { Button } from "@editio-ui/react";
import type { Entry } from "../registry";
import { Block, Code, KeysTable, PageHeader, PropsTable } from "../ui";

export function ComponentPage({ entry }: { entry: Entry }) {
  const [styled, setStyled] = useState(true);
  const { name, summary, Preview, usage, props, keys, notes, styling } = entry;
  return (
    <>
      <PageHeader name={name} summary={summary} />

      <Block id="preview" title="Preview">
        <div className="toggle-row" role="group" aria-label="Preview style">
          <Button className="seg" aria-pressed={styled} onClick={() => setStyled(true)}>
            Styled
          </Button>
          <Button className="seg" aria-pressed={!styled} onClick={() => setStyled(false)}>
            Bare
          </Button>
        </div>
        <div className="stage wide">
          <Preview styled={styled} />
        </div>
        <p className="note">
          {styled
            ? "Styled with CSS from this docs site."
            : "Bare is exactly what Editio renders by itself, with no class or style."}
        </p>
      </Block>

      <Block id="usage" title="Usage">
        <Code>{usage}</Code>
      </Block>

      <Block id="reference" title="Reference">
        <PropsTable rows={props} />
      </Block>

      <Block id="accessibility" title="Accessibility">
        <KeysTable rows={keys} />
        <ul className="notes">
          {notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </Block>

      <Block id="styling" title="Styling hooks">
        <Code>{styling}</Code>
      </Block>
    </>
  );
}
