# StyleDex Phase A coverage

Synthesis of the nine Phase A research notes (`research/research_notes/StyleDex censo fase A/`), all researched on 2026-11-04. Every fact here comes from those notes; nothing was added from memory or from new web lookups. `research/census.json` holds the entries and `research/sources.md` lists every URL.

## Counts

- Total entries: 124 (15 seeds, 109 added). The alternative styles batch of 2026-12-24 added 32.

| Kind | Entries |
|---|---|
| visual-style | 83 |
| art-movement | 19 |
| effect | 28 |
| technique | 20 |
| layout-pattern | 11 |
| interaction | 10 |

An entry counts once for each kind it carries, so the kind counts add up to more than the total.

| Confidence | Entries |
|---|---|
| high | 18 |
| medium | 58 |
| low | 48 |

- Entries with no example URL: 33. Before the 2026-12-24 batch there were 17 (`anti-design`, `cassette-futurism`, `claymorphism`, `dada`, `flat-2-0`, `flat-design`, `glassmorphism`, `maximalism-web`, `mcbling`, `metro`, `neumorphism`, `pointillism`, `skeuomorphism`, `surrealism`, `ukiyo-e`, `vaporwave`, `y2k`).
- Entries with `year_start` null: 57.

## Merge decisions

Editorial decisions applied while synthesising. Each can be reversed; the absorbed material is kept in the surviving entry's aliases, sources and notes.

