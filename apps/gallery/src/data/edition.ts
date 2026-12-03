import type { Variant } from "./types.ts";
export const edition: Variant[] = [
  {
    "id": "layout/masthead",
    "cat": "layout",
    "name": "Publication masthead",
    "note": "A newspaper identity with issue metadata and a double rule.",
    "html": "<header class=\"ed-masthead\"><div><span>Vol. 04 / No. 12</span><span>Independent since 2022</span></div><h2>The Dispatch</h2><p>Notes from the city and beyond</p></header>",
    "css": [
      "layout/masthead"
    ],
    "fill": true,
    "span": 2
  },
  {
    "id": "layout/byline",
    "cat": "layout",
    "name": "Contributor byline",
    "note": "A compact author credit with edition metadata.",
    "html": "<div class=\"ed-byline\"><span aria-hidden=\"true\">AR</span><div><strong>Ana Reyes</strong><p>Staff writer · 8 min read</p></div><time datetime=\"2026-12-03\">03 DEC 2026</time></div>",
    "css": [
      "layout/byline"
    ],
    "fill": true,
    "span": 1
  },
  {
    "id": "type/bibliography",
    "cat": "type",
    "name": "Annotated bibliography",
    "note": "Hanging references with a numbered scholarly apparatus.",
    "html": "<section class=\"ed-bibliography\"><h3>Selected sources</h3><ol><li><cite>Ways of Seeing</cite><span>John Berger · 1972</span></li><li><cite>The Elements of Typographic Style</cite><span>Robert Bringhurst · 1992</span></li></ol></section>",
    "css": [
      "type/bibliography"
    ],
    "fill": true,
    "span": 1
  },
  {
    "id": "showcase/contact-sheet",
    "cat": "showcase",
    "name": "Contact sheet",
    "note": "A photographic proof grid with frame numbers and captions.",
    "html": "<div class=\"ed-contact-sheet\"><figure><img src=\"ferry.svg\" alt=\"Ferry crossing the bay\" /><figcaption>01 / Wide</figcaption></figure><figure><img src=\"ferry.svg\" alt=\"Ferry at dusk\" /><figcaption>02 / Detail</figcaption></figure><figure><img src=\"ferry.svg\" alt=\"Ferry on the water\" /><figcaption>03 / Study</figcaption></figure></div>",
    "css": [
      "showcase/contact-sheet"
    ],
    "fill": true,
    "span": 2
  },
  {
    "id": "feedback/correction",
    "cat": "feedback",
    "name": "Correction notice",
    "note": "A visible editorial correction with date and amended text.",
    "html": "<aside class=\"ed-correction\"><header><strong>Correction</strong><time datetime=\"2026-12-03\">03 DEC 2026</time></header><p>An earlier version misstated the opening date. The exhibition opens on 12 December.</p></aside>",
    "css": [
      "feedback/correction"
    ],
    "fill": true,
    "span": 1
  },
  {
    "id": "layout/colophon",
    "cat": "layout",
    "name": "Colophon",
    "note": "A publication production credit set in a two-column ledger.",
    "html": "<section class=\"ed-colophon\"><h3>Colophon</h3><dl><dt>Art direction</dt><dd>Studio North</dd><dt>Typesetting</dt><dd>Editorial desk</dd><dt>Edition</dt><dd>Winter 2026</dd></dl><p>Set with care. Printed in the imagination.</p></section>",
    "css": [
      "layout/colophon"
    ],
    "fill": true,
    "span": 1
  }
];
