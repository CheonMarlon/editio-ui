import { entries } from "../registry";

export function Home() {
  return (
    <>
      <header className="hero" id="top">
        <h1 className="wordmark" aria-label="Editio">
          {"Editio".split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${i * 70}ms` }} aria-hidden="true">
              {ch}
            </span>
          ))}
        </h1>
        <div className="hero-copy">
          <p className="hero-line">Structure and behavior from Editio. The look is yours.</p>
          <p className="hero-meta">
            Headless React components. Version 0.0.0, in development. Seven
            components so far, listed below and all live.
          </p>
        </div>
      </header>

      <section className="gallery-wrap" aria-labelledby="h-gallery">
        <div className="gallery-head">
          <h2 id="h-gallery">Components</h2>
          <p>
            Everything here is a real Editio component. The styling is this
            site's, which is the point: the same parts can look like anything.
            Open a component to switch it to bare.
          </p>
        </div>
        <div className="gallery">
          {entries.map(({ slug, name, summary, Preview }) => (
            <article className="cell" key={slug}>
              <div className="cell-preview">
                <Preview styled />
              </div>
              <h3>
                <a href={`#/${slug}`}>{name}</a>
              </h3>
              <p>{summary}</p>
            </article>
          ))}
        </div>
        <p className="roadmap">
          Next: Dialog, Popover, Tooltip, Tabs and Accordion.
        </p>
      </section>
    </>
  );
}
