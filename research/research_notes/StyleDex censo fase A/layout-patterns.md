# Web layout patterns (StyleDex census, phase A)

All sources and example URLs below were opened in this session on 2026-11-04, using WebFetch for content or curl for HTTP status and `<title>`. If a URL was checked only by curl, that is noted next to it. Nothing here comes from memory.

## Census entries

### Takeaway
Nine layout patterns have an opened source and at least one opened live example. Masonry/grid-lanes and scrollytelling are the best documented. Full-bleed, bento, broken grid and editorial layout rest on practitioner articles of medium or low weight. `bento-box-grid` is the only seeded slug that matches.

### Cited Findings

```json
[
  {
    "slug": "masonry-layout",
    "name": {"en": "Masonry layout", "es": "Diseño masonry"},
    "aliases": {"en": ["grid lanes", "grid-lanes layout", "waterfall layout", "cascading grid layout"], "es": []},
    "kinds": ["layout-pattern"],
    "origin": {"era": "2010s JS library pattern; native CSS 2020s", "year_start": null},
    "summary_en": "Items sit in strict columns (or rows) while the other axis stacks them tightly, like bricks in a wall, so items of unequal height leave no row gaps.",
    "sources": [
      {"title": "Grid lanes layout - CSS | MDN", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Masonry (Cascading grid layout library) by David DeSandro", "url": "https://masonry.desandro.com/", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "Help us invent CSS Grid Level 3, aka \"Masonry\" layout (WebKit blog, Jen Simmons, 2024-04-19)", "url": "https://webkit.org/blog/15269/help-us-invent-masonry-layouts-for-css-grid-level-3/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "An alternative proposal for CSS masonry (Chrome for Developers, Rachel Andrew, 2024-04-30)", "url": "https://developer.chrome.com/blog/masonry", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Introducing CSS Grid Lanes (WebKit blog, 2025-12-19)", "url": "https://webkit.org/blog/17660/introducing-css-grid-lanes/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "CSS Grid Layout Module Level 3 (Editor's Draft)", "url": "https://drafts.csswg.org/css-grid-3/", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://webkit.org/demos/grid3/photos/",
      "https://webkit.org/demos/grid3/newspaper/",
      "https://masonry.desandro.com/"
    ],
    "confidence": "high",
    "in_seed": false,
    "notes": "MDN: 'often referred to as masonry layout, because it resembles the way bricks are laid in a wall'. Native syntax is display: grid-lanes, which MDN marks Experimental / Limited availability. The WebKit 2025 post links masonry.desandro.com as the classic model. No source gave the Masonry library's start year, so year_start is null and needs a dated source such as the GitHub repo history. The WebKit demos need a browser that supports grid-lanes. es name unsourced: MDN es returns 404 for this page."
  },
  {
    "slug": "scrollytelling",
    "name": {"en": "Scrollytelling", "es": "Scrollytelling"},
    "aliases": {"en": ["scroll-driven storytelling", "scrolly", "Snowfall (used as a verb)"], "es": []},
    "kinds": ["layout-pattern", "interaction"],
    "origin": {"era": "2010s digital long-form journalism", "year_start": 2012},
    "summary_en": "A long-form story in which scrolling drives the narrative: graphics, media or fixed panels change as the reader moves down the page.",
    "sources": [
      {"title": "The Past, Present, and Future of Scrollytelling (Nightingale, Bill Shander, 2020-08-25)", "url": "https://nightingaledvs.com/the-past-present-and-future-of-scrollytelling/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "How To Scroll (Mike Bostock, 2014-11-03)", "url": "https://bost.ocks.org/mike/scroll/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "The Scrollytelling Scourge (eagereyes, Robert Kosara, 2016-05-25)", "url": "https://eagereyes.org/blog/2016/the-scrollytelling-scourge", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://www.nytimes.com/projects/2012/snow-fall/index.html",
      "https://pudding.cool/2017/05/song-repetition/"
    ],
    "confidence": "high",
    "in_seed": false,
    "notes": "year_start 2012 is Snow Fall's date. Nightingale credits it with popularising the technique, not with coining the word, and says only that by 2015 'the term had been coined and was being used widely'. The coiner is unknown. Snow Fall (John Branch, NYT) metadata reads DISPLAYDATE 'December 26th, 2012' and pdate 20121121, while Nightingale says December 2012. The Snow Fall page was checked by curl (title and meta only). The Pudding URL was checked by curl title only, so its scroll mechanics are unverified. es: no Spanish source opened; the English loanword is proposed (es name unsourced)."
  },
  {
    "slug": "bento-box-grid",
    "name": {"en": "Bento grid", "es": "Cuadrícula bento"},
    "aliases": {"en": ["bento box", "bento UI", "bento box grid"], "es": []},
    "kinds": ["layout-pattern"],
    "origin": {"era": "2020s product-marketing web", "year_start": null},
    "summary_en": "A grid of rectangular tiles in different sizes, each holding one feature or piece of content, like the compartments of a Japanese bento box.",
    "sources": [
      {"title": "How to Use Bento Grids Design in Your Web Projects (freeCodeCamp, David Jaja, 2024-04-04)", "url": "https://www.freecodecamp.org/news/bento-grids-in-web-design/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Bento Grids (inspiration gallery)", "url": "https://bentogrids.com/", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://bentogrid.netlify.app/",
      "https://bentogrids.com/"
    ],
    "confidence": "medium",
    "in_seed": true,
    "notes": "Seeded as bento-box-grid. It is both a layout pattern and an interface-era trend, so the main chat should decide whether kinds also takes visual-style. freeCodeCamp traces the concept to the Japanese bento box and says Apple uses the pattern in promotional videos and infographics. It does not claim Apple originated the pattern. Search snippets credit Apple keynotes, Microsoft Metro, or the iPhone 14 page in 2022, but I did not open those pages, so the origin and year_start are unverified. bentogrids.com was confirmed by HTTP 200 and title only (WebFetch returned no body). bentogrid.netlify.app is the freeCodeCamp author's demo, checked by curl. es name unsourced."
  },
  {
    "slug": "card-based-layout",
    "name": {"en": "Card-based layout", "es": "Diseño de tarjetas"},
    "aliases": {"en": ["card UI", "cards"], "es": ["tarjeta", "tarjetas"]},
    "kinds": ["layout-pattern"],
    "origin": {"era": "2010s (tablet/mobile era, Material Design)", "year_start": null},
    "summary_en": "Content is split into self-contained rectangular cards, each a short snapshot of one item that links to more, shown in a grid or feed.",
    "sources": [
      {"title": "Cards: UI-Component Definition (Nielsen Norman Group, Page Laubheimer, 2016-11-06)", "url": "https://www.nngroup.com/articles/cards-component/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Card - CSS | MDN (layout cookbook)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Card", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Tarjeta - CSS | MDN (es)", "url": "https://developer.mozilla.org/es/docs/Web/CSS/How_to/Layout_cookbook/Card", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Realizing common layouts using CSS Grid Layout - MDN (es)", "url": "https://developer.mozilla.org/es/docs/Web/CSS/Guides/Grid_layout/Common_grid_layouts", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://m3.material.io/components/cards/overview",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Card"
    ],
    "confidence": "high",
    "in_seed": false,
    "notes": "NN/g definition: 'A container for a few short, related pieces of information.' NN/g traces the idea to the 1990s hypertext deck-of-cards model and its return with the iPad, and ties it to flat design 2.0 and Material Design. No precise year is given, so year_start is null. es 'Tarjeta' comes from the MDN es page title, and MDN es common layouts uses 'tarjetas'. 'Diseño de tarjetas' as a full name is proposed. Material 3 cards was checked by curl title only. Card is also a component, so the main chat may decide it is too generic."
  },
  {
    "slug": "holy-grail-layout",
    "name": {"en": "Holy Grail layout", "es": "Diseño Santo Grial"},
    "aliases": {"en": ["three-column liquid layout", "header-sidebar-footer layout"], "es": []},
    "kinds": ["layout-pattern"],
    "origin": {"era": "2000s CSS table-less layout era", "year_start": 2006},
    "summary_en": "A header, a footer and three columns: a fluid main column between two fixed-width sidebars, with the main content first in source order.",
    "sources": [
      {"title": "In Search of the Holy Grail (A List Apart #211, Matthew Levine, 2006-01-30)", "url": "https://alistapart.com/article/holygrail/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Realizing common layouts using grids - CSS | MDN", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Common_grid_layouts", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Common_grid_layouts"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "A List Apart 2006 describes the technique, and the name refers to how hard it was to build. The article does not claim to coin the term, so the year marks a documented use, not a proven coinage. MDN shows the same structure ('content, sidebars, a header and a footer') but does not use the words 'holy grail' in the part I read. The only example is the MDN docs demo; no live third-party site was verified. It is arguably a structural or technical pattern more than a visual style. es name unsourced."
  },
  {
    "slug": "full-bleed-layout",
    "name": {"en": "Full-bleed layout", "es": "Diseño a sangre"},
    "aliases": {"en": ["full-bleed", "full-width breakout", "full-bleed hero"], "es": []},
    "kinds": ["layout-pattern"],
    "origin": {"era": "Print publishing term carried over to the web", "year_start": null},
    "summary_en": "Some elements (images, video, hero sections) break out of the narrow text column and run to the page edges, as full-bleed print runs to the paper edge.",
    "sources": [
      {"title": "Full-Bleed Layout Using CSS Grid (Josh W. Comeau, 2020-10-05, updated 2025-12-13)", "url": "https://www.joshwcomeau.com/css/full-bleed/", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://www.joshwcomeau.com/css/full-bleed/"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Comeau calls it 'a term borrowed from the publishing world'. The only example is the tutorial page itself, which demonstrates the technique. A second live site is still needed. The brief's 'full-bleed hero / big type hero' is folded in here; no source for 'big type hero' as a named pattern was opened. es: 'a sangre' is the standard Spanish printing term for bleed, but I opened no Spanish source for it, so the es name is unsourced."
  },
  {
    "slug": "broken-grid-layout",
    "name": {"en": "Broken grid layout", "es": "Retícula rota"},
    "aliases": {"en": ["broken grid", "asymmetric layout", "overlapping layers layout"], "es": []},
    "kinds": ["layout-pattern"],
    "origin": {"era": "Late-2010s web design trend, enabled by CSS Grid", "year_start": null},
    "summary_en": "An underlying grid is deliberately broken: elements overlap, shift off columns or vary in width to create tension and depth.",
    "sources": [
      {"title": "Broken Grid Layouts (HubSpot, Jamie Juviler, updated 2025-05-01)", "url": "https://blog.hubspot.com/website/broken-grid-layouts", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://www.marble.com.au/",
      "https://lmchabot.com/"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "HubSpot: 'a web page layout that defies some standard of a traditional grid layout'. Its techniques include varied alignment, layering (overlap), containers, whitespace and gutters, so the brief's 'asymmetric / broken grid' and 'overlapping layers' are merged here. The examples are the sites HubSpot names; I checked them by curl (200, title) only and did not inspect their current layout, which may have changed since the article. Search snippets suggest a 2018 trend peak (a Japanese article from 2018, webtan.impress.co.jp), but I did not open it, so year_start is null. es name unsourced."
  },
  {
    "slug": "editorial-layout",
    "name": {"en": "Editorial / magazine layout", "es": "Diseño editorial"},
    "aliases": {"en": ["magazine layout", "art-directed layout"], "es": []},
    "kinds": ["layout-pattern"],
    "origin": {"era": "Print editorial design brought to the web through CSS Grid experiments (2016-2017)", "year_start": null},
    "summary_en": "Web pages laid out like print magazine spreads or posters, with art-directed grids, large type and placement specific to each piece rather than a reusable template.",
    "sources": [
      {"title": "The Experimental Layout Lab of Jen Simmons", "url": "https://labs.jensimmons.com/", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Introducing CSS Grid Lanes (newspaper demo linked)", "url": "https://webkit.org/blog/17660/introducing-css-grid-lanes/", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://labs.jensimmons.com/",
      "https://webkit.org/demos/grid3/newspaper/"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "The lab's experiments include 'Grace Hopper as a magazine cover', 'A Vignelli Layout' and 'Die Neue Typographie'. The lab never defines 'editorial layout' as a term; that reading is mine, based on the experiment titles. No source for the term itself was opened, so a practitioner article defining it is still needed. Overlaps with minimalism-swiss for the Swiss and Vignelli material. es 'diseño editorial' is common usage, but no Spanish source for it was opened (es name unsourced)."
  },
  {
    "slug": "twelve-column-grid",
    "name": {"en": "12-column grid", "es": "Cuadrícula de 12 columnas"},
    "aliases": {"en": ["column grid system", "flexible grid", "16-column grid"], "es": ["diseño flexible de 12 columnas"]},
    "kinds": ["layout-pattern"],
    "origin": {"era": "CSS framework era", "year_start": null},
    "summary_en": "The page is divided into 12 (sometimes 16) equal flexible columns, and content spans whole numbers of them, the default grid of most CSS frameworks.",
    "sources": [
      {"title": "Realizing common layouts using grids - CSS | MDN", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Common_grid_layouts", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Realizing common layouts using CSS Grid Layout - MDN (es)", "url": "https://developer.mozilla.org/es/docs/Web/CSS/Guides/Grid_layout/Common_grid_layouts", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Common_grid_layouts"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "MDN: 'CSS frameworks and grid systems commonly use 12- or 16-column flexible grids.' MDN es heading: 'Diseño flexible de 12-columnas', so the es alias is sourced. This stands in for the brief's 'modular grid'. It is hardly visible as a style and mostly an underlying technique, so the main chat may prefer to exclude it or merge it into minimalism-swiss. No live third-party example was verified."
  }
]
```

