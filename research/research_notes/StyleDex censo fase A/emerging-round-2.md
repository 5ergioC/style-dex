# Emerging 2025-2026 web design styles, round 2

Scope: candidates the first emerging pass did not reach (chat-first UI, agentic dashboards, AI gradient glow, bento 2.0, tactile/squishy 3D, soft brutalism, retro-futurism, maximalism/dopamine, neo-skeuomorphism, dark academia, editorial brutalism, glow/aura, Swiss revival, big type, organic/blob, cozy/soft UI), plus named trends found in 2025-2026 trend reports (Figma, Webflow, DesignRush, Fireart, Creative Bloq). All sources and examples were opened on 2026-11-04, with curl for page text and the desktop browser pane for screenshots.

Result: **2 new entries** (`chat-first-layout` and `human-scribble`). Most candidates already exist in the seed or in earlier fase A notes, or could not be shown on 2 live sites. New evidence for existing entries is under "Excluded".

## Entries

### Takeaway
Only two candidates had a naming source and 2+ live examples that I checked myself. The chat-first app layout is medium confidence: Built In names it, and Gemini, ChatGPT and Perplexity all use it. Human Scribble is low confidence: only DesignRush names it, and I confirmed it on Oatly and Notion's AI page.

```json
[
  {
    "slug": "chat-first-layout",
    "name": {"en": "Chat-first layout", "es": ""},
    "aliases": {"en": ["conversation-first interface", "conversational UI layout", "AI chat interface", "copy-paste design (Built In)"], "es": []},
    "kinds": ["layout-pattern"],
    "origin": {"era": "2020s AI era", "year_start": 2025},
    "summary_en": "The whole page is a conversation: a mostly empty, minimal canvas with a greeting question, a large prompt box with model and tool controls, and a left sidebar of past chats, instead of conventional navigation.",
    "sources": [
      {"title": "Understanding the Design Trend That's Taken Over AI (Built In, Olena Mostepan, 2025-06-16)", "url": "https://builtin.com/artificial-intelligence/ai-minimalist-design", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "17 Web Design Trends for 2026, section 12 'Agentic AI' (DesignRush, Nicole Causapin, modified 2026-10-20)", "url": "https://www.designrush.com/agency/website-design-development/trends/web-design-trends", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Top Web design trends for 2026, 'AI trend 1: Chatbots' (Figma resource library)", "url": "https://www.figma.com/resource-library/web-design-trends/", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://gemini.google.com/", "https://chatgpt.com/", "https://www.perplexity.ai/"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Built In describes the layout as a checklist: a chat-like interface, a left-hand bar of past conversations, a bottom prompt field with a blinking cursor, optional dark mode, and regenerate/retry buttons. It calls the convergence 'copy-paste design' and names ChatGPT, Claude, Gemini, Perplexity and Midjourney. DesignRush (section 12) uses 'conversation-first interfaces' and advises building 'around a single prominent natural language input'. Figma lists 'Chatbots' as an AI trend for 2026 but describes no layout. Screenshots (2026-11-04, Spanish locale): gemini.google.com/app showed a centred greeting ('Hola, soy Gemini. ¿Por dónde empezamos?') and a left sidebar; chatgpt.com showed '¿Por dónde empezamos?', a central 'Pregunta a ChatGPT' composer and a left sidebar; perplexity.ai showed '¿Qué quieres saber?', a composer and a left sidebar. year_start 2025 is the earliest naming source I opened. The pattern is older than that, but I opened no dated source for its first appearance [unverified]. OVERLAP: this is the whole-app layout. The 'prompt-box hero' (a marketing-page hero with a prompt input), excluded in emerging-and-spanish.md, is a narrower case, so Sergio may want one entry to absorb the other. es name unsourced: I propose 'diseño centrado en el chat' or 'interfaz conversacional'. I saw neither in a Spanish design source."
  },
  {
    "slug": "human-scribble",
    "name": {"en": "Human Scribble", "es": ""},
    "aliases": {"en": ["hand-drawn web design", "doodle UI", "sketchy illustration style"], "es": []},
    "kinds": ["visual-style"],
    "origin": {"era": "2020s AI era", "year_start": 2026},
    "summary_en": "Hand-drawn illustrations, doodles, handwritten notes and sketchy line art laid over an otherwise ordinary interface, on purpose, so the site reads as made by a person rather than generated.",
    "sources": [
      {"title": "17 Web Design Trends for 2026, section 5 'Human Scribble: Handmade Details That Give Websites Personality' (DesignRush, Nicole Causapin, modified 2026-10-20)", "url": "https://www.designrush.com/agency/website-design-development/trends/web-design-trends", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "8 web design trends to watch in 2026, '2. Art converging with advanced UI' (Webflow blog, Leah Retta, 2025-12-23)", "url": "https://webflow.com/blog/web-design-trends-2026", "type": "article", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://www.oatly.com/", "https://www.notion.com/product/ai"],
    "confidence": "low",
    "in_seed": false,
    "notes": "DesignRush says Human Scribble 'works at the illustrative level', unlike neobrutalism's borders, and names Oatly and Mary Agency (mary.co.uk) as examples. Webflow's trend 2 supports the idea but does not use the name: 'vintage illustration styles, classical art references, and hand-drawn elements paired with modern interactions'. Oatly (opened): the page data contains image alt text such as 'Pink sticky note with handwritten text' and 'Illustration of a smiling pink figure holding a milk carton'. The screenshot showed bordered cards on a dotted background. Notion AI page (opened, screenshot): the hero 'Meet your 24/7 AI team' is built around black-line hand-drawn character doodles. mary.co.uk loaded, but its screenshot failed, so it is not used. Only one source names the style, and it is an agency directory, so confidence is low. year_start 2026 is approximate: the DesignRush page was first published 2025-05-26 and modified 2026-10-20, and I cannot tell when the section was added. Hand-drawn web illustration as such is much older. OVERLAP: this is the visual side of 'Anti-AI Crafting' (excluded in emerging-and-spanish.md for lack of web examples), and it sits near `scrapbook` and `collage`. es name unsourced: I propose 'garabato humano' or 'estilo dibujado a mano'."
  }
]
```

