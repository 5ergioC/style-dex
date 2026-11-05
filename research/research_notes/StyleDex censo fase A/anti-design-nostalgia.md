# Anti-design and nostalgia: census notes (phase A)

Researcher scope: anti-design, brutalism family, and retro/nostalgia web styles. Excludes flat, material, glass and neumorphism, which another researcher covers.
I opened every source and example URL listed in the JSON (curl/WebFetch) on 2026-11-04. A URL I fetched but whose look I could not confirm is listed under "Not verified", not in `example_urls`.
`year_start: null` means I found no opened source for a start year, and I chose not to fill it from memory.

## Takeaway

- **Strongest primary sources:**
  - CARI for Frutiger Aero, Y2K, Neo-Y2K, McBling and cassette futurism. CARI's pages name the coiner.
  - brutalistwebsites.com plus 2016 press for web brutalism.
  - NN/g (2025) and Michal Malewicz (2022) for neubrutalism.
  - Official GitHub repos for the retro-OS, pixel and terminal CSS libraries.
- **Weakest:** webcore and dopamine design. For these I found only the Aesthetics Wiki or trend-blog sources.

## 1. Entries

```json
[
  {
    "slug": "brutalism",
    "name": {"en": "Web brutalism", "es": "Brutalismo web"},
    "aliases": {"en": ["brutalist web design", "brutalist websites"], "es": ["brutalismo"]},
    "kinds": ["visual-style"],
    "origin": {"era": "mid-2010s web (brutalistwebsites.com founded 2014; mainstream press 2016)", "year_start": 2014},
    "summary_en": "A deliberately raw, unpolished web style, often hand-coded HTML with default-looking type and visible structure, framed by its curator as a reaction against the lightness and polish of mainstream web design.",
    "sources": [
      {"title": "Brutalist Websites", "url": "https://brutalistwebsites.com/", "type": "dataset", "accessed_at": "2026-11-04"},
      {"title": "Hottest trend in web design? Ugly, unusable sites (Katherine Arcement, The Washington Post, via Sun Journal, May 15, 2016)", "url": "https://www.sunjournal.com/2016/05/15/hottest-trend-web-design-ugly-unusable-sites/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "What is web brutalism, and how does it challenge modern UX design? (Neel Dozome, LogRocket, Oct 29, 2024)", "url": "https://blog.logrocket.com/ux-design/web-brutalism/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Lo que se lleva en Diseño es el \"brutalismo web\" (Reason Why, 10/05/2016)", "url": "https://www.reasonwhy.es/actualidad/diseno/lo-que-se-lleva-en-diseno-es-el-brutalismo-web-2016-05-10", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://brutalistwebsites.com/", "https://txt.fyi/", "https://musicforprogramming.net/"],
    "confidence": "high",
    "in_seed": true,
    "notes": "Washington Post/Sun Journal: Pascal Deville founded brutalistwebsites.com in 2014 while creative director at Freundliche Grüsse (Zurich). The site went viral on Hacker News in 2016, with more than 100,000 unique visitors in 24 hours. Tagline on the site: brutalism as 'a reaction by a younger generation to the lightness, optimism, and frivolity of today's web design'. Deville is quoted that it is 'also how it's built' (the code), not only the look. txt.fyi and musicforprogramming.net are listed on brutalistwebsites.com. The seed slug 'brutalism' should cover web brutalism. Architectural brutalism (béton brut) is the namesake only. ES name sourced (Reason Why)."
  },
  {
    "slug": "neubrutalism",
    "name": {"en": "Neubrutalism", "es": "Neobrutalismo"},
    "aliases": {"en": ["neobrutalism", "neo-brutalism", "neo brutalism"], "es": ["neubrutalismo"]},
    "kinds": ["visual-style"],
    "origin": {"era": "early 2020s UI trend", "year_start": 2022},
    "summary_en": "A UI style that takes brutalism's rawness into a polished product register: flat saturated colours, thick black outlines, hard offset shadows and bold type on blocky layouts.",
    "sources": [
      {"title": "Neobrutalism: Definition and Best Practices (Hayat Sheikh, NN/g, April 11, 2025)", "url": "https://www.nngroup.com/articles/neobrutalism/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Neubrutalism is taking over the web (Michal Malewicz, UX Collective, Mar 29, 2022)", "url": "https://uxdesign.cc/neubrutalism-is-taking-over-the-web-e9d09e0fe441", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Neubrutalism style in UX: a twist on the dominant modern minimalist (Maria Taneva, UX Collective, Jul 26, 2022)", "url": "https://uxdesign.cc/why-im-excited-about-the-neubrutalism-style-in-web-design-4ab800c2bb80", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "ekmas/neobrutalism-components (GitHub)", "url": "https://github.com/ekmas/neobrutalism-components", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://www.neobrutalism.dev/", "https://github.com/ekmas/neobrutalism-components", "https://gumroad.com/"],
    "confidence": "high",
    "in_seed": true,
    "notes": "NN/g: 'Neobrutalism (or neubrutalism), an evolution of traditional brutalism ... high contrast, blocky layouts, bold colors, thick borders'. NN/g cites Gumroad and Figma's brand refresh as examples. year_start 2022 = earliest dated source I opened (Malewicz, Mar 2022). A 2021 Gumroad-redesign origin is plausible but appears only in search snippets (see Not verified). I could not confirm Gumroad's current look from its static HTML, and NN/g (2025) is the basis for listing it. ES 'neobrutalismo' unsourced (es name unsourced)."
  },
  {
    "slug": "anti-design",
    "name": {"en": "Anti-design", "es": "Antidiseño"},
    "aliases": {"en": ["anti design", "antidesign"], "es": ["anti-diseño"]},
    "kinds": ["visual-style", "art-movement"],
    "origin": {"era": "1960s Italian anti-design / radical design; web revival late 2010s-2020s", "year_start": 1960},
    "summary_en": "An umbrella approach that rejects conventional design rules (grids, symmetry, restraint) in favour of chaos, asymmetry, clashing type and noise, revived on the web as a reaction to templated sites.",
    "sources": [
      {"title": "Anti-Design Is Intentionally Loud and Messy (Ellen Glover, updated by Matthew Urwin, Built In, Mar 13, 2024)", "url": "https://builtin.com/articles/anti-design", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "What is anti-design, the rising trend that tears up the rule book? (Joe Foley, Creative Bloq, 2 May 2025)", "url": "https://www.creativebloq.com/design/graphic-design/what-is-anti-design-the-trend-that-tears-up-the-rule-book", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Built In: anti-design 'appears to have started sometime in the 1960s ... in Italy', then mainly in furniture, as a reaction to modernism. year_start 1960 is approximate ('1960s'). Creative Bloq calls it 'a philosophy and aesthetic that rejects supposed design rules and norms and instead embraces chaos, asymmetry and noise', and illustrates it with Archigram's Living City (1963). Overlaps heavily with web brutalism. Some may treat it as the parent category. The art-movement researcher may cover Italian Radical Design/Anti-design; coordinate. No live example opened that a source labels 'anti-design'. ES 'antidiseño' unsourced (es name unsourced)."
  },
  {
    "slug": "y2k",
    "name": {"en": "Y2K aesthetic", "es": "Estética Y2K"},
    "aliases": {"en": ["Y2K", "Y2K style"], "es": ["Y2K"]},
    "kinds": ["visual-style"],
    "origin": {"era": "late 1990s to early 2000s (CARI: early-late 1990s)", "year_start": null},
    "summary_en": "The techno-optimist look of the turn of the millennium: chrome and metallic surfaces, translucent and blobby plastics, gradients and futuristic sans type tied to dot-com-era technology.",
    "sources": [
      {"title": "Y2K Aesthetic (CARI)", "url": "https://cari.institute/aesthetics/y2k-aesthetic", "type": "dataset", "accessed_at": "2026-11-04"},
      {"title": "Y2K aesthetic (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Y2K_aesthetic", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": true,
    "notes": "CARI: named after the Y2K bug; the acronym is attributed to programmer David Eddy. Period of relevance 'Early 1990s - Late 1990s'. Foundational research by Evan Collins, Froyo Tam, Terrell Davis. CARI gives the name coiner as N/A (historical event name). Wikipedia: Evan Collins (CARI founder) created the 'Y2K Aesthetic Institute'. The style was preceded by Memphis and succeeded by Frutiger Aero. Wikipedia notes McBling 'was commonly mislabeled as Y2K'. Date conflict: CARI dates it to the 1990s, while popular usage extends it into the 2000s. I did not fix year_start for that reason. No live web example verified. ES 'Estética Y2K' unsourced (es.wikipedia page does not exist, 404)."
  },
  {
    "slug": "neo-y2k",
    "name": {"en": "Neo-Y2K", "es": "Neo-Y2K"},
    "aliases": {"en": ["Y2K revival"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "late 2010s to present (revival)", "year_start": null},
    "summary_en": "A revival of the Y2K aesthetic with stronger East Asian graphic-design influence, saturated colours and chrome 'Metalheart' forms.",
    "sources": [
      {"title": "Neo-Y2K (CARI)", "url": "https://cari.institute/aesthetics/neo-y2k", "type": "dataset", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": false,
    "notes": "CARI: period 'Late 2010s - present'. Name coined: N/A (revival name). Foundational research by Evan Collins, Froyo Tam, Terrell Davis. Candidate to merge into 'y2k' as a revival note rather than a separate census entry. ES name unsourced."
  },
  {
    "slug": "frutiger-aero",
    "name": {"en": "Frutiger Aero", "es": "Frutiger Aero"},
    "aliases": {"en": ["Aero", "Aqua", "Web 2.0", "Web 2.0 Gloss"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "mid-2000s to early 2010s; named 2018; revival 2023", "year_start": 2004},
    "summary_en": "The glossy, optimistic corporate-tech look of roughly 2004-2013: skeuomorphic glassy UI, humanist sans type, sky blues and greens, water, bubbles, aurora and grass imagery.",
    "sources": [
      {"title": "Frutiger Aero (CARI)", "url": "https://cari.institute/aesthetics/frutiger-aero", "type": "dataset", "accessed_at": "2026-11-04"},
      {"title": "Frutiger Aero (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Frutiger_Aero", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Frutiger Aero (Wikipedia en español)", "url": "https://es.wikipedia.org/wiki/Frutiger_Aero", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/khang-nd/7.css"],
    "confidence": "high",
    "in_seed": false,
    "notes": "Namesake per CARI: Windows Vista's 'Aero' guideline plus Adrian Frutiger's 'Frutiger' typeface. CARI's text says 'Term coined by Sofi Lee' and lists 'Name coined by: Froyo Tam, Sofi Xian'. Wikipedia: 'named in 2018 by Sofi Xian (formerly Sofia Lee) of CARI'. Most critics date it 2004-2013. CARI says ~2005-2013 (year_start 2004 per Wikipedia). It re-emerged in 2023 as a Gen Z nostalgia aesthetic. 7.css (Windows 7 UI recreation) is the closest live web example. Overlaps skeuomorphism and glassmorphism (other researcher). ES: Spanish Wikipedia uses 'Frutiger Aero' unchanged (sourced)."
  },
  {
    "slug": "mcbling",
    "name": {"en": "McBling", "es": "McBling"},
    "aliases": {"en": [], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "approx. 2000-2008", "year_start": 2000},
    "summary_en": "A maximalist 2000s consumer aesthetic of aspirational bling: rhinestones, pink, flourishy vector art, gothic-font grunge effects and celebrity luxury motifs.",
    "sources": [
      {"title": "McBling (CARI)", "url": "https://cari.institute/aesthetics/mcbling", "type": "dataset", "accessed_at": "2026-11-04"},
      {"title": "2020s in fashion (Wikipedia; 'McBling' redirects here)", "url": "https://en.wikipedia.org/wiki/McBling", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": false,
    "notes": "CARI: 'Mc' (McDonald's) + 'Bling', meaning corporate appropriation of bling fashion. Period approx. 2000-2008, 'a hard shift away from the minimalist futurism of the Y2K Aesthetic'. It is mainly a fashion/consumer aesthetic, and its relevance as a web style is weak. Wikipedia: often mislabeled as Y2K. Consider excluding from the web census or keeping it at low priority. ES name unsourced."
  },
  {
    "slug": "cassette-futurism",
    "name": {"en": "Cassette futurism", "es": "Cassette futurismo"},
    "aliases": {"en": ["cassette futurism"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "mid-1970s to late 1980s (source era); retrospective label", "year_start": 1975},
    "summary_en": "The bulky, angular hardware sci-fi look of 1970s-80s technology (chunky buttons, CRTs, tape decks), now a retrofuturist reference for interfaces.",
    "sources": [
      {"title": "Cassette Futurism (CARI)", "url": "https://cari.institute/aesthetics/cassette-futurism", "type": "dataset", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "low",
    "in_seed": false,
    "notes": "CARI: 'The 70s-and-80s bulky, angular scifi & hardware aesthetic. Synonymous with Japan's bubble. Ex: Syd Mead'. Period of relevance 'Mid 1970s - Late 1980s' (year_start 1975 approximates 'mid 1970s'). CARI lists the name coiner as 'TVtropes Editor \"fruitpork\"' and foundational research as 'Pending Research'. English Wikipedia has no article (404). No live web example verified. ES name unsourced."
  },
  {
    "slug": "web-1-0-geocities",
    "name": {"en": "Early web / GeoCities style", "es": "Estética web 1.0 / GeoCities"},
    "aliases": {"en": ["Web 1.0 aesthetic", "90s web", "old web", "GeoCities look"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "mid-1990s to 2000s personal homepages", "year_start": 1994},
    "summary_en": "The amateur, hand-made look of 1990s homepages: tiled backgrounds, animated GIFs, under-construction banners, hit counters, MIDI and table layouts.",
    "sources": [
      {"title": "GeoCities (Wikipedia)", "url": "https://en.wikipedia.org/wiki/GeoCities", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "The Geocities Gallery (Restorativland)", "url": "https://geocities.restorativland.org/", "type": "dataset", "accessed_at": "2026-11-04"},
      {"title": "GifCities (Internet Archive GeoCities GIF search)", "url": "https://gifcities.org/", "type": "dataset", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://www.spacejam.com/1996/", "https://geocities.restorativland.org/"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "No originator source names this style; it is a retrospective label, so the canonical name is my proposal. GeoCities launched in November 1994 and was shut down in October 2009 (Wikipedia). year_start 1994 is tied to GeoCities. Space Jam 1996 is a surviving original 1996 site that is still live. The Geocities Gallery is a restored archive sorted by neighborhood. I merged the '90s web' candidate into this entry. Strong overlap with webcore (revival) and the indie-web revival. ES name unsourced."
  },
  {
    "slug": "retro-windows-ui",
    "name": {"en": "Retro Windows UI (Windows 95/98 look)", "es": "Interfaz retro de Windows"},
    "aliases": {"en": ["Windows 95 style", "Windows 98 style", "98.css style", "retro OS UI"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "1990s Windows 9x desktop; web recreations 2020s", "year_start": null},
    "summary_en": "Web interfaces that recreate the grey bevelled windows, title bars, buttons and system fonts of 1990s Windows.",
    "sources": [
      {"title": "jdan/98.css (GitHub)", "url": "https://github.com/jdan/98.css", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "botoxparty/XP.css (GitHub)", "url": "https://github.com/botoxparty/XP.css", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://jdan.github.io/98.css/", "https://github.com/jdan/98.css", "https://github.com/botoxparty/XP.css"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "98.css README: 'A design system for building faithful recreations of old UIs ... a CSS file that takes semantic HTML and makes it look pretty'. No JS. Points to XP.css and 7.css as siblings. XP.css covers Windows XP (and its README positions it for OS GUI recreations generally). 7.css belongs under frutiger-aero / Windows 7. windows93.net exists (title 'WINDOWS93') but is JS-only, so I could not confirm its look (see Not verified). I have no opened source for the Windows 95/98 release dates, so year_start is null. Could be one 'retro-os-ui' entry merged with classic-mac-ui; that is a decision for Sergio. ES name unsourced."
  },
  {
    "slug": "classic-mac-ui",
    "name": {"en": "Classic Mac OS UI (System 6/7 look)", "es": "Interfaz clásica de Mac OS"},
    "aliases": {"en": ["System 7 look", "retro Apple UI", "classic Macintosh UI"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "1980s-90s classic Macintosh; web recreations 2020s", "year_start": 1991},
    "summary_en": "Monochrome or near-monochrome interfaces recreating the classic Macintosh desktop: striped title bars, pixel-crisp outlines, bitmap-style type and simple window chrome.",
    "sources": [
      {"title": "sakofchit/system.css (GitHub)", "url": "https://github.com/sakofchit/system.css", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "System 7 (Wikipedia)", "url": "https://en.wikipedia.org/wiki/System_7", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://sakofchit.github.io/system.css/", "https://github.com/sakofchit/system.css"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "system.css: 'A design system for building retro Apple interfaces' (site title: 'retro Apple-inspired interfaces'), topic tag classic-macos, ~3.9k stars on the fetch date. System 7 initial release: May 13, 1991 (Wikipedia). year_start 1991 refers to System 7 only; the classic Mac look predates it (1984 Macintosh, not sourced here). poolsuite.net is often cited as a Mac-classic-styled site, but it is JS-only and I could not verify it (see Not verified). ES name unsourced."
  },
  {
    "slug": "terminal-crt-ui",
    "name": {"en": "Terminal / CRT UI", "es": "Interfaz de terminal / CRT"},
    "aliases": {"en": ["CLI aesthetic", "terminal aesthetic", "phosphor UI", "retro-computing UI"], "es": []},
    "kinds": ["visual-style", "effect"],
    "origin": {"era": "text terminals and CRT monitors; web/desktop revivals 2010s-2020s", "year_start": null},
    "summary_en": "Interfaces styled like text terminals: monospaced type, prompt and cursor motifs, and often green or amber phosphor glow, scanlines and CRT curvature as effects.",
    "sources": [
      {"title": "Gioni06/terminal.css (GitHub)", "url": "https://github.com/Gioni06/terminal.css", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "Swordfish90/cool-retro-term (GitHub)", "url": "https://github.com/Swordfish90/cool-retro-term", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://terminalcss.xyz/", "https://github.com/Swordfish90/cool-retro-term"],
    "confidence": "low",
    "in_seed": false,
    "notes": "terminal.css: 'Modern and minimalistic CSS framework for terminal enthusiasts'. cool-retro-term: 'A good looking terminal emulator which mimics the old cathode display' (desktop app, not web, but it is the reference for the CRT effect). I found no article that names or dates this as a web style, so confidence is low. Could split into 'terminal-ui' (visual-style) and 'crt-effect' (effect). ES name unsourced."
  },
  {
    "slug": "pixel-art-ui",
    "name": {"en": "Pixel art UI (8-bit style)", "es": "Interfaz pixel art"},
    "aliases": {"en": ["8-bit UI", "NES style", "retro game UI"], "es": ["estilo 8 bits"]},
    "kinds": ["visual-style"],
    "origin": {"era": "late-1970s/80s video games and early computers; web UI kits 2010s", "year_start": 1982},
    "summary_en": "Interfaces built from visible pixels: bitmap fonts, chunky pixel borders, sprite-like icons and limited palettes recalling 8-bit consoles.",
    "sources": [
      {"title": "nostalgic-css/NES.css (GitHub)", "url": "https://github.com/nostalgic-css/NES.css", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "Pixel art (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Pixel_art", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://nostalgic-css.github.io/NES.css/", "https://github.com/nostalgic-css/NES.css"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "NES.css: 'NES-style CSS Framework'. Wikipedia: the term 'pixel art' was first published in 1982 by Adele Goldberg and Robert Flegal (Xerox PARC). The practice dates back at least to SuperPaint (1972). year_start 1982 = term coinage, not the UI style. ES aliases unsourced (es name unsourced)."
  },
  {
    "slug": "cyberpunk-ui",
    "name": {"en": "Cyberpunk UI", "es": "Interfaz cyberpunk"},
    "aliases": {"en": ["sci-fi UI", "HUD UI", "FUI (futuristic UI)"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "sci-fi film/game HUDs; web frameworks 2010s-2020s", "year_start": null},
    "summary_en": "Dark, neon-accented interfaces with clipped and angled corners, HUD-like frames, glitch and scanline effects, borrowed from cyberpunk film and game screens.",
    "sources": [
      {"title": "propjockey/augmented-ui (GitHub)", "url": "https://github.com/propjockey/augmented-ui", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "arwes/arwes (GitHub)", "url": "https://github.com/arwes/arwes", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://augmented-ui.com/", "https://github.com/propjockey/augmented-ui", "https://github.com/arwes/arwes"],
    "confidence": "medium",
    "in_seed": true,
    "notes": "augmented-ui: 'Cyberpunk-inspired web UI made easy'. arwes: 'Futuristic Sci-Fi UI Web Framework'. arwes.dev did not respond to my fetch, so I used the repo instead. I opened no article that defines or dates cyberpunk UI as a web style, so year_start is null. 'FUI' alias is unsourced. ES name unsourced."
  },
  {
    "slug": "synthwave-outrun",
    "name": {"en": "Synthwave / Outrun", "es": "Synthwave"},
    "aliases": {"en": ["outrun", "retrowave", "synthwave aesthetic"], "es": ["retrowave", "outrun"]},
    "kinds": ["visual-style"],
    "origin": {"era": "music genre mid-to-late 2000s; visual 'outrun' aesthetic referencing the 1980s", "year_start": 2005},
    "summary_en": "A 1980s retro-futurist look of neon magenta and cyan, perspective grids, chrome lettering, palm trees and sunsets, carried over from synthwave music into UI themes and sites.",
    "sources": [
      {"title": "Synthwave (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Synthwave", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Synthwave (Wikipedia en español)", "url": "https://es.wikipedia.org/wiki/Synthwave", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Synthwave (Aesthetics Wiki)", "url": "https://aesthetics.fandom.com/wiki/Synthwave", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "robb0wen/synthwave-vscode (GitHub)", "url": "https://github.com/robb0wen/synthwave-vscode", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/robb0wen/synthwave-vscode"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Wikipedia: synthwave (also retrowave, futuresynth) developed in the mid-to-late 2000s. year_start 2005 approximates 'mid'. 'Outrun' is a subgenre later used for retro 1980s aesthetics (VHS artefacts, magenta neon, gridlines), named after the 1986 arcade game Out Run. Aesthetics Wiki (low confidence) says Outrun and Retrowave are often used interchangeably with Synthwave. The synthwave-vscode repo is an editor theme ('Synthwave inspired colour theme for VS Code'), not a website. I found no live website clearly labeled synthwave. Overlaps vaporwave. ES: Spanish Wikipedia uses 'Synthwave' (sourced)."
  },
  {
    "slug": "vaporwave",
    "name": {"en": "Vaporwave", "es": "Vaporwave"},
    "aliases": {"en": ["vapourwave"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "early 2010s internet music microgenre and aesthetic", "year_start": 2010},
    "summary_en": "An ironic internet aesthetic drawn from 1980s-90s consumer culture: pastel pink and teal, Greco-Roman busts, early 3D renders, 1990s web graphics, glitch and Japanese text.",
    "sources": [
      {"title": "Vaporwave (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Vaporwave", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Vaporwave (Wikipedia en español)", "url": "https://es.wikipedia.org/wiki/Vaporwave", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "low",
    "in_seed": true,
    "notes": "English Wikipedia: 'an internet music microgenre, aesthetic, and meme that emerged in the early 2010s'. Visually it incorporates 1990s web design, glitch art, anime, Greek/Roman sculpture, Memphis shapes, 3D objects and cyberpunk tropes. Conflict: Spanish Wikipedia says it 'surgió a mediados de la década de 2010' (mid-2010s). year_start 2010 = 'early 2010s', unresolved. The CARI page at /aesthetics/vaporwave returned 404, so I have no non-Wikipedia source yet. 'vapourwave' alias unsourced. Confidence low until a primary source is added. ES 'Vaporwave' sourced (es.wikipedia)."
  },
  {
    "slug": "webcore",
    "name": {"en": "Webcore", "es": "Webcore"},
    "aliases": {"en": ["Internetcore", "Enacore"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "late 2010s to early 2020s internet aesthetic", "year_start": null},
    "summary_en": "A surreal, nostalgic remix of early-internet visuals (about 1995-2005): pixel graphics, early 3D, Windows 95/XP windows, pop-ups and error dialogs.",
    "sources": [
      {"title": "Webcore (Aesthetics Wiki)", "url": "https://aesthetics.fandom.com/wiki/Webcore", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "low",
    "in_seed": false,
    "notes": "Only source is the Aesthetics Wiki (weak). It says webcore was preceded by vaporwave. It overlaps web-1-0-geocities and retro-windows-ui, and could be dropped or merged. ES name unsourced."
  },
  {
    "slug": "indie-web-revival",
    "name": {"en": "Personal website revival (indie web / small web)", "es": "Renacimiento de la web personal"},
    "aliases": {"en": ["indie web", "IndieWeb", "small web", "personal web", "Neocities style", "Yesterweb"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "IndieWeb 2011; Neocities 2013; Yesterweb and hobbyist communities early 2020s", "year_start": 2011},
    "summary_en": "A community-driven return to hand-made personal websites, often with deliberately old-web, expressive and idiosyncratic visuals, framed as an alternative to the corporate platform web.",
    "sources": [
      {"title": "IndieWeb", "url": "https://indieweb.org/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "IndieWeb (Wikipedia)", "url": "https://en.wikipedia.org/wiki/IndieWeb", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "The Yesterweb - Reclaiming the Internet", "url": "https://yesterweb.org/", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Neocities", "url": "https://neocities.org/", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "32-Bit Cafe", "url": "https://32bit.cafe/", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://neocities.org/", "https://personalsit.es/", "https://32bit.cafe/"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "IndieWeb.org: 'a people-focused alternative to the corporate web', with principles such as owning your domain. It is a movement of principles, not a visual style. Wikipedia: IndieWeb concept developed in 2011 at IndieWebCamp (Tantek Çelik, Amber Case, Aaron Parecki, Crystal Beasley, Kevin Marks). Neocities launched June 28, 2013 (Kyle Drake). Neocities' self-description: 'bringing back the lost individual creativity of the web' (~1.8M sites). Yesterweb began in February 2021 as a Discord server. 32-Bit Cafe: 'helping to make the personal web fruitful and bountiful again'. personalsit.es lists ~1165 personal sites. Treat it as a cultural movement whose visual expression overlaps web-1-0-geocities; it may be better marked as a community or movement than as a single visual style. ES name unsourced."
  },
  {
    "slug": "maximalism-web",
    "name": {"en": "Maximalism (web)", "es": "Maximalismo"},
    "aliases": {"en": ["maximalist web design", "more is more"], "es": ["diseño maximalista"]},
    "kinds": ["visual-style"],
    "origin": {"era": "2020s web trend, as a reaction to minimalism", "year_start": null},
    "summary_en": "A 'more is more' web style that fills the page with vivid colour, eclectic typography, dense layering and rich texture instead of white space.",
    "sources": [
      {"title": "Maximalist Design Trend: What to Know for 2024 (Brenda Barron, Envato Tuts+, Feb 28, 2024)", "url": "https://webdesign.tutsplus.com/the-maximalist-design-trend-what-to-know-for-2024--cms-108482a", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Maximalismo (Wikipedia en español)", "url": "https://es.wikipedia.org/wiki/Maximalismo", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "low",
    "in_seed": false,
    "notes": "Tuts+: maximalism, in contrast to 'less is more', 'operates on \"more is more\"'. On the web: vibrant colour schemes, eclectic typography, rich textures. Tuts+ cites a 'Grandeur website' example, but I did not open it or find its URL. I opened the Spanish Wikipedia page only to confirm the term 'Maximalismo' exists; I did not read it for content. Overlaps memphis-design and dopamine-design. No live example verified."
  },
  {
    "slug": "dopamine-design",
    "name": {"en": "Dopamine design", "es": "Dopamina visual"},
    "aliases": {"en": ["dopamine UI"], "es": ["diseño dopamínico"]},
    "kinds": ["visual-style"],
    "origin": {"era": "early 2020s, from 'dopamine dressing' and 'dopamine decor'", "year_start": 2020},
    "summary_en": "A joyful, saturated, playful variant of maximalism that borrows the 'dopamine dressing/decor' label from fashion and interiors.",
    "sources": [
      {"title": "Dopamine Design UI Design Style (daisyUI trends)", "url": "https://trends.daisyui.com/trend/dopamine-design/", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Dopamina visual: qué es y cómo usar el diseño maximalista sin perder el mensaje (InfoNegocios, 21 May 2025)", "url": "https://infonegocios.com.py/default/dopamina-visual-que-es-y-como-usar-el-diseno-maximalista-sin-perder-el-mensaje", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "low",
    "in_seed": false,
    "notes": "daisyUI: 'a recent popular label, not a scientific design theory or a historical movement'. It grew from dopamine dressing and dopamine decor in the early 2020s, especially after pandemic restrictions, and the name should not be read as a proven neurological effect. year_start 2020 = 'early 2020s'. InfoNegocios (Spanish) uses 'dopamina visual' and 'diseño dopamínico/maximalista'. Both sources are secondary trend pages. Candidate to merge into maximalism-web. ES name sourced (InfoNegocios)."
  }
]
```

