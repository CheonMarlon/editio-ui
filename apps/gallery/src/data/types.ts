export type CatId =
  | "buttons"
  | "checkboxes"
  | "switches"
  | "radios"
  | "fields"
  | "textareas"
  | "rules"
  | "backgrounds"
  | "type"
  | "layout"
  | "disclosure"
  | "feedback"
  | "motion"
  | "showcase";

export type Variant = {
  /** "buttons/offset". Must match a `@variant` marker pair in the CSS where css ids are listed. */
  id: string;
  cat: CatId;
  name: string;
  /** One line, plain: what it is and what it does. */
  note: string;
  /** XHTML-style markup: void tags self-closed, double-quoted attributes. */
  html: string;
  /** CSS block ids to copy with this variant (base first). */
  css: string[];
  /** Column span in the plate grid (default 1). */
  span?: 1 | 2;
  /** Stage has no padding: the markup fills it (backgrounds). */
  bare?: boolean;
  /** Inputs stretch to a readable measure inside the stage. */
  fill?: boolean;
  /** Entrance animation: show a Replay button that restarts it. */
  replay?: boolean;
  /** Needs headroom (menus and tooltips open beyond the component). */
  tall?: boolean;
  /** Rendered by an interactive lab instead of static markup. `html` is the starting state. */
  lab?: "halftone" | "tester";
};

export type Group = { label: string; items: CatId[] };

export const categories: { id: CatId; label: string; blurb: string }[] = [
  { id: "buttons", label: "Buttons", blurb: "Ways to say read, buy or subscribe without a rounded rectangle." },
  { id: "checkboxes", label: "Checkboxes", blurb: "Marks that look made by hand or by a press, not by a framework." },
  { id: "switches", label: "Switches", blurb: "On and off, set like a slug line." },
  { id: "radios", label: "Radios", blurb: "One choice from a set: numerals, targets, section tabs, tier cards." },
  { id: "fields", label: "Fields", blurb: "Text inputs built from rules and type." },
  { id: "textareas", label: "Textareas", blurb: "For letters, notes and long answers." },
  { id: "rules", label: "Rules", blurb: "The dividing lines of print: double, masthead, dotted, ornament." },
  { id: "backgrounds", label: "Backgrounds", blurb: "Newsprint, halftone, hatching, crop marks. Gradients and masks only, plus your own image." },
  { id: "type", label: "Typography", blurb: "Headlines, decks, drop caps, columns, footnotes, article text and a live type tester." },
  { id: "layout", label: "Layout", blurb: "Navigation, tickers, cards, lists, pagination and badges." },
  { id: "disclosure", label: "Disclosure", blurb: "Things that open, close and switch: accordions, tabs, tooltips, menus. Native elements, no script." },
  { id: "feedback", label: "Feedback", blurb: "Notices, toasts, progress, skeletons, loaders and steps, with motion that stops when asked." },
  { id: "motion", label: "Motion", blurb: "Type in movement: rising headlines, marquees, counters, highlighters and typewriters." },
  { id: "showcase", label: "Showcase", blurb: "Page-sized pieces: covers, indexes, flip cards, carousels, filters, charts, tables and timelines." },
];

export const groups: Group[] = [
  { label: "Controls", items: ["buttons", "checkboxes", "switches", "radios"] },
  { label: "Forms", items: ["fields", "textareas"] },
  { label: "Print", items: ["rules", "backgrounds"] },
  { label: "Type and page", items: ["type", "layout"] },
  { label: "Interactive", items: ["disclosure", "feedback"] },
  { label: "Motion and showcase", items: ["motion", "showcase"] },
];