### Cited Findings
- Figma's 2026 list names 13 trends: 3D/immersive, experimental navigation, vibrant colour ('dopamine design'), bold typography, dark mode, motion, gamified design, neumorphism, retrofuturism, maximalism, collage, neo-brutalism/anti-design and sustainable web design. Its AI trends are chatbots, voice and progressive lead nurturing — [Figma](https://www.figma.com/resource-library/web-design-trends/)
- Webflow's 2026 list: proprietary effects, art converging with advanced UI, minimalism in copy, the TL;DR experience, explosion of color, dynamic text treatments, guided scrolling, the infinite canvas — [Webflow, 2025-12-23](https://webflow.com/blog/web-design-trends-2026)
- DesignRush's 2026 list includes neobrutalism, glassmorphism, neumorphism ('back'), dopamine design, Human Scribble, liquid and anti-grid layouts, bento, kinetic typography, MX, agentic AI and gamification. It lists retrofuturism under 'worth rethinking' — [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends)
- Built In says AI tools 'are converging on a surprisingly uniform aesthetic': a minimal canvas, a left history bar and a bottom prompt field — [Built In, 2025-06-16](https://builtin.com/artificial-intelligence/ai-minimalist-design)

### Inferences
- The 2026 reports frame most trends as reactions against AI-made sameness (Webflow 'intentionality', DesignRush 'Polished Is No Longer Enough', Fireart 'prove human authorship'). Human Scribble and tactile brutalism are two named answers to that.

### Gaps
- Without screenshots, I could not visually confirm the styles of several reports' examples. See "Not verified".

## Naming disputes

### Takeaway
The names here come from trend-list authors, not from originators, so all of them are provisional.

### Cited Findings
- **Chat-first layout**: Built In calls the phenomenon 'copy-paste design' (a criticism, not a style name), DesignRush says 'conversation-first interfaces', and Figma says 'Chatbots'. None of them coins a style name, so 'Chat-first layout' is my descriptive label. The 'prompt-box hero' from the first pass overlaps, and the two should be merged or clearly split (whole-app layout vs marketing hero) — [Built In](https://builtin.com/artificial-intelligence/ai-minimalist-design); [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends)
- **Human Scribble**: only DesignRush uses the term. Webflow describes the same impulse as 'Art converging with advanced UI', and Creative Bloq's 2026 list has 'Anti-AI Crafting' (already handled in the first pass) — [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends); [Webflow](https://webflow.com/blog/web-design-trends-2026); [Creative Bloq, Tom May, 2025-12-23](https://www.creativebloq.com/design/graphic-design/texture-warmth-and-tactile-rebellion-the-big-graphic-design-trends-for-2026)
- **Neo-brutalism vs anti-design**: Figma uses 'Neo-brutalism/"anti-design"' as one trend with a slash, but the census keeps `neubrutalism` and `anti-design` as separate entries — [Figma](https://www.figma.com/resource-library/web-design-trends/)
- **Tactile brutalism vs soft UI**: Fireart sets 'tactile brutalism' against 'Soft UI (or Neumorphism)', using Soft UI as a synonym for neumorphism. That conflicts with treating 'cozy / soft UI' as a separate 2026 style — [Fireart, 2026-04-21](https://fireart.studio/blog/the-best-web-design-trends/)

### Inferences
- Naming is unsettled: three reports describe the same anti-AI, human-made impulse under three different names.

### Gaps
- I found no originator or first-use source for either new name.

## Excluded

### Takeaway
Most candidates are already covered, have no credible naming source, or showed fewer than 2 live examples when I checked.

### Cited Findings
- **AI gradient glow (purple-blue AI glow)**: named as a pattern by UX Collective ('starbursts, glow, purple gradients' across Meta AI, Gemini, Apple Intelligence, Copilot, Notion AI and others; Allen, 2024-06-17) and by ShapeofAI ('Purple is the most dominant color by far' among products with AI features). However, it emerged before 2025, and in my 2026-11-04 screenshots it did **not** show on Gemini (plain white), GitHub Copilot (dark with green CTA), Notion AI (hand-drawn black line art) or Adobe Firefly (black and white). Apple Intelligence showed only a soft white glowing Siri orb. That is fewer than 2 confirmed examples now, and the effect is already covered by `gradient-border-glow` (effects-techniques.md). Suggested note for `gradient-border-glow`: 'AI-feature purple glow, documented 2024, receding on major AI sites by late 2026' — [UX Collective](https://uxdesign.cc/the-way-we-design-ai-looks-like-nostalgia-already-aa5dfc01d4c7); [ShapeofAI](https://shapeof.ai/patterns/color)
- **Tactile brutalism**: named by Fireart Studio (agency blog, Kostia Varhatiuk, 2026-04-21) as sharp 0px geometry, 1px solid borders, no drop shadows and acid accents on dark backgrounds. Its example rozebunker.nl did render, with outlined boxes, a vertical 'MENU' and a square bordered modal on a dark page, which fits. masaigon.space (Fireart's example for its trend 2, not trend 1) stayed black after 8 s. That is one confirmed example and a single agency-blog source, so it fails the 2-example rule. It is a good recheck candidate, and it overlaps `neubrutalism` and `brutalism` — [Fireart](https://fireart.studio/blog/the-best-web-design-trends/)
- **Art converging with advanced UI (product UI framed on painted backdrops)**: Webflow names it and gives Rootly and Pencil.dev. Rootly confirmed (screenshot: the product UI sits over a painted mountain landscape). pencil.dev now redirects to pen.dev, whose hero showed a product canvas, not the ASCII classical figure Webflow describes. That is one example, so it is excluded — [Webflow](https://webflow.com/blog/web-design-trends-2026)
- **Dark academia**: an internet aesthetic from the 2010s (daisyUI trends: 'Online formation in the 2010s; mass visibility around 2020'), so it is not a 2025-2026 emergence. Live web example: Automattic's 'Dark Academia' WordPress theme (ThemeShaper post 2024-05-10; the wordpress.org page shows a 'not updated in over 2 years' warning, with a dark photo column next to parchment-toned posts and Caslon serif). That is one example only. daisyUI is a component-library style directory and offers an 'AI Prompt' for each style, so it is weak as a source — [ThemeShaper](https://themeshaper.com/dark-academia/); [WordPress.org](https://wordpress.org/themes/dark-academia/); [daisyUI trends](https://trends.daisyui.com/trend/dark-academia/)
- **Retro-futurism revival**: Figma 2026 names 'Retrofuturism' (neon, chrome, pixel art, sci-fi gradients), and DesignRush calls it overused 'template thinking'. It is already split across `y2k`, `neo-y2k`, `cassette-futurism` and `synthwave-outrun` (anti-design-nostalgia.md). Recommendation: add 'retrofuturism' as an umbrella alias, not a new entry — [Figma](https://www.figma.com/resource-library/web-design-trends/); [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends)
- **Maximalism / dopamine design** (no new entry, as instructed). New evidence for `maximalism-web`: Figma 2026 trend 10 names Spotify and Liquid Death. For `dopamine-design`: Figma 2026 trend 3 ('"dopamine design" aesthetics', with Lush, Headspace and Starface), DesignRush 2026 trend 4 (links starface.world), and Webflow's 'Explosion of color' (Tesoro, Hurry Up and Have Fun) — [Figma](https://www.figma.com/resource-library/web-design-trends/); [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends); [Webflow](https://webflow.com/blog/web-design-trends-2026)
- **Neo-skeuomorphism / neumorphism revival**: already the seed `neumorphism`. New evidence: Figma 2026 lists Neumorphism as trend 8, and DesignRush has 'The Trend That Failed Accessibility in 2020 Is Back'. These belong in that entry's notes — [Figma](https://www.figma.com/resource-library/web-design-trends/); [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends)
- **Bento 2.0**: already the seed `bento-box-grid`. Fireart's 'Bento Grid Paradox' and DesignRush trend 7 (Givingli) treat it as continuing, not as a new '2.0' style. I found no source using 'Bento 2.0' — [Fireart](https://fireart.studio/blog/the-best-web-design-trends/); [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends)
- **Liquid design / anti-grid** (DesignRush trend 6, Hatom): covered by `broken-grid-layout` (layout-patterns.md) and `svg-morph` (effects-techniques.md). This is a candidate alias, not a new entry — [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends)
- **Big type / oversized typography**: Figma 2026 trend 4 'Bold typography' (Glossier, Samsung), Webflow 'Dynamic text treatments' and Fireart 'Typography as the Primary Architecture'. Every report treats it as a general technique, and its moving form is already `kinetic-typography`. I did not verify a distinct style name. Not added.
- **Swiss revival**: Swiss Style is already in the seed (`minimalism-swiss`). The only 2025-26 source I opened is an abduzeedo project post ('builds on swiss design heritage', 2026-07-20), which describes one studio's work, not a named web trend — [abduzeedo](https://abduzeedo.com/design-trends-2025-systematic-grids-and-typographic-tension)
- **Tactile / squishy 3D**: covered by `claymorphism` (interface-eras.md). I found no separate 2025-26 name.
- **Glow / aura design**: covered by the seed `aurora-ui` and by `shader-mesh-gradient`. I found no separate 2025-26 name.
- **Organic / biomorphic / blob shapes**: covered by `svg-morph` ('morphing blobs') and DesignRush's 'liquid design'. Not added.
- **Agentic dashboards**: Smashing Magazine has a February 2026 UX-patterns article on agentic AI (Victor Yocco, per search results; the page downloaded, but I did not extract its body). The topic is about trust and control in UX (plan previews, approvals), not a visual or layout style, and agent consoles sit behind logins, so I could not open live examples. Not added — [Smashing Magazine](https://www.smashingmagazine.com/2026/02/designing-agentic-ai-practical-ux-patterns/)
- **Brutalist-lite / soft brutalism, editorial brutalism, cozy / soft UI**: no credible 2025-26 report I opened uses these names. Fireart uses 'Soft UI' only as a synonym for neumorphism. Not researched further for lack of budget.
- **Other named 2026 trends, not added because they are not visual or layout styles**: Webflow 'Minimalism in copy', 'The TL;DR experience', 'Guided scrolling', 'Proprietary effects'; DesignRush 'Machine Experience (MX)', 'Content-first', 'Performance-first'; Figma 'Gamified design', 'Sustainable Web design'.
- **Webflow 'The infinite canvas'** (dot grids, nodes, open canvas, with Flim as the example): a plausible layout motif, but only one named example. Not verified — [Webflow](https://webflow.com/blog/web-design-trends-2026)

### Inferences
- Several 'emerging' candidates are older styles that 2026 reports relabel (neumorphism, retrofuturism, maximalism). The census should record the 2026 mentions as revival notes, not as new entries.

### Gaps
- I did not search for Spanish names of either new entry in Spanish design sources.

## Not verified

### Takeaway
These items are plausible but were not confirmed in this pass.

### Cited Findings
- masaigon.space: the HTML downloaded, but the page stayed black in the browser after 8 s.
- mary.co.uk (DesignRush's Human Scribble example): the page loaded ('Creative Search Agency | Mary'), but the screenshot failed, so I could not judge its look.
- The Creative Bloq 2026 graphic-trends article: I read only its headings (Anti-AI Crafting, AI gets crafty too, Emotional colour, Multisensory identities, Return of brand characters, Type as design, Layered storytelling, More from minimalism) — [Creative Bloq](https://www.creativebloq.com/design/graphic-design/texture-warmth-and-tactile-rebellion-the-big-graphic-design-trends-for-2026)
- The Smashing Magazine agentic-AI article: downloaded but not read, so its pattern list is [unverified].
- The first appearance of the chat-first layout (before 2025): [unverified].
- Claims that Figma's examples (Glossier, Samsung, Spotify, Liquid Death, Lush, Headspace) currently show the styles Figma attributes to them: not opened in this pass.
- The setproduct.com 'Retro and brutalist UI design: a 2026 field guide' page downloaded but was not parsed (encoding error), so it is not used.
- The fireart.studio page metadata shows 'Updated: November 2, 2026'. It may have been revised after its April publication.

### Gaps
- Requests for Sergio (outside the research chat's authority): none. All changes are in research notes.