### Inferences
- Of the seeded slugs, only `bento-box-grid` maps here. Swiss and modular grids belong under `minimalism-swiss`; no separate entry was made.
- Merges: "asymmetric / broken grid" and "overlapping layers" become `broken-grid-layout`, because HubSpot treats layering as one technique of a broken grid. "Full-bleed hero / big type hero" becomes `full-bleed-layout`.

### Gaps
- year_start is null for masonry, bento, card, full-bleed, broken grid, editorial and 12-column, because no opened source dated them.

## Naming disputes

### Takeaway
The masonry naming dispute is well documented by primary sources (WebKit, Chrome, MDN, CSSWG). The bento origin dispute has only secondary, unopened sources.

### Cited Findings
- **Masonry vs. waterfall vs. grid-lanes.** WebKit (2024) says 'masonry' is a metaphor that 'has to be explained with a backstory' and calls the layout 'waterfall layout'. It notes 'waterfall' dominates in some regions and floats `grid-template-rows: off` — [WebKit 2024](https://webkit.org/blog/15269/help-us-invent-masonry-layouts-for-css-grid-level-3/)
- **Syntax dispute (grid-integrated vs. separate display).** WebKit and Mozilla backed `grid-template-rows: masonry` inside CSS Grid. Chrome proposed `display: masonry` as a separate layout method, with `masonry-template-tracks`. Chrome also said the keyword could change 'if a better name is decided' — [WebKit 2024](https://webkit.org/blog/15269/help-us-invent-masonry-layouts-for-css-grid-level-3/); [Chrome for Developers](https://developer.chrome.com/blog/masonry)
- **Outcome.** The shipped or drafted name is `display: grid-lanes` in CSS Grid Level 3 — [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes); [CSSWG draft](https://drafts.csswg.org/css-grid-3/). WebKit says it debuted in Safari Technology Preview 234. A related property was renamed `item-tolerance`, then `flow-tolerance` (CSSWG, 2026-01-07), then `fit-tolerance` (STP 252, Safari 27.2). The flow-direction property (`grid-auto-flow` vs. a new `grid-lanes-direction`) was still open when the post was written — [WebKit 2025](https://webkit.org/blog/17660/introducing-css-grid-lanes/)
- **Masonry origin of the name.** WebKit 2024 explains the name by the brick-wall look and states the work 'really isn't about the layout used by Pinterest'. The JS library Masonry by David DeSandro (MIT) is linked by WebKit 2025 as the classic model — [masonry.desandro.com](https://masonry.desandro.com/); [WebKit 2025](https://webkit.org/blog/17660/introducing-css-grid-lanes/). No opened source says the library coined the term, so that attribution is unverified.
- **Bento grid vs. bento box.** freeCodeCamp uses 'bento box' for the food container and 'bento grid' for the web pattern — [freeCodeCamp](https://www.freecodecamp.org/news/bento-grids-in-web-design/). The seed slug `bento-box-grid` mixes both names.

### Inferences
- Use `masonry-layout` as the canonical slug, since practitioners say "masonry", and record "grid lanes" as the standards name.

### Gaps
- The bento origin (Apple keynotes vs. Microsoft Metro vs. the iPhone 14 page in 2022) appears only in unopened search snippets.

## Excluded and not verified

### Takeaway
F-pattern and Z-pattern are excluded as reading behaviour. Several brief items lacked an opened source or example and are listed below for a follow-up pass.

### Cited Findings
- **Excluded: F-pattern.** NN/g describes it as a user scanning behaviour, 'the default pattern when there are no strong cues to attract the eyes', first identified in 2006 and revisited in 2017. It is not a layout designers choose. The same applies to the layer-cake, spotted and marking patterns — [NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
- **Excluded: Z-pattern.** Excluded by analogy with the F-pattern, since both are eye-path heuristics. No source was opened for it.
- **Not verified: split screen.** SitePoint's article returned 403 to WebFetch and 200 to curl (title only). Every other result was a low-weight agency blog. It is a likely valid entry, but a source and example still need to be opened.
- **Not verified: infinite canvas / spatial UI.** The Muse memo URL returned 404 at both URL variants. figma.com ('The collaborative canvas…'), tldraw.com and miro.com are live (curl, title), but no opened source defines the pattern. It is also an app paradigm more than a web layout.
- **Not verified: sticky / pinned horizontal-scroll sections.** Bostock describes fixed-position screens and scroll-driven transitions — [How To Scroll](https://bost.ocks.org/mike/scroll/) — but I opened no source naming horizontal pinned scroll. It may fit better as an interaction under scrollytelling.
- **Not verified: single-page / long-scroll site, sidebar dashboard layout, swiss/modular grid as separate entries, big-type hero.** No dedicated source was opened.
- **Not verified: Pinterest as a masonry example.** pinterest.com returned 200 (redirected to co.pinterest.com), but I did not inspect the layout, and WebKit 2024 explicitly distances the feature from Pinterest's layout.
- **Not verified: who coined 'scrollytelling'.** No source gives it.
- **Not verified: Masonry JS library first-release year.**

### Inferences
- An editorial or magazine definition source would lift `editorial-layout` from low confidence.
- Every es name except 'tarjeta(s)' and 'diseño flexible de 12 columnas' is a proposal and needs Sergio's review.

### Gaps
- No real Spanish source was found for masonry: the MDN es Grid_lanes and Masonry pages both return 404.
