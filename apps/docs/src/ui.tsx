import type { ReactNode } from "react";

export function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="block" aria-labelledby={`h-${id}`}>
      <h2 id={`h-${id}`}>{title}</h2>
      <div className="body">{children}</div>
    </section>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre>
      <code>{children}</code>
    </pre>
  );
}

export function PageHeader({ name, summary }: { name: string; summary: string }) {
  return (
    <header className="page-head">
      <h1>{name}</h1>
      <p>{summary}</p>
    </header>
  );
}

export type PropRow = [name: string, defaultValue: string, description: string];
export type KeyRow = [key: string, behavior: string];

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Default</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, def, desc]) => (
            <tr key={name}>
              <th scope="row"><code>{name}</code></th>
              <td>{def ? <code>{def}</code> : null}</td>
              <td>{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function KeysTable({ rows }: { rows: KeyRow[] }) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">Key</th>
            <th scope="col">Behavior</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([key, behavior]) => (
            <tr key={key}>
              <th scope="row">{key}</th>
              <td>{behavior}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
