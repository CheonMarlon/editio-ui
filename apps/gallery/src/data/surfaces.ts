import type { Variant } from "./types.ts";

const F = ["fields/base"];
const R = ["rules/base"];
const BG = ["bg/base"];

export const fields: Variant[] = [
  {
    id: "fields/underline", cat: "fields", name: "Print form", css: [...F, "fields/underline"], fill: true,
    note: "Small-caps label over a hairline rule. The rule thickens under the caret.",
    html: `<div>
  <label class="ed-label" for="ed-in-underline">Email address</label>
  <input class="ed-input" data-variant="underline" id="ed-in-underline" type="email" placeholder="you@newsroom.com" />
</div>`,
  },
  {
    id: "fields/subscribe", cat: "fields", name: "Newsletter line", css: [...F, "fields/subscribe"], fill: true, span: 2,
    note: "Oversized italic line with the button locked to it under a heavy rule.",
    html: `<form class="ed-subscribe" action="#">
  <input class="ed-input" data-variant="subscribe" type="email" aria-label="Email address" placeholder="Your email address" />
  <button class="ed-btn" type="submit">Subscribe</button>
</form>`,
  },
  {
    id: "fields/notch", cat: "fields", name: "Notched", css: [...F, "fields/notch"], fill: true,
    note: "The label is cut into the top border like a legend. Focus brings the offset shadow.",
    html: `<label class="ed-notch">
  <span>Email</span>
  <input class="ed-input" data-variant="notch" type="email" placeholder="you@newsroom.com" />
</label>`,
  },
  {
    id: "fields/giant", cat: "fields", name: "Giant search", css: [...F, "fields/giant"], fill: true, span: 2,
    note: "Masthead-scale search. The placeholder is a ghost of the word.",
    html: `<input class="ed-input" data-variant="giant" type="search" aria-label="Search the archive" placeholder="Search" />`,
  },
  {
    id: "fields/typewriter", cat: "fields", name: "Typewriter", css: [...F, "fields/typewriter"], fill: true,
    note: "Monospace on a dotted rule. Block caret where the browser supports it.",
    html: `<div>
  <label class="ed-label" for="ed-in-type">Slug line</label>
  <input class="ed-input" data-variant="typewriter" id="ed-in-type" type="text" placeholder="harbour-board-vote" />
</div>`,
  },
];

export const textareas: Variant[] = [
  {
    id: "textareas/ruled", cat: "textareas", name: "Letters page", css: [...F, "textareas/ruled"], fill: true,
    note: "Ruled lines scroll with the text. Margin line in the hot colour.",
    html: `<div>
  <label class="ed-label" for="ed-ta-ruled">Letter to the editor</label>
  <textarea class="ed-textarea" data-variant="ruled" id="ed-ta-ruled" rows="5" placeholder="Dear editor,"></textarea>
</div>`,
  },
  {
    id: "textareas/double", cat: "textareas", name: "Double rule", css: [...F, "textareas/double"], fill: true,
    note: "Classic double-rule box on a shaded ground.",
    html: `<div>
  <label class="ed-label" for="ed-ta-double">Correction</label>
  <textarea class="ed-textarea" data-variant="double" id="ed-ta-double" rows="4" placeholder="What did we get wrong?"></textarea>
</div>`,
  },
];

export const rules: Variant[] = [
  {
    id: "rules/double", cat: "rules", name: "Thick over thin", css: [...R, "rules/double"], fill: true,
    note: "The classic column head. Weights come from --ed-thick and --ed-hair.",
    html: `<div class="ed-stack" style="width:100%">
  <p class="ed-kicker">Front page</p>
  <hr class="ed-rule" data-variant="double" style="width:100%" />
  <p class="ed-dateline">Tuesday, 1 December 2026</p>
</div>`,
  },
  {
    id: "rules/masthead", cat: "rules", name: "Masthead", css: [...R, "rules/masthead"], fill: true,
    note: "Heavy bar, gap, hairline. Goes under a masthead.",
    html: `<div class="ed-stack" style="width:100%">
  <p class="ed-kicker">Edition 12</p>
  <hr class="ed-rule" data-variant="masthead" style="width:100%" />
</div>`,
  },
  {
    id: "rules/dotted", cat: "rules", name: "Dot leader", css: [...R, "rules/dotted"], fill: true,
    note: "A line of round dots. Spacing follows the background-size.",
    html: `<div class="ed-stack" style="width:100%">
  <p class="ed-dateline">Contents</p>
  <hr class="ed-rule" data-variant="dotted" style="width:100%" />
</div>`,
  },
  {
    id: "rules/ornament", cat: "rules", name: "Ornament", css: [...R, "rules/ornament"], fill: true,
    note: "A hairline broken by a diamond. Use between sections of long copy.",
    html: `<hr class="ed-rule" data-variant="ornament" style="width:100%" />`,
  },
  {
    id: "rules/label", cat: "rules", name: "Labelled", css: [...R, "rules/label"], fill: true,
    note: "A section name sitting on the rule. Text comes from data-label.",
    html: `<hr class="ed-rule" data-variant="label" data-label="Hot stories" style="width:100%" />`,
  },
  {
    id: "rules/column", cat: "rules", name: "Column rule", css: [...R, "rules/column"],
    note: "Vertical. Editio's vertical Separator already sets role and aria-orientation.",
    html: `<div class="ed-row" style="gap:1.4rem">
  <span class="ed-kicker">Markets</span>
  <div class="ed-rule" role="separator" aria-orientation="vertical" data-variant="column"></div>
  <span class="ed-kicker">Culture</span>
  <div class="ed-rule" role="separator" aria-orientation="vertical" data-variant="column" data-weight="heavy"></div>
  <span class="ed-kicker">Opinion</span>
</div>`,
  },
];

