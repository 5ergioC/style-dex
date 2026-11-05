# StyleDex census, phase A: Interface eras

Researcher scope: skeuomorphism, flat design, Flat 2.0, Material (1/2, You/3, 3 Expressive), Metro, Fluent, neumorphism, glassmorphism, claymorphism, Aurora UI, bento grids, Apple Liquid Glass, grain/noise texture, dark mode, minimalism. Brutalism, Y2K, vaporwave and retro styles are out of scope (another researcher covers them).
All sources accessed 2026-11-04. I opened every URL listed, either with WebFetch or with curl and text extraction. Where a page was paywalled or rendered only with JavaScript, the entry says so.

## Census entries

### Takeaway
I produced 16 entries. Primary or official sources exist for Material Design (contemporaneous press), Material You, Fluent, Liquid Glass, neumorphism, glassmorphism (metadata only), Aurora UI and claymorphism. I found no originator source for flat design, Flat 2.0, bento, grain, dark mode or minimalism; those rest on NN/g, CSS-Tricks, freeCodeCamp and similar. I verified few live examples. For neumorphism, glassmorphism and claymorphism I verified no live product example, so example_urls is empty for them.

### Cited Findings (entries)

```json
[
  {
    "slug": "skeuomorphism",
    "name": {"en": "Skeuomorphism", "es": "Esqueuomorfismo"},
    "aliases": {"en": ["skeuomorphic design", "realism"], "es": ["esqueumorfismo", "skeuomorfismo", "skeumorfismo"]},
    "kinds": ["visual-style"],
    "origin": {"era": "Early GUIs, peaking in early-2010s mobile UI (pre-iOS 7)", "year_start": 2000},
    "summary_en": "Interfaces that imitate real-world objects and materials, such as leather, wood shelves, paper and binding, with textures, highlights and shadows, so that users can apply what they already know.",
    "sources": [
      {"title": "Skeuomorphism (NN/g, Megan Chan, 2024-03-15)", "url": "https://www.nngroup.com/articles/skeuomorphism/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Skeuomorph - Wikipedia", "url": "https://en.wikipedia.org/wiki/Skeuomorph", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Esqueumorfismo - Wikipedia, la enciclopedia libre", "url": "https://es.wikipedia.org/wiki/Esqueumorfismo", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "¿Qué es el skeuomorfismo en el diseño de experiencia de usuario? (Elementor, Bianca Belman-Adams, 2021-11-08)", "url": "https://elementor.com/blog/es/que-es-el-skeuomorfismo-en-el-diseno-de-experiencia-de-usuario/", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": true,
    "notes": "year_start 2000 follows NN/g, which dates the visual trend to the early 2000s and its peak to the early 2010s. Wikipedia says skeuomorphs appear in GUIs 'starting in the 1980s' and that Apple's shift away from them came with iOS 7 at WWDC 2013. The word skeuomorph comes from Greek skeuos ('container or tool') + morphe ('shape') and has been applied to material objects since 1890 (Wikipedia). The style is historical, so I verified no live example; NN/g notes that macOS folder and document icons survive. In Spanish, es.wikipedia gives both 'esqueumorfismo' and 'esqueuomorfismo'; Elementor ES uses 'skeuomorfismo' and KeepCoding uses 'skeumorfismo'. No single form dominates. I chose 'esqueuomorfismo' because it follows the Greek root; Sergio to confirm."
  },
  {
    "slug": "flat-design",
    "name": {"en": "Flat design", "es": "Diseño plano"},
    "aliases": {"en": ["flat UI"], "es": ["flat design"]},
    "kinds": ["visual-style"],
    "origin": {"era": "Early 2010s: Microsoft Metro / Windows Phone 7 (2010), Windows 8 (2011), Apple iOS 7 (2013)", "year_start": 2010},
    "summary_en": "A style defined by the absence of glossy or three-dimensional effects: solid colour fields, simple shapes and typography in place of textures, bevels and realistic shadows.",
    "sources": [
      {"title": "Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users (NN/g, Kate Moran, 2015-09-27)", "url": "https://www.nngroup.com/articles/flat-design/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Flat design - Wikipedia", "url": "https://en.wikipedia.org/wiki/Flat_design", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "3 técnicas de diseño de apps (KeepCoding, 2022-06-13)", "url": "https://keepcoding.io/blog/3-tecnicas-de-diseno-de-apps/", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": true,
    "notes": "NN/g calls flat design a reaction against skeuomorphism and says Microsoft's Metro and Windows 8 (2011) were especially influential, with Microsoft calling the style 'authentically digital'. NN/g also sees flat design as an offshoot of minimalism. Wikipedia credits Windows Phone 7 (2010) and Apple's iOS 7 (2013), and mentions Zune as a precursor. I found no single coiner. The Spanish name 'diseño plano' is sourced from KeepCoding ('flat design, también conocida como diseño plano'). I did not verify a live canonical example."
  },
  {
    "slug": "flat-2-0",
    "name": {"en": "Flat 2.0", "es": "Flat 2.0"},
    "aliases": {"en": ["semi-flat design", "almost flat"], "es": ["diseño semiplano"]},
    "kinds": ["visual-style"],
    "origin": {"era": "Mid-2010s correction to pure flat design", "year_start": 2015},
    "summary_en": "Mostly flat interfaces that bring back subtle shadows, highlights and layering, so that clickable elements and hierarchy read clearly.",
    "sources": [
      {"title": "Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users (NN/g, Kate Moran, 2015-09-27)", "url": "https://www.nngroup.com/articles/flat-design/", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": false,
    "notes": "NN/g gives 'semi-flat' and 'almost flat' as aliases. year_start 2015 is the date of this source, not a verified origin date. I found no coiner. The Spanish name is unsourced: 'Flat 2.0' kept as is, and 'diseño semiplano' is a proposed translation. Material Design (2014) is arguably the best-known semi-flat system; I did not find a source that states this, so it is an inference only."
  },
  {
    "slug": "material-design",
    "name": {"en": "Material Design", "es": "Material Design"},
    "aliases": {"en": ["Material", "Material Design 1", "Material Design 2", "Quantum Paper (codename)"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "Google design language, announced at Google I/O 2014 (Android L)", "year_start": 2014},
    "summary_en": "A design language based on a 'digital paper' metaphor: flat colour surfaces with physical edges, elevation shadows that show what can be touched, a grid-based card layout and responsive motion.",
    "sources": [
      {"title": "Material Design es el nuevo diseño de Google para Android (y el resto de sus plataformas) (Xataka Móvil, 2014-06-25)", "url": "https://www.xatakamovil.com/sistemas-operativos/material-design-es-el-nuevo-diseno-de-google-para-android-y-el-resto-de-sus-plataformas", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Material Design - Wikipedia", "url": "https://en.wikipedia.org/wiki/Material_Design", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Material Design - Wikipedia, la enciclopedia libre", "url": "https://es.wikipedia.org/wiki/Material_Design", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://m3.material.io/"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Announced on 2014-06-25 at Google I/O, with Matías Duarte leading the redesign (Xataka Móvil, same day; Wikipedia). The Duarte quote 'unlike real paper, our digital material expands and reforms intelligently' comes via Wikipedia, so treat it as secondary. es.wikipedia gives the codename 'Quantum Paper'. I could not read official Google 2014 pages: design.google/library/making-material-design returned 404, and m2.material.io/m3.material.io render only with JavaScript, so their content was unreadable through my tools even though they returned HTTP 200. Spanish practitioners keep the English name (Xataka Móvil, es.wikipedia). Decision: kept separate from material-you (see that entry)."
  },
  {
    "slug": "material-you",
    "name": {"en": "Material You", "es": "Material You"},
    "aliases": {"en": ["Material 3", "Material Design 3", "M3", "Material 3 Expressive", "M3 Expressive"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "Google design language introduced with Android 12 (2021); Material 3 Expressive update in 2025", "year_start": 2021},
    "summary_en": "Google's personalised evolution of Material: dynamic colour themes derived from the user's wallpaper, larger rounded shapes and fluid motion. The 2025 Expressive update adds springy animation and shape morphing.",
    "sources": [
      {"title": "Android 12 Beta: Designed for you (Google blog, Sameer Samat, 2021-05-18)", "url": "https://blog.google/products/android/android-12-beta/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Material 3 Expressive launch for Android and Wear OS (Google blog, 2025-05-13)", "url": "https://blog.google/products/android/material-3-expressive-android-wearos-launch/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "M3 Expressive: New Motion System (m3.material.io blog, 2025-05-20, JS-only page)", "url": "https://m3.material.io/blog/m3-expressive-motion-theming", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Material Design - Wikipedia", "url": "https://en.wikipedia.org/wiki/Material_Design", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://m3.material.io/"],
    "confidence": "high",
    "in_seed": false,
    "notes": "Google's 2021 post says: 'We're unifying our software and hardware ecosystems under a single design language called Material You.' Wikipedia's section heading treats 'Material Design 3 (Material You)' as one version. The 2025-05-13 Google post calls Material 3 Expressive 'one of our biggest updates in years' and frames it as building on Material You (spring animations, shape morphing, Wear OS 6, Android 16). Decision: one entry for Material You / M3, with Expressive kept as an alias, because Google presents Expressive as an update to M3 and not as a new design language. Splitting it out would be defensible if StyleDex wants version-level granularity; this is Sergio's call. Confidence is high because the primary Google posts were readable, although the m3.material.io content itself is JS-only and could not be read. Spanish name unsourced: brand name kept."
  },
  {
    "slug": "metro",
    "name": {"en": "Metro", "es": "Metro"},
    "aliases": {"en": ["Metro design language", "Microsoft Design Language (MDL)", "Modern UI"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "Microsoft, formally introduced with Windows Phone 7 (2010); Windows 8 (2011)", "year_start": 2010},
    "summary_en": "Microsoft's typography-led flat language rooted in Swiss graphic design: large sans-serif Segoe type, flat colour 'live tiles' in a grid, and minimal chrome.",
    "sources": [
      {"title": "Metro (design language) - Wikipedia", "url": "https://en.wikipedia.org/wiki/Metro_(design_language)", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users (NN/g, Kate Moran, 2015-09-27)", "url": "https://www.nngroup.com/articles/flat-design/", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Wikipedia: the language evolved through Windows Media Center and Zune (Zune refresh 2007), was formally introduced as Metro at the Windows Phone 7 unveiling in 2010, and was gradually replaced by Fluent from 2017. NN/g confirms that Metro and Windows 8 (2011) popularised flat design. I did not open a Microsoft primary source for Metro; I did not search learn.microsoft.com for one. I did not verify the alias 'Modern UI' in an opened source, so it is listed under Not verified. No live example. Bento overlap: WebDesignerDepot reports the claim that 'Metro UI was effectively Bento UI'. Spanish name unsourced: brand name kept."
  },
  {
    "slug": "fluent-design",
    "name": {"en": "Fluent Design System", "es": "Fluent Design System"},
    "aliases": {"en": ["Fluent", "Fluent 2", "Fluent UI", "Project Neon (codename)", "Microsoft Fluent Design System"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "Microsoft, 2017 (Windows 10), succeeding Metro; Fluent 2 cross-platform", "year_start": 2017},
    "summary_en": "Microsoft's successor to Metro, built on light, depth, motion, material and scale, with translucent blurred 'Acrylic' and wallpaper-tinted 'Mica' surfaces layered over a quiet, flat base.",
    "sources": [
      {"title": "Acrylic material - Windows apps (Microsoft Learn)", "url": "https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Mica material - Windows apps (Microsoft Learn)", "url": "https://learn.microsoft.com/en-us/windows/apps/design/style/mica", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Fluent 2 Design System", "url": "https://fluent2.microsoft.design/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Fluent Design System - Wikipedia", "url": "https://en.wikipedia.org/wiki/Fluent_Design_System", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://fluent2.microsoft.design/"],
    "confidence": "high",
    "in_seed": false,
    "notes": "Microsoft Learn: 'Acrylic is a type of Brush that creates a translucent texture' and 'The Fluent Design System helps you create modern, bold UI that incorporates light, depth, motion, material, and scale.' Mica is 'an opaque, dynamic material that incorporates theme and desktop wallpaper'. Mica Alt requires Windows 11 build 22000+. Wikipedia: developed in 2017, codename 'Project Neon', a revamp of Microsoft Design Language 2 ('Metro'); Acrylic has 'a slight noise effect', which overlaps with grain-noise-texture. Fluent 2 ships components for Web (React), iOS, Android and Windows. Overlap: Acrylic is Microsoft's form of the frosted-glass effect (NN/g glassmorphism article). Spanish name unsourced."
  },
  {
    "slug": "neumorphism",
    "name": {"en": "Neumorphism", "es": "Neumorfismo"},
    "aliases": {"en": ["Neuomorphism", "New skeuomorphism", "Soft UI"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "Dribbble/Instagram UI trend, late 2019", "year_start": 2019},
    "summary_en": "Monochrome soft interfaces whose elements seem extruded from, or pressed into, the same-coloured background, created with paired light and dark shadows; contrast is low.",
    "sources": [
      {"title": "Neumorphism in user interfaces (UX Collective, Michal Malewicz, 2019-12-17)", "url": "https://uxdesign.cc/neumorphism-in-user-interfaces-b47cef3bf3a6", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Neumorphism - Wikipedia", "url": "https://en.wikipedia.org/wiki/Neumorphism", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Skeuomorphism (NN/g, Megan Chan, 2024-03-15)", "url": "https://www.nngroup.com/articles/skeuomorphism/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "¿Qué es el neumorfismo? (KeepCoding, Lucía Gómez Salgado, 2022-04-04)", "url": "https://keepcoding.io/blog/que-es-neumorfismo/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Neumorfismo - Wikipedia, la enciclopedia libre", "url": "https://es.wikipedia.org/wiki/Neumorfismo", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": true,
    "notes": "Coinage: the brief's assumption needs correcting. Malewicz did not coin the root himself. In his 2019-12-17 article he writes that the 'New skeuomorphism' trend 'has been called by Jason Kelley Neuomorphism in the comments. I decided to skip the \"o\"...'. So Kelley proposed 'Neuomorphism' and Malewicz shortened and popularised 'Neumorphism'. English Wikipedia spells the name 'Jason Kelly' and says the term is a portmanteau of neo + skeuomorphism; it also traces many concepts to a Dribbble banking-app mockup by Alexander Plyuto. I did not open that Dribbble shot. The article body is member-only; I read the opening paragraphs. NN/g notes the style never became mainstream because of low contrast and unclear clickability. Spanish name 'neumorfismo' is sourced (KeepCoding, es.wikipedia). I found no verified live product example."
  },
  {
    "slug": "glassmorphism",
    "name": {"en": "Glassmorphism", "es": "Glassmorfismo"},
    "aliases": {"en": ["glass UI", "frosted glass (descriptive)"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "UI trend named in November 2020, alongside macOS Big Sur's translucency", "year_start": 2020},
    "summary_en": "Layered translucent panels with background blur, so that content reads as if on frosted glass, usually over vivid colour fields, with a thin light border to separate the layers.",
    "sources": [
      {"title": "Glassmorphism in user interfaces (UX Collective, Michal Malewicz, datePublished 2020-11-22 per page metadata)", "url": "https://uxdesign.cc/glassmorphism-in-user-interfaces-1f39bb1308c9", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Glassmorphism (NN/g, Megan Brown, 2024-06-07)", "url": "https://www.nngroup.com/articles/glassmorphism/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Glassmorphism - Wikipedia", "url": "https://en.wikipedia.org/wiki/Glassmorphism", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Glassmorphism in user interfaces (HYPE4 Academy, Michał Malewicz, undated)", "url": "https://hype4.academy/articles/design/glassmorphism-in-user-interfaces", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": true,
    "notes": "Coinage: Wikipedia says the term was coined by Michal Malewicz in 2020. The UX Collective article opened, and its metadata gives datePublished 2020-11-22, but the member-only body was not readable, so I could not confirm a coining claim in his own words. The HYPE4 version does not claim the coinage. The HYPE4 author bio, on his claymorphism page, says he 'created the basis for design trends like Neumorphism, Glassmorphism, Aurora UI'. NN/g defines the style as 'a visual-design style that utilizes different levels of translucency to create depth', says it has gained popularity since 2020, and notes that Microsoft calls its version 'Acrylic'. Wikipedia names macOS Big Sur (2020) as an early example and Windows Vista/7 Aero as precursors. The Spanish name 'glassmorfismo' is unsourced: it appeared in a search snippet, but I did not open a Spanish page that uses it. Kept as a proposed translation. Overlap: fluent-design (Acrylic) and liquid-glass."
  },
  {
    "slug": "claymorphism",
    "name": {"en": "Claymorphism", "es": "Claymorfismo"},
    "aliases": {"en": ["fluffy 3D", "Neumorphism 2.0"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "Post-neumorphism UI trend, early 2020s", "year_start": null},
    "summary_en": "Soft, inflated, clay-like 3D shapes with very rounded corners, made from two inner shadows and one large offset outer shadow, usually in bright friendly colours.",
    "sources": [
      {"title": "Claymorphism in user interfaces (HYPE4 Academy, Michał Malewicz, undated)", "url": "https://hype4.academy/articles/design/claymorphism-in-user-interfaces", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "low",
    "in_seed": true,
    "notes": "Malewicz describes Claymorphism as an 'inflated' evolution of neumorphism (under the heading 'Neumorphism 2.0?') and says 'I call it \"fluffy 3d\"'. He does NOT claim to have coined 'Claymorphism'. He credits Pitch, Amrit Pal Singh, Sam Briskar and Icons8 with pushing the style. The page carries no date, so year_start is null; no verified year. The page says the style was not yet fully achievable in pure CSS. Low confidence: one source, with no coiner or date. The Spanish name is unsourced (proposed translation). I verified no live example."
  },
  {
    "slug": "aurora-ui",
    "name": {"en": "Aurora UI", "es": "Aurora UI"},
    "aliases": {"en": ["aurora gradients", "mesh gradient background"], "es": ["interfaz aurora"]},
    "kinds": ["visual-style", "effect"],
    "origin": {"era": "UI trend named in March 2021", "year_start": 2021},
    "summary_en": "Large, blurred, organic multicolour gradient backgrounds, like an aurora borealis, behind otherwise clean and legible interface elements.",
    "sources": [
      {"title": "Aurora UI — new visual trend for 2021 (UX Collective, Michal Malewicz, datePublished 2021-03-07 per page metadata)", "url": "https://uxdesign.cc/aurora-ui-new-visual-trend-for-2021-c763a7daa7e2", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Aurora UI — new visual trend for 2021 (HYPE4 Academy, Michał Malewicz)", "url": "https://hype4.academy/articles/design/aurora-ui-new-visual-trend-for-2021", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://stripe.com/"],
    "confidence": "medium",
    "in_seed": true,
    "notes": "Malewicz (HYPE4): 'Blurred, organic gradient backgrounds are going to be a thing this year.' Neither version I opened explicitly claims the coinage; the attribution rests on his authorship of the naming article and his HYPE4 bio. The UX Collective body is member-only. A search summary said the article cites Stripe, but I could not read that in the article, so it is unverified. stripe.com, opened today, has heavy gradient markup (over 100 'gradient' class occurrences); a visual check of the aurora look was not done. A daisyUI trends page, seen only in search results and not opened, reportedly treats 'Aurora UI' and 'mesh gradient' as descriptive labels; unverified. The Spanish name is unsourced."
  },
  {
    "slug": "bento-box-grid",
    "name": {"en": "Bento grid", "es": "Cuadrícula bento"},
    "aliases": {"en": ["bento box", "bento UI", "bento layout"], "es": ["bento grid"]},
    "kinds": ["layout-pattern", "visual-style"],
    "origin": {"era": "Early 2020s, popularised by Apple product and keynote graphics", "year_start": 2022},
    "summary_en": "Content split into a modular grid of rounded, differently sized rectangular cards, like the compartments of a Japanese bento box, each showing one feature or idea.",
    "sources": [
      {"title": "How to Use Bento Grids Design in Your Web Projects (freeCodeCamp, David Jaja, 2024-04-04)", "url": "https://www.freecodecamp.org/news/bento-grids-in-web-design/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "What is the Bento UI Trend, and How Can You Get Started? (WebDesignerDepot, Louise North, 2023-07-19)", "url": "https://webdesignerdepot.com/what-is-the-bento-ui-trend-and-how-can-you-get-started", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://www.apple.com/iphone/", "https://stripe.com/"],
    "confidence": "medium",
    "in_seed": true,
    "notes": "Overlap: the layout researcher also covers bento; reconcile the two entries. freeCodeCamp: the name refers to Japanese bento boxes, Apple uses the pattern in product promo videos, and CSS Grid helped it spread. WebDesignerDepot (2023): 'the origin is disputed', with some crediting Apple and others pointing out that 'Microsoft's Metro UI was effectively Bento UI'. year_start 2022 is weak: a search snippet credited Apple's iPhone 14 page (2022), but I did not open that source. WDD 2023 says the style gained momentum 'in the last year or two'. Live examples opened today: apple.com/iphone uses 'card tile tile-rounded' gallery markup; stripe.com markup contains 'modular-solutions-bento-card' classes. bentogrids.com returned only a JS shell. The Spanish name is unsourced."
  },
  {
    "slug": "liquid-glass",
    "name": {"en": "Liquid Glass", "es": "Liquid Glass"},
    "aliases": {"en": [], "es": []},
    "kinds": ["visual-style", "effect"],
    "origin": {"era": "Apple platform design language, WWDC 2025 (iOS 26 and siblings)", "year_start": 2025},
    "summary_en": "Apple's translucent material that reflects and refracts what is behind it, adapts its colour to content and to light or dark settings, and responds to movement with specular highlights, used as a floating layer for controls and navigation.",
    "sources": [
      {"title": "Apple introduces a delightful and elegant new software design (Apple Newsroom, 2025-06-09)", "url": "https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "Apple elevates the iPhone experience with iOS 26 (Apple Newsroom, 2025-06-09)", "url": "https://www.apple.com/newsroom/2025/06/apple-elevates-the-iphone-experience-with-ios-26/", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "OS - Top OS Features - Apple", "url": "https://www.apple.com/os/", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://www.apple.com/os/"],
    "confidence": "high",
    "in_seed": true,
    "notes": "Apple Newsroom (2025-06-09): a translucent material that 'reflects and refracts its surroundings', across iOS 26, iPadOS 26, macOS Tahoe 26, watchOS 26 and tvOS 26, 'Inspired by the depth and dimensionality of visionOS'. Today apple.com/os (iOS 27 era) describes 'Updates to Liquid Glass ... more uniform refraction and improved contrast' and a slider 'from ultraclear to fully tinted', so the style is live and still evolving. developer.apple.com/documentation/technologyoverviews/liquid-glass is JS-only and was not readable. The live example is Apple's marketing page; the style itself lives in the OS, not on the web. I did not check what Apple's Spanish site calls it, so the Spanish name is unsourced; the brand name is kept."
  },
  {
    "slug": "grain-noise-texture",
    "name": {"en": "Grainy gradients", "es": "Degradados granulados"},
    "aliases": {"en": ["grain texture UI", "noise texture", "noisy gradients"], "es": ["textura de grano", "ruido"]},
    "kinds": ["effect", "technique"],
    "origin": {"era": "Web technique documented 2021, borrowed from Dribbble/Behance illustration", "year_start": 2021},
    "summary_en": "A fine film-grain noise layer over flat colours or gradients, usually SVG feTurbulence plus CSS filters, which adds tactile texture and hides colour banding.",
    "sources": [
      {"title": "Grainy Gradients (CSS-Tricks, Jimmy Chion, 2021-09-13)", "url": "https://css-tricks.com/grainy-gradients/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Acrylic material - Windows apps (Microsoft Learn)", "url": "https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "low",
    "in_seed": false,
    "notes": "CSS-Tricks (2021): designers on Dribbble and Behance use noise for texture, but 'noise is rarely used in web design'. The method is SVG <feTurbulence> plus a contrast/brightness filter, optionally with mix-blend-mode. year_start 2021 is the date of this source, not an origin. Fluent's Acrylic includes a slight noise layer (Wikipedia, Fluent page), a related precedent. Low confidence: an effect with no coiner and no canonical name; 'Grainy gradients' is the title of the most-cited article. Might fit better as an effect that modifies other styles (aurora-ui, glassmorphism). Spanish name unsourced. No live example verified."
  },
  {
    "slug": "dark-mode",
    "name": {"en": "Dark Mode", "es": "Modo oscuro"},
    "aliases": {"en": ["dark theme", "dark UI", "night mode"], "es": ["tema oscuro"]},
    "kinds": ["visual-style", "interaction"],
    "origin": {"era": "System-wide OS appearance setting, late 2010s", "year_start": null},
    "summary_en": "An appearance where interfaces use dark backgrounds with lighter, often brighter foreground text and accents; colours are adjusted rather than simply inverted, for comfort in low light.",
    "sources": [
      {"title": "Dark Mode - Human Interface Guidelines (Apple Developer, JSON data endpoint)", "url": "https://developer.apple.com/tutorials/data/design/human-interface-guidelines/dark-mode.json", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Dark Mode vs. Light Mode: Which Is Better? (NN/g, Raluca Budiu, 2020-02-02)", "url": "https://www.nngroup.com/articles/dark-mode/", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://linear.app/"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Apple HIG: 'Dark Mode is a systemwide appearance setting that uses a dark color palette to provide a comfortable viewing experience tailored for low-light environments'. Its colours 'include dimmer background colors and brighter foreground colors' and 'aren't necessarily inversions'. The human-readable HIG page (https://developer.apple.com/design/human-interface-guidelines/dark-mode) is JS-only; I read Apple's JSON data endpoint for it. NN/g: people with normal vision tend to perform better in light mode, and some people with cataracts perform better in dark mode. year_start is null because I opened no source for an origin date. The OLED true-black (#000000) variant is NOT verified: I opened no source for it, and the Material dark-theme page (m2.material.io) was JS-only. It could become its own entry if sourced. linear.app, opened today, serves data-theme=\"dark\" and theme-color #08090a, a near-black, dark-first product site. This is also a mode, not only a style, which may affect the kinds field. Spanish name 'modo oscuro' unsourced (proposed)."
  },
  {
    "slug": "minimalism-swiss",
    "name": {"en": "Minimalism", "es": "Minimalismo"},
    "aliases": {"en": ["minimalist web design", "minimal UI"], "es": ["diseño minimalista"]},
    "kinds": ["visual-style"],
    "origin": {"era": "Web design, mainstream by the mid-2010s; roots in earlier art and design movements", "year_start": null},
    "summary_en": "Interfaces reduced to essential content: flat surfaces, limited colour, few UI elements, generous negative space and strong typography.",
    "sources": [
      {"title": "The Characteristics of Minimalism in Web Design (NN/g, Kate Moran, 2015-07-12)", "url": "https://www.nngroup.com/articles/characteristics-minimalism/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users (NN/g, Kate Moran, 2015-09-27)", "url": "https://www.nngroup.com/articles/flat-design/", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": [],
    "confidence": "medium",
    "in_seed": true,
    "notes": "NN/g (2015) analysed 112 minimalist websites and lists the defining features as flat design, limited colour schemes and few UI elements, among others; the page summary was cut off in my extraction, so I list only the features I could read. The seed slug is 'minimalism-swiss', which suggests the seed merges web minimalism with the International Typographic (Swiss) Style. I did not research the Swiss Style in this pass, so the match is tentative; Sergio or the main chat should confirm whether web minimalism needs its own slug. Metro is explicitly Swiss-derived (Wikipedia, Metro). year_start null: no verified start date. Spanish 'minimalismo' is the general term; I did not open a Spanish source that uses it for web or UI design, so the Spanish name is unsourced in the UI sense."
  }
]
```

