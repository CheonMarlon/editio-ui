import { useState, type ReactNode } from "react";
import { copyText, load, save } from "./hooks";
import { PACKAGE } from "./docs-config";

/* ------------------------------------------------------------ building blocks */

function Code({ children, lang = "bash" }: { children: string; lang?: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    setDone(await copyText(children));
    window.setTimeout(() => setDone(false), 1600);
  }
  return (
    <div className="doc-code">
      <div className="doc-code-bar">
        <span>{lang}</span>
        <button type="button" onClick={copy}>{done ? "Copied" : "Copy"}</button>
      </div>
      <pre tabIndex={0}><code>{children}</code></pre>
    </div>
  );
}

const MANAGERS = ["npm", "pnpm", "yarn", "bun"] as const;
type Manager = (typeof MANAGERS)[number];

const verbs: Record<Manager, (pkgs: string, dev: boolean) => string> = {
  npm: (p, d) => `npm install ${d ? "-D " : ""}${p}`,
  pnpm: (p, d) => `pnpm add ${d ? "-D " : ""}${p}`,
  yarn: (p, d) => `yarn add ${d ? "-D " : ""}${p}`,
  bun: (p, d) => `bun add ${d ? "-d " : ""}${p}`,
};

/** Install command with a package-manager switcher. The choice is remembered. */
function Install({ pkgs, dev = false }: { pkgs: string; dev?: boolean }) {
  const [pm, setPm] = useState<Manager>(() => load<Manager>("editio-pm", "npm"));
  function pick(m: Manager) {
    setPm(m);
    save("editio-pm", m);
  }
  return (
    <div className="doc-pm">
      <div className="doc-pm-tabs" role="group" aria-label="Package manager">
        {MANAGERS.map((m) => (
          <button key={m} type="button" aria-pressed={pm === m} onClick={() => pick(m)}>{m}</button>
        ))}
      </div>
      <Code>{verbs[pm](pkgs, dev)}</Code>
    </div>
  );
}

function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="ed-note doc-note" aria-label={title}>
      <p className="ed-note__label">{title}</p>
      <div>{children}</div>
    </aside>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="doc-sec" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="doc-table" role="region" aria-label="Reference table" tabIndex={0}>
      <table>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const c = (s: string) => <code>{s}</code>;

/* --------------------------------------------------------------------- pages */

function Introduction() {
  return (
    <>
      <p className="doc-lede">
        Editio is an open-source React library with two parts that work together or alone: a set of small,
        accessible, unstyled components, and a plain-CSS design layer that gives native HTML elements the look of a
        printed page.
      </p>
      <p>Explore the <a href="https://editio-ui.vercel.app/">live gallery</a>, install from <a href="https://www.npmjs.com/package/@editio-ui/react">npm</a>, or contribute on <a href="https://github.com/CheonMarlon/editio-ui">GitHub</a>. The gallery includes both React primitives and CSS-only editorial patterns.</p>
      <Section id="parts" title="What is in the box">
        <Table
          head={["Part", "What it is", "Needs JavaScript?"]}
          rows={[
            ["Components", "Button, Checkbox, Switch, Radio Group, Input, Textarea, Separator. Native elements with correct behaviour and no styling.", "Yes, React 18 or later"],
            ["Editorial CSS", "One stylesheet with buttons, form controls, rules, backgrounds, type pieces, accordions, tabs, feedback states, motion and page-sized layouts.", "No"],
          ]}
        />
      </Section>
      <Section id="who" title="Who it is for">
        <p>
          Anyone building a site that should feel designed rather than assembled: publications, portfolios, studios,
          documentation, landing pages. Use the components for behaviour you can trust, the stylesheet for a look you
          do not have to invent, or either one without the other.
        </p>
      </Section>
      <Section id="example" title="A first look">
        <Code lang="tsx">{`import { Button } from "${PACKAGE}";
import "${PACKAGE}/editorial.css";

export default function Subscribe() {
  return (
    <Button className="ed-btn" data-variant="offset">
      Subscribe
    </Button>
  );
}`}</Code>
        <p>
          That is the whole idea. The component is a real <code>&lt;button&gt;</code>; the look is one class and one
          data attribute. Browse the sidebar to see every piece, with live previews and copyable HTML, CSS and React.
        </p>
      </Section>
      <Section id="principles" title="Principles">
        <ul className="doc-list">
          <li><b>Native first.</b> Real buttons, inputs, details and links, so keyboards, forms and assistive tech work without extra code.</li>
          <li><b>Plain CSS.</b> No build step needed for the design layer and no runtime. Custom properties are the only API.</li>
          <li><b>Motion that asks permission.</b> Every animation stops under <code>prefers-reduced-motion</code>.</li>
          <li><b>Take what you need.</b> Copy one component's CSS, or import the lot.</li>
        </ul>
      </Section>
    </>
  );
}

