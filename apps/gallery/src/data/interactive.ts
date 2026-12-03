import type { Variant } from "./types.ts";

const C = ["choices/base"];

const article =
  "The harbour board voted 5–4 on Tuesday night to keep the late ferry running through winter, ending a three-month argument over fares that had split the council and emptied two public meetings.";

/* ------------------------------------------------------------------ radios */

export const segments: Variant[] = [
  {
    id: "radios/segment", cat: "radios", name: "Segmented", css: [...C, "radios/base", "radios/segment"], span: 2,
    note: "A solid block slides to the chosen segment. Set --ed-seg to the number of segments, up to six.",
    html: `<div class="ed-segment" style="--ed-seg:3" role="radiogroup" aria-label="Edition">
  <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="segment" name="ed-r-seg" value="daily" checked /><span>Daily</span></label>
  <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="segment" name="ed-r-seg" value="weekly" /><span>Weekly</span></label>
  <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="segment" name="ed-r-seg" value="monthly" /><span>Monthly</span></label>
</div>`,
  },
];

/* -------------------------------------------------------------- disclosure */

export const disclosure: Variant[] = [
  {
    id: "disclosure/accordion", cat: "disclosure", name: "Accordion", css: ["disclosure/accordion"], span: 2, fill: true,
    note: "Numbered rows on native <details>. Give them all the same name and only one stays open. The panel eases open where the browser supports it.",
    html: `<div class="ed-accordion">
  <details name="ed-faq" open>
    <summary>What does headless mean?</summary>
    <div class="ed-accordion__body"><p>The components bring structure and behaviour: focus, keyboard, form values. They bring no look. You choose how they look, or use the editorial stylesheet.</p></div>
  </details>
  <details name="ed-faq">
    <summary>Do I need JavaScript for the styling?</summary>
    <div class="ed-accordion__body"><p>No. The editorial layer is plain CSS. Pieces like this one use native elements, so they work before any script loads.</p></div>
  </details>
  <details name="ed-faq">
    <summary>Can I change the colours?</summary>
    <div class="ed-accordion__body"><p>Yes. Everything reads a handful of custom properties. Change them, or switch the theme with a single attribute.</p></div>
  </details>
</div>`,
  },
  {
    id: "disclosure/tabs", cat: "disclosure", name: "Sliding tabs", css: [...C, "radios/base", "disclosure/tabs"], span: 2, fill: true,
    note: "Tabs built from radios. The underline slides to the chosen tab and its panel fades in. Arrow keys move between tabs natively.",
    html: `<div class="ed-tabs" style="--ed-tabs:3">
  <div class="ed-tabs__list" role="radiogroup" aria-label="Edition">
    <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="slide" name="ed-tabs-demo" value="today" checked /><span>Today</span></label>
    <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="slide" name="ed-tabs-demo" value="week" /><span>This week</span></label>
    <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="slide" name="ed-tabs-demo" value="archive" /><span>Archive</span></label>
  </div>
  <div class="ed-tabs__panel"><p>Today’s edition: the harbour vote, the fare freeze and a profile of the last film lab in the city.</p></div>
  <div class="ed-tabs__panel"><p>This week: seven days of ferry coverage, collected, with the council’s own minutes alongside.</p></div>
  <div class="ed-tabs__panel"><p>Archive: every issue since the first, searchable by date and section.</p></div>
</div>`,
  },
  {
    id: "disclosure/tooltip", cat: "disclosure", name: "Tooltip", css: ["buttons/base", "buttons/offset", "buttons/rule", "disclosure/tooltip"], tall: true,
    note: "A hint from a data-tip attribute. Shows on hover and on keyboard focus. Keep it short and never put anything essential in it.",
    html: `<div style="display:grid;gap:2.2rem;justify-items:center">
  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2.4rem">
    <span class="ed-tip" data-tip="Saved to your reading list"><button class="ed-btn" data-variant="offset">Save</button></span>
    <span class="ed-tip" data-tip="Opens the source document" data-side="bottom"><a class="ed-btn" data-variant="rule" href="#">Source</a></span>
  </div>
  <p style="max-width:24rem;margin:0;font:400 1.0625rem/1.6 var(--ed-font-text)">The <span class="ed-tip" data-inline="" data-tip="The short paragraph under a headline" tabindex="0">standfirst</span> sets up the story.</p>
</div>`,
  },
  {
    id: "disclosure/dropdown", cat: "disclosure", name: "Dropdown menu", css: ["buttons/base", "buttons/offset", "disclosure/dropdown"], tall: true,
    note: "A menu on <details>. The panel wipes open and its links rise in turn. Style the summary with any button variant.",
    html: `<details class="ed-drop">
  <summary class="ed-btn" data-variant="offset">Sections</summary>
  <ul class="ed-drop__panel">
    <li><a href="#">Top stories <small>01</small></a></li>
    <li><a href="#">Markets <small>02</small></a></li>
    <li><a href="#">Culture <small>03</small></a></li>
    <li><a href="#">Opinion <small>04</small></a></li>
  </ul>
</details>`,
  },
  {
    id: "disclosure/redact", cat: "disclosure", name: "Redaction", css: ["disclosure/redact"],
    note: "A black bar that wipes away on hover, focus or tap. The text is always in the page, so never use it to hide anything private.",
    html: `<p style="max-width:26rem;margin:0;font:400 1.25rem/1.6 var(--ed-font-text)">The ferry fund was set up in 2019 by <span class="ed-redact" tabindex="0">Councillor Reyes</span>, who has asked that the donors’ names remain <span class="ed-redact" tabindex="0">confidential until March</span>.</p>`,
  },
  {
    id: "disclosure/more", cat: "disclosure", name: "Continue reading", css: ["disclosure/more"], fill: true,
    note: "The teaser fades out while closed. One click reveals the rest, and the label and arrow swap.",
    html: `<div class="ed-more">
  <p>${article}</p>
  <details>
    <summary><span class="ed-more__open">Continue reading</span><span class="ed-more__close">Show less</span></summary>
    <p>Opponents argued that the route loses money in every month except December. Supporters pointed to the night nurses, the bakery crews and the two hundred residents of the outer islands who have no other way home.</p>
    <p>The fare freeze takes effect on the first of January. A review is scheduled for March.</p>
  </details>
</div>`,
  },
];

