# Modernist art and design movements as applied to web design (StyleDex census, phase A)

Scope: Bauhaus, Swiss Style / International Typographic Style, De Stijl, Constructivism, Suprematism, Art Deco, Art Nouveau, Futurism, Streamline Moderne, Mid-century modern, Op Art, Arts and Crafts, Vienna Secession / Jugendstil.
All sources were opened on 2026-11-04 (WebFetch, curl, or the in-app browser for screenshots). Example sites were opened in the browser pane and checked visually unless marked otherwise.

## Census entries (which movements have real web examples)

### Takeaway
Nine movements get an entry. Bauhaus is high confidence and Art Deco medium. Swiss Style is high confidence but is folded into the seed `minimalism-swiss`. De Stijl, Constructivism, Art Nouveau, Streamline Moderne, Mid-century modern and Op Art are low confidence, because their only web evidence is CSS art recreations or a single themed demo in a style catalog. Four are excluded: Suprematism, Italian Futurism, Arts and Crafts, and Vienna Secession (a sub-group of Art Nouveau).

```json
[
  {
    "slug": "bauhaus",
    "name": {"en": "Bauhaus", "es": "Bauhaus"},
    "aliases": {"en": ["Bauhaus style"], "es": ["estilo Bauhaus"]},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "1919-1933, Germany (Weimar, Dessau, Berlin)", "year_start": 1919},
    "summary_en": "On the web, Bauhaus shows up as layouts on a visible grid, built from primary-colour blocks and basic geometric shapes (circle, square, triangle) with bold sans-serif type, and with function given more weight than ornament.",
    "sources": [
      {"title": "Bauhaus – Art Term (Tate)", "url": "https://www.tate.org.uk/art/art-terms/b/bauhaus", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Bauhaus: from Weimar to the Web (MoMA Inside/Out, 2009)", "url": "https://www.moma.org/explore/inside_out/2009/11/13/bauhaus-from-weimar-to-the-web/", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "The Anniversary Website of the Bauhaus-Universität Weimar wins the TYPO3 Award", "url": "https://bauhaus100.uni-weimar.de/en/news/news-post/titel/the-anniversary-website-of-the-bauhaus-universitaet-weimar-wins-the-typo-award/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Nike x The Bauhaus – Awwwards Honorable Mention", "url": "https://www.awwwards.com/sites/nike-x-the-bauhaus", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Bauhaus UI Design Style (daisyUI UI design trends)", "url": "https://trends.daisyui.com/trend/bauhaus/", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://bauhaus100.uni-weimar.de/",
      "https://nikebauhaus.vercel.app/",
      "https://www.moma.org/interactives/exhibitions/2009/bauhaus/",
      "https://trends.daisyui.com/bauhaus/admin/demo/"
    ],
    "confidence": "high",
    "in_seed": false,
    "notes": "Tate: established by Walter Gropius at Weimar in 1919, moved to Dessau 1925-6, closed in Berlin by the Nazis in 1933. bauhaus100: the TYPO3 Award jury (T3CON, 17 Oct 2019) cited 'clear references to the historical Bauhaus style'; design by Happy Little Accidents, build by TRITUM. MoMA's own 2009 exhibition site, made with Hello Design, used the grid and 'clean, simple lines ... matching the Bauhaus style'. Nike x The Bauhaus (byfugu.com) won an Awwwards Honorable Mention on 15 Jan 2024. All four example URLs were opened and screenshotted. Spanish name: Bauhaus stays untranslated in Spanish, but no Spanish institutional page was opened to confirm this, so the es name is [unverified source]."
  },
  {
    "slug": "minimalism-swiss",
    "name": {"en": "Swiss Style", "es": "Estilo suizo"},
    "aliases": {"en": ["International Typographic Style", "International Style", "Swiss Design"], "es": ["Estilo tipográfico internacional", "gráfica suiza"]},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "1950s-1970s, Switzerland and Germany", "year_start": 1950},
    "summary_en": "On the web, Swiss Style means a strict modular grid, flush-left grotesque sans-serif type, asymmetric layouts, generous white space and an objective hierarchy built from size and weight, with no ornament.",
    "sources": [
      {"title": "The International Style 1950-1970 (Swiss National Library)", "url": "https://www.nb.admin.ch/en/the-international-style-1950-1970", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "International Typographic Style (Encyclopaedia Britannica)", "url": "https://www.britannica.com/art/International-Typographic-Style", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "1.6: Estilo Tipográfico Internacional (LibreTexts Español)", "url": "https://espanol.libretexts.org/Bookshelves/Vocacional/Artes_Tecnologia_Audio/Visual_y_Comunicaciones/Libro%3A_Fundamentos_de_Diseno_Grafico_y_Produccion_Impresa/01%3A_Historia_del_dise%C3%B1o/1.06%3A_Estilo_Tipogr%C3%A1fico_Internacional", "type": "book", "accessed_at": "2026-11-04"},
      {"title": "Swiss in CSS: Animating the International Typographic Style (WebdesignerDepot, 2016)", "url": "https://www.webdesignerdepot.com/2016/01/swiss-in-css-animating-the-international-typographic-style/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Swiss Style UI Design Style (daisyUI UI design trends)", "url": "https://trends.daisyui.com/trend/swiss-style/", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://swissincss.com/",
      "https://codepen.io/jonyablonski/pen/dhLEI",
      "https://trends.daisyui.com/trend/swiss-style/"
    ],
    "confidence": "high",
    "in_seed": true,
    "notes": "This enriches the existing seed and is NOT a new entry (see Naming disputes). Swiss National Library: 'The newly emerging International Style was also referred to as the International Typographic Style or the Swiss Style'. It dates the style 1950-1970, describes it as 'rational composition with zero ornamentation', a typographic grid and sans-serif type, and names Armin Hofmann (Basel School). Britannica: 'designers in Switzerland and Germany codified Modernist graphic design into a cohesive movement called Swiss Design, or the International Typographic Style', and lists 'Swiss Design' as an alias. year_start 1950 follows the Swiss National Library's period label; Britannica gives only 'after World War II'. Swiss in CSS by Jon Yablonski (2016) recreates posters by Müller-Brockmann, Neuburg and others in CSS and JS, and calls itself 'a homage to the International Typographic Style'. I opened it and it renders the style. Its pens are on CodePen. The CodePen page title was confirmed, but the pen render was not visible in the browser pane. Spanish: LibreTexts Español says 'El Estilo Tipográfico Internacional (ITS), también conocido como el Estilo Suizo, surgió en Suiza y Alemania en la década de 1950'. That is a translated open textbook, not a museum, so a stronger Spanish source is still wanted."
  },
  {
    "slug": "de-stijl",
    "name": {"en": "De Stijl", "es": "De Stijl"},
    "aliases": {"en": ["Neo-plasticism", "Mondrian style", "Mondrianism"], "es": ["neoplasticismo"]},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "1917-1931, Netherlands", "year_start": 1917},
    "summary_en": "On the web, De Stijl appears as asymmetric layouts divided only by thick black horizontal and vertical rules into rectangles of red, yellow, blue, white and grey, usually built with CSS Grid.",
    "sources": [
      {"title": "De Stijl – Art Term (Tate)", "url": "https://www.tate.org.uk/art/art-terms/d/de-stijl", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "neoplasticismo (Diccionario de la lengua española, RAE)", "url": "https://dle.rae.es/neoplasticismo", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Time for a Change: Mondrianism in Web Design (Jotform blog, 2017)", "url": "https://www.jotform.com/blog/mondrianism-in-web-design/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "webdev-oz/css-grid-mondrian (GitHub)", "url": "https://github.com/webdev-oz/css-grid-mondrian", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://codepen.io/pcameron/pen/rGBZzm",
      "https://codepen.io/aholachek/pen/poOeXBM",
      "https://github.com/webdev-oz/css-grid-mondrian"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "Tate: founded in 1917 by Mondrian and Van Doesburg, originally as a magazine, published until 1931; 'De Stijl means style in Dutch'. Mondrian's term 'neo-plasticism' became the name of the style. RAE: neoplasticismo, 'fundada por el neerlandés Piet Mondrian hacia 1917'. The web evidence is weak. All of it is CSS recreations of Mondrian paintings (pen titles 'mondrianxcssgrids' and 'Mondrian animated with CSS Keyframes', plus a learning repo), and the Jotform article only covers 2017 Dribbble concept shots ('Mondrianism'). I found no live production site. The CodePen pens did not render in the browser pane (blank iframe), so only their titles and code excerpts are confirmed. It overlaps with Bauhaus in its primary colours and grid."
  },
  {
    "slug": "constructivism",
    "name": {"en": "Constructivism", "es": "Constructivismo"},
    "aliases": {"en": ["Russian Constructivism", "Soviet Constructivism"], "es": ["constructivismo ruso"]},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "c. 1915-1920s, Russia / USSR", "year_start": 1915},
    "summary_en": "On the web, Constructivism means dynamic diagonals, heavy condensed sans-serif capitals, a limited red, black and off-white palette, photomontage, and the forceful composition of a propaganda poster.",
    "sources": [
      {"title": "Constructivism – Art Term (Tate)", "url": "https://www.tate.org.uk/art/art-terms/c/constructivism", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "constructivismo (Diccionario de la lengua española, RAE)", "url": "https://dle.rae.es/constructivismo", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Constructivism UI Design Style (daisyUI UI design trends)", "url": "https://trends.daisyui.com/trend/constructivism/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "WebVR site for The White Tower – Awwwards SOTD", "url": "https://www.awwwards.com/sites/webvr-site-for-the-white-tower", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://trends.daisyui.com/constructivism/admin/demo/"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "Tate: 'founded by Vladimir Tatlin and Alexander Rodchenko in Russia around 1915', with the 1923 manifesto published in Lef. RAE: 'Movimiento artístico de vanguardia, surgido en Rusia tras la Primera Guerra Mundial'. The only live example I could verify visually is the daisyUI demo (red and black, bold condensed capitals). The Awwwards SOTD sites (wtower.ru, 24 Oct 2019, and borisignatovich.com, 1 Nov 2015) are ABOUT constructivism. wtower.ru loaded unstyled in my check and borisignatovich.com showed a near-blank white page, so neither is listed as an example. 'Russian Constructivism' is the name practitioners usually use, so it is recorded as an alias."
  },
  {
    "slug": "art-deco",
    "name": {"en": "Art Deco", "es": "Art déco"},
    "aliases": {"en": ["Style Moderne", "Jazz Moderne", "Zigzag Moderne"], "es": []},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "1920s-1930s, France then international", "year_start": 1925},
    "summary_en": "On the web, Art Deco appears as symmetrical stepped geometry, sunburst and chevron patterns, gold or metallic accents on dark backgrounds, and high-contrast geometric display lettering.",
    "sources": [
      {"title": "Art Deco – Art Term (Tate)", "url": "https://www.tate.org.uk/art/art-terms/a/art-deco", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "An introduction to Art Deco (V&A)", "url": "https://www.vam.ac.uk/articles/an-introduction-to-art-deco", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Interview: Redesigning the Empire State Building's Website (WebdesignerDepot, 2020)", "url": "https://webdesignerdepot.com/interview-redesigning-the-empire-state-buildings-website", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "The ERA Premium Residential Quarter Website Case Study (Vide Infra, 2026)", "url": "https://videinfra.com/blog/era-premium-real-estate-website-case-study", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Art Deco UI Design Style (daisyUI UI design trends)", "url": "https://trends.daisyui.com/trend/art-deco/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Art déco, escritura adecuada (Fundéu Guzmán Ariza, via Acento)", "url": "https://acento.com.do/cultura/art-deco-escritura-adecuada-9029742.html", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://www.esbnyc.com/",
      "https://trends.daisyui.com/art-deco/admin/demo/"
    ],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Tate: 'a design style from the 1920s and 1930s' named after the 1925 Paris International Exhibition of Modern Decorative and Industrial Arts. V&A: 'Art Deco – a term coined in the 1960s'; it was called 'Style Moderne' at the time, and British and US critics used 'Moderne', 'Jazz Moderne' or 'Zigzag Moderne'. year_start 1925 is the exhibition year that gave the style its name; Tate dates the style itself to the 1920s. Empire State Building site: Blue Fountain Media's redesign (interview published 13 Aug 2020) used 'Art Deco elements ... in the background, call to actions, icons, and maps'. My screenshot of the current esbnyc.com shows a photo hero and the ESB wordmark, but the full Art Deco treatment was not re-verified on today's site and it may have been redesigned since 2020. The ERA case study (Vide Infra, 30 Jun 2026) explicitly applies Art Deco to a real-estate site, but no live URL was found, so it is a source and not an example. Fleava's 'Raia' (inspired by Art Deco) points to raia.dev.fleava.com, which returns a default nginx page, so it was dropped. Spanish: Fundéu Guzmán Ariza recommends 'art déco' in italics with the accent; it is cited through an Acento republication, and I did not open the DLE entry directly (my DLE query returned nothing)."
  },
  {
    "slug": "art-nouveau",
    "name": {"en": "Art Nouveau", "es": "Art nouveau"},
    "aliases": {"en": ["Jugendstil", "Sezessionstil", "Vienna Secession style", "Stile Liberty", "Stile Floreale", "Modernisme"], "es": ["modernismo", "Jugendstil", "estilo Liberty"]},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "1890s-1910s, Europe", "year_start": 1890},
    "summary_en": "On the web, Art Nouveau appears as flowing whiplash curves and botanical line ornament, decorative frames around content, and elegant hand-lettered display type in muted natural colours.",
    "sources": [
      {"title": "Art Nouveau – Art Term (Tate)", "url": "https://www.tate.org.uk/art/art-terms/a/art-nouveau", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Western architecture: Art Nouveau (Encyclopaedia Britannica)", "url": "https://www.britannica.com/art/Western-architecture/Art-Nouveau", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Jugendstil (Encyclopaedia Britannica)", "url": "https://www.britannica.com/art/Jugendstil", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Secession – Art Term (Tate)", "url": "https://www.tate.org.uk/art/art-terms/s/secession", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "modernismo (Diccionario de la lengua española, RAE)", "url": "https://dle.rae.es/modernismo", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Art Nouveau UI Design Style (daisyUI UI design trends)", "url": "https://trends.daisyui.com/trend/art-nouveau/", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://trends.daisyui.com/art-nouveau/admin/demo/"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "Tate: 'emerged in the 1890s and is characterised by sinuous lines and flowing organic shapes based on plant forms', ended by the First World War. Britannica: 'Although known as Jugendstil in Germany, Sezessionstil in Austria, Modernista in Spain, and Stile Liberty or Stile Floreale in Italy, Art Nouveau has become the general term'. Britannica (Jugendstil) dates Jugendstil from the mid-1890s and derives its name from the Munich magazine Die Jugend. RAE modernismo 2.b: an artistic movement of the late 19th century inspired by nature, which is the Spanish name for the same current. Web evidence is thin. The daisyUI demo (botanical photo, serif display type) only lightly suggests the style. The Awwwards Honorable Mention 'L'Art nouveau' (Gobelins for the Musée d'Orsay, 4 Mar 2022) points to architect-opinion.art, which did not respond, so it was dropped. Vienna Secession and Jugendstil are folded in here as aliases (see Naming disputes)."
  },
  {
    "slug": "streamline-moderne",
    "name": {"en": "Streamline Moderne", "es": "Streamline Moderne"},
    "aliases": {"en": ["Streamlined Moderne", "Art Moderne", "Streamlining", "Streamlined design"], "es": []},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "1930s (roots in 1920s aerodynamics), mainly USA", "year_start": 1930},
    "summary_en": "On the web, Streamline Moderne appears as horizontal speed bands, pill and fully rounded corners, chrome or cream-and-red transport palettes, and the imagery of trains, liners and airliners.",
    "sources": [
      {"title": "Streamlined design: speed becomes style (V&A)", "url": "https://www.vam.ac.uk/articles/streamlined-design-speed-becomes-style", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "The Airplane and Streamlined Design (Smithsonian National Air and Space Museum)", "url": "https://airandspace.si.edu/stories/editorial/airplane-and-streamlined-design", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Streamline Moderne UI Design Style (daisyUI UI design trends)", "url": "https://trends.daisyui.com/trend/streamline-moderne/", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://trends.daisyui.com/streamline-moderne/admin/demo/"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "The two museum sources call it 'streamlining' or 'streamlined design' and never 'Streamline Moderne'. NASM: 'The dynamic look of streamlined aircraft captured the imagination of industrial designers in the 1920s and the 1930s'. V&A: 'By the 1920s and '30s'. year_start 1930 is a decade marker, not a founding date. The exact label 'Streamline Moderne' is used here by the daisyUI catalog. I could not open a museum or encyclopedia page that uses it (Britannica returned 404 and SAH Archipedia returned 403), so the canonical name is medium certainty. The only web example is the daisyUI demo (rounded cards, locomotive photo). The style overlaps with Art Deco; V&A and several sources treat it as a later, simplified offshoot. Spanish name [unverified]: no Spanish institutional source was found, so the English term is kept."
  },
  {
    "slug": "mid-century-modern",
    "name": {"en": "Mid-century modern", "es": "Mid-century modern"},
    "aliases": {"en": ["Mid-Century Modern", "MCM", "Midcentury modern"], "es": []},
    "kinds": ["art-movement", "visual-style"],
    "origin": {"era": "c. 1933-1965, USA and Europe; term popularised 1984", "year_start": 1933},
    "summary_en": "On the web, mid-century modern appears as warm muted palettes (mustard, teal, walnut, orange), clean geometry with organic shapes, and optimistic post-war illustration in friendly, functional layouts.",
    "sources": [
      {"title": "What Is Mid-Century Modern Design? (Encyclopaedia Britannica)", "url": "https://www.britannica.com/story/what-is-mid-century-modern-design", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Mid-Century Modern UI Design Style (daisyUI UI design trends)", "url": "https://trends.daisyui.com/trend/mid-century-modern/", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://trends.daisyui.com/mid-century-modern/admin/demo/"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "Britannica: 'clean lines, organic shapes, and functionality—and being made from about 1933 to 1965'. The term 'is often said to have been coined by author Cara Greenberg for the title of her 1984 book', but 'Merriam-Webster indicates that the expression first appeared in print in 1953'. This is a retrospective label and not a self-declared movement. I found no museum page that defines it; Designmuseum Danmark's 'Danish Modern' page does not use the term. The only web example is the daisyUI demo, and it barely signals the style (warm beige, a chair photo). The daisyUI 'Jet Age Optimism' and 'Retro-Futurism' pages overlap with this entry. Spanish name [unverified]: the English term seems to be used as-is in Spanish, but no source was found."
  },
  {
    "slug": "op-art",
    "name": {"en": "Op Art", "es": "Op art"},
    "aliases": {"en": ["Optical art"], "es": ["arte óptico [unverified]"]},
    "kinds": ["art-movement", "visual-style", "effect"],
    "origin": {"era": "late 1950s-1960s", "year_start": 1960},
    "summary_en": "On the web, Op Art appears as high-contrast black-and-white or vibrating colour patterns of stripes, checks and dots that warp or seem to move, usually as hero graphics or backgrounds made with CSS, SVG or canvas.",
    "sources": [
      {"title": "Op art – Art Term (Tate)", "url": "https://www.tate.org.uk/art/art-terms/o/op-art", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Op art (Encyclopaedia Britannica)", "url": "https://www.britannica.com/art/Op-art", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Victor Vasarely. El nacimiento del Op Art (Museo Nacional Thyssen-Bornemisza, 2018)", "url": "https://www.museothyssen.org/exposiciones/victor-vasarely-nacimiento-op-art", "type": "museum", "accessed_at": "2026-11-04"},
      {"title": "Bridget Riley Inspired Generative SVG (George Francis, DEV Community, 2021)", "url": "https://dev.to/georgedoescode/bridget-riley-inspired-generative-svg-2bbb", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [
      "https://codepen.io/2Mogs/pen/MWgLWBZ",
      "https://codepen.io/georgedoescode/pen/vYyEKoJ"
    ],
    "confidence": "low",
    "in_seed": false,
    "notes": "Tate: 'a major development of painting in the 1960s that used geometric forms to create optical effects', with Vasarely 'one of the originators'. Britannica: the movement 'emerged in the late 1950s and '60s' and 'first attracted international attention' with MoMA's 1965 show The Responsive Eye. year_start 1960 is a decade marker, not a founding date. Spanish: Museo Thyssen writes 'Op Art' untranslated ('uno de los principales representantes del Op Art'). The 'arte óptico' alias was not found on an institutional page. The web evidence is generative art pens, not production UI: '2Mogs: Inspired by Bridget Riley #3' (title confirmed through its CodePen embed page; the render was blank in the pane) and George Francis's pen embedded in his DEV post (31 Jan 2021). The kinds field also lists 'effect', because on the web Op Art works mainly as a background or hero effect. Pure CSS 'optical illusion' collections (for example by Alvaro Montoro) were seen only in search snippets and not opened, so they are not cited."
  }
]
```