const demo = (label: string, title: string) =>
  `  <p class="ed-kicker">${label}</p>\n  <h3 class="ed-headline" style="font-size:2.2rem;margin-top:.6rem">${title}</h3>`;
const box = `min-height:15rem;padding:1.6rem`;

export const backgrounds: Variant[] = [
  {
    id: "bg/halftone", cat: "backgrounds", name: "Halftone image", css: ["bg/halftone"], span: 2, lab: "halftone",
    note: "Drop in your own photo. CSS turns its brightness into dots: no canvas, no image processing. Everything stays in your browser.",
    html: `<div class="ed-duo">\n  <figure class="ed-halftone">\n    <img src="your-image.jpg" alt="" />\n  </figure>\n</div>`,
  },
  {
    id: "bg/newsprint", cat: "backgrounds", name: "Newsprint", css: [...BG, "bg/newsprint"], bare: true,
    note: "Warm stock with fibre grain and aged edges. One inline SVG noise, no image file.",
    html: `<div class="ed-bg" data-bg="newsprint" style="${box}">\n${demo("Plate 01", "Newsprint")}\n</div>`,
  },
  {
    id: "bg/dots", cat: "backgrounds", name: "Dot screen", css: [...BG, "bg/dots"], bare: true,
    note: "Even halftone screen. Cell size follows --ed-dot.",
    html: `<div class="ed-bg" data-bg="dots" style="${box}">\n${demo("Plate 02", "Dot screen")}\n</div>`,
  },
  {
    id: "bg/fade", cat: "backgrounds", name: "Halftone fade", css: [...BG, "bg/fade"], bare: true,
    note: "Dots grow toward the dark end and merge to solid. Pure CSS threshold trick. Direction: --ed-angle.",
    html: `<div class="ed-bg" data-bg="fade" style="${box}">\n${demo("Plate 03", "Halftone fade")}\n</div>`,
  },
  {
    id: "bg/spot", cat: "backgrounds", name: "Duotone plate", css: [...BG, "bg/spot"], bare: true,
    note: "Spot colour with a black halftone vignette. The look of a green-and-black print page.",
    html: `<div class="ed-bg" data-bg="spot" style="${box};display:flex;align-items:flex-end">\n  <span class="ed-tag" data-tone="solid">Plate 04 · Duotone</span>\n</div>`,
  },
  {
    id: "bg/grid", cat: "backgrounds", name: "Layout grid", css: [...BG, "bg/grid"], bare: true,
    note: "Twelve columns over a 24px baseline. For design reviews and as a texture.",
    html: `<div class="ed-bg" data-bg="grid" style="${box}">\n${demo("Plate 05", "Layout grid")}\n</div>`,
  },
  {
    id: "bg/ledger", cat: "backgrounds", name: "Ledger", css: [...BG, "bg/ledger"], bare: true,
    note: "Ruled paper with a hot margin line. Pairs with the Letters page textarea.",
    html: `<div class="ed-bg" data-bg="ledger" style="${box};padding-left:5.6rem">\n${demo("Plate 06", "Ledger")}\n</div>`,
  },
  {
    id: "bg/hatch", cat: "backgrounds", name: "Engraving hatch", css: [...BG, "bg/hatch"], bare: true,
    note: "Two crossing hatch layers that thin out like woodcut shading.",
    html: `<div class="ed-bg" data-bg="hatch" style="${box}">\n${demo("Plate 07", "Engraving")}\n</div>`,
  },
  {
    id: "bg/registration", cat: "backgrounds", name: "Press sheet", css: [...BG, "bg/registration"], bare: true,
    note: "Crop marks in the corners and registration targets top and bottom.",
    html: `<div class="ed-bg" data-bg="registration" style="${box};padding:3rem 3.2rem">\n${demo("Plate 08", "Press sheet")}\n</div>`,
  },
  {
    id: "bg/cinema", cat: "backgrounds", name: "Cinema frame", css: [...BG, "bg/cinema"], bare: true,
    note: "Letterbox bars, soft vignette, film grain. Add data-ed-theme=\"graphite\" for matching type colours.",
    html: `<div class="ed-bg" data-bg="cinema" data-ed-theme="graphite" style="${box};padding-top:3.6rem">\n${demo("Plate 09", "Behind the <em class=\"ed-swash\">Camera</em>")}\n</div>`,
  },
  {
    id: "bg/cmyk", cat: "backgrounds", name: "Out of register", css: [...BG, "bg/cmyk"], bare: true,
    note: "Cyan, magenta and yellow screens printed slightly off. Fades out across the sheet.",
    html: `<div class="ed-bg" data-bg="cmyk" style="${box}">\n${demo("Plate 10", "Out of register")}\n</div>`,
  },
  {
    id: "bg/columns", cat: "backgrounds", name: "Three columns", css: [...BG, "bg/columns"], bare: true,
    note: "Heavy head rule and two column rules. A layout skeleton in one declaration.",
    html: `<div class="ed-bg" data-bg="columns" style="${box};padding-top:1.4rem">\n${demo("Plate 11", "Columns")}\n</div>`,
  },
];