/* --------------------------------------------------------------- feedback */

export const feedback: Variant[] = [
  {
    id: "feedback/note", cat: "feedback", name: "Editor’s note", css: ["feedback/note"], span: 2, fill: true, replay: true,
    note: "Three tones for the notices a publication needs: a note, a correction and a flag. The rule draws down the side as it appears.",
    html: `<div style="display:grid;gap:1rem">
  <aside class="ed-note" aria-label="Editor’s note">
    <p class="ed-note__label">Editor’s note</p>
    <p>This story was updated on Wednesday with the board’s final vote.</p>
  </aside>
  <aside class="ed-note" data-tone="correction" aria-label="Correction">
    <p class="ed-note__label">Correction</p>
    <p>An earlier version gave the wrong closing time for the late ferry. It is 11 pm.</p>
  </aside>
  <aside class="ed-note" data-tone="solid" aria-label="Heads up">
    <p class="ed-note__label">Heads up</p>
    <p>The next issue goes to press a day early because of the holiday.</p>
  </aside>
</div>`,
  },
  {
    id: "feedback/live", cat: "feedback", name: "Live banner", css: ["feedback/live"], span: 2, fill: true,
    note: "A breaking-news strip. The dot gives off a slow ring so it reads as live without flashing.",
    html: `<div class="ed-live">
  <span class="ed-live__tag">Live</span>
  <p class="ed-live__text">Harbour board votes 5–4 to keep the late ferry. <a href="#">Follow the count</a></p>
  <time>14:02</time>
</div>`,
  },
  {
    id: "feedback/toast", cat: "feedback", name: "Toast", css: ["feedback/toast"], replay: true,
    note: "A message that rises in, waits, then leaves, with a hairline counting down. It pauses while hovered or focused. The gallery loops it; yours plays once by default.",
    html: `<div class="ed-toast" role="status" style="--ed-loop:infinite">
  <p><b>Saved</b>Added to your reading list.</p>
  <button type="button">Undo</button>
</div>`,
  },
  {
    id: "feedback/progress", cat: "feedback", name: "Progress bar", css: ["feedback/progress"], fill: true, replay: true,
    note: "A hatched bar that fills from the left and keeps moving. The second one is for waits of unknown length: leave out the aria-value attributes.",
    html: `<div style="display:grid;gap:1.8rem;width:100%">
  <div class="ed-meter">
    <div class="ed-meter__row"><span>Printing the Sunday edition</span><b>64%</b></div>
    <div class="ed-bar" role="progressbar" aria-label="Printing the Sunday edition" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" style="--v:64"><span></span></div>
  </div>
  <div class="ed-meter">
    <div class="ed-meter__row"><span>Waiting for the proof</span><b>…</b></div>
    <div class="ed-bar" role="progressbar" aria-label="Waiting for the proof" data-state="busy"><span></span></div>
  </div>
</div>`,
  },
  {
    id: "feedback/reading", cat: "feedback", name: "Reading progress", css: ["feedback/reading"], fill: true,
    note: "Scroll the article. The bar follows with CSS alone. Browsers without scroll-driven animation leave it out and nothing breaks.",
    html: `<div class="ed-reader" tabindex="0" role="region" aria-label="Sample article">
  <div class="ed-reader__bar"></div>
  <div class="ed-reader__body">
    <p>${article}</p>
    <p>Opponents argued that the route loses money in every month except December, and that the subsidy would be better spent on the morning service.</p>
    <p>Supporters pointed to the night nurses, the bakery crews and the two hundred residents of the outer islands who have no other way home.</p>
    <p>The fare freeze takes effect on the first of January. A review is scheduled for March, with ridership counts published at every board meeting until then.</p>
    <p>Councillor Reyes, who proposed the freeze, said the vote was “not a victory for either side, only for the people who use the boat.”</p>
    <p>The board will meet again on the second Tuesday of the month.</p>
  </div>
</div>`,
  },
  {
    id: "feedback/skeleton", cat: "feedback", name: "Skeleton", css: ["ui/base", "feedback/skeleton"],
    note: "A placeholder for a story that is still loading: dot-screen picture, ruled lines and one soft sweep of light.",
    html: `<div class="ed-skel" role="status" aria-busy="true">
  <span class="ed-vh">Loading story</span>
  <div class="ed-skel__img"></div>
  <div class="ed-skel__line" data-size="lg"></div>
  <div class="ed-skel__line"></div>
  <div class="ed-skel__line" data-w="60"></div>
  <div class="ed-skel__line" data-w="35"></div>
</div>`,
  },
  {
    id: "feedback/loader", cat: "feedback", name: "Loaders", css: ["ui/base", "feedback/loader"],
    note: "A tapering ring, three halftone dots and a type cursor. Each has a hidden label for screen readers.",
    html: `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2.4rem">
  <div role="status"><span class="ed-ring"></span><span class="ed-vh">Loading</span></div>
  <div role="status"><span class="ed-dots-load"><span></span><span></span><span></span></span><span class="ed-vh">Loading</span></div>
  <div role="status" class="ed-caret-load">Setting type</div>
</div>`,
  },
  {
    id: "feedback/steps", cat: "feedback", name: "Steps", css: ["feedback/steps"], span: 2, fill: true, replay: true,
    note: "Numbered steps in an ordered list. Finished steps fill and draw their rule forward; aria-current marks where you are.",
    html: `<ol class="ed-steps" aria-label="Order progress">
  <li data-state="done">Cart</li>
  <li data-state="done">Details</li>
  <li aria-current="step">Payment</li>
  <li>Receipt</li>
</ol>`,
  },
];