### Inferences
- Malewicz (HYPE4 Academy / UX Collective) is the naming hub for the "-morphism" family: neumorphism (popularised and shortened by him), glassmorphism (attributed to him), Aurora UI (his article), claymorphism (written up by him but not claimed). His own bio claims he "created the basis" for these trends, which is self-reported.
- The interface eras alternate between depth and flatness: skeuomorphism, then flat/Metro, then Flat 2.0/Material, then neumorphism and glassmorphism, then Liquid Glass. NN/g supports the first two steps; the rest is my inference.
- Translucent-material styles overlap: glassmorphism (trend name), Fluent Acrylic (Microsoft's term), Liquid Glass (Apple's term). StyleDex may want glassmorphism as the parent style and the other two as vendor implementations.

### Gaps
- No opened originator source for flat design, Flat 2.0, bento, grain, dark mode or minimalism.
- Glassmorphism, neumorphism and Aurora UI articles on UX Collective are member-only; I read only the opening text or the metadata.
- Material, Apple Developer and bentogrids.com pages are JS-only and could not be read through WebFetch or curl.

## Naming disputes

### Takeaway
The main disputes: who coined "neumorphism" (Kelley/Kelly vs Malewicz) and its spelling; whether glassmorphism is a new style or a rename of frosted glass and Aero; the origin of bento (Apple vs Metro); and how Material You, Material 3 and M3 Expressive relate.