## 2. Naming disputes

- **Neubrutalism vs neobrutalism vs neo-brutalism.**
  - Michal Malewicz titles his 2022 piece "Neubrutalism" ([UX Collective](https://uxdesign.cc/neubrutalism-is-taking-over-the-web-e9d09e0fe441)), and Maria Taneva also uses "Neubrutalism" ([UX Collective](https://uxdesign.cc/why-im-excited-about-the-neubrutalism-style-in-web-design-4ab800c2bb80)).
  - NN/g headlines "Neobrutalism" and gives "(or neubrutalism)" as the alternative ([NN/g](https://www.nngroup.com/articles/neobrutalism/)).
  - Component libraries use "neobrutalism" ([neobrutalism.dev](https://www.neobrutalism.dev/)).
  - Recommendation: keep the seed slug `neubrutalism` (earliest opened usage). List neobrutalism and neo-brutalism as aliases.
  - Who coined the term remains unsourced.
- **Web brutalism vs anti-design.**
  - Deville frames brutalism as a reaction to the lightness of contemporary web design, and as "how it's built", not only how it looks ([Sun Journal/WaPo](https://www.sunjournal.com/2016/05/15/hottest-trend-web-design-ugly-unusable-sites/)).
  - Anti-design is presented as a broader, older (1960s) rule-breaking philosophy ([Built In](https://builtin.com/articles/anti-design); [Creative Bloq](https://www.creativebloq.com/design/graphic-design/what-is-anti-design-the-trend-that-tears-up-the-rule-book)).
  - Sergio should decide whether to model one as the parent of the other.
- **Frutiger Aero coiner.**
  - CARI's own page says "Term coined by Sofi Lee" but its attribution field reads "Name coined by: Froyo Tam, Sofi Xian" ([CARI](https://cari.institute/aesthetics/frutiger-aero)).
  - Wikipedia says it was named in 2018 by Sofi Xian (formerly Sofia Lee) ([Wikipedia](https://en.wikipedia.org/wiki/Frutiger_Aero)).
  - Lee and Xian are the same person per Wikipedia. Froyo Tam's co-credit appears only on CARI.
  - Alternate names "Aero", "Aqua", "Web 2.0" (CARI) and "Web 2.0 Gloss" (Wikipedia).
- **Frutiger Aero dates.**
  - CARI: about 2005-2013.
  - Wikipedia: most critics say 2004-2013, with estimates ranging from the early 2000s to 2014.
- **Y2K dates.**
  - CARI gives "Early 1990s - Late 1990s" ([CARI](https://cari.institute/aesthetics/y2k-aesthetic)).
  - Popular usage and Wikipedia extend it into the 2000s and say it was succeeded by Frutiger Aero ([Wikipedia](https://en.wikipedia.org/wiki/Y2K_aesthetic)).
  - McBling is "commonly mislabeled as Y2K" ([Wikipedia](https://en.wikipedia.org/wiki/McBling)). CARI separates it as approx. 2000-2008 ([CARI](https://cari.institute/aesthetics/mcbling)).
- **Vaporwave start.**
  - English Wikipedia: early 2010s ([EN](https://en.wikipedia.org/wiki/Vaporwave)).
  - Spanish Wikipedia: mid-2010s ([ES](https://es.wikipedia.org/wiki/Vaporwave)).
- **Synthwave / Outrun / Retrowave.**
  - Wikipedia treats Outrun as a subgenre whose name later broadened to the 1980s visual aesthetic ([Wikipedia](https://en.wikipedia.org/wiki/Synthwave)).
  - Aesthetics Wiki says the public uses the three terms interchangeably but the community distinguishes them ([Aesthetics Wiki](https://aesthetics.fandom.com/wiki/Synthwave), low confidence).
- **Cassette futurism.** CARI credits the name to TV Tropes editor "fruitpork" ([CARI](https://cari.institute/aesthetics/cassette-futurism)). I could not confirm this independently.

## 3. Excluded

- **Memphis revival:** no separate source found. It overlaps the seeded `memphis-design`, which the art-movement researcher covers. Vaporwave and Y2K sources cite Memphis as an influence or predecessor.
- **90s web:** merged into `web-1-0-geocities`. I found no source that treats it as distinct.
- **Retrowave, Outrun:** kept as aliases of `synthwave-outrun`.
- **Windows XP (Luna) and Windows 7 looks:** kept as aliases or examples. XP.css is under `retro-windows-ui`, and 7.css under `frutiger-aero`. I found no source naming them as separate web styles.
- **Flat, material, glass, neumorphism, skeuomorphism, liquid glass:** out of scope (other researcher). Frutiger Aero overlaps skeuomorphism and glass; flag for dedupe.
- **Neo-Y2K:** kept as its own entry but recommended for merging into `y2k`.

## 4. Not verified

- **Gumroad 2021 redesign as neubrutalism's origin.** I saw this only in search snippets (Asia Design Prize, a design-history blog) and did not open them. I also could not confirm Gumroad's current homepage look from static HTML. A search snippet claims it no longer uses offset shadows.
- **Malewicz "popularized" the term.** I saw this in a search snippet only. His own 2022 article exists (opened) but does not claim coinage in the visible text.
- **Deville quote that web brutalism is "an attitude, not a visual style."** It appears in a German source (horizont.net) that I did not open.
- **poolsuite.net (Mac-classic look) and windows93.net (retro OS):** both are live but JS-only. I could not confirm the look, so neither is in `example_urls`.
- **arwes.dev:** fetch failed. I used the GitHub repo instead.
- **CARI pages for vaporwave and memphis-design:** returned 404 at the slugs I guessed. CARI may hold them under other slugs.
- **Creative Bloq's link of anti-design to zines, 90s grunge and GeoCities:** from a search snippet only. I did not see it in the extracted text.
- **Release dates for Windows 95/98 and the 1984 Macintosh:** not sourced, so I left the related `year_start` values null.
- **Spanish names flagged "unsourced" in entries:** Neobrutalismo, Antidiseño, Estética Y2K, Neo-Y2K, McBling, Cassette futurismo, Estética web 1.0 / GeoCities, Interfaz retro de Windows, Interfaz clásica de Mac OS, Interfaz de terminal / CRT, Interfaz pixel art, Interfaz cyberpunk, Webcore, Renacimiento de la web personal.
- **Spanish names with a real source:** Brutalismo web (Reason Why), Frutiger Aero, Vaporwave and Synthwave (es.wikipedia), Dopamina visual (InfoNegocios), Maximalismo (es.wikipedia, title only).