/* ----------------------------------------------------------------- motion */

export const motion: Variant[] = [
  {
    id: "motion/rise", cat: "motion", name: "Rising headline", css: ["type/headline", "motion/rise"], span: 2, replay: true,
    note: "Each word rises out of a clipped line, one after another. Wrap words in .ed-rise__w and number them with --i.",
    html: `<h2 class="ed-rise">
  <span class="ed-rise__w" style="--i:0"><span>Fit&nbsp;</span></span>
  <span class="ed-rise__w" style="--i:1"><span>to&nbsp;</span></span>
  <span class="ed-rise__w" style="--i:2"><span class="ed-swash">Print</span></span>
</h2>`,
  },
  {
    id: "motion/marquee", cat: "motion", name: "Marquee", css: ["motion/marquee"], span: 2, bare: true,
    note: "Giant type on a belt, in two rows running opposite ways. It pauses on hover and stops under reduced motion.",
    html: `<div class="ed-marq">
  <div class="ed-marq__row">
    <p class="ed-marq__set"><span>Stop the presses</span><span>Extra, extra</span><span>Fit to print</span></p>
    <p class="ed-marq__set" aria-hidden="true"><span>Stop the presses</span><span>Extra, extra</span><span>Fit to print</span></p>
  </div>
  <div class="ed-marq__row" data-dir="reverse" data-style="outline" aria-hidden="true">
    <p class="ed-marq__set"><span>Hot off the press</span><span>Read all about it</span><span>Final edition</span></p>
    <p class="ed-marq__set"><span>Hot off the press</span><span>Read all about it</span><span>Final edition</span></p>
  </div>
</div>`,
  },
  {
    id: "motion/cycle", cat: "motion", name: "Rotating word", css: ["ui/base", "motion/cycle"], span: 2,
    note: "One word swaps inside a sentence on a seamless loop. Screen readers get the first word only.",
    html: `<p class="ed-cycle-line">Stories worth&nbsp;<span class="ed-cycle"><span class="ed-vh">reading twice</span><span class="ed-cycle__list" aria-hidden="true"><span>reading twice</span><span>keeping</span><span>cutting out</span><span>arguing over</span><span>reading twice</span></span></span></p>`,
  },
  {
    id: "motion/count", cat: "motion", name: "Count-up figures", css: ["motion/count"], span: 2, replay: true,
    note: "Numbers that count up, from one animated custom property shown through a CSS counter. Set --ed-to and data-sfx, and describe each with aria-label.",
    html: `<div class="ed-counts">
  <div>
    <p class="ed-count" style="--ed-to:48" data-sfx="k" role="img" aria-label="48 thousand weekly readers"></p>
    <p class="ed-counts__label">Weekly readers</p>
  </div>
  <div>
    <p class="ed-count" style="--ed-to:1240" role="img" aria-label="1,240 stories filed"></p>
    <p class="ed-counts__label">Stories filed</p>
  </div>
  <div>
    <p class="ed-count" style="--ed-to:96" data-sfx="%" role="img" aria-label="96 percent of readers return"></p>
    <p class="ed-counts__label">Readers return</p>
  </div>
</div>`,
  },
  {
    id: "motion/sweep", cat: "motion", name: "Highlighter sweep", css: ["motion/sweep"], span: 2, fill: true, replay: true,
    note: "A highlighter pen crossing key phrases, in turn, and carrying on across the line break. Add data-scroll to the paragraph and each sweep follows the page as you scroll instead.",
    html: `<p class="ed-sweep">The board did not only keep the late ferry: it <mark style="--i:0">froze fares until March</mark>, promised <mark style="--i:1" data-style="under">monthly ridership counts</mark> and agreed that <mark style="--i:2">no route will be cut without a public vote</mark>.</p>`,
  },
  {
    id: "motion/type", cat: "motion", name: "Typewriter", css: ["motion/type"], replay: true,
    note: "One line typed out a character at a time with a blinking caret. Set --ed-ch to the number of characters.",
    html: `<p class="ed-typed" style="--ed-ch:24">Stop the presses. Again.</p>`,
  },
  {
    id: "motion/correct", cat: "motion", name: "Corrections", css: ["motion/correct"], replay: true,
    note: "The wrong figure is struck through, then the right one drops in. Plain <s> and <ins>, so the change is marked up for readers too.",
    html: `<p class="ed-correct">The late ferry now runs until <s>9</s> <ins>11</ins> pm, and a return costs <s>3.50</s> <ins>2.80</ins>.</p>`,
  },
];