function Installation() {
  return (
    <>
      <p className="doc-lede">Add Editio to any React project in a couple of minutes. You will need React 18 or later.</p>

      <Section id="install" title="1. Install the package">
        <Install pkgs={PACKAGE} />
        <p>Published on <a href="https://www.npmjs.com/package/@editio-ui/react">npm</a>. Source and issues are on <a href="https://github.com/CheonMarlon/editio-ui">GitHub</a>.</p>
        <Callout title="Version compatibility"><p>The new editorial plates in this website require version 0.1.2 or their copied CSS. Until that release is published, use the gallery's standalone HTML and CSS for those plates.</p></Callout>
        <p>Editio lists React and React DOM as peer dependencies, so it uses the copy your app already has.</p>
      </Section>

      <Section id="upgrade" title="Updating an existing project">
        <Code>{`npm install ${PACKAGE}@latest\nnpm view ${PACKAGE} version`}</Code>
        <p>Check the installed version before copying examples from a newer gallery release.</p>
      </Section>
      <Section id="styles" title="2. Import the styles">
        <p>One stylesheet carries the tokens, all five themes and every component. Import it once, near the top of your app.</p>
        <Code lang="tsx">{`import "${PACKAGE}/editorial.css";`}</Code>
        <p>
          Using the components without the editorial look? Skip this step. They ship no CSS of their own, so they take
          on whatever your site already defines.
        </p>
      </Section>

      <Section id="fonts" title="3. Choose how fonts load">
        <p>
          The design layer sets type in Archivo, Bodoni Moda, Newsreader and JetBrains Mono. Fonts are not bundled, so
          pick one of these:
        </p>
        <p><b>Quickest:</b> load them from Google Fonts.</p>
        <Code lang="tsx">{`import "${PACKAGE}/fonts.css";`}</Code>
        <p><b>Private and fast:</b> self-host them.</p>
        <Install pkgs="@fontsource-variable/archivo @fontsource-variable/bodoni-moda @fontsource-variable/newsreader @fontsource-variable/jetbrains-mono" />
        <Code lang="tsx">{`import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/bodoni-moda/wght.css";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/jetbrains-mono/wght.css";`}</Code>
        <p>
          Prefer your own fonts? Set the font tokens instead; see <a href="#/docs/theming">Theming</a>. Without any of
          these, the stylesheet falls back to system fonts.
        </p>
      </Section>

      <Section id="frameworks" title="Frameworks">
        <Table
          head={["Setup", "Where to import the CSS"]}
          rows={[
            ["Vite, Create React App", <>{c("src/main.tsx")} or {c("src/index.tsx")}</>],
            ["Next.js (App Router)", <>{c("app/layout.tsx")}, which can import global CSS from a package</>],
            ["Next.js (Pages Router)", <>{c("pages/_app.tsx")}</>],
            ["Remix, React Router", <>{c("app/root.tsx")}, as a links export or a side-effect import</>],
            ["Astro", <>A frontmatter import in your layout. Components work in React islands; the CSS needs no React at all.</>],
            ["No framework", <>Copy {c("editorial.css")} from the package's {c("dist")} folder and link it with a normal {c("<link>")} tag.</>],
          ]}
        />
      </Section>

      <Section id="check" title="4. Check it works">
        <Code lang="tsx">{`<button className="ed-btn" data-variant="offset">Hello</button>`}</Code>
        <p>You should see a black button with a hard offset shadow. If it looks plain, the stylesheet is not being imported.</p>
      </Section>
    </>
  );
}

function Usage() {
  return (
    <>
      <p className="doc-lede">There are three ways to use Editio. They mix freely.</p>

      <Section id="react" title="With React components">
        <p>
          Use the components for behaviour and add the editorial classes for looks. They accept every native attribute,
          so <code>className</code>, <code>data-*</code> and <code>aria-*</code> pass straight through.
        </p>
        <Code lang="tsx">{`import { Checkbox, Input } from "${PACKAGE}";

<label className="ed-field">
  <Checkbox className="ed-check" data-variant="tick" defaultChecked />
  Send me the weekly edition
</label>

<Input className="ed-input" type="email" placeholder="you@example.com" />`}</Code>
      </Section>

      <Section id="html" title="With plain HTML">
        <p>The same classes work on ordinary elements, in any framework or none.</p>
        <Code lang="html">{`<button class="ed-btn" data-variant="offset">Subscribe</button>
<input type="checkbox" class="ed-check" data-variant="tick" />`}</Code>
      </Section>

      <Section id="copy" title="By copying one piece">
        <p>
          Every plate in the gallery has <b>Copy HTML</b>, <b>Copy CSS</b> and <b>Copy React</b>. The CSS button gives
          only the rules that piece needs. Pair it with the tokens (<b>View code</b> shows both) and you can use a
          single component without installing anything.
        </p>
      </Section>

      <Section id="anatomy" title="Anatomy of a piece">
        <p>Most pieces follow one pattern:</p>
        <ul className="doc-list">
          <li>A <b>base class</b> such as {c("ed-btn")} or {c("ed-accordion")} that names the piece.</li>
          <li>A <b>data attribute</b>, usually {c('data-variant="…"')}, that picks a look. Other attributes (like {c("data-tone")}) tune details.</li>
          <li><b>Custom properties</b> for amounts, like {c("--ed-tabs: 3")} for the number of tabs.</li>
        </ul>
      </Section>

      <Section id="assets" title="Images and standalone snippets">
        <p>Replace gallery sample image paths with your own assets. When copying CSS, include the token block and all listed dependencies. CSS-only patterns do not require a React import.</p>
      </Section>
      <Section id="interactive" title="Interactive pieces without scripts">
        <p>
          Accordions, tabs, menus, filters, carousels and tooltips are built from native elements and CSS selectors,
          so they work before JavaScript loads and need no state management. Where a piece has a limit, its plate says so.
          For example, the dropdown does not close when you click elsewhere.
        </p>
      </Section>
    </>
  );
}

function Theming() {
  return (
    <>
      <p className="doc-lede">Everything reads a few custom properties. Change them and every component follows.</p>

      <Section id="themes" title="Built-in themes">
        <p>Set <code>data-ed-theme</code> on the root element, or on any container to theme just that part.</p>
        <Code lang="html">{`<html lang="en" data-ed-theme="graphite">`}</Code>
        <Table
          head={["Theme", "Character"]}
          rows={[
            [c("mono"), "White stock, black ink, one mid grey. The default."],
            [c("graphite"), "Mono turned over: near-black paper, off-white ink."],
            [c("bone"), "Warm grey paper, soft black."],
            [c("slate"), "Cool grey paper with a muted blue-grey accent."],
            [c("oxide"), "Warm paper with a single brick red."],
          ]}
        />
      </Section>

      <Section id="tokens" title="Tokens">
        <Table
          head={["Token", "What it controls"]}
          rows={[
            [c("--ed-p-paper"), "Page colour"],
            [c("--ed-p-ink"), "Text and rules"],
            [c("--ed-p-accent"), "The one highlight colour"],
            [c("--ed-p-on-accent"), "Text on top of the accent"],
            [c("--ed-hot"), "Secondary emphasis, such as corrections and falling figures"],
            [c("--ed-font-display / swash / text / mono"), "The four typefaces"],
            [c("--ed-hair, --ed-thick"), "Rule weights"],
            [c("--ed-radius"), "Corner radius. 0 is the point; raise it if you must"],
            [c("--ed-dot"), "Halftone dot size"],
            [c("--ed-ease"), "The easing curve shared by every animation"],
          ]}
        />
        <Code lang="css">{`:root {
  --ed-p-accent: #8a3b2e;
  --ed-font-text: "Source Serif 4", Georgia, serif;
  --ed-radius: 2px;
}`}</Code>
        <p>The Theme studio in the top bar lets you build a set visually, then press <b>Copy tokens</b>.</p>
      </Section>

      <Section id="surfaces" title="Surfaces">
        <p>
          Use <code>data-ed-surface</code> to swap colours on one block without changing the theme:
          {" "}<code>paper</code>, <code>ink</code> (inverted) or <code>accent</code>.
        </p>
        <Code lang="html">{`<section data-ed-surface="ink">
  <h2 class="ed-headline">Night edition</h2>
</section>`}</Code>
      </Section>

      <Section id="dark" title="Dark mode">
        <p>Dark mode is an explicit theme. Use your application state or a media query listener to set the graphite attribute. The library does not automatically persist a theme.</p>
        <Code lang="css">{`@media (prefers-color-scheme: dark) {
  :root { /* paste the graphite tokens here */ }
}`}</Code>
        <p>Or switch the attribute with your own toggle: <code>document.documentElement.dataset.edTheme = "graphite"</code>.</p>
      </Section>
    </>
  );
}

function Motion() {
  return (
    <>
      <p className="doc-lede">Motion in Editio is CSS only, kept small, and always optional.</p>

      <Section id="reduced" title="Reduced motion">
        <p>
          Animated gallery patterns include <code>prefers-reduced-motion: reduce</code> rules. Marquees, tickers and loops stop,
          entrance animations are skipped, and each piece settles in its finished state. Nothing is ever left hidden.
          Test it by turning on “Reduce motion” in your operating system.
        </p>
      </Section>

      <Section id="enhance" title="Progressive enhancement">
        <p>
          A few pieces use newer features: scroll-driven animation (reading progress, timeline, carousel edges, and the
          highlighter sweep when you add data-scroll), animated custom properties (count-up figures) and animated accordion height. Browsers
          without them show the plain, finished version. Test the fallback in your target browsers.
        </p>
        <Table
          head={["Feature", "Used by", "Without it"]}
          rows={[
            ["Scroll-driven animation", "Reading progress, timeline, carousel, sweep with data-scroll", "Bar is not drawn; others play on load or sit still"],
            ["@property", "Count-up figures", "The final number appears without counting"],
            ["::details-content", "Accordion", "Opens instantly, with a fade on the contents"],
            [":has()", "Tabs, segmented control, filter, index", "Tab panels all show; others stay plain"],
          ]}
        />
      </Section>

      <Section id="pause" title="Pausing and replaying">
        <p>
          Moving content that lasts more than a few seconds should be pausable. The marquee, ticker and toast pause on
          hover and focus. Entrance animations run once; in the gallery, a <b>Replay</b> button restarts them.
        </p>
      </Section>

      <Section id="tuning" title="Tuning">
        <ul className="doc-list">
          <li>All curves come from <code>--ed-ease</code>. Replace it to change the feel everywhere.</li>
          <li>Durations are plain values in each piece's CSS. Copy the piece and edit them.</li>
          <li>Animations only use <code>transform</code>, <code>opacity</code> and <code>clip-path</code> where possible, so they stay smooth.</li>
        </ul>
      </Section>
    </>
  );
}

function Accessibility() {
  return (
    <>
      <p className="doc-lede">Accessibility comes from using the right elements. This page says what Editio does and what is left to you.</p>

      <Section id="what" title="What Editio does">
        <ul className="doc-list">
          <li>Components render native elements, so keyboard use, focus, forms and labels work without extra code.</li>
          <li>Focus is always visible, drawn in the accent colour with an offset.</li>
          <li>Radio groups use one tab stop and arrow-key movement, as the browser intends.</li>
          <li>Motion respects the visitor's reduced-motion setting.</li>
          <li>The source includes component tests and axe-core checks. These are not a certification of WCAG compliance.</li>
        </ul>
      </Section>

      <Section id="you" title="What is left to you">
        <ul className="doc-list">
          <li><b>Names.</b> Give every control a label or <code>aria-label</code>.</li>
          <li><b>Contrast.</b> The accent colour is a highlight, not a text colour. Check any custom palette.</li>
          <li><b>Content.</b> Write alt text, and keep headings in order.</li>
        </ul>
      </Section>

      <Section id="limits" title="Known limits of script-free pieces">
        <Table
          head={["Piece", "Limit", "What to do"]}
          rows={[
            ["Tooltip", "Shows on hover and focus but is not announced as a description and cannot be dismissed with Escape.", "Keep it supplementary. Put anything essential in visible text."],
            ["Dropdown", "Does not close on outside click or Escape.", "Add a few lines of script, or use the pattern for short, in-page menus."],
            ["Tabs", "A radio group that switches panels, without the ARIA tab roles.", "Fine for simple sections. Use a full tabs component for complex apps."],
            ["Redaction", "Text stays in the page.", "Never use it to hide private information."],
            ["Marquee", "Moving text.", "Use sparingly and keep it decorative."],
          ]}
        />
      </Section>
    </>
  );
}

function Components() {
  return (
    <>
      <p className="doc-lede">
        The React package exports seven components. Each is a thin layer over a native element, so every standard
        attribute and event also works.
      </p>
      <Callout title="CSS patterns are not React exports"><p>Gallery plates such as the masthead, bibliography and contact sheet use native HTML and editorial CSS. Import the seven primitives only when you need their React API.</p></Callout>
      <Section id="button" title="Button">
        <p>A native <code>&lt;button&gt;</code>. Unlike a bare button, <code>type</code> defaults to <code>"button"</code>, so it never submits a form by accident.</p>
        <Table head={["Prop", "Type", "Notes"]} rows={[[c("type"), c('"button" | "submit" | "reset"'), 'Defaults to "button"'], [c("…native"), "ComponentProps<'button'>", "All native attributes and handlers"]]} />
      </Section>
      <Section id="checkbox" title="Checkbox">
        <Table head={["Prop", "Type", "Notes"]} rows={[
          [c("checked / defaultChecked"), "boolean", "Controlled or uncontrolled"],
          [c("onCheckedChange"), "(checked: boolean) => void", "Called with the new state"],
          [c("indeterminate"), "boolean", "Shows the mixed state. Does not change checked"],
        ]} />
      </Section>
      <Section id="switch" title="Switch">
        <p>A checkbox with <code>role="switch"</code>. It takes the same props as Checkbox, except <code>indeterminate</code>.</p>
      </Section>
      <Section id="radio" title="Radio Group">
        <p>Two parts: <code>RadioGroup.Root</code> owns the value, <code>RadioGroup.Item</code> is one choice. Name the group with <code>aria-label</code>.</p>
        <Table head={["Prop", "On", "Notes"]} rows={[
          [c("value / defaultValue"), "Root", "Controlled or uncontrolled"],
          [c("onValueChange"), "Root", "(value: string) => void"],
          [c("name, disabled, required"), "Root", "Shared by every item"],
          [c("value"), "Item", "The value this item represents. Required"],
        ]} />
        <Code lang="tsx">{`<RadioGroup.Root defaultValue="daily" aria-label="Edition">
  <label><RadioGroup.Item value="daily" /> Daily</label>
  <label><RadioGroup.Item value="weekly" /> Weekly</label>
</RadioGroup.Root>`}</Code>
      </Section>
      <Section id="input" title="Input and Textarea">
        <Table head={["Prop", "Type", "Notes"]} rows={[
          [c("value / defaultValue"), "string", "Controlled or uncontrolled"],
          [c("onValueChange"), "(value: string) => void", "Called with the new text"],
          [c("…native"), "", "type, placeholder, required and the rest"],
        ]} />
      </Section>
      <Section id="separator" title="Separator">
        <Table head={["Prop", "Type", "Notes"]} rows={[
          [c("orientation"), '"horizontal" | "vertical"', 'Defaults to "horizontal"'],
          [c("decorative"), "boolean", "Hides a purely visual line from screen readers"],
        ]} />
      </Section>
    </>
  );
}

const faq: [string, ReactNode][] = [
  ["Where can I install Editio?", <>Install {c("@editio-ui/react")} from <a href="https://www.npmjs.com/package/@editio-ui/react">npm</a>. See <a href="#/docs/installation">Installation</a>.</>],
  ["Why is a new plate unstyled?", "Check your installed version and CSS import. New gallery plates require 0.1.2 or the standalone CSS copied from the gallery."],
  ["Is Editio free?", "Yes. It is open source under the MIT licence, free for personal and commercial work."],
  ["Do I have to use React?", "No. The editorial CSS is plain CSS and works with any framework or none. Only the components need React."],
  ["Can I use only the CSS?", <>Yes. Import {c("editorial.css")} or copy the rules for a single piece from the gallery.</>],
  ["Does it work with Tailwind or CSS modules?", "Yes. Editio classes are prefixed with ed- and use custom properties, so they sit alongside other styles. Use className to combine them."],
  ["Does it support server rendering?", "Yes. The components have no browser-only code at import time, and the CSS pieces need no scripts at all."],
  ["How do I change the fonts?", <>Set the {c("--ed-font-*")} tokens. See <a href="#/docs/theming">Theming</a>.</>],
  ["Why is the look not themeable per component?", "It is: use tokens for everything at once, or copy a piece's CSS and edit it. Pieces are small on purpose."],
  ["Which browsers are supported?", "Current Chrome, Edge, Firefox and Safari. Newer effects are progressive enhancement; see Motion for what degrades."],
  ["How do I report a bug or suggest a component?", <>Open an issue on <a href="https://github.com/CheonMarlon/editio-ui/issues">GitHub</a>. Include your package version and a small reproduction.</>],
];

function Faq() {
  return (
    <>
      <p className="doc-lede">Short answers to common questions.</p>
      <div className="ed-accordion doc-faq">
        {faq.map(([q, a], i) => (
          <details key={q} name="faq" open={i === 0}>
            <summary>{q}</summary>
            <div className="ed-accordion__body"><p>{a}</p></div>
          </details>
        ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ the page */

export const docPages = [
  { id: "", label: "Introduction", blurb: "What Editio is and how the parts fit.", view: Introduction },
  { id: "installation", label: "Installation", blurb: "Add Editio to a project in a few minutes.", view: Installation },
  { id: "usage", label: "Usage", blurb: "Components, plain HTML, or copy one piece.", view: Usage },
  { id: "theming", label: "Theming", blurb: "Themes, tokens, surfaces and dark mode.", view: Theming },
  { id: "motion", label: "Motion", blurb: "How animation works, and how it stops.", view: Motion },
  { id: "accessibility", label: "Accessibility", blurb: "What is built in and what is up to you.", view: Accessibility },
  { id: "components", label: "Components API", blurb: "Props for every exported component.", view: Components },
  { id: "faq", label: "FAQ", blurb: "Short answers to common questions.", view: Faq },
] as const;

export function Docs({ page }: { page: string | null }) {
  const i = Math.max(0, docPages.findIndex((p) => p.id === (page ?? "")));
  const cur = docPages[i]!;
  const View = cur.view;
  const prev = docPages[i - 1];
  const next = docPages[i + 1];
  const href = (id: string) => (id ? `#/docs/${id}` : "#/docs");
  return (
    <div className="page doc">
      <header className="page-head">
        <p className="eyebrow">Documentation · {String(i + 1).padStart(2, "0")} of {docPages.length}</p>
        <h1 id="page-title" tabIndex={-1}>{cur.label}</h1>
      </header>
      <View />
      <nav className="pager" aria-label="Documentation pages">
        {prev ? <a href={href(prev.id)} rel="prev"><small>Previous</small>{prev.label}</a> : <span />}
        {next && <a href={href(next.id)} rel="next"><small>Next</small>{next.label}</a>}
      </nav>
    </div>
  );
}
