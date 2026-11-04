# Emerging 2025-2026 web styles and Spanish-language style names

All sources accessed 2026-11-04. "Opened" means fetched with WebFetch or curl during this session. Anything seen only in a search-result snippet is marked [snippet only] and must not be used as a source until opened.

## Key question A: which nameable styles emerged or became prominent in 2025-2026 (canonical name, coiner, year_start, summary, sources, live examples)?

### Takeaway
Only two 2025-2026 styles pass the bar (an official or credible source that names them, plus live pages that show them): Apple's **Liquid Glass** (WWDC, June 9, 2025) and Google's **Material 3 Expressive** (May 13, 2025). Both come from platform vendors, and for both the live examples are the vendor's own pages; I could not verify independent third-party websites using them. Several AI-era patterns (generative UI, AI sparkle iconography) are real but predate 2025, and the 2026 "anti-AI / human-made" trend has credible naming sources but no verified web examples. They are under Excluded.

### Cited Findings
- Apple announced Liquid Glass on June 9, 2025 in "Apple introduces a delightful and elegant new software design". It describes it as a material that "is translucent and behaves like glass in the real world" and says it spans iOS 26, iPadOS 26, macOS Tahoe 26, watchOS 26 and tvOS 26. — [Apple Newsroom](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/)
- Apple's Spanish newsroom keeps the English name: "Está creado con un nuevo material de software llamado Liquid Glass." (title: "Apple presenta un fabuloso y elegante nuevo diseño de software"). — [Apple Newsroom ES](https://www.apple.com/es/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/)
- apple.com/os/ios/ is live (HTTP 200) and contains "Liquid Glass" (2 occurrences in the HTML). — [Apple iOS page](https://www.apple.com/os/ios/)
- developer.apple.com's HIG "Materials" page is live (HTTP 200, title "Materials | Apple Developer Documentation"), but the content is JS-rendered, so I could not confirm the Liquid Glass text. developer.apple.com/documentation/TechnologyOverviews/liquid-glass returned only a title. — [Apple HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- Google's launch post, "Android and Wear OS are getting a big refresh" (May 13, 2025, Mindy Brooks, VP Product Management and UX, Android Platform), presents Material 3 Expressive as a major Android/Wear OS design update with more personalization, smoother motion and quick-glance information. — [blog.google](https://blog.google/products/android/material-3-expressive-android-wearos-launch/)
- The Material site's post "M3 Expressive: Engaging UX Design" is live, with 9 mentions of "Expressive". — [m3.material.io blog](https://m3.material.io/blog/building-with-m3-expressive)
- Android Developers has a page titled "Material 3 Expressive design language | Wear". — [developer.android.com](https://developer.android.com/design/ui/wear/guides/get-started/design-language)
- Google Design's "Inside M3 Expressive" (Design Notes, Liam Spradlin) calls it "the latest evolution of Google's design system". The page has no date. — [design.google](https://design.google/library/design-notes-material-3-expressive-liam-spradlin)
- Secondary: TechCrunch reported that Google accidentally published details early (May 5, 2025). [snippet only, not opened] — [TechCrunch](https://techcrunch.com/2025/05/05/google-accidentally-reveals-details-about-its-new-android-design-language-material-3-expressive/)

### Part A entries

```json
[
  {
    "slug": "liquid-glass",
    "name": {"en": "Liquid Glass", "es": "Liquid Glass"},
    "aliases": {"en": [], "es": ["cristal líquido"]},
    "kinds": ["visual-style", "effect"],
    "origin": {"era": "2020s", "year_start": 2025},
    "summary_en": "Apple's 2025 cross-platform software material: translucent interface layers that refract and reflect content behind them like real glass, announced at WWDC on June 9, 2025.",
    "sources": [
      {"title": "Apple introduces a delightful and elegant new software design", "url": "https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Apple presenta un fabuloso y elegante nuevo diseño de software", "url": "https://www.apple.com/es/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "¿Qué es el Liquid Glass? La nueva interfaz de Apple para iOS 26", "url": "https://www.pauta.cl/tendencias/2025/06/11/que-es-el-liquid-glass-la-nueva-interfaz-de-apple-para-ios-26.html", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://www.apple.com/os/ios/"],
    "confidence": "high",
    "in_seed": true,
    "notes": "Coiner: Apple (official name). The only verified live example is Apple's own page; I verified no third-party website using the look. HIG Materials page (https://developer.apple.com/design/human-interface-guidelines/materials) is live but JS-rendered, so its content is unconfirmed. Apple ES keeps the English name; 'Cristal líquido' appears once on pauta.cl next to 11 uses of 'Liquid Glass'. A 'vidrio líquido' usage was not verified."
  },
  {
    "slug": "material-3-expressive",
    "name": {"en": "Material 3 Expressive", "es": "Material 3 Expressive"},
    "aliases": {"en": ["M3 Expressive"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "2020s", "year_start": 2025},
    "summary_en": "Google's 2025 update to Material Design 3 for Android 16 and Wear OS, pushing bolder color, shape, size, motion and containment to make interfaces more emotional and easier to scan.",
    "sources": [
      {"title": "Android and Wear OS are getting a big refresh", "url": "https://blog.google/products/android/material-3-expressive-android-wearos-launch/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "M3 Expressive: Engaging UX Design", "url": "https://m3.material.io/blog/building-with-m3-expressive", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Material 3 Expressive design language | Wear | Android Developers", "url": "https://developer.android.com/design/ui/wear/guides/get-started/design-language", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Inside M3 Expressive (Design Notes)", "url": "https://design.google/library/design-notes-material-3-expressive-liam-spradlin", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://m3.material.io/", "https://developer.android.com/design/ui/wear/guides/get-started/design-language"],
    "confidence": "high",
    "in_seed": false,
    "notes": "Coiner: Google (official name). Launch post dated May 13, 2025. The 'color, shape, size, motion and containment' list comes from secondary coverage of Google's leaked/official posts [snippet only]; blog.google itself, as fetched, gives personalization, smoother motion and quick-glance info. Both examples are Google's own sites; I verified no third-party website using it. I found no verified Spanish name ('Material 3 expresivo' appears only in an es.dataconomy.com URL slug, not opened). Its kind is closer to a design system than a free-floating web style, so treat inclusion as an editorial call."
  }
]
```

### Inferences
- The two confirmed 2025 entries are vendor design languages. The independent web-design trends of 2025-2026 are mostly named by agencies and trend blogs (Creative Bloq, Screaming Frog) without concrete site examples, so they fail the "2+ live sites" bar right now.
- Liquid Glass is the 2025 successor narrative to glassmorphism (seeded). The census may want a `related` link between `liquid-glass` and `glassmorphism`.

### Gaps
- No independent (non-Apple, non-Google) websites verified for either entry.
- The Webflow 2026 trend post (https://webflow.com/blog/web-design-trends) failed to load (header overflow), so its trend list is unverified.
- Figma's State of the Designer 2026 / AI report are about workflows, not visual styles [snippet only].

## Key question B: how do Spanish-speaking designers name web styles (most-used term, alternatives, evidence)?

### Takeaway
Spanish practice splits in two. Older art and design movements have stable Spanish names (Bauhaus, constructivismo, neoplasticismo / De Stijl, puntillismo, art déco, estilo tipográfico internacional / estilo suizo, grupo Memphis). Recent UI styles are either hispanized with *-morfismo* (neumorfismo, glassmorfismo, claymorfismo, esqueuomorfismo) or left in English (glassmorphism, neo-brutalism, bento grid, mesh gradient, parallax, scrollytelling, Liquid Glass). Spellings compete, especially for skeuomorphism.

### Cited Findings
- Fundéu (FundéuRAE): "art déco" and "art nouveau" are written without a hyphen, in italics and in lower case; the media hesitate between forms. — [FundéuRAE](https://www.fundeu.es/recomendacion/art-deco/)
- Doxa Comunicación nº 28 (2019), Fernando Suárez-Carballo, "El lenguaje visual del diseño web brutalista", DOI 10.31921/doxacom.n28a06. It uses both "diseño web brutalista" and "brutalismo web". — [Doxa Comunicación](https://revistascientificas.uspceu.com/doxacomunicacion/article/view/548)
- KeepCoding uses "skeumorfismo" (63 occurrences) on its skeuomorphism page. — [KeepCoding](https://keepcoding.io/blog/que-es-skeumorfismo/)
- KeepCoding's neumorphism page uses "neumorfismo", "skeumorfismo", "flat design o diseño plano", "claymorfismo", plus typos "neoformismo" / "neumorfico". — [KeepCoding](https://keepcoding.io/blog/que-es-neumorfismo/)
- KeepCoding's glassmorphism page keeps the English "glassmorphism" (70 occurrences). — [KeepCoding](https://keepcoding.io/blog/que-es-el-glassmorphism/)
- Cyberclick mixes "glassmorphism" / "glassmorphic" with the Spanish "glassmorfismo" in body text and headings. — [Cyberclick](https://www.cyberclick.es/que-es/que-es-el-glassmorphism-y-como-afecta-a-la-experiencia-de-usuario)
- Platzi uses English "glassmorphism" and hyphenated "neo-brutalism"; no "neobrutalismo" or "glasmorfismo" on the page. — [Platzi](https://platzi.com/cursos/lovable-builder/glassmorphism-vs-neo-brutalism-en-lovabl/)
- The Linearity ES glossary uses both "esqueuomorfismo" (2) and "skeumorfismo" (1). — [Linearity](https://www.linearity.io/es/academy/glosario/e)
- Spanish Wikipedia's article is titled "Esqueumorfismo" (10 occurrences, plus 3 of "esqueuomorfismo"); the "Neumorfismo" article also uses English "Neumorphism"; the "Diseño plano" article mixes in "Flat Design". (Wikipedia is supporting evidence only.) — [es.wikipedia Esqueumorfismo](https://es.wikipedia.org/wiki/Esqueumorfismo); [Neumorfismo](https://es.wikipedia.org/wiki/Neumorfismo); [Diseño plano](https://es.wikipedia.org/wiki/Dise%C3%B1o_plano)
- LibreTexts Español chapter "1.6: Estilo Tipográfico Internacional" also uses "estilo suizo". — [LibreTexts ES](https://espanol.libretexts.org/Bookshelves/Vocacional/Artes_Tecnologia_Audio/Visual_y_Comunicaciones/Libro%3A_Fundamentos_de_Diseno_Grafico_y_Produccion_Impresa/01%3A_Historia_del_dise%C3%B1o/1.06%3A_Estilo_Tipogr%C3%A1fico_Internacional)
- Envato Tuts+ ES: "Cómo hacer un efecto de textura de risografía", which uses "risografía" and "efecto de risografía". — [Envato Tuts+ ES](https://design.tutsplus.com/es/tutorials/how-to-make-a-risograph-texture-effect--cms-38557)
- Thepower Education ("Efecto Parallax", 2026) uses "parallax" 204 times and "paralaje" twice; IONOS ES uses "parallax" 63 times and "paralaje" 12 times. — [Thepower](https://thepower.education/blog/tech/efecto-parallax); [IONOS ES](https://www.ionos.com/es-us/digitalguide/paginas-web/diseno-web/efecto-parallax-que-es-y-como-puede-conseguirse/)
- Cyberclick keeps "scrollytelling" untranslated (25 occurrences). — [Cyberclick](https://www.cyberclick.es/numerical-blog/scrollytelling-que-es-y-como-ayuda-a-visualizar-el-contenido)
- Banani ES uses "Bento Grid" in the title and "cuadrícula bento" in the text. — [Banani ES](https://www.banani.co/es/definitions/bento-grid)
- Morphic ES keeps "mesh gradient" untranslated (49+ occurrences); no "degradado de malla". — [Morphic ES](https://morphic.com/es/resources/images/mesh-gradient-images)
- Neo2 uses "Grupo Memphis" / "grupo Memphis", "estilo Memphis" and "Memphis Milano". — [Neo2](https://www.neo2.com/grupo-memphis-diseno-historia/)
- Cultura Genial uses "neoplasticismo", "De Stijl", "constructivismo", "Bauhaus", "minimalismo", "arte pop" / "pop art". — [Cultura Genial](https://www.culturagenial.com/es/movimientos-artisticos-del-siglo-xx/)
- Spanish Wikipedia has the titles "Puntillismo" (also "divisionismo", "Neoimpresionismo"), "Art déco", "Vaporwave", "Frutiger Aero" and "Ukiyo-e". "Brutalismo web", "Estética Y2K" and "Estilo tipográfico internacional" return 404. — [Puntillismo](https://es.wikipedia.org/wiki/Puntillismo); [Art déco](https://es.wikipedia.org/wiki/Art_d%C3%A9co); [Vaporwave](https://es.wikipedia.org/wiki/Vaporwave); [Frutiger Aero](https://es.wikipedia.org/wiki/Frutiger_Aero); [Ukiyo-e](https://es.wikipedia.org/wiki/Ukiyo-e)
- Pauta.cl (Chile) uses "Liquid Glass" 11 times and "Cristal líquido" once; Applesfera uses only "Liquid Glass". — [Pauta](https://www.pauta.cl/tendencias/2025/06/11/que-es-el-liquid-glass-la-nueva-interfaz-de-apple-para-ios-26.html); [Applesfera](https://www.applesfera.com/apple-1/nuevo-ios-26-no-simple-rediseno-proyecto-que-lleva-tiempo-cocinandose-laboratorio-secreto)

### Spanish names table

| English style | Spanish term(s) (most used first) | Evidence URL(s) | Notes |
|---|---|---|---|
| neumorphism | neumorfismo; neumorphism (untranslated) | https://keepcoding.io/blog/que-es-neumorfismo/ ; https://es.wikipedia.org/wiki/Neumorfismo | "neoformismo"/"neumorfico" on KeepCoding are typos. "neomorfismo" appears only in a search summary [snippet only]. |
| glassmorphism | glassmorphism (untranslated); glassmorfismo | https://keepcoding.io/blog/que-es-el-glassmorphism/ ; https://www.cyberclick.es/que-es/que-es-el-glassmorphism-y-como-afecta-a-la-experiencia-de-usuario ; https://platzi.com/cursos/lovable-builder/glassmorphism-vs-neo-brutalism-en-lovabl/ | I found no "glasmorfismo" (single s) in any opened page. |
| claymorphism | claymorfismo | https://keepcoding.io/blog/que-es-neumorfismo/ | One passing mention only. Low evidence. |
| skeuomorphism | esqueumorfismo; esqueuomorfismo; skeumorfismo | https://es.wikipedia.org/wiki/Esqueumorfismo ; https://www.linearity.io/es/academy/glosario/e ; https://keepcoding.io/blog/que-es-skeumorfismo/ | Three competing spellings; no Fundéu/RAE ruling found. "diseño realista" (BBC Mundo via La Prensa) [snippet only, page 403]. |
| flat design | diseño plano; flat design | https://es.wikipedia.org/wiki/Dise%C3%B1o_plano ; https://keepcoding.io/blog/que-es-neumorfismo/ | Both are common, often paired as "flat design o diseño plano". |
| web brutalism | brutalismo web; diseño web brutalista | https://revistascientificas.uspceu.com/doxacomunicacion/article/view/548 | Peer-reviewed Spanish source (2019). |
| neubrutalism | neo-brutalism (untranslated) | https://platzi.com/cursos/lovable-builder/glassmorphism-vs-neo-brutalism-en-lovabl/ | I found no "neobrutalismo" on any opened Spanish page. Not verified. |
| International Typographic Style / Swiss style | estilo tipográfico internacional; estilo suizo | LibreTexts ES URL above | Capitalized as a title on LibreTexts. |
| bento grid | bento grid; cuadrícula bento | https://www.banani.co/es/definitions/bento-grid | |
| risograph | risografía; efecto de risografía | https://design.tutsplus.com/es/tutorials/how-to-make-a-risograph-texture-effect--cms-38557 | |
| parallax | parallax (dominant); paralaje | https://thepower.education/blog/tech/efecto-parallax ; IONOS ES URL above | "efecto parallax" is the usual phrase. |
| scrollytelling | scrollytelling (untranslated) | https://www.cyberclick.es/numerical-blog/scrollytelling-que-es-y-como-ayuda-a-visualizar-el-contenido | No Spanish calque found. |
| mesh gradient | mesh gradient (untranslated) | https://morphic.com/es/resources/images/mesh-gradient-images | "degradado de malla" not found on opened pages. |
| Memphis design | grupo Memphis; estilo Memphis; Memphis Milano | https://www.neo2.com/grupo-memphis-diseno-historia/ | "diseño Memphis" not verified. |
| De Stijl / Neoplasticism | neoplasticismo; De Stijl | https://www.culturagenial.com/es/movimientos-artisticos-del-siglo-xx/ | |
| Constructivism | constructivismo | Cultura Genial URL above | |
| Bauhaus | Bauhaus | Cultura Genial URL above; LibreTexts ES | Unchanged. |
| Minimalism | minimalismo | Cultura Genial URL above | RAE DLE page blocked (403). |
| Pop art | arte pop; pop art | Cultura Genial URL above | |
| Art Deco | art déco (italics, lower case, no hyphen) | https://www.fundeu.es/recomendacion/art-deco/ | Official FundéuRAE guidance. |
| Pointillism | puntillismo (also divisionismo, neoimpresionismo) | https://es.wikipedia.org/wiki/Puntillismo | Wikipedia only. |
| Ukiyo-e | ukiyo-e | https://es.wikipedia.org/wiki/Ukiyo-e | Wikipedia only. |
| Vaporwave | vaporwave | https://es.wikipedia.org/wiki/Vaporwave | Wikipedia only. |
| Frutiger Aero | Frutiger Aero | https://es.wikipedia.org/wiki/Frutiger_Aero | Wikipedia only. |
| Liquid Glass | Liquid Glass; cristal líquido (rare) | Apple ES newsroom; pauta.cl | Apple does not translate it. |

### Naming disputes
- **Skeuomorphism in Spanish:** "esqueumorfismo" (es.wikipedia title), "esqueuomorfismo" (Linearity, also inside es.wikipedia) and "skeumorfismo" (KeepCoding). No FundéuRAE ruling found (fundeu.es/consulta/esqueumorfismo/ returns 404). — URLs in table.
- **Glassmorphism:** untranslated "glassmorphism" dominates on KeepCoding and Platzi, while Cyberclick uses "glassmorfismo" in the same article. "glasmorfismo" did not appear in any opened source.
- **Neubrutalism vs neo-brutalism:** Spanish sources (Platzi) use the English "neo-brutalism". The English-language split (neubrutalism / neo-brutalism / neobrutalism) carries over, and I found no verified Spanish "neobrutalismo".
- **Parallax vs paralaje:** "paralaje" is the correct Spanish word, but web-design sources overwhelmingly use "parallax" (204:2 on Thepower, 63:12 on IONOS).
- **Brutalismo web vs diseño web brutalista:** both appear in the same peer-reviewed paper (Doxa Comunicación 2019).

### Inferences
- For StyleDex `name.es`, a sensible rule: use the Spanish form where an authority or majority exists (art déco, puntillismo, neoplasticismo, estilo tipográfico internacional, brutalismo web, neumorfismo, diseño plano, risografía), and keep the English term as `name.es` where Spanish practice does (glassmorphism, bento grid, mesh gradient, scrollytelling, parallax, Liquid Glass), listing the hispanized form as an alias. This is a recommendation for Sergio, not a sourced fact.

### Gaps
- I found no Domestika or Crehana pages for these terms. MDN es was not checked.
- RAE DLE pages (dle.rae.es) were blocked by a bot check (403), so no RAE confirmation for puntillismo, paralaje or minimalismo.
- Not opened or not found: "claymorfismo" beyond one mention, "neobrutalismo", "degradado de malla", "vidrio líquido", "trama de semitonos"/"semitono" (the Adobe ES halftone page returned 403), "estética Y2K", "aurora" as a Spanish UI style name, "maquetación de revista".

### Excluded
- **Generative UI**: named by NN/g ("Generative UI and Outcome-Oriented Design", Kate Moran and Sarah Gibbons, March 22, 2024), which treats it as a future concept with no live product examples. It predates 2025 and has no examples. — [NN/g](https://www.nngroup.com/articles/generative-ui/)
- **AI sparkle iconography**: NN/g's "The Proliferation and Problem of the Sparkles Icon" (Kate Kaplan, September 20, 2024) names Miro, Dovetail and Figma as users. Real, but it emerged before 2025, so it fails the 2025-2026 window. It is a good candidate for a non-dated "AI-era" entry if Sergio widens the window. — [NN/g](https://nngroup.com/articles/ai-sparkles-icon-problem/)
- **Anti-AI Crafting / "Designed by a Human"**: named by Graham Sykes (Landor) in Creative Bloq (Tom May, December 23, 2025) as the trend that will "define 2026", and by Screaming Frog ("Designed by a Human", February 26, 2026). Neither cites a real website, and I verified no 2+ web examples. A strong candidate if examples are found. — [Creative Bloq](https://www.creativebloq.com/design/graphic-design/texture-warmth-and-tactile-rebellion-the-big-graphic-design-trends-for-2026); [Screaming Frog](https://www.screamingfrog.co.uk/blog/design-trends-shaping-2026/)
- **Prompt-box hero**: the only naming source is a component vendor (Tailgrids "AI Hero" blocks: "prompt field, integrated multi-LLM model dropdown"). v0.app shows a prompt input (placeholder "Ask v0 to build…"); bolt.new is a JS app and I could not confirm its input in the HTML. That is one verified example and no credible naming source. — [Tailgrids](https://tailgrids.com/blocks/ai-hero); [v0.app](https://v0.app/)
- **Spatial computing / visionOS UI**: visionOS predates 2025, so it is outside the window. Not researched further.
- **Not researched, for lack of tool budget (neither confirmed nor rejected):** chat-first UI, agentic dashboards, AI gradient/purple glow, bento 2.0, tactile/squishy 3D, brutalist-lite, retro-futurism revival, dopamine/maximalism, neo-skeuomorphism, dark academia, editorial brutalism, glow/aura, Swiss revival, big type, organic/biomorphic, cozy/soft UI. Screaming Frog's 2026 headings ("Punk Isn't Dead, It's Digital", "Cut, Paste, Distort", "Dream Logic", "Type Takes the Stage", "The Future We Were Promised") roughly overlap with brutalist, collage, surreal, big type and retro-futurism, but the article gives no site examples.

### Not verified
- TechCrunch (May 5, 2025) report on Google's accidental early Material 3 Expressive post [snippet only].
- "Material 3 expresivo" as a Spanish name (only in an es.dataconomy.com URL slug, not opened).
- "diseño realista" as a Spanish name for skeuomorphism (BBC Mundo via laprensani.com, 403).
- "neomorfismo" as a Spanish variant [snippet only].
- Webflow "8 web design trends to watch in 2026" (fetch failed).
- Whether third-party websites have adopted Liquid Glass or M3 Expressive on the web.
- The content of developer.apple.com HIG Materials (JS-rendered).
