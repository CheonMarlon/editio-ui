import { useEffect, useMemo, useRef, useState } from "react";
import { Input } from "@editio-ui/react";
import { categories, groups, variants, type CatId, type Variant } from "./data";
import { CodeModal, type CodeView } from "./CodeModal";
import { useCols, useRoute } from "./hooks";
import { Plate } from "./Plate";
import { Studio, applySaved } from "./Studio";
import { Docs, docPages } from "./Docs";

applySaved();

const total = variants.length;
const byCat = (id: CatId) => variants.filter((v) => v.cat === id);
const catIndex = (id: string) => categories.findIndex((c) => c.id === id);

/** Fill each row of the plate grid: a plate that would overflow starts a new row, the last one stretches. */
function fillSpans(items: Variant[], cols: number): number[] {
  let col = 0;
  return items.map((v, i) => {
    let s = Math.min(v.span ?? 1, cols);
    if (col + s > cols) col = 0;
    if (i === items.length - 1) s = cols - col;
    col = (col + s) % cols;
    return s;
  });
}

function Plates({ items, cols, onCode }: { items: Variant[]; cols: number; onCode: (v: CodeView) => void }) {
  const spans = fillSpans(items, cols);
  return (
    <div className="plates" style={{ ["--cols" as string]: cols }}>
      {items.map((v, i) => (
        <Plate key={v.id} v={v} no={i + 1} span={spans[i] ?? 1} onCode={onCode} />
      ))}
    </div>
  );
}

