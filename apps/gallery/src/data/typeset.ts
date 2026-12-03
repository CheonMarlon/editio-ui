import type { Variant } from "./types.ts";

const story =
  "The harbour board voted 5–4 on Tuesday night to keep the late ferry running through winter, ending a three-month argument over fares that had split the council and emptied two public meetings.";

export const typeset: Variant[] = [
  {
    id: "type/masthead", cat: "type", name: "Masthead", css: ["type/masthead", "rules/base", "rules/masthead"], span: 2,
    note: "Thin word plus heavy word, a mono meta line above, a masthead rule below.",
    html: `<header class="ed-masthead">
  <div class="ed-masthead__meta">
    <span>Vol. 04 · No. 12</span>
    <span>Tuesday, 1 December 2026</span>
    <span>Free to read</span>
  </div>
  <h1 class="ed-masthead__title"><span class="ed-thin">Edi</span>tio</h1>
  <hr class="ed-rule" data-variant="masthead" />
</header>`,
  },
  {
    id: "type/headline", cat: "type", name: "Headline with swash", css: ["type/headline"], span: 2,
    note: "Heavy extended caps, then an italic Didone word whose first letter runs large.",
    html: `<h2 class="ed-headline" data-stack>
  Behind the
  <em class="ed-swash">Camera</em>
</h2>`,
  },
  {
    id: "type/kicker", cat: "type", name: "Kicker, dateline, byline", css: ["type/kicker"],
    note: "The three small lines above any story.",
    html: `<div class="ed-stack" style="gap:.55rem">
  <p class="ed-kicker">Markets</p>
  <p class="ed-dateline">November 14 · 5 min read</p>
  <p class="ed-byline">By <b>Rafael Dela Cruz</b></p>
</div>`,
  },
  {
    id: "type/standfirst", cat: "type", name: "Standfirst",
    css: ["type/standfirst"],
    note: "The deck under a headline: one larger paragraph with a short heavy rule above.",
    html: `<p class="ed-standfirst">A late ferry, a split council and a fare nobody wanted: how a three-month argument ended in a 5–4 vote.</p>`,
  },
  {
    id: "type/dropcap", cat: "type", name: "Drop cap", css: ["type/dropcap"],
    note: "Heavy initial, three lines deep. Plain ::first-letter, no markup around the letter.",
    html: `<p class="ed-dropcap">${story}</p>`,
  },
  {
    id: "type/lead", cat: "type", name: "Small-caps lead-in", css: ["type/lead"],
    note: "The first line sets in small caps. Plain ::first-line, so it follows the measure.",
    html: `<p class="ed-lead">${story}</p>`,
  },
  {
    id: "type/quote", cat: "type", name: "Pull quote", css: ["type/quote"],
    note: "Heavy rule on top, oversized opening mark in the accent colour.",
    html: `<blockquote class="ed-quote">
  <p>The ferry is not a luxury. It is the only road we have.</p>
  <footer>Councillor Reyes, in session</footer>
</blockquote>`,
  },
  {
    id: "type/stat", cat: "type", name: "Big figure", css: ["type/stat"],
    note: "One large numeral with a label rule and a note. data-weight=\"heavy\" for the black version.",
    html: `<div class="ed-stat">
  <p class="ed-stat__fig">48<small>k</small></p>
  <p class="ed-stat__label">Readers this week</p>
  <p class="ed-stat__note">Up 3.2% on the same week last year.</p>
</div>`,
  },
  {
    id: "type/caption", cat: "type", name: "Figure caption", css: ["bg/halftone", "type/caption"],
    note: "Plate number in mono, caption in text, credit underneath. Hairline above.",
    html: `<figure class="ed-figure">
  <div class="ed-duo">
    <div class="ed-halftone"><img src="plate.jpg" alt="A cluster of studio-lit spheres" /></div>
  </div>
  <figcaption class="ed-caption">
    <b>Fig. 04</b>
    <span>Studio-lit spheres, rendered as a halftone.</span>
    <small>Photo · M. Vega</small>
  </figcaption>
</figure>`,
  },
  {
    id: "type/columns", cat: "type", name: "Newspaper columns", css: ["type/columns"], span: 2,
    note: "Justified, hyphenated, ruled between. Set by column width, so it drops to one column on its own.",
    html: `<div class="ed-columns" lang="en">
  <p>${story}</p>
  <p>Opponents argued that the route loses money in every month except December, and that the subsidy would be better spent on the morning service. Supporters pointed to the night nurses, the bakery crews and the two hundred residents of the outer islands who have no other way home.</p>
  <p>The fare freeze takes effect on the first of January. A review is scheduled for March, with ridership counts to be published at every board meeting until then.</p>
</div>`,
  },
  {
    id: "type/notes", cat: "type", name: "Footnotes", css: ["type/notes"],
    note: "Markers and notes are numbered by CSS counters, so adding a note renumbers the rest.",
    html: `<div class="ed-notes">
  <p>The board met twice<sup class="ed-fn"></sup> before the vote, and fares were held at last year’s level<sup class="ed-fn"></sup>.</p>
  <ol class="ed-footnotes">
    <li>Minutes of the 12 and 19 November sessions.</li>
    <li>Harbour Authority fare schedule, revised 2025.</li>
  </ol>
</div>`,
  },
  {
    id: "type/prose", cat: "type", name: "Article prose", css: ["type/prose"], span: 2,
    note: "One class on a container of plain elements: headings, links, lists, quotes, code, mark. Nothing to class inside.",
    html: `<article class="ed-prose">
  <h2>Why the ferry stays</h2>
  <p>Three months of argument ended on Tuesday with a <a href="#">5–4 vote</a> to keep the late sailing through winter. The decision came after two public meetings and one <mark>very</mark> long night.</p>
  <blockquote><p>The ferry is not a luxury. It is the only road we have.</p></blockquote>
  <h3>What happens next</h3>
  <ul>
    <li>Fares are frozen from <code>1 January</code>.</li>
    <li>The board reviews ridership in March.</li>
    <li>Counts are published at every meeting.</li>
  </ul>
</article>`,
  },
  {
    id: "type/scale", cat: "type", name: "Type scale", css: ["type/scale"], span: 2,
    note: "Six roles on one ladder: display, headline, swash, text, label, mono. Each reads its own font token.",
    html: `<dl class="ed-scale">
  <div><dt>Display</dt><dd data-step="display">Press</dd></div>
  <div><dt>Headline</dt><dd data-step="headline">Ferry stays on</dd></div>
  <div><dt>Swash</dt><dd data-step="swash">after the vote</dd></div>
  <div><dt>Text</dt><dd data-step="text">The harbour board voted 5–4 on Tuesday night.</dd></div>
  <div><dt>Label</dt><dd data-step="label">Markets · Local</dd></div>
  <div><dt>Mono</dt><dd data-step="mono">Vol. 04 · No. 12 · 1 Dec 2026</dd></div>
</dl>`,
  },
  {
    id: "type/tester", cat: "type", name: "Type tester", css: [], span: 2, lab: "tester",
    note: "Type your own words and try each font role. Copy the result as HTML, CSS or React.",
    html: `<p class="specimen">Set in print</p>`,
  },

  // ---- layout ----
  {
    id: "layout/nav", cat: "layout", name: "Navigation", css: ["buttons/base", "buttons/menu", "type/nav"], span: 2, fill: true,
    note: "Brand, links with a growing rule, and the Menu button.",
    html: `<nav class="ed-nav" aria-label="Primary">
  <a class="ed-nav__brand" href="#"><i>Edi</i>tio</a>
  <ul>
    <li><a href="#" aria-current="page">Components</a></li>
    <li><a href="#">Themes</a></li>
    <li><a href="#">Backgrounds</a></li>
    <li><a href="#">Type</a></li>
  </ul>
  <button class="ed-btn" data-variant="menu"><span>Menu</span><i class="ed-bars" aria-hidden="true"></i></button>
</nav>`,
  },
  {
    id: "layout/ticker", cat: "layout", name: "Ticker", css: ["type/ticker"], span: 2, fill: true,
    note: "Scrolling figures strip. The second list is aria-hidden so the loop is seamless and screen readers read it once. Pauses on hover.",
    html: `<div class="ed-ticker" aria-label="Edition figures">
  <ul class="ed-ticker__track">
    <li><b>READERS</b> 48,210 <span data-dir="up">3.2%</span></li>
    <li><b>PRINT RUN</b> 12,000 <span data-dir="down">0.8%</span></li>
    <li><b>NEWSLETTER</b> 9,840 <span data-dir="up">1.9%</span></li>
    <li><b>EDITION</b> No. 12</li>
    <li><b>PLATES</b> 63 <span data-dir="up">5</span></li>
  </ul>
  <ul class="ed-ticker__track" aria-hidden="true">
    <li><b>READERS</b> 48,210 <span data-dir="up">3.2%</span></li>
    <li><b>PRINT RUN</b> 12,000 <span data-dir="down">0.8%</span></li>
    <li><b>NEWSLETTER</b> 9,840 <span data-dir="up">1.9%</span></li>
    <li><b>EDITION</b> No. 12</li>
    <li><b>PLATES</b> 63 <span data-dir="up">5</span></li>
  </ul>
</div>`,
  },
  {
    id: "layout/hot", cat: "layout", name: "Most read", css: ["type/hot"],
    note: "Numbered list. Numerals are a CSS counter, so reordering the list renumbers it.",
    html: `<aside class="ed-hot" aria-labelledby="ed-hot-h">
  <header class="ed-hot__head">
    <h3 id="ed-hot-h">Most read</h3>
  </header>
  <ol class="ed-hot__list">
    <li><a href="#">Why print is quietly coming back to the front page</a><small>Markets · 5 min</small></li>
    <li><a href="#">The night ferry vote, minute by minute</a><small>Local · 8 min</small></li>
    <li><a href="#">Inside the last film lab in the city</a><small>Culture · 12 min</small></li>
  </ol>
</aside>`,
  },
  {
    id: "layout/tags", cat: "layout", name: "Tags", css: ["type/tags"],
    note: "Section tags. Outline by default, filled with data-tone.",
    html: `<div class="ed-row">
  <span class="ed-tag">Opinion</span>
  <span class="ed-tag" data-tone="solid">Analysis</span>
  <span class="ed-tag" data-tone="accent">Live</span>
  <span class="ed-tag" data-tone="hot">Breaking</span>
</div>`,
  },
  {
    id: "layout/card", cat: "layout", name: "Story card", css: ["bg/halftone", "type/kicker", "type/card"],
    note: "Any <img> becomes a duotone halftone with CSS alone. Dot size follows --ed-dot, brightness --ed-ht-bright.",
    html: `<article class="ed-card">
  <div class="ed-duo">
    <figure class="ed-halftone"><img src="plate.jpg" alt="A cluster of studio-lit spheres" /></figure>
  </div>
  <p class="ed-kicker">Culture</p>
  <h3 class="ed-card__title"><a href="#">The last film lab in the city keeps its darkroom open</a></h3>
  <p class="ed-byline">By <b>Marisol Vega</b></p>
</article>`,
  },
  {
    id: "layout/pager", cat: "layout", name: "Pagination", css: ["type/pager"],
    note: "Current page is a solid block. Prev and next carry their own arrows.",
    html: `<nav class="ed-pager" aria-label="Pages">
  <a class="ed-pager__step" rel="prev" href="#">Prev</a>
  <ol>
    <li><a href="#">01</a></li>
    <li><a href="#" aria-current="page">02</a></li>
    <li><a href="#">03</a></li>
    <li><a href="#">04</a></li>
  </ol>
  <a class="ed-pager__step" rel="next" href="#">Next</a>
</nav>`,
  },
  {
    id: "layout/badge", cat: "layout", name: "Issue badge", css: ["type/badge"],
    note: "Rotating text on a circle around an issue number. Needs an inline SVG.",
    html: `<div class="ed-badge" role="img" aria-label="Issue number 12">
  <svg viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <path id="ed-ring-badge" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0" />
    </defs>
    <text>
      <textPath href="#ed-ring-badge" textLength="292" lengthAdjust="spacing">Free · Open source · Print ready ·</textPath>
    </text>
  </svg>
  <span>12</span>
</div>`,
  },
  {
    id: "layout/toc", cat: "layout", name: "Contents", css: ["type/toc"],
    note: "Dot leaders to mono folios. Leaders are a flex-grown bordered span.",
    html: `<ul class="ed-toc">
  <li><a href="#">Markets</a><span class="ed-toc__dots"></span><span>04</span></li>
  <li><a href="#">Local</a><span class="ed-toc__dots"></span><span>12</span></li>
  <li><a href="#">Culture</a><span class="ed-toc__dots"></span><span>20</span></li>
  <li><a href="#">Opinion</a><span class="ed-toc__dots"></span><span>31</span></li>
</ul>`,
  },
];
