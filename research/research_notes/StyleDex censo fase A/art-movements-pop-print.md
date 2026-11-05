# Pop, painting and print art movements/techniques as applied to web design

All sources and example URLs listed here were opened on 2026-11-04, through WebFetch or curl. A URL that I only saw quoted inside another page is labelled as such.

**Evidence caveat that applies to many entries.** `chrislemke/website_designs` (https://github.com/chrislemke/website_designs) is an MIT-licensed repo created 2026-02-17 with 13 stars. Its README describes "A curated collection of 314 web design aesthetics", and each aesthetic has a standalone HTML/CSS example page. It does meet the brief's "CSS/JS demos with open licenses". However, it is one recent single-author catalog, and its pages look like generated reference demos rather than designs anyone shipped. I treat it as **supporting evidence only**. An entry backed only by this repo gets `confidence: low`.

`trends.daisyui.com` is a UI-trend catalog from the daisyUI project (a component library). Each trend page has signature elements, layout principles and a "fact-checked" history section that links to museum sources. It is a credible web-design showcase that **names** the style as a UI style. It is not a live production site.

## Census entries

### Takeaway
I produced 15 entries. Halftone, risograph, collage, watercolor (painterly shaders), duotone and Memphis have independent, verifiable web evidence: Codrops, css-irl plus CodePen, Awwwards, a well-known WebGL blog, daisyUI. Pop art, psychedelic and punk zine rest on daisyUI plus the MIT demo repo. Pointillism, Dada, Surrealism, Ukiyo-e, scrapbook and Japanese minimalism are weaker (low).

```json
[
  {
    "slug": "pop-art",
    "name": {"en": "Pop Art", "es": "arte pop"},
    "aliases": {"en": ["pop art", "Pop"], "es": ["pop art"]},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "mid-1950s Britain, late 1950s United States", "year_start": 1957},
    "summary_en": "In web UI: flat primary colours, thick black outlines, Ben-Day/halftone dot fills, repeated product or portrait grids and oversized comic-style slogans.",
    "sources": [
      {"title": "Pop art – Art Term | Tate", "url": "https://www.tate.org.uk/art/art-terms/p/pop-art", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Roy Lichtenstein – Museo Nacional Thyssen-Bornemisza (es)", "url": "https://www.museothyssen.org/coleccion/artistas/lichtenstein-roy", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "James Rosenquist – Museo Nacional Thyssen-Bornemisza (es)", "url": "https://www.museothyssen.org/coleccion/artistas/rosenquist-james", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Pop Art UI Design Style – daisyUI trends", "url": "https://trends.daisyui.com/trend/pop-art/", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Retro Comic Book Art: Using Ben Day Dots in Web Design – Elegant Themes", "url": "https://www.elegantthemes.com/blog/design/retro-comic-book-art-using-ben-day-dots-in-web-design", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://trends.daisyui.com/trend/pop-art/",
      "https://chrislemke.github.io/website_designs/examples/Pop_Art.html"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "year_start 1957 = the date of Richard Hamilton's letter listing pop art's 'characteristics' (Tate). Tate otherwise gives only 'mid 1950s in Britain'. The Thyssen pages use both 'arte pop' (Lichtenstein page) and 'pop art' (Rosenquist page). I found no production site that explicitly calls itself pop-art styled. Awwwards 'Warhol Arts' is about pop art as a subject and was not counted. The Lichtenstein-style comic look is folded into this entry and into halftone."
  },
  {
    "slug": "halftone",
    "name": {"en": "Halftone (Ben-Day dots)", "es": "semitono (puntos Ben-Day)"},
    "aliases": {"en": ["Ben-Day dots", "Benday dots", "halftone comic book", "comic dots"], "es": ["puntos benday", "trama de semitonos"]},
    "kinds": ["technique", "effect"],
    "origin": {"era": "late 19th-century commercial printing", "year_start": 1879},
    "summary_en": "In web UI: fields of dots that vary in size, usually built with repeating radial-gradient(), masks and blend modes, used as comic-style fills or as image treatments.",
    "sources": [
      {"title": "CSS Halftone Patterns – Michelle Barker, CSS { In Real Life } (2022-10-07)", "url": "https://css-irl.info/css-halftone-patterns/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Halftone Comic Book UI Design Style – daisyUI trends", "url": "https://trends.daisyui.com/trend/halftone-comic-book/", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Roy Lichtenstein – Museo Nacional Thyssen-Bornemisza (es)", "url": "https://www.museothyssen.org/coleccion/artistas/lichtenstein-roy", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Retro Comic Book Art: Using Ben Day Dots in Web Design – Elegant Themes", "url": "https://www.elegantthemes.com/blog/design/retro-comic-book-art-using-ben-day-dots-in-web-design", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://css-irl.info/css-halftone-patterns/",
      "https://trends.daisyui.com/trend/halftone-comic-book/",
      "https://www.elegantthemes.com/blog/design/retro-comic-book-art-using-ben-day-dots-in-web-design"
    ],
    "confidence": "high",
    "in_seed": false,
    "notes": "Web use is well documented: css-irl walks through a vanilla-CSS recreation of Ana Tudor's halftone patterns and links CodePens michellebarker/pen/eYrKrKJ, YzLvvbm, yLjExeW and thebabydino/pen/gOpMeWv, LYGGwrm. CodePen blocked automated fetches, so those pens are cited from the article but were not opened. year_start 1879 is Benjamin Day's method as stated by daisyUI, a secondary source; I found no museum page for it, so treat the date as medium confidence. The Spanish term 'puntos benday' is from Thyssen; 'semitono' is my draft."
  },
  {
    "slug": "risograph",
    "name": {"en": "Risograph", "es": "risografía"},
    "aliases": {"en": ["riso print", "riso grain", "riso look"], "es": ["riso"]},
    "kinds": ["technique", "effect"],
    "origin": {"era": "[unverified]", "year_start": null},
    "summary_en": "In web UI: grainy, slightly misregistered flat spot-colour layers (often fluorescent pink, blue, yellow) imitating stencil-duplicator prints, rendered with noise shaders or CSS grain overlays.",
    "sources": [
      {"title": "Creating a Risograph Grain Light Effect in Three.js – Robin Payot, Codrops (2022-03-07)", "url": "https://tympanus.net/codrops/2022/03/07/creating-a-risograph-grain-light-effect-in-three-js/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Robpayot/risograph-grain-shader (MIT)", "url": "https://github.com/Robpayot/risograph-grain-shader", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://tympanus.net/codrops/2022/03/07/creating-a-risograph-grain-light-effect-in-three-js/",
      "https://github.com/Robpayot/risograph-grain-shader",
      "https://chrislemke.github.io/website_designs/examples/Risograph.html"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "The Codrops demo is at http://tympanus.net/Tutorials/RisographGrainShader/; curl got 403 (bot block), so it is not in example_urls. The GitHub repo is MIT ('Light grain shader codrops tutorial'). I opened no museum or encyclopedia source for the Risograph machine, its maker or its date, so origin is left null. Spanish 'risografía' is a draft."
  },
  {
    "slug": "memphis-design",
    "name": {"en": "Memphis design", "es": "diseño Memphis"},
    "aliases": {"en": ["Memphis Group", "Memphis Milano", "Memphis style"], "es": ["grupo Memphis", "estilo Memphis"]},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "1980s Milan, Italy", "year_start": 1981},
    "summary_en": "In web UI: clashing bright geometric shapes, squiggles, dot and terrazzo patterns, black accents and playful asymmetry.",
    "sources": [
      {"title": "Memphis: 40 Years of Kitsch and Elegance – Vitra Design Museum", "url": "https://www.design-museum.de/en/exhibitions/detailpages/memphis-40-years-of-kitsch-and-elegance.html", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Memphis Design UI Design Style – daisyUI trends", "url": "https://trends.daisyui.com/trend/memphis-design/", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://trends.daisyui.com/trend/memphis-design/",
      "https://chrislemke.github.io/website_designs/examples/Memphis_Design.html"
    ],
    "confidence": "high",
    "in_seed": true,
    "notes": "Vitra: the group 'emerged in the winter of 1980/81' around Ettore Sottsass; the first collection showed at Milan's Arc'74 gallery in September 1981; the group disbanded in 1987. daisyUI gives the opening as September 19, 1981. The founding meeting is dated December 1980 but sources disagree on the day (search snippets: 6 Dec vs 11 Dec), so 1981, the first public collection, is used. daisyUI lists 'Corporate Memphis' separately (/trend/corporate-memphis); keep them as separate styles. Spanish name is a draft."
  },
  {
    "slug": "pointillism",
    "name": {"en": "Pointillism", "es": "puntillismo"},
    "aliases": {"en": ["Neo-Impressionism", "Divisionism", "chromo-luminarism", "stippling (related)"], "es": ["neoimpresionismo", "divisionismo"]},
    "kinds": ["art-movement", "technique"],
    "origin": {"era": "1880s France", "year_start": 1884},
    "summary_en": "In web UI: images or backgrounds built from discrete dots of pure colour that blend optically at a distance, usually canvas or shader dot-sampling of an image.",
    "sources": [
      {"title": "Neo-impressionism – Art Term | Tate", "url": "https://www.tate.org.uk/art/art-terms/n/neo-impressionism", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Pointillism – Britannica", "url": "https://www.britannica.com/art/pointillism", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Neo-Impressionism – Britannica", "url": "https://www.britannica.com/art/Neo-Impressionism", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Paul Signac – Museo Nacional Thyssen-Bornemisza (es)", "url": "https://www.museothyssen.org/coleccion/artistas/signac-paul", "type": "museum", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://chrislemke.github.io/website_designs/examples/Pointillism.html"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "The only web example is the MIT demo repo; no Codrops, Awwwards or production example was found. year_start 1884: Britannica dates Bathers at Asnières to 1884 and La Grande Jatte to 1884/86, and the group founded the Société des Artistes Indépendants in 1884. Britannica's pointillism page also gives the span 'c. 1885 – c. 1910'. Thyssen confirms the Spanish 'Neoimpresionismo'. 'puntillismo' was NOT found on a Spanish museum page I opened and remains a draft. See Naming disputes."
  },
  {
    "slug": "collage",
    "name": {"en": "Collage", "es": "collage"},
    "aliases": {"en": ["cut-paper", "papier collé", "digital collage", "mixed media"], "es": ["papier collé"]},
    "kinds": ["technique", "visual-style"],
    "origin": {"era": "c. 1912 Paris (Cubism)", "year_start": 1912},
    "summary_en": "In web UI: layered cut-out photos, torn paper edges, overlapping fragments, scans and type at clashing scales, placed off-grid around a clear focal cut-out.",
    "sources": [
      {"title": "Collage – Art Term | Tate", "url": "https://www.tate.org.uk/art/art-terms/c/collage", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Collage UI Design Style – daisyUI trends", "url": "https://trends.daisyui.com/trend/collage/", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "SEATED – Awwwards Honorable Mention", "url": "https://www.awwwards.com/sites/seated", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Max Ernst – Museo Nacional Thyssen-Bornemisza (es)", "url": "https://www.museothyssen.org/coleccion/artistas/ernst-max", "type": "museum", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://www.awwwards.com/sites/seated",
      "https://trends.daisyui.com/trend/collage/",
      "https://chrislemke.github.io/website_designs/examples/Digital_Collage.html"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Awwwards (Honorable Mention) describes SEATED as 'A tactile website and visual identity built from scratch for a culinary creative agency, using collage, hand-drawn elements, and typography'. I did not find the live site URL on the Awwwards page. Tate: collage derives from the French 'papiers collés'. year_start 1912 (Picasso and Braque) is from daisyUI; the Tate page I opened did not give that year, so it is medium confidence. Awwwards 'Collage' boutique (/sites/collage) is a brand name, not the style, and was not counted."
  },
  {
    "slug": "scrapbook",
    "name": {"en": "Scrapbook / sticker UI", "es": "estilo álbum de recortes"},
    "aliases": {"en": ["scrapbook-sticker UI", "sticker UI", "journal aesthetic"], "es": ["scrapbook"]},
    "kinds": ["visual-style"],
    "origin": {"era": "19th-century domestic albums; digital revival 2010s–2020s", "year_start": null},
    "summary_en": "In web UI: clusters of stickers, masking tape, snapshots, doodles, labels and stamps layered like a personal album page.",
    "sources": [
      {"title": "Scrapbook / Sticker UI Design Style – daisyUI trends", "url": "https://trends.daisyui.com/trend/scrapbook-sticker-ui/", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://trends.daisyui.com/trend/scrapbook-sticker-ui/",
      "https://chrislemke.github.io/website_designs/examples/Scrapbook.html"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "This is a sub-style of collage. Keep it separate only if the census wants the sticker/tape variant; otherwise merge it into collage as an alias. daisyUI links Smithsonian Libraries 'scrapbooks' and National Galleries Scotland 'collage' as references; I did not open either. No museum source was opened. Spanish name is a draft."
  },
  {
    "slug": "psychedelic",
    "name": {"en": "Psychedelic art", "es": "arte psicodélico"},
    "aliases": {"en": ["psychedelic design", "60s psychedelic posters", "psychedelia"], "es": ["psicodelia"]},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "1960s (San Francisco, London)", "year_start": null},
    "summary_en": "In web UI: warped, compressed lettering, kaleidoscopic or liquid patterns and vibrating saturated complementary colours, often animated with distortion shaders.",
    "sources": [
      {"title": "Psychedelic art – Art Term | Tate", "url": "https://www.tate.org.uk/art/art-terms/p/psychedelic-art", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Psychedelic Design UI Design Style – daisyUI trends", "url": "https://trends.daisyui.com/trend/psychedelic-design/", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://trends.daisyui.com/trend/psychedelic-design/",
      "https://chrislemke.github.io/website_designs/examples/Psychedelic.html"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Tate: 'generally associated with the 1960s and work made by artists under the influence of the mind-expanding drug LSD'. It gives no single start year, so year_start is null; daisyUI says 'Mid-1960s–early 1970s'. daisyUI cites a Cooper Hewitt post and the Huntington; I did not open them. Related trend 'cyberdelia' is separate. Spanish name is a draft."
  },
  {
    "slug": "punk-zine",
    "name": {"en": "Punk zine", "es": "fanzine punk"},
    "aliases": {"en": ["zine", "DIY punk", "photocopy aesthetic", "ransom-note typography"], "es": ["zine", "estética DIY"]},
    "kinds": ["visual-style"],
    "origin": {"era": "mid-1970s punk scenes (New York, London)", "year_start": null},
    "summary_en": "In web UI: photocopy grain, ransom-note mixed type, torn paper, marker scrawls and stamps assembled into confrontational, off-grid flyer-like pages.",
    "sources": [
      {"title": "Punk / Zine UI Design Style – daisyUI trends", "url": "https://trends.daisyui.com/trend/punk-zine/", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://trends.daisyui.com/trend/punk-zine/",
      "https://chrislemke.github.io/website_designs/examples/DIY_Punk.html"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "daisyUI: 'Punk zines arose as cheap, fast, participant-made media alongside punk music in the mid-1970s'. It cites V&A 'The art of punk and the punk aesthetic' (https://www.vam.ac.uk/articles/the-art-of-punk-and-the-punk-aesthetic) and British Library 'Punk 1976-78'; I did NOT open these. Open the V&A article to firm up the origin. pandemicpunk.com loaded (Squarespace) but its visual style could not be confirmed from HTML, so it is not listed. Overlaps the anti-design area of another researcher. Spanish name is a draft."
  },
  {
    "slug": "duotone",
    "name": {"en": "Duotone", "es": "duotono"},
    "aliases": {"en": ["two-tone image", "Spotify duotone", "screen-print look"], "es": ["bitono"]},
    "kinds": ["technique", "effect"],
    "origin": {"era": "[unverified] print technique; web trend c. 2015–2017", "year_start": null},
    "summary_en": "In web UI: photos remapped to two contrasting colours (shadow and highlight) with CSS blend modes or SVG feColorMatrix, often as a hover or hero treatment.",
    "sources": [
      {"title": "Duotone using CSS blend modes – José M. Pérez (2017-10-26)", "url": "https://jmperezperez.com/blog/duotone-using-css-blend-modes", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://jmperezperez.com/blog/duotone-using-css-blend-modes",
      "https://chrislemke.github.io/website_designs/examples/Duotone.html"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "The post embeds a CodePen titled 'Duotone effect (Spotify Duotone) - Using CSS Blend Modes' and links an earlier SVG feColorMatrix post. I opened no print-history source for duotone, so origin is null. The 'c. 2015–2017' web-trend date is inference from the post date and is unverified. Screen-print has no separate entry (see Excluded); its web look is covered here and in risograph. Spanish names are drafts."
  },
  {
    "slug": "linocut",
    "name": {"en": "Linocut / woodcut print", "es": "linograbado / xilografía"},
    "aliases": {"en": ["woodcut", "relief print", "block print"], "es": ["linóleo", "grabado en madera"]},
    "kinds": ["technique", "effect"],
    "origin": {"era": "[unverified]", "year_start": null},
    "summary_en": "In web UI: high-contrast two-colour ink-on-paper imagery with carved, chunky line edges, produced by threshold or linocut post-processing filters.",
    "sources": [
      {"title": "Linocut – Art Term | Tate", "url": "https://www.tate.org.uk/art/art-terms/l/linocut", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Woodcut – Art Term | Tate", "url": "https://www.tate.org.uk/art/art-terms/w/woodcut", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Linocut – p5.FIP (prontopablo/p5.FIP, MIT)", "url": "https://prontopablo.github.io/p5.FIP/linocut.html", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://prontopablo.github.io/p5.FIP/linocut.html"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "Tate: woodcut is 'A method of relief printing from a block of wood cut along the grain'; linocut is 'similar to a woodcut but that uses linoleum'. p5.FIP is an MIT-licensed p5.js filter library with a linocut filter demo page; it is an image filter, not a full web-design style. A TresJS/pmndrs postprocessing 'linocut' effect appeared only as a Netlify deploy preview in search and was not opened. No site-level web design example was found. Spanish names are drafts."
  },
  {
    "slug": "watercolor",
    "name": {"en": "Watercolor / painterly", "es": "acuarela"},
    "aliases": {"en": ["watercolour", "aquarelle", "painterly shader", "Kuwahara filter look"], "es": ["pictórico"]},
    "kinds": ["technique", "effect"],
    "origin": {"era": "[unverified]", "year_start": null},
    "summary_en": "In web UI: soft-edged, pooled, transparent washes of colour applied to images or 3D scenes, usually via painterly post-processing shaders.",
    "sources": [
      {"title": "Watercolour – Art Term | Tate", "url": "https://www.tate.org.uk/art/art-terms/w/watercolour", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "On Crafting Painterly Shaders – Maxime Heckel (2024-10-29)", "url": "https://blog.maximeheckel.com/posts/on-crafting-painterly-shaders/", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://blog.maximeheckel.com/posts/on-crafting-painterly-shaders/"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Heckel's article covers shaders that 'reproduce the look and feel of aquarelle, watercolor, or gouache' for WebGL via the Kuwahara filter. It is an effect, not a site layout style. A Codrops roundup reportedly lists 'Watercolor Effect' by Goto Hiroki, but I did not open it. I opened no source for a historical start date. Impressionism was excluded, and painterly web effects belong here rather than under it."
  },
  {
    "slug": "dada",
    "name": {"en": "Dada", "es": "dadaísmo"},
    "aliases": {"en": ["Dadaism"], "es": ["Dadá"]},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "1916 Zurich (First World War)", "year_start": 1916},
    "summary_en": "In web UI: chaotic, anti-grid typographic collage with mismatched fonts, random rotations and photomontage fragments that deliberately break conventions.",
    "sources": [
      {"title": "Dada – Art Term | Tate", "url": "https://www.tate.org.uk/art/art-terms/d/dada", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Dadá ruso 1914-1924 – Museo Reina Sofía", "url": "https://www.museoreinasofia.es/exposicion/dada-ruso/", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Max Ernst – Museo Nacional Thyssen-Bornemisza (es)", "url": "https://www.museothyssen.org/coleccion/artistas/ernst-max", "type": "museum", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://chrislemke.github.io/website_designs/examples/Dadaism.html"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "Tate: Hugo Ball launched the Cabaret Voltaire in Zurich in 1916. Reina Sofía uses 'Dadá'; Thyssen uses 'dadaísta'/'dadaísmo' forms. The only web example is the MIT demo; Dada-like web work is usually filed under anti-design, which another researcher covers. Consider merging into anti-design as its art-historical ancestor."
  },
  {
    "slug": "surrealism",
    "name": {"en": "Surrealism", "es": "surrealismo"},
    "aliases": {"en": ["surreal web design", "dreamlike UI"], "es": []},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "1924 Paris", "year_start": 1924},
    "summary_en": "In web UI: dreamlike, impossible juxtapositions such as floating objects, melting or scale-shifted forms and uncanny 3D scenes, mainly in experimental and portfolio sites.",
    "sources": [
      {"title": "Surrealism – Art Term | Tate", "url": "https://www.tate.org.uk/art/art-terms/s/surrealism", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Max Ernst – Museo Nacional Thyssen-Bornemisza (es)", "url": "https://www.museothyssen.org/coleccion/artistas/ernst-max", "type": "museum", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://chrislemke.github.io/website_designs/examples/Surrealism.html"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "Tate: André Breton's Surrealist Manifesto, 1924. Awwwards 'MoMA Magritte, 1926-1938' appeared in search, but it is about a surrealist as a subject and was not opened, so it was not counted. 'Dreamcore' and 'weirdcore' are internet aesthetics that overlap; another area may cover them."
  },
  {
    "slug": "ukiyo-e",
    "name": {"en": "Ukiyo-e", "es": "ukiyo-e"},
    "aliases": {"en": ["Japanese woodblock print style"], "es": ["estampa japonesa"]},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "Tokugawa (Edo) period Japan, 1603–1867", "year_start": null},
    "summary_en": "In web UI: flat areas of colour with bold contour lines, stylised waves and clouds, washi-paper textures and vertical-label layouts borrowed from Edo woodblock prints.",
    "sources": [
      {"title": "Ukiyo-e – Britannica", "url": "https://www.britannica.com/art/ukiyo-e", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://chrislemke.github.io/website_designs/examples/Ukiyo-e.html"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "Britannica: 'one of the most important genres of art of the Tokugawa period (1603–1867)'. It does not give a start year for ukiyo-e itself, so year_start is null; 1603 is the period start, not the genre start. The only web example is the MIT demo; Awwwards search gave nothing verifiable. Tate has no ukiyo-e art-term page (404). Spanish name is a draft (the term is normally kept untranslated)."
  },
  {
    "slug": "japanese-minimalism",
    "name": {"en": "Japanese minimalism", "es": "minimalismo japonés"},
    "aliases": {"en": ["ma (negative space)", "zen UI", "ink wash / sumi-e (related)"], "es": ["sumi-e (relacionado)"]},
    "kinds": ["visual-style"],
    "origin": {"era": "long cultural precedents; global design label from the late 20th century", "year_start": null},
    "summary_en": "In web UI: generous meaningful whitespace, fine rules, a neutral natural palette, asymmetric balance and restrained typography.",
    "sources": [
      {"title": "Japanese Minimalism UI Design Style – daisyUI trends", "url": "https://trends.daisyui.com/trend/japanese-minimalism/", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://trends.daisyui.com/trend/japanese-minimalism/",
      "https://chrislemke.github.io/website_designs/examples/Ink_Wash.html"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "daisyUI itself says 'Japanese Minimalism is an external umbrella, not one historical Japanese movement'. Sumi-e has no separate entry: Britannica /art/sumi-e returned 404 and no authoritative source was opened, and the only web example is the 'Ink Wash' MIT demo. This overlaps the seeded minimalism-swiss, so check against it before adding."
  }
]
```

### Inferences
- "Technique" entries (halftone, risograph, duotone, watercolor, linocut) have the strongest web evidence: they map to concrete, reusable CSS or shader recipes that Codrops-style tutorials document.
- "Movement" entries (Dada, Surrealism, Ukiyo-e, Pointillism) appear on the web mostly as themed demos or as subject matter (museum microsites), not as nameable production UI styles.

## Naming disputes

### Takeaway
Pointillism vs Divisionism vs Neo-Impressionism is the main dispute. Pop Art spelling and the Memphis founding date are minor ones.

### Cited Findings
- Tate: neo-impressionism "is characterised by the use of the divisionist technique (often popularly but incorrectly called pointillism, a term Paul Signac repudiated)" — [Tate](https://www.tate.org.uk/art/art-terms/n/neo-impressionism)
- Britannica: "The terms divisionism and pointillism originated in descriptions of Seurat's painting technique". Seurat led the movement and Signac was its spokesman; the group founded the Société des Artistes Indépendants in 1884 — [Britannica Neo-Impressionism](https://www.britannica.com/art/Neo-Impressionism)
- Britannica's pointillism page lists related "divisionism and chromo-luminarism" with dates "c. 1885 – c. 1910" — [Britannica Pointillism](https://www.britannica.com/art/pointillism)
- Thyssen (es): the Seurat method "no tardará en ser bautizado como 'Neoimpresionismo'" — [Museo Thyssen, Signac](https://www.museothyssen.org/coleccion/artistas/signac-paul)
- Pop art: Tate writes "pop art" in lower case; Thyssen (es) uses both "arte pop" and "pop art" — [Tate](https://www.tate.org.uk/art/art-terms/p/pop-art), [Thyssen Lichtenstein](https://www.museothyssen.org/coleccion/artistas/lichtenstein-roy), [Thyssen Rosenquist](https://www.museothyssen.org/coleccion/artistas/rosenquist-james)
- Memphis: Vitra says the group "emerged in the winter of 1980/81" and first showed in September 1981. daisyUI says "Founded in 1981", with the first exhibition on September 19, 1981 — [Vitra](https://www.design-museum.de/en/exhibitions/detailpages/memphis-40-years-of-kitsch-and-elegance.html), [daisyUI](https://trends.daisyui.com/trend/memphis-design/)
- Dada: Reina Sofía writes "Dadá"; Thyssen writes "dadaísta"/"dadaístas" — [Reina Sofía](https://www.museoreinasofia.es/exposicion/dada-ruso/), [Thyssen Ernst](https://www.museothyssen.org/coleccion/artistas/ernst-max)

### Inferences
- **Pick:** use slug `pointillism` with English name "Pointillism", because it names the dot technique that web effects imitate and is the term web designers search for. Keep "Neo-Impressionism" (the movement) and "Divisionism" (the colour-separation theory) as aliases, and note Tate's view that "pointillism" is a popular but technically incorrect label.
- Halftone vs Ben-Day: halftone dots vary in size to render tone. Ben-Day dots are a related method of uniform dot fills used in comics (daisyUI says "related line-and-dot methods"). Web usage blurs the two, so one entry with an alias is enough.

### Gaps
- No Spanish-language museum page I opened uses "puntillismo"; it stays a draft.

## Excluded

### Takeaway
I excluded four candidates and merged two into other entries.

### Cited Findings
- **Impressionism** — excluded. Tate confirms the 1874 first group exhibition in Paris ([Tate](https://www.tate.org.uk/art/art-terms/i/impressionism); Spanish "impresionismo" confirmed at [Thyssen Monet](https://www.museothyssen.org/coleccion/artistas/monet-claude)). I found no web example explicitly applying "Impressionism" as a UI style. Painterly web shaders are covered by `watercolor`.
- **Screen-print / serigraphy** — excluded as a separate entry. Tate /s/screenprinting returned 404 and no web example named it. Its web look is covered by `duotone` and `risograph`.
- **Sumi-e** — excluded as a separate entry. No authoritative source was opened (Britannica 404) and the only example is an MIT demo. It is an alias under `japanese-minimalism`.
- **Lichtenstein-style comic** — merged into `halftone` and `pop-art`. daisyUI files it as "Halftone Comic Book".
- **Woodcut** — merged with linocut into `linocut`.
- **Cut-paper** — merged as an alias of `collage`. Tate's definition covers pasted paper cut-outs.

## Not verified
- CodePen pens michellebarker/pen/eYrKrKJ, YzLvvbm, yLjExeW, wvjpbMe and thebabydino/pen/gOpMeWv, LYGGwrm: linked from css-irl, but CodePen blocked automated fetches.
- Codrops live demo http://tympanus.net/Tutorials/RisographGrainShader/ (HTTP 403 to curl).
- Live URL of the SEATED website (not shown on the Awwwards page).
- pandemicpunk.com visual style (page loads; style not confirmed).
- V&A "The art of punk and the punk aesthetic" and British Library "Punk 1976-78" (cited by daisyUI, not opened).
- Cooper Hewitt "psychedelic promotion" post and Smithsonian Libraries "scrapbooks" (cited by daisyUI, not opened).
- Met Heilbrunn Seurat essay (HTTP 429), V&A Memphis article (404), Britannica Memphis page (404).
- Benjamin Day 1879 date (secondary source only), collage 1912 date (daisyUI only), Memphis founding-meeting day (6 vs 11 December 1980 in search snippets).
- Origin dates for risograph, duotone, watercolor and linocut (no source opened).
- Spanish drafts not confirmed on a Spanish-language museum page: puntillismo, semitono, risografía, diseño Memphis, arte psicodélico, fanzine punk, duotono, linograbado/xilografía, acuarela, ukiyo-e, minimalismo japonés, álbum de recortes. Confirmed on Spanish museum pages: neoimpresionismo, arte pop / pop art, puntos benday, surrealismo, dadaísta/Dadá, collage, impresionismo.
- TresJS/pmndrs postprocessing linocut effect (seen only as a deploy-preview URL in search).
- Codrops roundup items "Watercolor Effect" (Goto Hiroki) and "Watercolor, Charcoal, and Sketch" (Maxime Heckel), seen only in search summaries.
