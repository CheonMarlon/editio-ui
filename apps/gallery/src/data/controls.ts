import type { Variant } from "./types.ts";

const B = ["buttons/base"];
const C = ["choices/base"];

export const buttons: Variant[] = [
  {
    id: "buttons/offset", cat: "buttons", name: "Offset", css: [...B, "buttons/offset"],
    note: "Hard shadow in the accent colour, like a second plate out of register. Presses flat.",
    html: `<button class="ed-btn" data-variant="offset">Subscribe</button>`,
  },
  {
    id: "buttons/rule", cat: "buttons", name: "Rule", css: [...B, "buttons/rule"],
    note: "Link weight. Heavy underline thickens, arrow walks out.",
    html: `<button class="ed-btn" data-variant="rule">Read the story</button>`,
  },
  {
    id: "buttons/highlight", cat: "buttons", name: "Highlighter", css: [...B, "buttons/highlight"],
    note: "A marker bar under the word rises to fill it on hover.",
    html: `<button class="ed-btn" data-variant="highlight">Most read this week</button>`,
  },
  {
    id: "buttons/swash", cat: "buttons", name: "Swash", css: [...B, "buttons/swash"],
    note: "Didone italic in a hairline capsule. Fills with ink.",
    html: `<button class="ed-btn" data-variant="swash">Join the list</button>`,
  },
  {
    id: "buttons/stamp", cat: "buttons", name: "Postmark", css: [...B, "buttons/stamp"],
    note: "Text rides a circle and slowly turns. Speeds up on hover. Needs an inline SVG.",
    html: `<button class="ed-btn" data-variant="stamp" aria-label="Subscribe">
  <svg viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <path id="ed-ring-btn" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
    </defs>
    <text>
      <textPath href="#ed-ring-btn" textLength="284" lengthAdjust="spacing">Subscribe · Subscribe · Subscribe ·</textPath>
    </text>
  </svg>
  <i class="ed-ico" aria-hidden="true"></i>
</button>`,
  },
  {
    id: "buttons/roll", cat: "buttons", name: "Roll", css: [...B, "buttons/roll"],
    note: "The label rolls up and a copy in the accent colour arrives. Done with text-shadow, no duplicated text.",
    html: `<button class="ed-btn" data-variant="roll">
  <span class="ed-roll"><span>Get access</span></span>
</button>`,
  },
  {
    id: "buttons/crop", cat: "buttons", name: "Crop marks", css: [...B, "buttons/crop"],
    note: "Four corner marks. On hover they grow until they close the box.",
    html: `<button class="ed-btn" data-variant="crop">Download PDF</button>`,
  },
  {
    id: "buttons/halftone", cat: "buttons", name: "Halftone fill", css: [...B, "buttons/halftone"],
    note: "Ink dots swell from nothing until the button is solid.",
    html: `<button class="ed-btn" data-variant="halftone">Print edition</button>`,
  },
  {
    id: "buttons/read", cat: "buttons", name: "Read more", css: [...B, "buttons/read"],
    note: "Label plus a ringed arrow that floods with the accent colour.",
    html: `<button class="ed-btn" data-variant="read">
  <span>Read story</span>
  <i class="ed-ico" aria-hidden="true"></i>
</button>`,
  },
  {
    id: "buttons/menu", cat: "buttons", name: "Menu", css: [...B, "buttons/menu"],
    note: "The masthead control. Two rules that part on hover.",
    html: `<button class="ed-btn" data-variant="menu">
  <span>Menu</span>
  <i class="ed-bars" aria-hidden="true"></i>
</button>`,
  },
];