### Cited Findings
- Neumorphism vs Neuomorphism vs New skeuomorphism vs Soft UI: Malewicz says a commenter, "Jason Kelley", called the "New skeuomorphism" trend "Neuomorphism" and that he "decided to skip the 'o'" — [UX Collective, 2019-12-17](https://uxdesign.cc/neumorphism-in-user-interfaces-b47cef3bf3a6). Wikipedia instead says the term "was coined by Jason Kelly in 2019 as a portmanteau of neo and skeuomorphism", gives "soft UI" as an alternative name, and credits Alexander Plyuto's Dribbble mockup — [Wikipedia](https://en.wikipedia.org/wiki/Neumorphism). The coiner's surname is spelled "Kelley" by Malewicz and "Kelly" by Wikipedia; Malewicz's primary source should take precedence.
- "Neomorphism": this frequently seen spelling did not appear in any source I opened. It is listed under Not verified, not as an alias.
- Glassmorphism vs frosted glass, Acrylic and Aero: NN/g says glassmorphic elements "look like frosted glass", that Microsoft's version is called "Acrylic", and that design systems often file the style under "material" — [NN/g](https://www.nngroup.com/articles/glassmorphism/). Wikipedia calls Windows Vista and 7 Aero precursors and says the term was coined by Malewicz in 2020 — [Wikipedia](https://en.wikipedia.org/wiki/Glassmorphism). Microsoft calls its material Acrylic — [Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic).
- Claymorphism: Malewicz uses his own label, "fluffy 3d", and does not claim the name "Claymorphism" — [HYPE4](https://hype4.academy/articles/design/claymorphism-in-user-interfaces).
- Bento origin: "the origin is disputed. Some say Bento UI took off thanks to Apple … Other people point out that Microsoft's Metro UI was effectively Bento UI" — [WebDesignerDepot, 2023](https://webdesignerdepot.com/what-is-the-bento-ui-trend-and-how-can-you-get-started).
- Material You vs Material 3 vs M3 Expressive: Google introduced "a single design language called Material You" — [Google, 2021](https://blog.google/products/android/android-12-beta/). Wikipedia labels the same version "Material Design 3 (Material You)" and treats "Material 3 Expressive" as a later subsection — [Wikipedia](https://en.wikipedia.org/wiki/Material_Design). Google frames Expressive as an update that builds on Material You — [Google, 2025](https://blog.google/products/android/material-3-expressive-android-wearos-launch/).
- Spanish spellings for skeuomorphism vary: "esqueumorfismo o esqueuomorfismo" — [es.wikipedia](https://es.wikipedia.org/wiki/Esqueumorfismo); "skeuomorfismo" — [Elementor ES](https://elementor.com/blog/es/que-es-el-skeuomorfismo-en-el-diseno-de-experiencia-de-usuario/); "skeumorfismo" — [KeepCoding](https://keepcoding.io/blog/que-es-skeumorfismo/).

### Inferences
- In this style family, the person who coined a term and the person who popularised it can differ, so the census should record both and state who did what.

### Gaps
- I did not open Alexander Plyuto's Dribbble shot or Jason Kelley's comment.

## Excluded

### Takeaway
I rejected or deferred candidates that are out of scope, are vendor sub-features, or lacked evidence.

### Cited Findings
- Frutiger Aero and Windows Aero: Wikipedia mentions both as glassmorphism precursors — [Wikipedia](https://en.wikipedia.org/wiki/Glassmorphism). Deferred to the retro/Y2K researcher.
- Android "Holo" (2011–2013 era): mentioned only in passing in [Wikipedia: Flat design](https://en.wikipedia.org/wiki/Flat_design). It has thin evidence and is closer to a vendor theme than a nameable web style.
- Mica and Acrylic as separate entries: these are Fluent materials, so I folded them into fluent-design — [Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/style/mica).
- Material 3 Expressive as a separate entry: folded into material-you (see Naming disputes). Can be split on request.
- "Mesh gradient" as a separate entry: folded into aurora-ui as an alias, because I opened no source that distinguishes the two.
- "Plasticity in UI" (a Malewicz 2024 product listing seen in search results): not opened, and there is no evidence it is an established style.
- Brutalism, neubrutalism, Y2K, vaporwave, Memphis, cyberpunk: out of scope per the brief.

### Inferences
- OLED true-black could become a separate entry if a source is found; for now it is only a note on dark-mode.

### Gaps
- None beyond those listed under Not verified.

## Not verified

### Takeaway
I did not confirm the following claims or URLs in an opened source. Do not use them as facts.

### Cited Findings
- Malewicz's own coining statement for "Glassmorphism": the article body was paywalled; only the metadata date (2020-11-22) was confirmed — [UX Collective](https://uxdesign.cc/glassmorphism-in-user-interfaces-1f39bb1308c9).
- That the Aurora UI article cites Stripe as an example: this comes only from a search summary — [UX Collective](https://uxdesign.cc/aurora-ui-new-visual-trend-for-2021-c763a7daa7e2).

### Inferences
- Unverified and unsourced items:
  - The spelling "neomorphism" as an alias.
  - "Modern UI" as an alias for Metro.
  - The date and author of Alexander Plyuto's Dribbble shot.
  - The claim that bento's web start was Apple's iPhone 14 page in 2022.
  - OLED true-black (#000000) as a dark-mode variant.
  - A start year for dark mode.
  - The year of claymorphism.
  - Content of Apple's Liquid Glass developer documentation (JS-only page).
  - Content of the m3.material.io pages (JS-only).
  - Spanish names marked unsourced: glassmorfismo, claymorfismo, cuadrícula bento, diseño semiplano, degradados granulados, modo oscuro, and the Spanish names for Liquid Glass, Fluent, Metro and Material You.
  - Whether stripe.com visually shows the aurora look; only its gradient markup was confirmed.
  - Live product examples for neumorphism, glassmorphism and claymorphism: none were verified.

### Gaps
- A second pass with a rendering browser could read the JS-only official docs (Material, Apple Developer) and confirm visual examples.
