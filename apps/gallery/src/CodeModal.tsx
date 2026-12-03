import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { highlight, type Lang } from "./highlight";
import { copyText } from "./hooks";

export type CodeFile = { id: string; name: string; lang: Lang; code: string; note?: string };

export type CodeView = {
  title: string;
  /** Breadcrumb after "editio", e.g. ["buttons", "Offset"]. */
  path: string[];
  files: CodeFile[];
  preview: ReactNode;
};

const EXT: Record<Lang, string> = { html: "HTML", css: "CSS", tsx: "TSX" };

export function CodeModal({ view, onClose }: { view: CodeView | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState("");

  // Open and close through the dialog element, so focus trapping and Escape come free.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (view && !d.open) {
      setActive(0);
      setStatus("");
      d.showModal();
    } else if (!view && d.open) d.close();
  }, [view]);

  const file = view?.files[active] ?? view?.files[0];
  const lines = useMemo(() => (file ? highlight(file.code, file.lang) : []), [file]);

  async function copy() {
    if (!file) return;
    const ok = await copyText(file.code);
    setStatus(ok ? `Copied ${file.name}` : "Copy failed");
    window.setTimeout(() => setStatus(""), 1800);
  }

  function onTabKey(e: KeyboardEvent) {
    if (!view) return;
    const n = view.files.length;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!next) return;
    e.preventDefault();
    const i = (active + next + n) % n;
    setActive(i);
    document.getElementById(`ide-tab-${view.files[i]!.id}`)?.focus();
  }

  return (
    <dialog
      ref={ref}
      className="ide"
      aria-label={view ? `Code for ${view.title}` : "Code"}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {view && file && (
        <div className="ide-frame">
          <header className="ide-top">
            <p className="ide-crumb">
              <span>editio</span>
              {view.path.map((p, i) => (
                <span key={i}>{p}</span>
              ))}
            </p>
            <div className="ide-actions">
              <button type="button" className="ide-btn" data-primary onClick={copy}>
                Copy {file.name}
              </button>
              <button type="button" className="ide-btn" onClick={onClose}>
                Close <kbd>Esc</kbd>
              </button>
            </div>
          </header>

          <div className="ide-main">
            <div className="ide-explorer" role="tablist" aria-label="Files" aria-orientation="vertical" onKeyDown={onTabKey}>
              <p className="ide-label">Files</p>
              {view.files.map((f, i) => (
                <button
                  key={f.id}
                  id={`ide-tab-${f.id}`}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="ide-panel"
                  tabIndex={i === active ? 0 : -1}
                  className="ide-file"
                  onClick={() => setActive(i)}
                >
                  <span className="ide-ext" data-lang={f.lang}>{EXT[f.lang]}</span>
                  {f.name}
                </button>
              ))}
            </div>

            <div className="ide-editor">
              <div className="ide-tabbar" aria-hidden="true">
                <span className="ide-tab">
                  <span className="ide-ext" data-lang={file.lang}>{EXT[file.lang]}</span>
                  {file.name}
                </span>
              </div>
              <div className="ide-code" id="ide-panel" role="tabpanel" aria-labelledby={`ide-tab-${file.id}`} tabIndex={0}>
                <pre>
                  <code>
                    {lines.map((l, i) => (
                      <span className="ide-line" key={i}>{l.length ? l : "\u200b"}</span>
                    ))}
                  </code>
                </pre>
              </div>
              {file.note && <p className="ide-note">{file.note}</p>}
            </div>

            <aside className="ide-preview" aria-label="Preview">
              <p className="ide-label">Preview</p>
              <div className="ide-stage">{view.preview}</div>
            </aside>
          </div>

          <footer className="ide-status">
            <span>{EXT[file.lang]}</span>
            <span>{lines.length} {lines.length === 1 ? "line" : "lines"}</span>
            <span>UTF-8</span>
            <span className="ide-msg" role="status">{status}</span>
          </footer>
        </div>
      )}
    </dialog>
  );
}