export const checkboxes: Variant[] = [
  {
    id: "checkboxes/tick", cat: "checkboxes", name: "Ink tick", css: [...C, "checkboxes/base", "checkboxes/tick"],
    note: "Solid ink square with a square-cap tick. Supports the mixed state (indeterminate).",
    html: `<div class="ed-stack">
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="tick" checked />Fact-checked</label>
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="tick" />Legal read</label>
</div>`,
  },
  {
    id: "checkboxes/proof", cat: "checkboxes", name: "Proof mark", css: [...C, "checkboxes/base", "checkboxes/proof"],
    note: "A pen X that overshoots the box, like marking up a proof.",
    html: `<div class="ed-stack">
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="proof" checked />Approved</label>
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="proof" />Needs changes</label>
</div>`,
  },
  {
    id: "checkboxes/strike", cat: "checkboxes", name: "Strike", css: [...C, "checkboxes/base", "checkboxes/strike"],
    note: "Done items are struck through in the accent colour. The strike draws in.",
    html: `<div class="ed-stack">
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="strike" checked /><span>File the story</span></label>
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="strike" /><span>Check the quotes</span></label>
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="strike" /><span>Pick the photo</span></label>
</div>`,
  },
  {
    id: "checkboxes/circled", cat: "checkboxes", name: "Circled", css: [...C, "checkboxes/base", "checkboxes/circled"],
    note: "An ellipse that gets circled in marker. The stroke wipes on.",
    html: `<div class="ed-stack">
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="circled" checked />Lead story</label>
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="circled" />Second lead</label>
</div>`,
  },
  {
    id: "checkboxes/dots", cat: "checkboxes", name: "Halftone", css: [...C, "checkboxes/base", "checkboxes/dots"],
    note: "Dots swell to fill the box. Uses a registered custom property so it animates.",
    html: `<div class="ed-stack">
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="dots" checked />Newsletter</label>
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="dots" />Breaking alerts</label>
</div>`,
  },
  {
    id: "checkboxes/bracket", cat: "checkboxes", name: "Brackets", css: [...C, "checkboxes/base", "checkboxes/bracket"],
    note: "Typewriter brackets. [ ] becomes [×].",
    html: `<div class="ed-stack">
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="bracket" checked />Embargo lifted</label>
  <label class="ed-field"><input type="checkbox" class="ed-check" data-variant="bracket" />Second reading</label>
</div>`,
  },
  {
    id: "checkboxes/chip", cat: "checkboxes", name: "Topic chips", css: [...C, "checkboxes/base", "checkboxes/chip"], span: 2,
    note: "A filter row. Input and text share one .ed-choice so the whole chip is the hit target.",
    html: `<div class="ed-row" role="group" aria-label="Topics">
  <label class="ed-choice"><input type="checkbox" class="ed-check" data-variant="chip" checked /><span>Markets</span></label>
  <label class="ed-choice"><input type="checkbox" class="ed-check" data-variant="chip" /><span>Culture</span></label>
  <label class="ed-choice"><input type="checkbox" class="ed-check" data-variant="chip" checked /><span>Film</span></label>
  <label class="ed-choice"><input type="checkbox" class="ed-check" data-variant="chip" /><span>Opinion</span></label>
  <label class="ed-choice"><input type="checkbox" class="ed-check" data-variant="chip" /><span>Longreads</span></label>
</div>`,
  },
];

export const switches: Variant[] = [
  {
    id: "switches/slug", cat: "switches", name: "Slug", css: [...C, "switches/slug"],
    note: "A block slides across a boxed ON/OFF. The track floods with the accent colour.",
    html: `<div class="ed-stack">
  <label class="ed-field"><input type="checkbox" role="switch" class="ed-switch" data-variant="slug" checked />Print view</label>
  <label class="ed-field"><input type="checkbox" role="switch" class="ed-switch" data-variant="slug" />Reader mode</label>
</div>`,
  },
  {
    id: "switches/rule", cat: "switches", name: "Hairline", css: [...C, "switches/rule"],
    note: "A hairline track with a square slider. Quietest of the set.",
    html: `<div class="ed-stack">
  <label class="ed-field"><input type="checkbox" role="switch" class="ed-switch" data-variant="rule" checked />Footnotes</label>
  <label class="ed-field"><input type="checkbox" role="switch" class="ed-switch" data-variant="rule" />Marginalia</label>
</div>`,
  },
  {
    id: "switches/plate", cat: "switches", name: "Plate", css: [...C, "switches/plate"],
    note: "Boxed track with a hard shadow, like a printing plate.",
    html: `<div class="ed-stack">
  <label class="ed-field"><input type="checkbox" role="switch" class="ed-switch" data-variant="plate" checked />Dark room</label>
  <label class="ed-field"><input type="checkbox" role="switch" class="ed-switch" data-variant="plate" />Large type</label>
</div>`,
  },
  {
    id: "switches/dots", cat: "switches", name: "Halftone", css: [...C, "switches/dots"],
    note: "Empty when off. Halftone fills the track when on.",
    html: `<div class="ed-stack">
  <label class="ed-field"><input type="checkbox" role="switch" class="ed-switch" data-variant="dots" checked />Notifications</label>
  <label class="ed-field"><input type="checkbox" role="switch" class="ed-switch" data-variant="dots" />Weekly digest</label>
</div>`,
  },
];

