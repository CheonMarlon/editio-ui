import { useEffect, useState } from "react";

/** Plate columns: two when the page is wide enough for the sidebar plus two plates, else one. */
export function useCols(): number {
  const q = "(min-width: 1180px)";
  const read = () => (typeof window === "undefined" ? 2 : window.matchMedia(q).matches ? 2 : 1);
  const [cols, setCols] = useState(read);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const onChange = () => setCols(read());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return cols;
}

export type Route = { cat: string | null; plate: string | null };

function parseHash(): Route {
  const [cat, plate] = window.location.hash.replace(/^#\/?/, "").split("/");
  return { cat: cat || null, plate: plate || null };
}

/** Hash routes: #/buttons or #/buttons/offset. No router library needed for this. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parseHash);
  useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage can be blocked; the page works without it */
  }
}
