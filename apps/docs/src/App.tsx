import { useEffect, useState } from "react";
import { entries } from "./registry";
import { Home } from "./pages/Home";
import { ButtonPage } from "./pages/ButtonPage";
import { ComponentPage } from "./pages/ComponentPage";

function useSlug(): string {
  const read = () => window.location.hash.replace(/^#\/?/, "");
  const [slug, setSlug] = useState(read);
  useEffect(() => {
    const onChange = () => {
      setSlug(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return slug;
}

export function App() {
  const slug = useSlug();
  const entry = entries.find((e) => e.slug === slug);

  useEffect(() => {
    document.title = entry ? `${entry.name} | Editio` : "Editio";
  }, [entry]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="shell">
        <nav className="rail" aria-label="Components">
          <a className="rail-mark" href="#/" aria-current={!entry ? "page" : undefined}>
            Editio
          </a>
          <p className="rail-group">Components</p>
          <ul>
            {entries.map((e) => (
              <li key={e.slug}>
                <a href={`#/${e.slug}`} aria-current={e.slug === slug ? "page" : undefined}>
                  {e.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <main className="main" id="main" tabIndex={-1}>
          {!entry ? <Home /> : entry.slug === "button" ? <ButtonPage /> : <ComponentPage key={entry.slug} entry={entry} />}
        </main>
      </div>
    </>
  );
}