export const radios: Variant[] = [
  {
    id: "radios/ring", cat: "radios", name: "Ring", css: [...C, "radios/base", "radios/ring"],
    note: "Ring and dot. The plain one, done properly.",
    html: `<div class="ed-stack" role="radiogroup" aria-label="Edition">
  <label class="ed-field"><input type="radio" class="ed-radio" data-variant="ring" name="ed-r-ring" value="daily" checked />Daily</label>
  <label class="ed-field"><input type="radio" class="ed-radio" data-variant="ring" name="ed-r-ring" value="weekly" />Weekly</label>
  <label class="ed-field"><input type="radio" class="ed-radio" data-variant="ring" name="ed-r-ring" value="monthly" />Monthly</label>
</div>`,
  },
  {
    id: "radios/tab", cat: "radios", name: "Section tabs", css: [...C, "radios/base", "radios/tab"], span: 2,
    note: "Heavy underline marks the current section. Arrow keys move between them natively.",
    html: `<div class="ed-row" role="radiogroup" aria-label="Section" style="gap:1.6rem">
  <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="tab" name="ed-r-tab" value="top" checked /><span>Top stories</span></label>
  <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="tab" name="ed-r-tab" value="markets" /><span>Markets</span></label>
  <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="tab" name="ed-r-tab" value="culture" /><span>Culture</span></label>
  <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="tab" name="ed-r-tab" value="opinion" /><span>Opinion</span></label>
</div>`,
  },
  {
    id: "radios/numeral", cat: "radios", name: "Numerals", css: [...C, "radios/base", "radios/numeral"],
    note: "Roman numerals in italic Didone. Text comes from data-n; name the control with aria-label.",
    html: `<div class="ed-row" role="radiogroup" aria-label="Chapter">
  <input type="radio" class="ed-radio" data-variant="numeral" data-n="I" aria-label="Chapter one" name="ed-r-num" value="1" checked />
  <input type="radio" class="ed-radio" data-variant="numeral" data-n="II" aria-label="Chapter two" name="ed-r-num" value="2" />
  <input type="radio" class="ed-radio" data-variant="numeral" data-n="III" aria-label="Chapter three" name="ed-r-num" value="3" />
  <input type="radio" class="ed-radio" data-variant="numeral" data-n="IV" aria-label="Chapter four" name="ed-r-num" value="4" />
</div>`,
  },
  {
    id: "radios/plan", cat: "radios", name: "Tier cards", css: [...C, "radios/base", "radios/plan"], span: 2,
    note: "Subscription tiers. The chosen card inverts and picks up the offset shadow.",
    html: `<div class="ed-row" role="radiogroup" aria-label="Plan" style="gap:1.1rem">
  <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="plan" name="ed-r-plan" value="digital" checked /><span><b>Digital</b><i>€4</i><small>per month</small></span></label>
  <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="plan" name="ed-r-plan" value="print" /><span><b>Print</b><i>€9</i><small>per month</small></span></label>
  <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="plan" name="ed-r-plan" value="both" /><span><b>Both</b><i>€11</i><small>per month</small></span></label>
</div>`,
  },
  {
    id: "radios/target", cat: "radios", name: "Registration target", css: [...C, "radios/base", "radios/target"],
    note: "A crosshair draws across the ring when selected.",
    html: `<div class="ed-stack" role="radiogroup" aria-label="Paper">
  <label class="ed-field"><input type="radio" class="ed-radio" data-variant="target" name="ed-r-tgt" value="news" checked />Newsprint</label>
  <label class="ed-field"><input type="radio" class="ed-radio" data-variant="target" name="ed-r-tgt" value="matte" />Matte</label>
  <label class="ed-field"><input type="radio" class="ed-radio" data-variant="target" name="ed-r-tgt" value="gloss" />Gloss</label>
</div>`,
  },
];