1. **Bento.** One entry, `bento-box-grid` (seed), kinds `visual-style` + `layout-pattern`. Sources and examples from interface-eras and layout-patterns combined. `year_start` set to null: interface-eras had 2022 marked weak, and both notes say that date (Apple's iPhone 14 page) came only from an unopened search snippet. Origin dispute kept in notes.
2. **`y2k` absorbs neo-y2k** (CARI Neo-Y2K as source, "Neo-Y2K" and "Y2K revival" as aliases, revival note). `mcbling` stays separate because CARI distinguishes it.
3. **`maximalism-web` absorbs dopamine-design** (aliases "dopamine design", "dopamine UI", "dopamina visual", "diseño dopamínico"; daisyUI and InfoNegocios as sources). The 2026 trend-report mentions from emerging round 2 (Figma trends 3 and 10, DesignRush trend 4, Webflow "Explosion of color") are added to notes, with those reports as sources; none of their example sites were opened, so `example_urls` stays empty.
4. **`web-1-0-geocities` absorbs webcore** (alias, Aesthetics Wiki source, revival note) and keeps the "90s web" merge already made in the anti-design notes. `indie-web-revival` stays separate.
5. **`retro-windows-ui` and `classic-mac-ui` stay separate** (the anti-design notes had offered a single `retro-os-ui`).
6. **`material-design` and `material-you` stay separate.** Material 3 Expressive becomes an alias and note inside `material-you`, because Google presents it as an update; the four material-3-expressive sources and the Android Developers example from emerging-and-spanish are merged in.
7. **`minimalism-swiss`** keeps the seed slug and the seed's English name, "Minimalism & Swiss Style" (from `data/styles/minimalism-swiss.json`). Swiss Style, International Typographic Style, Swiss Design and International Style added as aliases; modernist and interface-eras evidence merged; kinds `visual-style` + `art-movement` (as in the seed). Confidence set to medium: the Swiss half is high (Swiss National Library, Britannica), the minimalism half rests on NN/g only. `name.es` "Minimalismo y estilo suizo" is composed from two sourced terms and is a draft. `twelve-column-grid` folded into its notes, with MDN common layouts as a source.
8. **`japanese-minimalism` stays separate** (low).
9. **Grain.** grain-noise-texture (interface-eras, low) and noise-grain-overlay (effects, medium) merged into `grain-noise-texture`, kinds `visual-style` + `effect` (both notes had `effect` + `technique`). English name "Noise / grain overlay" from the effects notes, with "Grainy gradients" as an alias; Spanish "Textura de grano" with "Degradados granulados" as an alias. Confidence medium, because the effects notes add MDN and a repo to the shared CSS-Tricks source.
10. **`glass-refraction-shader` stays separate** (effect + technique); its relation to `liquid-glass` and `glassmorphism` is in notes. **`shader-mesh-gradient` stays separate**; its relation to `aurora-ui` is in notes.
11. **`chat-first-layout` absorbs the "prompt-box hero"** excluded in emerging-and-spanish (alias, Tailgrids as source). v0.app added to `example_urls` because the emerging-and-spanish notes verified its prompt input.
12. **Retrofuturism is not an entry.** It is recorded as an umbrella over `y2k`, `cassette-futurism` and `synthwave-outrun` (Figma 2026 names "Retrofuturism"; DesignRush calls it overused).
13. **`gradient-border-glow`** gets the AI-glow observation: purple AI glow documented in 2024 (UX Collective, ShapeofAI), not seen on Gemini, GitHub Copilot, Notion AI or Adobe Firefly in the 2026-11-04 screenshots.
14. **`holy-grail-layout` excluded** as a structural CSS layout rather than a visual language. **`twelve-column-grid` excluded** as a separate entry (folded into `minimalism-swiss`).
15. **`dada` and `punk-zine` stay separate**; their relation to `anti-design` is in notes.
16. **Added from round 2:** `split-screen-layout`, `infinite-canvas` (art-web-examples-round-2), `chat-first-layout`, `human-scribble` (emerging-round-2).
17. **Art-movement evidence rule.** Movements with no production web example (round-2 verdict weak or none, earlier evidence only from demo catalogs) are kept with confidence low and notes starting "No production web example verified." This lowered `pop-art`, `psychedelic` and `punk-zine` from medium to low. chrislemke/website_designs demo pages were removed from every `example_urls` (13 entries) and mentioned only in notes. daisyUI and CodePen URLs stay in `example_urls` and are labelled as catalog or demo in notes.
18. **Wikipedia ordering.** In every entry, Wikipedia sources are placed after all other sources. An entry whose only sources are Wikipedia is set to low (see Wikipedia-only entries below).
19. **Spanish names.** Proposals stay in `name.es`. Entries without a Spanish source end their notes with "es name unsourced (draft)."; entries with a source name it in notes. Draft markers inside values ("(borrador)", "[unverified]") were removed from names and aliases and recorded in notes instead. For `chat-first-layout` and `human-scribble`, whose notes left `name.es` empty, the first Spanish proposal in the notes was used.
20. **Spanish sources merged in.** The Spanish-names table in emerging-and-spanish was merged into the matching entries as sources (KeepCoding, Cyberclick, Platzi, Linearity, Doxa Comunicación, Banani ES, Envato Tuts+ ES, Thepower, IONOS ES, Morphic ES, Neo2, Cultura Genial, FundéuRAE, Applesfera, es.wikipedia "Diseño plano").
21. **Source types normalised** to the schema enum (`schema/style.schema.ts`): round-2 "showcase" and "official-site" became `other`, "documentation" became `docs`.
22. **All 15 seeds** appear with `in_seed: true` and their exact seed slug; every other entry has `in_seed: false`.

## Naming disputes

- **Neumorphism / Neuomorphism / New skeuomorphism / Soft UI.** Malewicz says a commenter, "Jason Kelley", called the trend "Neuomorphism" and he "decided to skip the 'o'" ([UX Collective, 2019-12-17](https://uxdesign.cc/neumorphism-in-user-interfaces-b47cef3bf3a6)). Wikipedia says it "was coined by Jason Kelly in 2019" and gives "soft UI" ([Wikipedia](https://en.wikipedia.org/wiki/Neumorphism)). Surname spelling differs; Malewicz's primary source should take precedence. Fireart uses "Soft UI (or Neumorphism)" as a synonym ([Fireart](https://fireart.studio/blog/the-best-web-design-trends/)). "Neomorphism" was seen in no opened source.
- **Glassmorphism vs frosted glass, Acrylic, Aero.** NN/g: elements "look like frosted glass", Microsoft's version is "Acrylic" ([NN/g](https://www.nngroup.com/articles/glassmorphism/)); Wikipedia: Aero as precursor, term coined by Malewicz in 2020 ([Wikipedia](https://en.wikipedia.org/wiki/Glassmorphism)); Microsoft calls its material Acrylic ([Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic)). Malewicz's own coining statement was paywalled.
- **Glass naming across three entries.** Glassmorphism (CSS blur), Liquid Glass (Apple's style) and glass refraction shader (WebGL) are often used interchangeably; liquid-glass-js uses Apple's name for a shader library ([GitHub](https://github.com/dashersw/liquid-glass-js)). Kept as three entries.
- **Claymorphism.** Malewicz uses "fluffy 3d" and does not claim "Claymorphism" ([HYPE4](https://hype4.academy/articles/design/claymorphism-in-user-interfaces)).
- **Bento origin and name.** "The origin is disputed": Apple vs Microsoft Metro ([WebDesignerDepot, 2023](https://webdesignerdepot.com/what-is-the-bento-ui-trend-and-how-can-you-get-started)). freeCodeCamp uses "bento box" for the food container and "bento grid" for the pattern ([freeCodeCamp](https://www.freecodecamp.org/news/bento-grids-in-web-design/)); the seed slug mixes both. No source uses "Bento 2.0".
- **Material You / Material 3 / M3 Expressive.** Google introduced "a single design language called Material You" ([Google, 2021](https://blog.google/products/android/android-12-beta/)); Wikipedia labels it "Material Design 3 (Material You)" ([Wikipedia](https://en.wikipedia.org/wiki/Material_Design)); Google frames Expressive as an update ([Google, 2025](https://blog.google/products/android/material-3-expressive-android-wearos-launch/)); Google Design calls it "the latest evolution of Google's design system" ([design.google](https://design.google/library/design-notes-material-3-expressive-liam-spradlin)).
- **Neubrutalism / neobrutalism / neo-brutalism.** Malewicz and Taneva use "Neubrutalism" ([UX Collective 2022](https://uxdesign.cc/neubrutalism-is-taking-over-the-web-e9d09e0fe441), [UX Collective](https://uxdesign.cc/why-im-excited-about-the-neubrutalism-style-in-web-design-4ab800c2bb80)); NN/g headlines "Neobrutalism (or neubrutalism)" ([NN/g](https://www.nngroup.com/articles/neobrutalism/)); component libraries use "neobrutalism" ([neobrutalism.dev](https://www.neobrutalism.dev/)); Figma 2026 writes "Neo-brutalism/'anti-design'" ([Figma](https://www.figma.com/resource-library/web-design-trends/)). Seed slug kept. Coiner unsourced. In Spanish, Platzi uses "neo-brutalism" and no opened page uses "neobrutalismo" ([Platzi](https://platzi.com/cursos/lovable-builder/glassmorphism-vs-neo-brutalism-en-lovabl/)).
- **Web brutalism vs anti-design.** Deville frames brutalism as a reaction to light, polished web design and as "how it's built" ([Sun Journal/WaPo](https://www.sunjournal.com/2016/05/15/hottest-trend-web-design-ugly-unusable-sites/)); anti-design is presented as an older (1960s) rule-breaking philosophy ([Built In](https://builtin.com/articles/anti-design); [Creative Bloq](https://www.creativebloq.com/design/graphic-design/what-is-anti-design-the-trend-that-tears-up-the-rule-book)).
- **Frutiger Aero coiner and dates.** CARI's text says "Term coined by Sofi Lee" while its field reads "Name coined by: Froyo Tam, Sofi Xian" ([CARI](https://cari.institute/aesthetics/frutiger-aero)); Wikipedia: named in 2018 by Sofi Xian (formerly Sofia Lee) ([Wikipedia](https://en.wikipedia.org/wiki/Frutiger_Aero)). Dates: CARI about 2005-2013; Wikipedia most critics 2004-2013. Alternate names Aero, Aqua, Web 2.0 (CARI), Web 2.0 Gloss (Wikipedia).
- **Y2K dates and McBling.** CARI: "Early 1990s - Late 1990s" ([CARI](https://cari.institute/aesthetics/y2k-aesthetic)); popular usage and Wikipedia extend it into the 2000s ([Wikipedia](https://en.wikipedia.org/wiki/Y2K_aesthetic)). McBling is "commonly mislabeled as Y2K" ([Wikipedia](https://en.wikipedia.org/wiki/McBling)); CARI dates it approx. 2000-2008 ([CARI](https://cari.institute/aesthetics/mcbling)).
- **Vaporwave start.** English Wikipedia: early 2010s ([EN](https://en.wikipedia.org/wiki/Vaporwave)); Spanish Wikipedia: mid-2010s ([ES](https://es.wikipedia.org/wiki/Vaporwave)). `year_start` 2010 kept, unresolved.
- **Synthwave / Outrun / Retrowave.** Wikipedia treats Outrun as a subgenre whose name broadened to the 1980s look ([Wikipedia](https://en.wikipedia.org/wiki/Synthwave)); Aesthetics Wiki says the public uses the three interchangeably ([Aesthetics Wiki](https://aesthetics.fandom.com/wiki/Synthwave), low confidence).
- **Cassette futurism.** CARI credits the name to TV Tropes editor "fruitpork" ([CARI](https://cari.institute/aesthetics/cassette-futurism)); not independently confirmed.
- **Swiss Style / International Typographic Style / International Style / Swiss Design.** Swiss National Library's main label is "International Style", with the other two as aliases ([NB](https://www.nb.admin.ch/en/the-international-style-1950-1970)); Britannica's headword is "International Typographic Style", alias "Swiss Design" ([Britannica](https://www.britannica.com/art/International-Typographic-Style)); daisyUI says "Swiss Style" ([daisyUI](https://trends.daisyui.com/trend/swiss-style/)); Swiss in CSS says "International Typographic Style" ([swissincss.com](https://swissincss.com/)). "International Style" alone clashes with the architectural style.
- **Minimalism vs Swiss Style in one seed.** The seed `minimalism-swiss` merges web minimalism (interface-eras, NN/g) with the International Typographic Style (modernist). Each note proposed its own display name ("Minimalism", "Swiss Style"); the seed name was kept.
- **Art Nouveau / Jugendstil / Sezessionstil / Modernisme / Stile Liberty.** Britannica: national names, "Art Nouveau has become the general term" ([Britannica](https://www.britannica.com/art/Western-architecture/Art-Nouveau)); Tate places the Vienna Secession inside "the broader art nouveau movement" ([Tate](https://www.tate.org.uk/art/art-terms/s/secession)). Spanish "modernismo" (RAE 2.b) is ambiguous, so it is an alias ([DLE](https://dle.rae.es/modernismo)).
- **De Stijl / Neo-plasticism.** Tate gives neo-plasticism as Mondrian's name for the style ([Tate](https://www.tate.org.uk/art/art-terms/d/de-stijl)); RAE has "neoplasticismo" ([DLE](https://dle.rae.es/neoplasticismo)). Not exact synonyms (group and magazine vs theory).
- **Streamline Moderne.** V&A and NASM say only "streamlining" or "streamlined design" ([V&A](https://www.vam.ac.uk/articles/streamlined-design-speed-becomes-style), [NASM](https://airandspace.si.edu/stories/editorial/airplane-and-streamlined-design)); the exact label comes from daisyUI.
- **Art Deco / Style Moderne.** V&A: the period name was "Style Moderne"; "Art Deco" was coined in the 1960s ([V&A](https://www.vam.ac.uk/articles/an-introduction-to-art-deco)).
- **Pointillism / Divisionism / Neo-Impressionism.** Tate: divisionist technique "often popularly but incorrectly called pointillism, a term Paul Signac repudiated" ([Tate](https://www.tate.org.uk/art/art-terms/n/neo-impressionism)); Britannica: both terms originated in descriptions of Seurat's technique ([Britannica](https://www.britannica.com/art/Neo-Impressionism)); Britannica pointillism page gives c. 1885 – c. 1910 ([Britannica](https://www.britannica.com/art/pointillism)). Slug `pointillism` kept as the term web designers use.
- **Halftone vs Ben-Day dots.** Halftone dots vary in size; Ben-Day dots are uniform comic fills; web usage blurs them, so one entry with aliases (pop-print notes, inference). `dithering` also lists "halftone" as an alias.
- **Pop Art spelling.** Tate writes "pop art"; Thyssen uses both "arte pop" and "pop art" ([Tate](https://www.tate.org.uk/art/art-terms/p/pop-art), [Thyssen](https://www.museothyssen.org/coleccion/artistas/lichtenstein-roy)).
- **Memphis founding date.** Vitra: "emerged in the winter of 1980/81", first showed September 1981 ([Vitra](https://www.design-museum.de/en/exhibitions/detailpages/memphis-40-years-of-kitsch-and-elegance.html)); daisyUI: first exhibition September 19, 1981 ([daisyUI](https://trends.daisyui.com/trend/memphis-design/)); founding-meeting day (6 vs 11 December 1980) only in search snippets.
- **Dada in Spanish.** Reina Sofía writes "Dadá" ([Reina Sofía](https://www.museoreinasofia.es/exposicion/dada-ruso/)); Thyssen writes "dadaísta"/"dadaístas" ([Thyssen](https://www.museothyssen.org/coleccion/artistas/ernst-max)).
- **Masonry / waterfall / grid-lanes.** WebKit calls masonry a metaphor and notes "waterfall" dominates in some regions ([WebKit 2024](https://webkit.org/blog/15269/help-us-invent-masonry-layouts-for-css-grid-level-3/)); Chrome proposed `display: masonry` ([Chrome for Developers](https://developer.chrome.com/blog/masonry)); the drafted name is `display: grid-lanes` ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes), [CSSWG](https://drafts.csswg.org/css-grid-3/), [WebKit 2025](https://webkit.org/blog/17660/introducing-css-grid-lanes/)).
- **"Stripe gradient" and Kevin Hufnagl.** Hufnagl reverse-engineered Stripe's effect and credits the Stripe team and their "minigl" ([kevinhufnagl.com](https://kevinhufnagl.com/how-to-stripe-website-gradient-effect/)); today's stripe.com shows no gradient canvas.
- **"Mesh gradient".** From Illustrator's gradient-mesh tool ([Adobe blog, 2017-08-24](https://blog.adobe.com/en/publish/2017/08/24/create-abstract-gradient-graphics-with-the-mesh-tool-in-adobe-illustrator)); shader libraries reuse it with no control-point mesh ([Paper Shaders](https://shaders.paper.design/)). Appears as an alias of both `aurora-ui` and `shader-mesh-gradient`.
- **Scroll-driven vs scroll-linked / scroll-triggered / scroll-based.** W3C title is "Scroll-driven Animations" ([W3C](https://www.w3.org/TR/scroll-animations-1/)); GSAP says "scroll-based" and separates trigger from scrub ([GSAP](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)).
- **Lottie vs Bodymovin.** Bodymovin is the exporter, Lottie the player ([lottie-web](https://github.com/airbnb/lottie-web)).
- **Text scramble vs decode vs typewriter.** GSAP ScrambleText compares it to decoding ([GSAP](https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/)); glitched-writer frames it as "glitched" writing ([GitHub](https://github.com/thetarnav/glitched-writer)); typewriter is a different effect.
- **Morph.** Codrops uses "morph" for SVG path interpolation ([MorphingBackgroundShapes](https://github.com/codrops/MorphingBackgroundShapes)) and for element-to-element growth ([ButtonComponentMorph](https://github.com/codrops/ButtonComponentMorph)); View Transitions covers the second sense.
- **Chat-first layout.** Built In says "copy-paste design" (a criticism), DesignRush "conversation-first interfaces", Figma "Chatbots"; "Chat-first layout" is the researcher's descriptive label ([Built In](https://builtin.com/artificial-intelligence/ai-minimalist-design); [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends)).
- **Human Scribble.** Only DesignRush uses the term; Webflow describes the same impulse as "Art converging with advanced UI"; Creative Bloq has "Anti-AI Crafting" ([Webflow](https://webflow.com/blog/web-design-trends-2026); [Creative Bloq](https://www.creativebloq.com/design/graphic-design/texture-warmth-and-tactile-rebellion-the-big-graphic-design-trends-for-2026)).
- **Grain.** No canonical name: "Grainy gradients" (CSS-Tricks title), "Noise / grain overlay", "noise texture", "film grain".
- **Spanish names.**
  - Skeuomorphism: "esqueumorfismo" (es.wikipedia title), "esqueuomorfismo" (Linearity, also in es.wikipedia), "skeuomorfismo" (Elementor ES), "skeumorfismo" (KeepCoding); no FundéuRAE ruling ([es.wikipedia](https://es.wikipedia.org/wiki/Esqueumorfismo), [Linearity](https://www.linearity.io/es/academy/glosario/e), [Elementor](https://elementor.com/blog/es/que-es-el-skeuomorfismo-en-el-diseno-de-experiencia-de-usuario/), [KeepCoding](https://keepcoding.io/blog/que-es-skeumorfismo/)).
  - Glassmorphism: untranslated dominates (KeepCoding, Platzi); Cyberclick mixes in "glassmorfismo" ([Cyberclick](https://www.cyberclick.es/que-es/que-es-el-glassmorphism-y-como-afecta-a-la-experiencia-de-usuario)).
  - Parallax vs paralaje: "parallax" 204:2 (Thepower) and 63:12 (IONOS ES) ([Thepower](https://thepower.education/blog/tech/efecto-parallax), [IONOS](https://www.ionos.com/es-us/digitalguide/paginas-web/diseno-web/efecto-parallax-que-es-y-como-puede-conseguirse/)).
  - Brutalismo web vs diseño web brutalista: both in one peer-reviewed paper ([Doxa Comunicación](https://revistascientificas.uspceu.com/doxacomunicacion/article/view/548)).
  - Art déco: Fundéu Guzmán Ariza recommends "art déco" in italics with the accent ([Acento](https://acento.com.do/cultura/art-deco-escritura-adecuada-9029742.html)); FundéuRAE adds lower case, no hyphen ([FundéuRAE](https://www.fundeu.es/recomendacion/art-deco/)). `name.es` is "Art déco" (capitalised) as in the modernist notes.
  - Liquid Glass: Apple ES keeps the English name; "Cristal líquido" once on pauta.cl ([Apple ES](https://www.apple.com/es/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/), [Pauta](https://www.pauta.cl/tendencias/2025/06/11/que-es-el-liquid-glass-la-nueva-interfaz-de-apple-para-ios-26.html)).

## Conflicts between notes

Kept both sides; the census choice is stated.

- **Bento `year_start`:** interface-eras 2022 (weak, snippet) vs layout-patterns null. Census: null.
- **Bento kinds:** interface-eras `layout-pattern` + `visual-style`; layout-patterns `layout-pattern` only. Census: both.
- **Grain:** names, kinds and confidence differed (see merge decision 9).
- **minimalism-swiss:** display name ("Minimalism" vs "Swiss Style"), confidence (medium vs high), origin (no year vs 1950, "1950s-1970s, Switzerland and Germany"). Census: seed name, medium, modernist origin.
- **Material 3 Expressive:** separate entry (emerging-and-spanish) vs alias of `material-you` (interface-eras). Census: alias.
- **Google 2025-05-13 post title:** "Material 3 Expressive launch for Android and Wear OS" (interface-eras) vs "Android and Wear OS are getting a big refresh" (emerging-and-spanish, which also gives the author). Same URL; census uses the second title.
- **Apple Newsroom 2025-06-09 source type:** `other` (interface-eras) vs `article` (emerging-and-spanish). Census keeps `other` (first seen).
- **Liquid Glass summary:** two wordings; the interface-eras summary was kept.
- **Spanish names found later:** "Bauhaus" (modernist: unverified; Cultura Genial uses it), "risografía" (pop-print: draft; Envato Tuts+ ES uses it), "glassmorfismo" (interface-eras: unsourced; Cyberclick uses it), "scrollytelling" (layout: unsourced; Cyberclick uses it), "puntillismo" (pop-print: not on an opened museum page; es.wikipedia title). Census notes record the source found.
- **"diseño Memphis":** pop-print draft; emerging-and-spanish found "grupo Memphis", "estilo Memphis", "Memphis Milano" (Neo2) but not "diseño Memphis". Kept as draft.
- **Neo-Y2K:** separate entry (anti-design notes, "candidate to merge") vs merged. Census: merged into `y2k`.

## Overlaps and relations

- Translucent materials: `glassmorphism` (trend name), `fluent-design` (Acrylic, Mica), `liquid-glass` (Apple), `glass-refraction-shader` (WebGL technique), `frutiger-aero` (glossy glass precursor).
- Soft depth: `skeuomorphism` → `neumorphism` → `claymorphism`.
- Flat lineage: `flat-design`, `flat-2-0`, `metro`, `material-design`, `material-you`; Metro is Swiss-derived (Wikipedia) and was called "effectively Bento UI" (WebDesignerDepot).
- Gradients: `aurora-ui` (style), `shader-mesh-gradient` (technique), `grain-noise-texture` (texture over gradients; Fluent Acrylic has "a slight noise effect"), `gradient-border-glow`.
- Rule-breaking: `anti-design` (umbrella), `brutalism`, `neubrutalism`, `dada`, `punk-zine`, `collage`, `scrapbook`, `human-scribble`, `broken-grid-layout`.
- Retro and nostalgia: retrofuturism umbrella over `y2k`, `cassette-futurism`, `synthwave-outrun`; also `vaporwave`, `frutiger-aero`, `mcbling`, `web-1-0-geocities`, `indie-web-revival`, `retro-windows-ui`, `classic-mac-ui`, `pixel-art-ui`, `terminal-crt-ui`, `cyberpunk-ui`.
- Dots and print: `halftone`, `pop-art`, `pointillism`, `dithering`, `risograph`, `duotone`, `linocut`, `ascii-rendering`.
- Geometric modernism: `bauhaus`, `de-stijl`, `constructivism`, `minimalism-swiss`, `editorial-layout` (Vignelli and Swiss experiments).
- Moderne: `art-deco`, `streamline-moderne`, `mid-century-modern` (daisyUI "Jet Age Optimism" and "Retro-Futurism" overlap).
- Minimalism: `minimalism-swiss`, `japanese-minimalism`, `chat-first-layout` (minimal canvas).
- Cards and grids: `card-based-layout`, `bento-box-grid`, `masonry-layout`.
- Scroll: `scrollytelling`, `scroll-driven-animation`, `parallax-scrolling`, `smooth-scroll`.
- Motion and micro-interaction: `micro-interactions` (umbrella) over `magnetic-button`, `spotlight-hover`, `lottie-animation`, `custom-cursor`; typography motion in `kinetic-typography`, `variable-font-animation`, `text-scramble`, `marquee`.
- Liquid shapes: `svg-morph`, `gooey-effect`, `liquid-metal`, `webgl-image-distortion`.
- Glitch: `glitch-effect`, `cyberpunk-ui`, `lain-web`, `terminal-ui` (optional CRT effect; formerly `terminal-crt-ui`), `vaporwave`.
- Technologies behind looks: `webgl-3d-scene`, `view-transitions`, `lottie-animation`.

## Gaps

- No originator source opened for flat design, Flat 2.0, bento, grain, dark mode or web minimalism.
- Member-only or JS-only pages could not be read: UX Collective bodies (glassmorphism, neumorphism, Aurora UI), m2/m3.material.io, Apple Developer HIG and Liquid Glass docs, bentogrids.com, airbnb.io/lottie.
- No live product example verified for neumorphism, glassmorphism, claymorphism, flat design, skeuomorphism, Metro, Y2K, vaporwave, McBling, cassette futurism, anti-design or maximalism.
- No independent (non-vendor) website verified for Liquid Glass or Material 3 Expressive.
- Round-2 art-movement searches ran under a rate limit: pointillism, ukiyo-e, Dada, Surrealism, psychedelic, Streamline Moderne and Mid-century modern got one or two queries each.
- No Spanish source for most effects, layouts, retro and round-2 names; Domestika, Crehana and MDN es were not checked; RAE DLE was blocked (403) in one pass.
- `year_start` is null for 28 entries because no opened source dated them.
- `split-screen-layout` has one confirmed live example; `full-bleed-layout` has only the tutorial page; `editorial-layout` lacks a defining source.
- No museum or encyclopedia page opened that uses the exact label "Streamline Moderne"; no sourced Spanish name for Streamline Moderne or Mid-century modern.
- No opened source for the Risograph machine, duotone, watercolor or linocut history; the Benjamin Day 1879 date and collage 1912 date rest on daisyUI.
- No live third-party site animating variable-font axes.

## Wikipedia-only entries

- `vaporwave`: every opened source is Wikipedia, so confidence is low; a non-Wikipedia source is needed.

Spanish names resting on Wikipedia only (supporting evidence, not a full source): `frutiger-aero`, `synthwave-outrun`, `vaporwave`, `pointillism`, `ukiyo-e`, `maximalism-web`.

## Kept pending web evidence

These art movements (and the punk-zine subculture style) have no production web example. They stay in the census with confidence low and notes that start "No production web example verified." Every round-2 "none" verdict reflects limited searching under a rate limit, not proof of absence.

| Slug | Round-2 verdict | Remaining web evidence |
|---|---|---|
| `de-stijl` | weak | CodePen and GitHub demos; mondriantribute.com is about Mondrian, not a De Stijl grid |
| `constructivism` | weak | daisyUI catalog demo; wtower.ru rendered unstyled |
| `art-nouveau` | weak | daisyUI catalog demo; klimtwine.com shows it only in label art |
| `pop-art` | weak | daisyUI catalog page; Warhol Arts shows Warhol as subject |
| `punk-zine` | found 2026-12-24 | pega-um.neocities.org shows it clearly, distorama.neocities.org more softly; confidence now medium |
| `op-art` | weak | CodePen generative pens; Montoro's CSS optical illusions |
| `pointillism` | none | none (chrislemke demo only, not counted) |
| `ukiyo-e` | none | none (chrislemke demo only, not counted) |
| `dada` | none | none (chrislemke demo only, not counted) |
| `surrealism` | none | none (chrislemke demo only, not counted) |
| `psychedelic` | none | daisyUI catalog page |
| `streamline-moderne` | none | daisyUI catalog demo |
| `mid-century-modern` | none | daisyUI catalog demo |
| `memphis-design` (seed) | not searched in round 2 | daisyUI catalog page only; confidence left high because the Vitra Design Museum source is strong |

## Excluded

| Candidate | Source notes | Reason |
|---|---|---|
| Holy Grail layout | layout-patterns | Structural CSS layout rather than a visual language (editorial decision). A List Apart 2006 and MDN describe it. |
| 12-column grid | layout-patterns | Not a separate entry; folded into `minimalism-swiss` notes. Hardly visible as a style. |
| F-pattern | layout-patterns | User scanning behaviour (NN/g), not a layout designers choose; same for layer-cake, spotted and marking patterns. |
| Z-pattern | layout-patterns | Eye-path heuristic, by analogy with F-pattern; no source opened. |
| Sticky / pinned horizontal-scroll sections, single-page long-scroll site, sidebar dashboard layout, big-type hero | layout-patterns | No dedicated source opened. Big type is a general technique in every 2026 report; its moving form is `kinetic-typography`. |
| Impressionism | art-movements-pop-print | No web example applying it as a UI style; painterly web shaders are under `watercolor`. |
| Suprematism | art-movements-modernist | Only credible example (Composition 24, Awwwards SOTD 2019) is dead (k24moscow.ru no response, case study 404). |
| Italian Futurism | art-movements-modernist | No live web example; the generic "futuristic" aesthetic is a different thing. |
| Arts and Crafts | art-movements-modernist | No web example found. |
| Vienna Secession | art-movements-modernist | An artists' group inside Art Nouveau; alias of `art-nouveau`. |
| Screen-print / serigraphy | art-movements-pop-print | No source or example; its web look is under `duotone` and `risograph`. |
| Sumi-e | art-movements-pop-print | No authoritative source (Britannica 404); alias of `japanese-minimalism`. |
| Lichtenstein-style comic, woodcut, cut-paper | art-movements-pop-print | Merged into `halftone`/`pop-art`, `linocut` and `collage`. |
| Memphis revival | anti-design-nostalgia | No separate source; covered by the seed `memphis-design`. |
| Windows XP (Luna) and Windows 7 looks | anti-design-nostalgia | No source names them as separate web styles; XP.css under `retro-windows-ui`, 7.css under `frutiger-aero`. |
| Retrowave, Outrun | anti-design-nostalgia | Aliases of `synthwave-outrun`. |
| Android Holo | interface-eras | Thin evidence; closer to a vendor theme. |
| Mica and Acrylic as entries | interface-eras | Fluent materials; folded into `fluent-design`. |
| "Mesh gradient" as its own style | interface-eras | Alias of `aurora-ui`; the technique is `shader-mesh-gradient`. |
| "Plasticity in UI" | interface-eras | Not opened; no evidence it is an established style. |
| OLED true-black dark mode | interface-eras | No source opened; note on `dark-mode`. |
| Spatial / visionOS depth | effects-techniques, emerging-and-spanish | Native-platform guidance; no web site uses it; visionOS predates 2025. |
| Typewriter effect | effects-techniques | Only the CSS-Tricks snippet title was opened; candidate only. |
| Page transitions (pre-API) as own entry | effects-techniques | Covered by `view-transitions` notes; open question in the notes. |
| Smooth-scroll and post-processing libraries as entries | effects-techniques | Tools, not nameable looks. |
| microinteractions.com, blobmaker.app, liquid.paper.design | effects-techniques | First serves a counterfeit-banknote shop (never cite); the others returned empty bodies. |
| Generative UI | emerging-and-spanish | Candidate for a later pass: named by NN/g (2024-03-22) as a future concept with no live examples; predates the 2025-2026 window. |
| AI sparkle iconography | emerging-and-spanish | Candidate for a later pass: NN/g (2024-09-20) names Miro, Dovetail and Figma; predates the 2025-2026 window. |
| Anti-AI Crafting / "Designed by a Human" | emerging-and-spanish | Named by Creative Bloq (2025-12-23) and Screaming Frog (2026-02-26) with no website examples; its visual side is `human-scribble`. |
| AI gradient glow | emerging-round-2 | Predates 2025, fewer than 2 confirmed examples now; recorded in `gradient-border-glow` notes. |
| Tactile brutalism | emerging-round-2 | One agency source (Fireart), one confirmed example (rozebunker.nl); overlaps `brutalism` and `neubrutalism`. Recheck candidate. |
| Art converging with advanced UI | emerging-round-2 | Webflow names it; one confirmed example (Rootly). |
| Dark academia | emerging-round-2 | 2010s internet aesthetic; one example (Automattic theme); daisyUI weak as a source. |
| Retrofuturism | emerging-round-2 | Umbrella over `y2k`, `cassette-futurism`, `synthwave-outrun`, not an entry. |
| Neo-skeuomorphism, bento 2.0, tactile/squishy 3D, glow/aura, organic/blob shapes, liquid/anti-grid, Swiss revival | emerging-round-2 | Already covered by `neumorphism`, `bento-box-grid`, `claymorphism`, `aurora-ui`/`shader-mesh-gradient`, `svg-morph`, `broken-grid-layout`, `minimalism-swiss`. |
| Agentic dashboards | emerging-round-2 | UX trust patterns, not a visual or layout style; examples behind logins. |
| Brutalist-lite / soft brutalism, editorial brutalism, cozy / soft UI | emerging-round-2 | No credible 2025-26 report uses these names. |
| Non-visual 2026 trends (Minimalism in copy, TL;DR experience, Guided scrolling, Proprietary effects, MX, Content-first, Performance-first, Gamified design, Sustainable web design) | emerging-round-2 | Not visual or layout styles. |
| Not researched in emerging pass 1 | emerging-and-spanish | Neither confirmed nor rejected for lack of budget; most were picked up by round 2. |
| chrislemke.github.io / website_designs, ggprompts, claudskills, remember.style, vibehackers.io, digitalheroes.co.in | modernist, pop-print, round 2 | Not used as evidence (unattributed or likely generated style-reference pages; chrislemke is a single-author catalog). |

## Not verified

Claims and URLs that no researcher confirmed in an opened source. None of them is used as a fact in the census without a flag.

- **Interface eras:** Malewicz's own coining statement for glassmorphism (paywalled); that the Aurora UI article cites Stripe; whether stripe.com visually shows the aurora look; "neomorphism" as an alias; "Modern UI" as a Metro alias; Alexander Plyuto's Dribbble shot and Jason Kelley's comment; bento starting with Apple's iPhone 14 page in 2022; OLED true-black dark mode; a start year for dark mode and for claymorphism; content of Apple's Liquid Glass developer docs and of m3.material.io pages (JS-only); live examples for neumorphism, glassmorphism and claymorphism.
- **Anti-design and nostalgia:** Gumroad 2021 redesign as neubrutalism's origin; Malewicz "popularized" neubrutalism; Deville quote "an attitude, not a visual style" (horizont.net, not opened); poolsuite.net and windows93.net looks (JS-only); arwes.dev (fetch failed); CARI pages for vaporwave and Memphis (404 at guessed slugs); Creative Bloq linking anti-design to zines and GeoCities (snippet only); Windows 95/98 and 1984 Macintosh release dates; the "FUI" and "vapourwave" aliases.
- **Modernist:** renders of the CodePen pens (pcameron/rGBZzm, aholachek/poOeXBM, jonyablonski/dhLEI, 2Mogs/MWgLWBZ, georgedoescode/vYyEKoJ) and CodePen's licence; esbnyc.com's current Art Deco treatment; dead or unstyled sites (k24moscow.ru, architect-opinion.art, raia.dev.fleava.com, wtower.ru); awwwards.com/sites/bauhaus (404); DLE entries for "art déco", "art nouveau", "op art"; MoMA terms pages, SAH Archipedia (403), Britannica Streamline Moderne (404); Spanish "Streamline Moderne", "Mid-century modern", "arte óptico".
- **Pop and print:** css-irl's linked CodePens (blocked); the Codrops risograph live demo (403); the SEATED live URL; pandemicpunk.com's look; V&A punk article and British Library "Punk 1976-78"; Cooper Hewitt and Smithsonian Libraries pages cited by daisyUI; Met Seurat essay (429), V&A and Britannica Memphis pages (404); Benjamin Day 1879, collage 1912 and the Memphis founding-meeting day; origin dates for risograph, duotone, watercolor and linocut; the TresJS linocut effect; Codrops watercolor roundup items; Spanish drafts not confirmed on a Spanish museum page (puntillismo, semitono, diseño Memphis, arte psicodélico, fanzine punk, duotono, linograbado/xilografía, acuarela, ukiyo-e, minimalismo japonés, álbum de recortes).
- **Layout patterns:** who coined "scrollytelling"; the Masonry JS library's first-release year; Pinterest as a masonry example; the bento origin; the Pudding example's scroll mechanics (title only); the 2018 broken-grid peak (webtan.impress.co.jp, not opened).
- **Effects and techniques:** ScrollTrigger first shipping in GSAP 3.3; MagneticButtons inspired by Cuberto; Dan Saffer coining "microinteractions"; Lucas Bebber's original gooey post; the `<marquee>` introduction date; origin of "mesh gradient" and the Illustrator release that introduced the gradient mesh; who popularised spotlight hover cards; licences of ShaderGradient on npm and paper-design/liquid-logo; the author of whatamesh.vercel.app; "scrolljacking" as a term; all effects `name.es` values.
- **Emerging 2025-2026:** TechCrunch's report of the early Material 3 Expressive leak; "Material 3 expresivo"; "diseño realista" for skeuomorphism; "neomorfismo"; the content of developer.apple.com HIG Materials; third-party websites adopting Liquid Glass or M3 Expressive.
- **Emerging round 2:** masaigon.space (stayed black); mary.co.uk's look (screenshot failed); Creative Bloq 2026 article body (headings only); Smashing Magazine agentic-AI article (not read); the first appearance of the chat-first layout before 2025; whether Figma's named examples (Glossier, Samsung, Spotify, Liquid Death, Lush, Headspace) show the attributed styles; setproduct.com field guide (not parsed); Fireart page revision after April 2026.
- **Art on the web, round 2:** CodePen licences (jensimmons/aNjXLz, Montoro collection); whether mondriantribute.com shows a Mondrian grid further down; wtower.ru's graphics; corporate-dada.app (failed to load); educated--guess.com, oblio.io and public-records.alright.studio as split-screen examples; era "2010s" for split-screen and infinite canvas; the "spatial canvas" alias; Sitepoint split-screen article (403), Red Dot "100 years of Mondrian", UXPin pattern article and Microsoft's InfiniteCanvas docs (snippets only).

## Questions for Sergio

Each question has a recommended answer.

1. **Art movements without real web examples.** The brief says to include an art movement only with real web examples. Keep the 13 entries under "Kept pending web evidence" flagged for Phase B (pointillism and ukiyo-e are named in `docs/decisions.md`), or drop them? **Recommended: keep them flagged**, and run a proper example search for them in Phase B before choosing the MVP art movements.
2. **Material 3 Expressive.** Keep it as an alias and note inside `material-you`, or split it into its own entry? **Recommended: keep it as an alias**, since Google presents it as an update to Material 3, not a new design language.
3. **`minimalism-swiss`.** Split the seed into `minimalism` (web minimalism) and `swiss-style` (International Typographic Style)? **Recommended: split in Phase B**, because the two have different origins, sources and confidence; keep it merged in the census until then so the seed slug stays stable.
4. **Era correction for `minimalism-swiss`.** The modernist notes propose changing the seed's `origin.era` from "1950s Swiss" to "1950s-1970s, Switzerland and Germany", per the Swiss National Library. Apply it? **Recommended: yes**, in the Phase B data pass (research owns `data/`; nothing was edited in Phase A).
5. **Brutalism vs anti-design.** Model `anti-design` as the parent of `brutalism`, `dada` and `punk-zine`, or keep them as peers linked by `related`? **Recommended: peers with `related` links**; the sources describe overlap, not a hierarchy.
6. **Spanish name policy.** Use the Spanish form where an authority or majority exists (art déco, neoplasticismo, estilo tipográfico internacional, brutalismo web, neumorfismo, diseño plano, risografía) and keep the English term where Spanish practice does (glassmorphism, bento grid, mesh gradient, scrollytelling, parallax, Liquid Glass), with the hispanised form as an alias? **Recommended: yes**; it would change `name.es` for glassmorphism to "glassmorphism" and for parallax-scrolling to "efecto parallax".
7. **Skeuomorphism in Spanish.** Which spelling for `name.es`: "esqueumorfismo" (es.wikipedia title), "esqueuomorfismo" (current draft, Linearity) or "skeumorfismo" (KeepCoding)? **Recommended: "esqueumorfismo"**, the es.wikipedia title, with the others as aliases.
8. **Generative UI and AI sparkle iconography.** Widen the window to include them as undated "AI-era" entries in a later pass? **Recommended: yes, in a later pass**, alongside a recheck of tactile brutalism.
9. **App paradigms as layout patterns.** Keep `infinite-canvas` and `chat-first-layout`, which describe product UIs more than marketing sites? **Recommended: keep both**; they are nameable, sourced and visible on live sites.
10. **Technology entries.** Keep `webgl-3d-scene`, `lottie-animation` and `view-transitions` as `technique` entries, or move them into notes on the styles they enable? **Recommended: keep them as technique entries**; agents need the vocabulary and decisions.md lists "3D with React" as an MVP effect.
11. **`memphis-design` seed without a production web example.** It keeps confidence high on museum sourcing, but its only web evidence is the daisyUI catalog. Leave it as is and look for an example in Phase B? **Recommended: yes**.

## Answers (Sergio, 2026-11-04)

Sergio accepted every recommended answer above. Applied:

1. The 13 art movements stay flagged; Phase B searches examples before final selection.
2. Material 3 Expressive stays an alias of `material-you`.
3. Split approved. Because seed slugs must not change, `minimalism-swiss` keeps its slug and is re-scoped in Phase B to the Swiss Style / International Typographic Style; web minimalism becomes a separate future entry `minimalism` (not in the MVP 30).
4. Era correction applied to `data/styles/minimalism-swiss.json` in Phase B.
5. `anti-design`, `brutalism`, `dada` and `punk-zine` stay peers linked by `related`.
6. Spanish name policy adopted. `glassmorphism` name.es is now "glassmorphism"; `parallax-scrolling` name.es is now "efecto parallax"; the previous forms are kept as Spanish aliases.
7. `skeuomorphism` name.es is now "esqueumorfismo", with "esqueuomorfismo" and "skeumorfismo" as aliases.
8. Generative UI, AI sparkle iconography and tactile brutalism go to a later census pass.
9. `infinite-canvas` and `chat-first-layout` stay.
10. `webgl-3d-scene`, `lottie-animation` and `view-transitions` stay as technique entries.
11. `memphis-design` keeps its confidence; Phase B looks for a production example.

## Alternative styles batch (2026-12-24)

Evidence and search log are in `batch-alt.md`. Sergio chose the eleven styles that meet both bars; their entries are in `data/styles/` as drafts.

- **Meet both bars:** `pc-98`, `net-art`, `neo-gothic`, `metalheart` (archives), `indie-web-revival`, `punk-zine`, `terminal-ui`, `weirdcore`, `acid-graphics`, `seapunk` (narrowly) and `lain-web`. `weirdcore`, `acid-graphics` and `seapunk` passed in the final search round.
- **Short of real sites after the final round:** `cyberdelia` (one clear site).
- **Overlaps settled in the notes:** `indie-web-revival` against `web-1-0-geocities`; `seapunk` against `vaporwave`; `cyberdelia` against `psychedelic` and `acid-graphics`; `dreamcore` is related to `weirdcore`, not an alias.
- **Names settled by Sergio:** `lain-web` (census slug was `breakcore`; StyleDex's own name), `terminal-ui` (was `terminal-crt-ui`; CRT is an optional trait), and `neo-gothic` with "Future Medieval" as an alias.
- **Shortlist:** Sergio chose `scene-myspace` and `silicon-dreams`; their entries are drafts in `data/styles/`. `global-village-coffeehouse` meets both bars narrowly and has no entry.