function Side({ current, docPage }: { current: string | null; docPage: string | null }) {
  return (
    <nav className="side" aria-label="Components">
      <a className="side-link" href="#/" aria-current={current === null ? "page" : undefined}>
        <span>Overview</span>
      </a>
      <section>
        <h2 className="side-h">Documentation</h2>
        <ul>
          {docPages.map((d) => {
            const active = current === "docs" && (docPage ?? "") === d.id;
            return (
              <li key={d.id}>
                <a className="side-link" href={d.id ? `#/docs/${d.id}` : "#/docs"} aria-current={active ? "page" : undefined}>
                  <span>{d.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
      {groups.map((g) => (
        <section key={g.label}>
          <h2 className="side-h">{g.label}</h2>
          <ul>
            {g.items.map((id) => {
              const c = categories[catIndex(id)]!;
              return (
                <li key={id}>
                  <a className="side-link" href={`#/${id}`} aria-current={current === id ? "page" : undefined}>
                    <span>{c.label}</span>
                    <small>{byCat(id).length}</small>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </nav>
  );
}

function Home({ onStudio }: { onStudio: () => void }) {
  return (
    <div className="home">
      <header className="home-head">
        <p className="eyebrow">Open source · MIT</p>
        <h1 className="home-title" id="page-title" tabIndex={-1}>
          Editorial UI components, in <em>plain CSS</em>.
        </h1>
        <p className="home-lede">
          Buttons, forms, accordions, tabs, charts, timelines and animated type, all with the look of a printed page.
          They sit on native elements, so there is nothing to learn but a class and a data attribute. Copy one
          component, or take the whole sheet and change the tokens.
        </p>
        <div className="home-cta">
          <a className="ed-btn" data-variant="offset" href="#/buttons">Browse components</a>
          <a className="ed-btn" data-variant="rule" href="#/docs/installation">Get started</a>
          <button type="button" className="ed-btn" data-variant="rule" onClick={onStudio}>Open theme studio</button>
        </div>
      </header>

      <section className="steps" aria-label="How it works">
        <article>
          <p className="eyebrow">01 · Import</p>
          <pre><code>{`import "@editio-ui/react/editorial.css";`}</code></pre>
        </article>
        <article>
          <p className="eyebrow">02 · Use</p>
          <pre><code>{`<button class="ed-btn"\n  data-variant="offset">`}</code></pre>
        </article>
        <article>
          <p className="eyebrow">03 · Theme</p>
          <pre><code>{`<html data-ed-theme="mono">`}</code></pre>
        </article>
      </section>

      <section aria-labelledby="contents">
        <h2 className="section-h" id="contents">Contents</h2>
        <ul className="ed-toc home-toc">
          {categories.map((c) => (
            <li key={c.id}>
              <a href={`#/${c.id}`}>{c.label}</a>
              <span className="ed-toc__dots" />
              <span>{String(byCat(c.id).length).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
        <p className="home-count">{total} components across {categories.length} sections. Interactive, animated, and still plain CSS. Five themes, every token editable.</p>
      </section>
    </div>
  );
}

function Pager({ id }: { id: CatId }) {
  const i = catIndex(id);
  const prev = categories[i - 1];
  const next = categories[i + 1];
  return (
    <nav className="pager" aria-label="Sections">
      {prev ? (
        <a href={`#/${prev.id}`} rel="prev"><small>Previous</small>{prev.label}</a>
      ) : (
        <span />
      )}
      {next && (
        <a href={`#/${next.id}`} rel="next"><small>Next</small>{next.label}</a>
      )}
    </nav>
  );
}

function Category({ id, cols, plate, onCode }: { id: CatId; cols: number; plate: string | null; onCode: (v: CodeView) => void }) {
  const c = categories[catIndex(id)]!;
  const items = byCat(id);

  useEffect(() => {
    if (!plate) return;
    document.getElementById(`${id}-${plate}`)?.scrollIntoView({ block: "start" });
  }, [id, plate]);

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">{String(catIndex(id) + 1).padStart(2, "0")} · {items.length} components</p>
        <h1 id="page-title" tabIndex={-1}>{c.label}</h1>
        <p>{c.blurb}</p>
      </header>
      <Plates items={items} cols={cols} onCode={onCode} />
      <Pager id={id} />
    </div>
  );
}

function Results({ q, cols, onCode }: { q: string; cols: number; onCode: (v: CodeView) => void }) {
  const needle = q.toLowerCase();
  const found = categories
    .map((c) => ({ c, items: byCat(c.id).filter((v) => `${v.name} ${v.note} ${c.label}`.toLowerCase().includes(needle)) }))
    .filter((g) => g.items.length);
  const n = found.reduce((a, g) => a + g.items.length, 0);
  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Search · {n} {n === 1 ? "result" : "results"}</p>
        <h1 id="page-title" tabIndex={-1}>“{q}”</h1>
      </header>
      {n === 0 && <p className="empty">Nothing matches. Try “rule”, “dot” or “column”.</p>}
      {found.map(({ c, items }) => (
        <section key={c.id} className="result-group" aria-labelledby={`r-${c.id}`}>
          <h2 className="section-h" id={`r-${c.id}`}>{c.label}</h2>
          <Plates items={items} cols={cols} onCode={onCode} />
        </section>
      ))}
    </div>
  );
}

export function App() {
  const cols = useCols();
  const route = useRoute();
  const [query, setQuery] = useState("");
  const [studio, setStudio] = useState(false);
  const [view, setView] = useState<CodeView | null>(null);
  const find = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const q = query.trim();
  const cat = categories.some((c) => c.id === route.cat) ? (route.cat as CatId) : null;
  const docs = route.cat === "docs" && !q;
  const docTitle = docPages.find((d) => d.id === (route.plate ?? ""))?.label ?? "Introduction";
  const title = q ? `Search: ${q}` : docs ? `Docs: ${docTitle}` : cat ? categories[catIndex(cat)]!.label : "Overview";

  useEffect(() => {
    document.title = `${title} · Editio Editorial`;
  }, [title]);

  // New page: back to the top, and put focus on the page heading for keyboard and screen reader users.
  useEffect(() => {
    if (route.plate && !docs) return;
    window.scrollTo({ top: 0 });
    document.getElementById("page-title")?.focus({ preventScroll: true });
  }, [cat, docs, route.plate]);

  // Following any link leaves the search.
  useEffect(() => setQuery(""), [route.cat, route.plate]);

  // Typing in the search box swaps the page but must keep focus in the box.
  useEffect(() => {
    if (q) window.scrollTo({ top: 0 });
  }, [q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || t.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      find.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function openStudio() {
    trigger.current = document.activeElement as HTMLElement;
    setStudio(true);
  }
  function closeStudio() {
    setStudio(false);
    trigger.current?.focus();
  }

  const page = useMemo(() => {
    if (q) return <Results q={q} cols={cols} onCode={setView} />;
    if (docs) return <Docs page={route.plate} />;
    if (cat) return <Category id={cat} cols={cols} plate={route.plate} onCode={setView} />;
    return <Home onStudio={openStudio} />;
  }, [q, cat, docs, cols, route.plate]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <a className="ed-nav__brand top-brand" href="#/" onClick={() => setQuery("")}><i>Edi</i>tio</a>
        <div className="top-find">
          <label className="sr-only" htmlFor="find">Search components</label>
          <Input
            id="find"
            ref={find}
            type="search"
            placeholder="Search components"
            value={query}
            onValueChange={setQuery}
            onKeyDown={(e) => e.key === "Escape" && setQuery("")}
          />
          <kbd aria-hidden="true">/</kbd>
        </div>
        <button type="button" className="tool top-theme" onClick={openStudio}>
          <span className="top-dot" aria-hidden="true" />
          Theme
        </button>
      </header>

      <div className="shell">
        <Side current={q ? "search" : docs ? "docs" : cat} docPage={route.plate} />
        <main id="main" className="main">
          {page}
          <footer className="colophon">
            <p>
              <b>Editio Editorial</b> is the design layer of Editio. The React parts give you native, accessible
              elements; this stylesheet gives them a printed look.
            </p>
            <p>Archivo, Bodoni Moda, Newsreader and JetBrains Mono. MIT licence.</p>
          </footer>
        </main>
      </div>

      <Studio open={studio} onClose={closeStudio} />
      {studio && <div className="scrim" onClick={closeStudio} aria-hidden="true" />}
      <CodeModal view={view} onClose={() => setView(null)} />
    </>
  );
}