### Cited Findings (supporting detail)
- Bauhaus was established by Walter Gropius at Weimar in 1919 and closed in Berlin by the Nazis in 1933. — [Tate](https://www.tate.org.uk/art/art-terms/b/bauhaus)
- The jury of the TYPO3 Award (the release says 'TYPO Award') found that bauhaus100.uni-weimar.de has "clear references to the historical Bauhaus style". — [Bauhaus-Universität Weimar](https://bauhaus100.uni-weimar.de/en/news/news-post/titel/the-anniversary-website-of-the-bauhaus-universitaet-weimar-wins-the-typo-award/)
- MoMA's 2009 Bauhaus exhibition website was designed with Hello Design on a grid with "clean, simple lines ... matching the Bauhaus style". — [MoMA Inside/Out](https://www.moma.org/explore/inside_out/2009/11/13/bauhaus-from-weimar-to-the-web/)
- Nike x The Bauhaus (byfugu.com) won an Awwwards Honorable Mention on 15 Jan 2024 and is described as a site that "celebrates Bauhaus design". — [Awwwards](https://www.awwwards.com/sites/nike-x-the-bauhaus)
- The Swiss National Library says the International Style "was also referred to as the International Typographic Style or the Swiss Style" and dates it 1950-1970. — [Swiss National Library](https://www.nb.admin.ch/en/the-international-style-1950-1970)
- Swiss in CSS (Jon Yablonski) recreates International Typographic Style posters in CSS and JS, and the article lists nine CodePen pens. — [WebdesignerDepot](https://www.webdesignerdepot.com/2016/01/swiss-in-css-animating-the-international-typographic-style/)
- De Stijl was founded in 1917 by Mondrian and Van Doesburg, and Mondrian named the style "neo-plasticism". — [Tate](https://www.tate.org.uk/art/art-terms/d/de-stijl)
- Constructivism was founded by Tatlin and Rodchenko in Russia around 1915. — [Tate](https://www.tate.org.uk/art/art-terms/c/constructivism)
- Suprematism was developed by Malevich from 1913 and first exhibited at 0.10 in December 1915. — [Tate](https://www.tate.org.uk/art/art-terms/s/suprematism)
- Art Deco is named after the 1925 Paris exhibition, and the term was coined in the 1960s. — [Tate](https://www.tate.org.uk/art/art-terms/a/art-deco); [V&A](https://www.vam.ac.uk/articles/an-introduction-to-art-deco)
- The Empire State Building website redesign by Blue Fountain Media applied Art Deco to backgrounds, calls to action, icons and maps. — [WebdesignerDepot](https://webdesignerdepot.com/interview-redesigning-the-empire-state-buildings-website)
- Futurism was launched by Marinetti in 1909, with the manifesto in Le Figaro on 20 Feb 1909. — [Tate](https://www.tate.org.uk/art/art-terms/f/futurism)
- Arts and Crafts was initiated by William Morris in 1861, when Morris and Co. was founded. — [Tate](https://www.tate.org.uk/art/art-terms/a/arts-and-crafts)
- The Vienna Secession was founded in 1897, led by Klimt, and "played a major part in the broader art nouveau movement". — [Tate](https://www.tate.org.uk/art/art-terms/s/secession)
- Spanish names from the RAE: futurismo, constructivismo, suprematismo (Malévich, around 1913), neoplasticismo (Mondrian, around 1917), and modernismo 2.b (the Art Nouveau equivalent). — [DLE futurismo](https://dle.rae.es/futurismo), [DLE constructivismo](https://dle.rae.es/constructivismo), [DLE suprematismo](https://dle.rae.es/suprematismo), [DLE neoplasticismo](https://dle.rae.es/neoplasticismo), [DLE modernismo](https://dle.rae.es/modernismo)

### Inferences
- The daisyUI "UI design trends" catalog (trends.daisyui.com) re-themes one admin-panel template for each style. That proves the labels are used as web-UI style names, but it is weak proof of real-world use. For Art Nouveau, Streamline Moderne and Mid-century modern it is the ONLY live web evidence, so those entries stay low confidence. The catalog also promotes a commercial "Blueprint MCP" product, and it is effectively a competitor catalog to StyleDex.
- Movements whose look reduces to grids, flat colour and geometric type (Bauhaus, Swiss, De Stijl, Constructivism) carry over to web UI much more often than ornamental or painterly ones (Art Nouveau, Futurism, Arts and Crafts).

### Gaps
- No museum or encyclopedia page that I could open uses the exact label "Streamline Moderne".
- I found no sourced Spanish name for Streamline Moderne or Mid-century modern.

## Naming disputes

### Takeaway
Three naming calls need Sergio's decision: Swiss Style against the seed, Art Nouveau's many national names, and the exact name for Streamline Moderne.

### Cited Findings
- **Swiss Style / International Typographic Style / International Style / Swiss Design.** The Swiss National Library's main label is "International Style", with "International Typographic Style" and "Swiss Style" as aliases ([NB](https://www.nb.admin.ch/en/the-international-style-1950-1970)). Britannica's headword is "International Typographic Style", with "Swiss Design" as an alias ([Britannica](https://www.britannica.com/art/International-Typographic-Style)). Web practitioners split: daisyUI uses "Swiss Style" ([daisyUI](https://trends.daisyui.com/trend/swiss-style/)), while Swiss in CSS says "International Typographic Style" ([swissincss.com](https://swissincss.com/)). **Recommendation:** use "Swiss Style" as the display name, because it is the label the web community uses and it is short, and make "International Typographic Style" the first alias. Avoid "International Style" on its own, because it clashes with the architectural International Style.
- **Swiss vs the seed `minimalism-swiss`.** The seed is titled "Minimalism & Swiss Style" with origin "1950s Swiss", so it already claims this movement. **Recommendation:** do NOT create a separate `swiss-style` entry. Enrich `minimalism-swiss` with the movement's sources, aliases and examples (in_seed: true above). Flag that the seed merges two things: Minimalism, which is broader and not a Swiss movement, and the International Typographic Style. Whether to split it into `minimalism` and `swiss-style` later is a schema or data decision for Sergio. It is not covered in decisions.md as far as this note knows.
- **Art Nouveau / Jugendstil / Sezessionstil / Modernisme / Stile Liberty.** Britannica treats them as national names for one movement, with "Art Nouveau" as "the general term" ([Britannica](https://www.britannica.com/art/Western-architecture/Art-Nouveau)). Tate places the Vienna Secession inside "the broader art nouveau movement" ([Tate](https://www.tate.org.uk/art/art-terms/s/secession)). **Recommendation:** make Jugendstil an alias of art-nouveau. Treat the Vienna Secession as a group (a 1897 artists' association), not as a separate web style: it is recorded as an alias ("Vienna Secession style" / Sezessionstil) and gets no entry of its own. In Spanish, "modernismo" is the established equivalent (RAE 2.b), but it is ambiguous because it also means the literary movement and modernism in general. So the es display name stays "Art nouveau", with "modernismo" as an alias.
- **De Stijl / Neo-plasticism.** Tate gives neo-plasticism as Mondrian's name for the style ([Tate](https://www.tate.org.uk/art/art-terms/d/de-stijl)), and the RAE has "neoplasticismo" ([DLE](https://dle.rae.es/neoplasticismo)). The two are not exact synonyms: De Stijl is the group and magazine, and neo-plasticism is Mondrian's theory. Practitioners say "De Stijl" or "Mondrian style", so neo-plasticism is kept as an alias.
- **Streamline Moderne / Streamlined Moderne / Art Moderne / streamlining.** The V&A and NASM say only "streamlining" or "streamlined design" ([V&A](https://www.vam.ac.uk/articles/streamlined-design-speed-becomes-style), [NASM](https://airandspace.si.edu/stories/editorial/airplane-and-streamlined-design)). The SAH Archipedia URL uses "Streamlined-Moderne", but the page returned 403 and was not read.
- **Art Deco / Style Moderne.** The V&A says the period name was "Style Moderne" and that "Art Deco" was coined in the 1960s ([V&A](https://www.vam.ac.uk/articles/an-introduction-to-art-deco)). This overlaps with the "Moderne" naming of Streamline Moderne.
- **Spanish spelling of Art déco.** Fundéu Guzmán Ariza recommends "art déco" in italics with the accent on "déco" ([Acento](https://acento.com.do/cultura/art-deco-escritura-adecuada-9029742.html)).

## Excluded

### Takeaway
Four movements are excluded, all for lack of a live web example: Suprematism, Italian Futurism, Arts and Crafts, and Vienna Secession as its own entry.

### Cited Findings
- **Suprematism (Malevich, 1913; [Tate](https://www.tate.org.uk/art/art-terms/s/suprematism); es "suprematismo", [DLE](https://dle.rae.es/suprematismo)).** Excluded. The one credible web example is the Awwwards Site of the Day "Composition 24" (23 Oct 2019), described as "The spirit of the Russian avant-garde and suprematism lives on in the modern project in Moscow" ([Awwwards](https://www.awwwards.com/sites/composition-24)). Its live site, k24moscow.ru, did not respond, and the agency's case-study URL (videinfra.com/work/composition-24) returned 404. No other live example was found. It could be added later as an alias or related entry of constructivism, but that would be my inference, since the two are distinct movements.
- **Futurism (Italian; Marinetti 1909; [Tate](https://www.tate.org.uk/art/art-terms/f/futurism); es "futurismo", [DLE](https://dle.rae.es/futurismo)).** Excluded because I found no live web example. The Awwwards "USSR futurism" entry is about Soviet futuristic architecture, not Italian Futurism (search snippet only; not opened). daisyUI has no `futurism` page: the URL falls back to its index. The generic "futuristic" web aesthetic is a different thing and should not be confused with the movement.
- **Arts and Crafts (Morris, 1861; [Tate](https://www.tate.org.uk/art/art-terms/a/arts-and-crafts)).** Excluded because I found no web example. daisyUI has no `arts-and-crafts` page, and searches turned up only pattern and wallpaper material.
- **Vienna Secession (1897; [Tate](https://www.tate.org.uk/art/art-terms/s/secession)).** Not a separate entry. It is an artists' group within Art Nouveau and is folded in as an alias (see Naming disputes). No web example of it was found.
- **Not used as evidence anywhere:** chrislemke.github.io/website_designs and ggprompts.github.io/htmlstyleguides (unattributed style-reference pages of unclear provenance, likely generated), the claudskills.com, vibehackers.io and similar AI-skill pages, and digitalheroes.co.in. They were seen in search results but not treated as credible showcases.

## Not verified

### Takeaway
These items are either unconfirmed or were dropped. None of them backs a fact in the JSON without a flag.

### Cited Findings
- CodePen pens (pcameron/rGBZzm, aholachek/poOeXBM, jonyablonski/dhLEI, 2Mogs/MWgLWBZ, georgedoescode/vYyEKoJ): the titles were confirmed through curl or the embed page, but the result iframe rendered blank in the browser pane, so the visuals were not checked in this session. CodePen's default licence for public pens was not checked.
- esbnyc.com: the Art Deco treatment documented in 2020 was not re-confirmed across today's site, since the homepage showed a photo hero.
- Live site URLs that did not respond or are dead: k24moscow.ru (Composition 24), architect-opinion.art (L'Art nouveau, Gobelins/Orsay), raia.dev.fleava.com (default nginx page). wtower.ru loaded without styling.
- The awwwards.com/sites/bauhaus page ("BAUHAUS", Honorable Mention Dec 2023, per a search snippet) returned 404 and was not used.
- Spanish names with no institutional source: "Bauhaus" (es), "Streamline Moderne" (es), "Mid-century modern" (es), and "arte óptico" as an Op Art alias. Spanish "Estilo suizo / Estilo tipográfico internacional" rests only on LibreTexts Español (a translated open textbook).
- DLE entries for "art déco", "art nouveau" and "op art" could not be read; the lookups returned no entry block.
- MoMA "collection/terms" pages loaded only as navigation or work lists through curl, so no MoMA definitions are quoted. SAH Archipedia (403) and the Britannica Streamline Moderne URL (404) could not be read.
- Requests (for Sergio, outside the research chat's authority): (1) decide whether `minimalism-swiss` stays merged or is split into `minimalism` and `swiss-style`; (2) the seed's `origin.era` "1950s Swiss" could become "1950s-1970s, Switzerland and Germany" per the Swiss National Library. The seed is research-owned data, but nothing was edited, because the brief limited writing to this notes file.