/* --------------------------------------------------------------- showcase */

export const showcase: Variant[] = [
  {
    id: "showcase/cover", cat: "showcase", name: "Cover story", span: 2, replay: true,
    css: ["bg/halftone", "type/kicker", "type/headline", "type/standfirst", "buttons/base", "buttons/offset", "buttons/rule", "showcase/cover"],
    note: "A cover built from existing parts. Text settles in line by line and the picture is uncovered like a curtain going up.",
    html: `<article class="ed-cover">
  <div class="ed-cover__text">
    <p class="ed-kicker">Cover story</p>
    <h2 class="ed-headline" data-stack>
      The last
      <em class="ed-swash">Darkroom</em>
    </h2>
    <p class="ed-standfirst">In a city that stopped printing photographs, one lab still opens its doors every Saturday.</p>
    <div class="ed-cover__actions">
      <a class="ed-btn" data-variant="offset" href="#">Read the story</a>
      <a class="ed-btn" data-variant="rule" href="#">Watch the film</a>
    </div>
  </div>
  <figure class="ed-cover__media">
    <div class="ed-duo">
      <div class="ed-halftone"><img src="plate.jpg" alt="A cluster of studio-lit spheres" /></div>
    </div>
    <figcaption>Fig. 01 · The enlarger room, Saturday</figcaption>
  </figure>
</article>`,
  },
  {
    id: "showcase/index", cat: "showcase", name: "Hover index", css: ["showcase/index"], span: 2, fill: true,
    note: "A contents list that responds. Point at a row and a picture slides out while the others step back. The picture is a placeholder until you drop an img inside. Keyboard focus does the same.",
    html: `<ul class="ed-index">
  <li><a href="#"><span class="ed-index__title">The last film lab in the city</span><span class="ed-index__tag">Culture</span><span class="ed-index__thumb" aria-hidden="true"></span></a></li>
  <li><a href="#"><span class="ed-index__title">Why the late ferry survived</span><span class="ed-index__tag">Politics</span><span class="ed-index__thumb" aria-hidden="true"></span></a></li>
  <li><a href="#"><span class="ed-index__title">A bakery that opens at three</span><span class="ed-index__tag">Food</span><span class="ed-index__thumb" aria-hidden="true"></span></a></li>
  <li><a href="#"><span class="ed-index__title">What a printed page remembers</span><span class="ed-index__tag">Essay</span><span class="ed-index__thumb" aria-hidden="true"></span></a></li>
</ul>`,
  },
  {
    id: "showcase/flip", cat: "showcase", name: "Flip card", css: ["showcase/flip"], span: 2,
    note: "A card that turns over on hover, focus or tap. Both faces stay in the page. Under reduced motion they sit one above the other.",
    html: `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1.6rem">
  <article class="ed-flip" tabindex="0">
    <div class="ed-flip__inner">
      <div class="ed-flip__face ed-flip__front">
        <p class="ed-flip__no">No. 04</p>
        <h3 class="ed-flip__title">The ferry nobody wanted to lose</h3>
        <p class="ed-flip__hint">Hover or focus to turn</p>
      </div>
      <div class="ed-flip__face ed-flip__back">
        <p class="ed-flip__no">Inside</p>
        <p>A three-month argument over fares ended with a 5–4 vote and a freeze until March.</p>
        <p class="ed-flip__hint">By Rafael Dela Cruz</p>
      </div>
    </div>
  </article>
  <article class="ed-flip" tabindex="0">
    <div class="ed-flip__inner">
      <div class="ed-flip__face ed-flip__front">
        <p class="ed-flip__no">No. 05</p>
        <h3 class="ed-flip__title">Bread at three in the morning</h3>
        <p class="ed-flip__hint">Hover or focus to turn</p>
      </div>
      <div class="ed-flip__face ed-flip__back">
        <p class="ed-flip__no">Inside</p>
        <p>Inside the bakery that feeds the night shift, and the ferry crew who wait for it.</p>
        <p class="ed-flip__hint">By Marisol Vega</p>
      </div>
    </div>
  </article>
</div>`,
  },
  {
    id: "showcase/carousel", cat: "showcase", name: "Carousel", css: ["showcase/carousel"], span: 2, fill: true,
    note: "Scroll-snap, no script. Swipe, scroll, or focus the strip and use the arrow keys. Cards ease in and out at the edge where supported.",
    html: `<section class="ed-carousel" aria-label="Featured stories">
  <ul class="ed-carousel__track" tabindex="0">
    <li><article class="ed-slide"><p class="ed-slide__no">01</p><h3 class="ed-slide__title">The last film lab in the city keeps its darkroom open</h3><p class="ed-slide__meta">Culture · 6 min</p></article></li>
    <li><article class="ed-slide"><p class="ed-slide__no">02</p><h3 class="ed-slide__title">How a 5–4 vote saved the late ferry</h3><p class="ed-slide__meta">Politics · 5 min</p></article></li>
    <li><article class="ed-slide"><p class="ed-slide__no">03</p><h3 class="ed-slide__title">The bakery that opens at three</h3><p class="ed-slide__meta">Food · 4 min</p></article></li>
    <li><article class="ed-slide"><p class="ed-slide__no">04</p><h3 class="ed-slide__title">What a printed page remembers</h3><p class="ed-slide__meta">Essay · 9 min</p></article></li>
    <li><article class="ed-slide"><p class="ed-slide__no">05</p><h3 class="ed-slide__title">Ten records the harbour still plays</h3><p class="ed-slide__meta">Music · 7 min</p></article></li>
  </ul>
</section>`,
  },
  {
    id: "showcase/filter", cat: "showcase", name: "Filter grid", css: [...C, "radios/base", "radios/segment", "showcase/filter"], span: 2, fill: true,
    note: "Filtering with no script: a segmented control of radios, and :has() decides which cards show. Cards that appear pop in. Add one CSS rule per topic.",
    html: `<div class="ed-filter">
  <div class="ed-segment" style="--ed-seg:5" role="radiogroup" aria-label="Topic">
    <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="segment" name="ed-filter" value="all" checked /><span>All</span></label>
    <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="segment" name="ed-filter" value="film" /><span>Film</span></label>
    <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="segment" name="ed-filter" value="music" /><span>Music</span></label>
    <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="segment" name="ed-filter" value="print" /><span>Print</span></label>
    <label class="ed-choice"><input type="radio" class="ed-radio" data-variant="segment" name="ed-filter" value="essay" /><span>Essays</span></label>
  </div>
  <ul class="ed-filter__grid">
    <li class="ed-filter__item" data-topic="film"><h3>The last film lab</h3><p>Film · 6 min</p></li>
    <li class="ed-filter__item" data-topic="music"><h3>Records the harbour plays</h3><p>Music · 7 min</p></li>
    <li class="ed-filter__item" data-topic="print"><h3>Inside the pressroom</h3><p>Print · 8 min</p></li>
    <li class="ed-filter__item" data-topic="essay"><h3>What a page remembers</h3><p>Essay · 9 min</p></li>
    <li class="ed-filter__item" data-topic="film"><h3>A short film about a ferry</h3><p>Film · 4 min</p></li>
    <li class="ed-filter__item" data-topic="print"><h3>The typeface on the door</h3><p>Print · 5 min</p></li>
  </ul>
</div>`,
  },
  {
    id: "showcase/chart", cat: "showcase", name: "Bar chart", css: ["showcase/chart"], span: 2, fill: true, replay: true,
    note: "A chart from a plain list. Heights come from --v, from 0 to 100, and the bars grow from the baseline. The values are real text, so no chart library.",
    html: `<figure class="ed-chart">
  <figcaption>Readers by day<small>Thousands · week of 24 November</small></figcaption>
  <ul class="ed-chart__bars">
    <li style="--v:46;--i:0"><span class="ed-chart__bar"><b>46</b></span><i>Mon</i></li>
    <li style="--v:58;--i:1"><span class="ed-chart__bar"><b>58</b></span><i>Tue</i></li>
    <li style="--v:64;--i:2"><span class="ed-chart__bar"><b>64</b></span><i>Wed</i></li>
    <li style="--v:52;--i:3"><span class="ed-chart__bar"><b>52</b></span><i>Thu</i></li>
    <li style="--v:71;--i:4"><span class="ed-chart__bar"><b>71</b></span><i>Fri</i></li>
    <li style="--v:88;--i:5" data-hi=""><span class="ed-chart__bar"><b>88</b></span><i>Sat</i></li>
    <li style="--v:79;--i:6"><span class="ed-chart__bar"><b>79</b></span><i>Sun</i></li>
  </ul>
</figure>`,
  },
  {
    id: "showcase/table", cat: "showcase", name: "Ledger table", css: ["showcase/table"], span: 2, fill: true,
    note: "Hairline rows, mono numerals and a highlight that wipes across the row you are on. Wrapped in a focusable region so wide tables scroll by keyboard.",
    html: `<div class="ed-table-wrap" role="region" aria-label="Ferry ridership by month" tabindex="0">
  <table class="ed-table">
    <caption>Ferry ridership by month</caption>
    <thead>
      <tr><th scope="col">Month</th><th scope="col" data-num="">Riders</th><th scope="col" data-num="">Change</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">September</th><td data-num="">12,480</td><td data-num="" data-dir="up">3.2%</td></tr>
      <tr><th scope="row">October</th><td data-num="">13,115</td><td data-num="" data-dir="up">5.1%</td></tr>
      <tr><th scope="row">November</th><td data-num="">12,902</td><td data-num="" data-dir="down">1.6%</td></tr>
      <tr><th scope="row">December</th><td data-num="">15,340</td><td data-num="" data-dir="up">18.9%</td></tr>
    </tbody>
  </table>
</div>`,
  },
  {
    id: "showcase/timeline", cat: "showcase", name: "Timeline", css: ["showcase/timeline"], replay: true,
    note: "A vertical timeline. The spine draws down, then each entry rises in. Where scroll-driven animation exists, entries arrive as you scroll.",
    html: `<ol class="ed-timeline">
  <li><time>2 September</time><h3>Fares proposed</h3><p>The board floats a 40% rise on the late ferry.</p></li>
  <li><time>19 October</time><h3>Two public meetings</h3><p>Both end early. Neither reaches a vote.</p></li>
  <li><time>12 November</time><h3>The freeze motion</h3><p>Councillor Reyes proposes holding fares until March.</p></li>
  <li data-state="now"><time>Tuesday</time><h3>The vote</h3><p>The board votes 5–4 to keep the ferry running.</p></li>
</ol>`,
  },
  {
    id: "showcase/develop", cat: "showcase", name: "Darkroom hover", css: ["showcase/develop"], replay: true,
    note: "A bench seen from above under one safelight. The sheet lies blank in the tray, then the picture comes up through the bath on hover or focus while a caption slides up. A link, so keyboards can reach it.",
    html: `<a class="ed-develop" href="#">
  <img class="ed-develop__print" src="ferry.svg" alt="A ferry crossing the bay at dusk" />
  <span class="ed-develop__cap"><b>Darkroom</b><span>Four minutes in the bath</span></span>
</a>`,
  },
  {
    id: "showcase/paywall", cat: "showcase", name: "Paywall", css: ["buttons/base", "buttons/offset", "showcase/paywall"], span: 2, fill: true,
    note: "The article fades into the page and a card with an offset shadow rises over the break.",
    html: `<div class="ed-wall">
  <div class="ed-wall__text">
    <p>${article}</p>
    <p>Opponents argued that the route loses money in every month except December, and that the subsidy would be better spent on the morning service.</p>
  </div>
  <div class="ed-wall__gate">
    <h3>Keep reading, free</h3>
    <p>Make a free account to read three more stories this month.</p>
    <button class="ed-btn" data-variant="offset">Create an account</button>
  </div>
</div>`,
  },
];
