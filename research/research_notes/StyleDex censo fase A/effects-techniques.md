# Effects, techniques and interactions (StyleDex census, phase A)

Researcher notes, accessed 2026-11-04. Every URL below was opened on that date with curl, the GitHub API (`gh api`) or WebFetch. GitHub creation dates, licenses and star counts come from the GitHub API on that date.

Conventions used in the JSON:
- `origin.year_start` is the **earliest dated evidence I opened**, not a proven origin, unless the notes say "origin". Where even a floor would mislead (the effect is clearly much older than anything I could open), it is `null` and the notes say why.
- Every `name.es` is **unsourced** (I found no Spanish practitioner source for any of these; the Spanish MDN pages for View Transitions, scroll-driven animations and variable fonts returned an empty or near-empty page). They are proposals for Sergio to review.
- Tympanus/Codrops article pages return HTTP 403 (Cloudflare) to curl and WebFetch. Codrops demos are cited through their official GitHub repos (github.com/codrops/...), which I opened through the API. The article links stored in those repos' `homepage` field were not opened.

## 1. Entries

```json
[
  {
    "slug": "shader-mesh-gradient",
    "name": {"en": "Shader mesh gradient", "es": "Degradado de malla con shader"},
    "aliases": {"en": ["mesh gradient", "Stripe gradient", "animated gradient", "WebGL gradient", "shader gradient"], "es": []},
    "kinds": ["effect", "technique"],
    "origin": {"era": "2020s WebGL hero backgrounds", "year_start": 2020},
    "summary_en": "A soft, multi-colour gradient whose colour blobs drift and blend continuously, rendered live by a WebGL or canvas shader rather than a static image.",
    "sources": [
      {"title": "How To: Create the Stripe Website Gradient Effect (Kevin Hufnagl)", "url": "https://kevinhufnagl.com/how-to-stripe-website-gradient-effect/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Paper Shaders: ultra-fast zero-dependency shaders", "url": "https://shaders.paper.design/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "paper-design/shaders (GitHub)", "url": "https://github.com/paper-design/shaders", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "ruucm/shadergradient (GitHub)", "url": "https://github.com/ruucm/shadergradient", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://shaders.paper.design/", "https://shadergradient.co/", "https://whatamesh.vercel.app/"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "Hufnagl's article (published 2020-07-22, modified 2021-10-29 per its metadata) reverse-engineers 'the tilted gradient effect on Stripe's new website'. It credits the Stripe team and says Stripe uses a minimal WebGL implementation 'they called minigl'. So 2020 is an evidence floor, and Hufnagl is a reverse-engineer, not the originator. Today's stripe.com HTML has no gradient-canvas or minigl marker, only one 'squeezy-carousel__canvas', so Stripe may no longer ship it on the homepage. Paper Shaders (repo created 2024-10-09, Apache-2.0) lists 'mesh gradient' and 'static mesh gradient'. ShaderGradient: repo created 2022-04-16, and the GitHub API reports no license; the earlier catalog says MIT on npm, which I did not re-check. whatamesh.vercel.app returned only its title ('whatamesh'), with no author or credit visible. It overlaps the seed aurora-ui, which may be the visual style this effect produces; the census writer should decide whether to merge them."
  },
  {
    "slug": "liquid-metal",
    "name": {"en": "Liquid metal", "es": "Metal líquido"},
    "aliases": {"en": ["chrome effect", "liquid chrome", "liquid logo"], "es": []},
    "kinds": ["effect"],
    "origin": {"era": "mid-2020s shader effects", "year_start": 2025},
    "summary_en": "A shader that makes a logo or shape look like flowing, reflective molten chrome.",
    "sources": [
      {"title": "Paper Shaders (liquid metal listed under Logo Animations)", "url": "https://shaders.paper.design/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "paper-design/liquid-logo (GitHub)", "url": "https://github.com/paper-design/liquid-logo", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://shaders.paper.design/"],
    "confidence": "low",
    "in_seed": false,
    "notes": "The liquid-logo repo was created 2025-02-18 ('Turn your logo into liquid metal with Paper Shaders'). Its homepage, liquid.paper.design, returned an almost empty page to curl. The GitHub API reports license NOASSERTION; the earlier catalog says PolyForm Shield 1.0.0, which I did not re-check. Only one producer (Paper) is evidenced, so the 'used by more than one site' bar is not shown. The 'chrome' aesthetic is older (Y2K chrome type is a likely overlap with the seed y2k), but I opened no source for it."
  },
  {
    "slug": "glass-refraction-shader",
    "name": {"en": "Glass refraction shader", "es": "Shader de refracción de vidrio"},
    "aliases": {"en": ["refractive glass", "WebGL liquid glass", "lens distortion", "fluted glass"], "es": []},
    "kinds": ["effect", "technique"],
    "origin": {"era": "mid-2020s, after Apple Liquid Glass", "year_start": 2025},
    "summary_en": "A WebGL shader that bends and distorts whatever sits behind a panel the way real glass refracts light, going beyond the plain blur of CSS backdrop-filter.",
    "sources": [
      {"title": "dashersw/liquid-glass-js (GitHub README)", "url": "https://github.com/dashersw/liquid-glass-js", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "Paper Shaders (fluted glass, lens distortion)", "url": "https://shaders.paper.design/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "backdrop-filter (MDN)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/dashersw/liquid-glass-js", "https://shaders.paper.design/"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "This is the shader technique; the seed liquid-glass is the visual style it imitates, and the seed glassmorphism is the CSS blur version. liquid-glass-js (created 2025-06-11, MIT) promises 'Real-time Refraction' with WebGL shaders and calls itself Apple Liquid Glass-inspired. It needs html2canvas to sample the page, so it refracts a snapshot of the page, not the live page. MDN marks backdrop-filter 'Baseline 2024, newly available since September 2024'. Decide whether to merge this into liquid-glass as a technique note."
  },
  {
    "slug": "particle-effects",
    "name": {"en": "Particle effects", "es": "Efecto de partículas"},
    "aliases": {"en": ["particle background", "particles.js background", "particle burst", "confetti"], "es": []},
    "kinds": ["effect"],
    "origin": {"era": "2010s canvas backgrounds", "year_start": 2014},
    "summary_en": "Many small animated dots or shapes, often linked by lines or reacting to the pointer, used as a backdrop or as bursts on interaction.",
    "sources": [
      {"title": "particles.js (Vincent Garreau)", "url": "https://vincentgarreau.com/particles.js/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "VincentGarreau/particles.js (GitHub)", "url": "https://github.com/VincentGarreau/particles.js", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "tsParticles", "url": "https://particles.js.org/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "codrops/ParticleEffectsButtons (GitHub)", "url": "https://github.com/codrops/ParticleEffectsButtons", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://vincentgarreau.com/particles.js/", "https://particles.js.org/"],
    "confidence": "high",
    "in_seed": false,
    "notes": "The particles.js repo was created 2014-09-06 (MIT), and the site describes 'particles.js v2.0.0, a lightweight JavaScript library for creating particles'. tsparticles was created 2020-02-05 (MIT). The Codrops ParticleEffectsButtons repo (2018-04-25) has no license per the API. 2014 is an evidence floor; zz85/sparks.js, a 3D particle engine for three.js, dates from 2011-07-24."
  },
  {
    "slug": "custom-cursor",
    "name": {"en": "Custom cursor", "es": "Cursor personalizado"},
    "aliases": {"en": ["cursor follower", "cursor trail", "animated cursor", "gooey cursor"], "es": []},
    "kinds": ["effect", "interaction"],
    "origin": {"era": "2020s portfolio and agency sites", "year_start": 2020},
    "summary_en": "The system pointer is hidden or added to with a drawn element (a dot, ring, blob or trail) that follows the mouse and reacts to what it hovers.",
    "sources": [
      {"title": "cursor (MDN)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/cursor", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "codrops/AnimatedCustomCursor (GitHub)", "url": "https://github.com/codrops/AnimatedCustomCursor", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "codrops/GooeyCursor (GitHub)", "url": "https://github.com/codrops/GooeyCursor", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/codrops/AnimatedCustomCursor", "https://github.com/fuzionix/curzr"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "AnimatedCustomCursor ('interactive custom cursor animations using SVG filters') was created 2020-03-24, MIT; GooeyCursor 2023-06-07, MIT; CrosshairDistortion 2021-05-26; fuzionix/curzr ('custom cursor and interactive effect' library) 2022-05-12, with no license per the API. 2020 is only an evidence floor; replacing the cursor image with CSS `cursor: url()` is far older, but I opened no dated source for it."
  },
  {
    "slug": "parallax-scrolling",
    "name": {"en": "Parallax scrolling", "es": "Desplazamiento parallax"},
    "aliases": {"en": ["parallax", "CSS parallax"], "es": ["efecto parallax"]},
    "kinds": ["effect", "technique"],
    "origin": {"era": "early 2010s single-page sites", "year_start": 2012},
    "summary_en": "Layers move at different speeds as the page scrolls, faking depth between foreground and background.",
    "sources": [
      {"title": "Pure CSS Parallax Websites (Keith Clark, 04 August 2014)", "url": "https://keithclark.co.uk/articles/pure-css-parallax-websites/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "Prinzhorn/skrollr (GitHub)", "url": "https://github.com/Prinzhorn/skrollr", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "alexfoxy/lax.js (GitHub)", "url": "https://github.com/alexfoxy/lax.js", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://keithclark.co.uk/articles/pure-css-parallax-websites/", "https://github.com/Prinzhorn/skrollr"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "skrollr ('Stand-alone parallax scrolling library', MIT) was created 2012-03-18, an evidence floor only; parallax scrolling in video games is older, unsourced here. Keith Clark's 2014 article does it with CSS perspective and translateZ alone. lax.js was created 2019-03-12 (MIT). 'es' alias 'efecto parallax' is unsourced."
  },
  {
    "slug": "webgl-3d-scene",
    "name": {"en": "WebGL 3D scene", "es": "Escena 3D WebGL"},
    "aliases": {"en": ["Three.js scene", "react-three-fiber scene", "R3F", "interactive 3D", "3D hero"], "es": []},
    "kinds": ["technique"],
    "origin": {"era": "2010s onward; React renderers from 2019", "year_start": 2010},
    "summary_en": "A real-time 3D scene of models, lights and cameras rendered in the page with WebGL, usually through Three.js and, in React apps, through react-three-fiber.",
    "sources": [
      {"title": "Three.js – JavaScript 3D Library", "url": "https://threejs.org/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "mrdoob/three.js (GitHub)", "url": "https://github.com/mrdoob/three.js", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "Introduction - React Three Fiber", "url": "https://r3f.docs.pmnd.rs/getting-started/introduction", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "pmndrs/react-three-fiber (GitHub)", "url": "https://github.com/pmndrs/react-three-fiber", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "Poimandres documentation (drei)", "url": "https://drei.docs.pmnd.rs/", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://threejs.org/examples/webgl_effects_ascii.html", "https://threejs.org/examples/webgl_postprocessing_glitch.html"],
    "confidence": "high",
    "in_seed": false,
    "notes": "The three.js repo was created 2010-03-23 (MIT, about 117.5k stars). That is when the repository was created on GitHub, not necessarily the library's first release. react-three-fiber: created 2019-02-25, MIT. Its docs say 'React-three-fiber is a React renderer for three.js', that v8 pairs with React 18 and v9 with React 19, and show v9.8.2. drei: created 2020-04-26, MIT. This is a technology rather than a look; the census may prefer to list it as a technique behind other entries."
  },
  {
    "slug": "scroll-driven-animation",
    "name": {"en": "Scroll-driven animation", "es": "Animación impulsada por el scroll"},
    "aliases": {"en": ["scroll-linked animation", "scroll-triggered animation", "scroll-based animation", "ScrollTrigger", "scroll timeline", "view timeline"], "es": []},
    "kinds": ["technique", "interaction"],
    "origin": {"era": "JS libraries in the 2010s; CSS spec from 2022", "year_start": 2022},
    "summary_en": "An animation whose progress follows the scroll position of a container, or an element's progress through the viewport, instead of time.",
    "sources": [
      {"title": "Scroll-driven Animations (W3C TR)", "url": "https://www.w3.org/TR/scroll-animations-1/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Scroll-driven Animations Module Level 1 – publication history (W3C)", "url": "https://www.w3.org/standards/history/scroll-animations-1/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Animate elements on scroll with Scroll-driven animations (Chrome for Developers)", "url": "https://developer.chrome.com/docs/css-ui/scroll-driven-animations", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "CSS scroll-driven animations (MDN)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "ScrollTrigger (GSAP docs)", "url": "https://gsap.com/docs/v3/Plugins/ScrollTrigger/", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://developer.chrome.com/docs/css-ui/scroll-driven-animations", "https://github.com/codrops/OnScrollTypographyAnimations"],
    "confidence": "high",
    "in_seed": false,
    "notes": "W3C history: First Public Working Draft 2022-10-25; the latest dated Working Draft in that history is 2023-06-06 (and that matches the TR page). Chrome's page shows browser support '115' for Chrome and Edge. The other numbers in that support widget ('159', '26') I could not map to a browser with confidence. GSAP docs: 'ScrollTrigger enables anyone to create jaw-dropping scroll-based animations' with scrub, pin and snap. npm shows gsap 3.3.0 published 2020-05-31; that ScrollTrigger debuted in 3.3 is [unverified] because gsap.com/blog/3-3/ returned a 404. JS scroll animation is older than both; 2022 is the date of the CSS standard. The OnScrollTypographyAnimations repo was created 2023-01-18, MIT."
  },
  {
    "slug": "smooth-scroll",
    "name": {"en": "Smooth scroll", "es": "Scroll suave"},
    "aliases": {"en": ["inertia scroll", "Lenis scroll", "scroll smoothing"], "es": []},
    "kinds": ["interaction", "technique"],
    "origin": {"era": "2020s agency sites", "year_start": 2022},
    "summary_en": "JavaScript eases native scrolling so the page glides with inertia, often as a base for scroll-driven effects.",
    "sources": [
      {"title": "Lenis – Smooth Scroll", "url": "https://lenis.darkroom.engineering/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "darkroomengineering/lenis (GitHub)", "url": "https://github.com/darkroomengineering/lenis", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://lenis.darkroom.engineering/"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "The Lenis repo was created 2022-02-21 (MIT); the site calls itself 'The smooth scroll library by darkroom.engineering' and says smooth scroll 'used to be a hard sell'. 2022 is an evidence floor only. GSAP also ships ScrollSmoother, which appears in its plugin menu, but I did not open its docs. The pejorative 'scrolljacking' is [unverified]; I found no source for it."
  },
  {
    "slug": "kinetic-typography",
    "name": {"en": "Kinetic typography", "es": "Tipografía cinética"},
    "aliases": {"en": ["kinetic type", "motion typography", "animated typography", "split-text animation"], "es": []},
    "kinds": ["effect"],
    "origin": {"era": "film and motion graphics before the web; web demos 2010s-2020s", "year_start": null},
    "summary_en": "Type that moves: letters and words animate, split, repeat or reflow as the main visual element instead of sitting still.",
    "sources": [
      {"title": "codrops/KineticTypePageTransition (GitHub)", "url": "https://github.com/codrops/KineticTypePageTransition", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "codrops/RepetitiveTypography (GitHub)", "url": "https://github.com/codrops/RepetitiveTypography", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "codrops/LetterEffects (GitHub)", "url": "https://github.com/codrops/LetterEffects", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "SplitText (GSAP docs)", "url": "https://gsap.com/docs/v3/Plugins/SplitText/", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/codrops/KineticTypePageTransition", "https://github.com/codrops/RepetitiveTypography"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "year_start is null because the term clearly predates the web and I opened no source for its origin. Codrops repos: LetterEffects 2016-10-17 (no license); KineticTypePageTransition 2021-09-29, MIT ('kinetic typography based page transition'); RepetitiveTypography 2021-10-20, MIT, described as 'based on a kinetic type design by Domagoj Štrok'. GSAP's 3.13 release post (April 29, 2025) says GSAP, including SplitText, is now free 'even for commercial use' thanks to Webflow. The GSAP repo itself is under GreenSock's 'no charge' standard license, not an OSI license."
  },
  {
    "slug": "variable-font-animation",
    "name": {"en": "Variable font animation", "es": "Animación de fuente variable"},
    "aliases": {"en": ["variable type animation", "font-variation animation", "axis animation"], "es": []},
    "kinds": ["effect", "technique"],
    "origin": {"era": "after OpenType variable fonts reached CSS", "year_start": 2017},
    "summary_en": "The weight, width, slant or a custom axis of a variable font is animated, so letters morph smoothly instead of swapping between fixed styles.",
    "sources": [
      {"title": "Variable fonts (MDN)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "CSS Fonts Module Level 4 (W3C TR)", "url": "https://www.w3.org/TR/css-fonts-4/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "CSS Fonts Level 4 – publication history (W3C)", "url": "https://www.w3.org/standards/history/css-fonts-4/", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "MDN: 'Variable fonts are an evolution of the OpenType font specification', set with font-variation-settings or the registered-axis properties. W3C history: CSS Fonts 4 First Public Working Draft 2017-07-11, which defines font-variation-settings (section 8.2). 2017 is when CSS gained the hook, not the date animating it became a trend. Gap: I opened no live third-party site that animates variable-font axes."
  },
  {
    "slug": "view-transitions",
    "name": {"en": "View transitions", "es": "Transiciones de vista"},
    "aliases": {"en": ["View Transition API", "page transitions", "shared-element transition", "cross-document view transition", "morphing page transition"], "es": []},
    "kinds": ["technique", "interaction"],
    "origin": {"era": "2020s browser-native API", "year_start": 2022},
    "summary_en": "The browser snapshots the old and new state of a page and animates between them, so navigation or a DOM change morphs instead of cutting.",
    "sources": [
      {"title": "CSS View Transitions Module Level 1 (W3C TR)", "url": "https://www.w3.org/TR/css-view-transitions-1/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "CSS View Transitions Level 1 – publication history (W3C)", "url": "https://www.w3.org/standards/history/css-view-transitions-1/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Smooth transitions with the View Transition API (Chrome for Developers)", "url": "https://developer.chrome.com/docs/web-platform/view-transitions", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "View Transition API (MDN)", "url": "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/codrops/astro-shop-view-transitions", "https://github.com/codrops/MorphingPageTransition"],
    "confidence": "high",
    "in_seed": false,
    "notes": "W3C history: First Public Working Draft 2022-10-25; latest dated Working Draft in the history 2023-08-03. The TR page also shows a 28 March 2024 date, which I did not label. Level 2 TR shows a 13 November 2024 Working Draft. Chrome docs: same-document view transitions supported 'from Chrome 111', cross-document 'in Chrome 126 and greater'. Example repos: codrops/astro-shop-view-transitions (2023-10-03, MIT) uses the API with Astro. codrops/MorphingPageTransition (2017-08-08, no license) is the pre-API, JS/SVG version of the same idea. Older JS 'page transitions' (codrops/PageTransitions, 2013-05-07) predate the API; decide whether 'page transition' becomes its own entry."
  },
  {
    "slug": "text-scramble",
    "name": {"en": "Text scramble", "es": "Texto revuelto"},
    "aliases": {"en": ["text decode", "decrypt effect", "scramble text", "hacker text", "glitched writer"], "es": ["efecto de decodificación"]},
    "kinds": ["effect"],
    "origin": {"era": "2010s-2020s", "year_start": 2019},
    "summary_en": "Text resolves from random cycling characters into the real string, like a computer decoding a message.",
    "sources": [
      {"title": "ScrambleText (GSAP docs)", "url": "https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "thetarnav/glitched-writer (GitHub)", "url": "https://github.com/thetarnav/glitched-writer", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "tol-is/use-scramble (GitHub)", "url": "https://github.com/tol-is/use-scramble", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/", "https://github.com/tol-is/use-scramble"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "GSAP describes ScrambleText as replacing text 'with randomized characters... while gradually revealing your new text'; it says it visually looks like a computer decoding. glitched-writer was created 2019-10-20, MIT ('Decoding, decryp[ting]' per its description); use-scramble 2022-12-04, MIT. 2019 is an evidence floor; GSAP's plugin is older, but I have no dated source for it. Spanish name and alias are unsourced."
  },
  {
    "slug": "marquee",
    "name": {"en": "Marquee", "es": "Marquesina"},
    "aliases": {"en": ["scrolling ticker", "infinite marquee", "ticker tape", "marquee menu"], "es": ["marquee"]},
    "kinds": ["effect", "layout-pattern"],
    "origin": {"era": "1990s HTML element, revived with CSS in the 2020s", "year_start": null},
    "summary_en": "A strip of text or logos that scrolls endlessly sideways, once a deprecated HTML element and now rebuilt with CSS transforms.",
    "sources": [
      {"title": "<marquee>: The Marquee element (MDN)", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/marquee", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "<marquee> (MDN, Spanish)", "url": "https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/marquee", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "codrops/CSSMarqueeMenu (GitHub)", "url": "https://github.com/codrops/CSSMarqueeMenu", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "codrops/MarqueeMenu (GitHub)", "url": "https://github.com/codrops/MarqueeMenu", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/codrops/CSSMarqueeMenu", "https://github.com/codrops/MarqueeMenu"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "MDN flags <marquee> as Deprecated and recommends 'CSS animations with CSS transforms instead'. year_start is null because I opened no dated source for when the element was introduced. CSSMarqueeMenu: 2020-03-31, MIT. MarqueeMenu: 2021-06-30, MIT, 'a recreation of the marquee menu hover effect seen on the website of K72 made by Locomotiv[e]'. The Spanish MDN page keeps the element name; 'Marquesina' is my proposal and is unsourced."
  },
  {
    "slug": "magnetic-button",
    "name": {"en": "Magnetic button", "es": "Botón magnético"},
    "aliases": {"en": ["magnetic hover", "magnetic cursor effect"], "es": []},
    "kinds": ["interaction", "effect"],
    "origin": {"era": "2020s agency and portfolio sites", "year_start": 2020},
    "summary_en": "A button or link that is pulled toward the pointer when the pointer comes near, then springs back when it leaves.",
    "sources": [
      {"title": "codrops/MagneticButtons (GitHub)", "url": "https://github.com/codrops/MagneticButtons", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "codrops/3DGridContentPreview (GitHub)", "url": "https://github.com/codrops/3DGridContentPreview", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/codrops/MagneticButtons", "https://github.com/codrops/3DGridContentPreview"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "MagneticButtons: created 2020-08-05, MIT, 'buttons with a magnetic interaction'. 3DGridContentPreview: 2021-04-21, MIT, 'magnetic hover effect'. A search snippet said the README credits Cuberto's site as inspiration; I did not open the README, so that is [unverified]. Framer and Webflow tutorials also exist, seen only in search results."
  },
  {
    "slug": "noise-grain-overlay",
    "name": {"en": "Noise / grain overlay", "es": "Textura de grano"},
    "aliases": {"en": ["grainy gradient", "film grain", "noise texture", "grain gradient"], "es": []},
    "kinds": ["effect", "technique"],
    "origin": {"era": "2020s web, borrowing from print and film", "year_start": 2021},
    "summary_en": "A layer of fine random noise laid over flat colour or gradients so they read as tactile, printed or filmic instead of digitally smooth.",
    "sources": [
      {"title": "Grainy Gradients (Jimmy Chion, CSS-Tricks, Sep 13 2021)", "url": "https://css-tricks.com/grainy-gradients/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "<feTurbulence> (MDN)", "url": "https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feTurbulence", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "cjimmy/grainy-gradients (GitHub)", "url": "https://github.com/cjimmy/grainy-gradients", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://css-tricks.com/grainy-gradients/", "https://shaders.paper.design/"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "The CSS-Tricks article notes designers on Dribbble and Behance use noise, but says 'noise is rarely used in web design'. It builds the noise with SVG feTurbulence, which MDN describes as 'Perlin turbulence', available across browsers since July 2015. The cjimmy/grainy-gradients generator repo was created 2021-08-20 with no license per the API. Paper Shaders lists 'grain gradient'. Overlaps with the interface-eras researcher; kept here as an effect."
  },
  {
    "slug": "dithering",
    "name": {"en": "Dithering", "es": "Tramado (dithering)"},
    "aliases": {"en": ["ordered dithering", "Bayer dithering", "1-bit look", "halftone"], "es": []},
    "kinds": ["effect", "technique"],
    "origin": {"era": "revived in 2020s web shaders; technique from early computer graphics", "year_start": 2025},
    "summary_en": "An image or 3D scene is reduced to a few colours and patterned dots, giving a retro 1-bit or printed look.",
    "sources": [
      {"title": "Paper Shaders (dithering, image dithering, halftone dots, halftone CMYK)", "url": "https://shaders.paper.design/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "niccolofanton/dithering-shader (GitHub)", "url": "https://github.com/niccolofanton/dithering-shader", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://shaders.paper.design/", "https://github.com/niccolofanton/dithering-shader"],
    "confidence": "low",
    "in_seed": false,
    "notes": "dithering-shader: created 2025-05-10, MIT, 'Real-time ordered (Bayer) dithering post-processing effect for 3D scenes'. 2025 is a weak evidence floor for the web revival only; dithering itself is decades older, but I opened no source for that history. Halftone may deserve its own entry. 'Tramado' is a proposed Spanish term, unsourced."
  },
  {
    "slug": "ascii-rendering",
    "name": {"en": "ASCII rendering", "es": "Renderizado ASCII"},
    "aliases": {"en": ["ASCII art effect", "text-mode graphics", "ASCII shader"], "es": []},
    "kinds": ["effect", "technique"],
    "origin": {"era": "2020s creative coding, from older ASCII art", "year_start": 2020},
    "summary_en": "Live graphics or 3D scenes drawn with text characters, where each character stands in for a pixel's brightness.",
    "sources": [
      {"title": "three.js example: effects / ascii", "url": "https://threejs.org/examples/webgl_effects_ascii.html", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "three.js AsciiEffect.js source (GitHub)", "url": "https://github.com/mrdoob/three.js/blob/dev/examples/jsm/effects/AsciiEffect.js", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "play.core (ertdfgcvb) (GitHub)", "url": "https://github.com/ertdfgcvb/play.core", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "Play – ASCII play, a project by ertdfgcvb", "url": "https://play.ertdfgcvb.xyz/", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://play.ertdfgcvb.xyz/", "https://threejs.org/examples/webgl_effects_ascii.html"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "play.core was created 2020-08-26, Apache-2.0; the site calls itself 'ASCII play, a project by ertdfgcvb'. three.js ships AsciiEffect as an official example (date not checked). Also seen: humanbydefinition/p5js-ascii-renderer (2024-05-19, MIT) and an 'ASCII' component in Aceternity UI's menu. 2020 is an evidence floor; ASCII art itself predates the web."
  },
  {
    "slug": "glitch-effect",
    "name": {"en": "Glitch effect", "es": "Efecto glitch"},
    "aliases": {"en": ["digital glitch", "RGB split", "datamosh look"], "es": []},
    "kinds": ["effect"],
    "origin": {"era": "2010s web, from glitch art", "year_start": 2017},
    "summary_en": "Images or text tear, jitter and split into offset colour channels, imitating a corrupted digital signal.",
    "sources": [
      {"title": "codrops/CSSGlitchEffect (GitHub)", "url": "https://github.com/codrops/CSSGlitchEffect", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "codrops/GlitchSlideshow (GitHub)", "url": "https://github.com/codrops/GlitchSlideshow", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "three.js example: postprocessing / digital glitch", "url": "https://threejs.org/examples/webgl_postprocessing_glitch.html", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://threejs.org/examples/webgl_postprocessing_glitch.html", "https://github.com/codrops/CSSGlitchEffect"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "CSSGlitchEffect: created 2017-12-21, no license per the API, 'powered by CSS animations and the clip-path property'. Its description says 'Inspired by the...' and is cut off in the API output; the article (403) was not read. GlitchSlideshow: 2018-03-10, no license. The three.js glitch example shows a photosensitive-epilepsy warning, a real accessibility concern worth recording. Overlaps the seed cyberpunk-ui."
  },
  {
    "slug": "svg-morph",
    "name": {"en": "SVG morph / morphing blobs", "es": "Morphing SVG / blobs"},
    "aliases": {"en": ["shape morphing", "blob animation", "organic blob", "MorphSVG"], "es": []},
    "kinds": ["effect", "technique"],
    "origin": {"era": "2010s web SVG animation", "year_start": 2017},
    "summary_en": "One vector shape smoothly turns into another, often as wobbling organic blobs behind content.",
    "sources": [
      {"title": "MorphSVG (GSAP docs)", "url": "https://gsap.com/docs/v3/Plugins/MorphSVGPlugin/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "codrops/MorphingBackgroundShapes (GitHub)", "url": "https://github.com/codrops/MorphingBackgroundShapes", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "g-harel/blobs (GitHub)", "url": "https://github.com/g-harel/blobs", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/codrops/MorphingBackgroundShapes", "https://github.com/g-harel/blobs"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "MorphingBackgroundShapes: created 2017-05-23, no license, 'SVG shapes morph and transform on scroll'. g-harel/blobs: 2019-01-04, MIT, 'random blob generation and animation'. Codrops ButtonComponentMorph (2014-05-12) uses 'morph' for non-SVG element morphing, a looser sense of the word. Paper Shaders' 'metaballs' is the shader cousin. blobmaker.app returned an empty body and was not used."
  },
  {
    "slug": "gooey-effect",
    "name": {"en": "Gooey effect", "es": "Efecto gelatinoso (gooey)"},
    "aliases": {"en": ["goo filter", "metaballs", "liquid merge"], "es": []},
    "kinds": ["effect", "technique"],
    "origin": {"era": "mid-2010s SVG filter trick", "year_start": 2015},
    "summary_en": "Nearby shapes melt into each other like liquid drops, usually made with an SVG blur plus contrast filter.",
    "sources": [
      {"title": "codrops/CreativeGooeyEffects (GitHub)", "url": "https://github.com/codrops/CreativeGooeyEffects", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "codrops/GooeyTextHoverEffect (GitHub)", "url": "https://github.com/codrops/GooeyTextHoverEffect", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "codrops/GooeyCursor (GitHub)", "url": "https://github.com/codrops/GooeyCursor", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/codrops/CreativeGooeyEffects", "https://github.com/codrops/GooeyCursor"],
    "confidence": "medium",
    "in_seed": false,
    "notes": "CreativeGooeyEffects (created 2015-03-08, no license) is described as 'practical examples of how to apply the Gooey effect by Lucas Bebber', so Codrops credits Lucas Bebber with the effect. Bebber's own original post was not opened, so originator status is medium, not high. GooeyTextHoverEffect: 2020-04-28, MIT; GooeyCursor: 2023-06-07, MIT."
  },
  {
    "slug": "webgl-image-distortion",
    "name": {"en": "WebGL image distortion", "es": "Distorsión de imagen WebGL"},
    "aliases": {"en": ["liquid distortion", "displacement hover", "ripple transition"], "es": []},
    "kinds": ["effect", "interaction"],
    "origin": {"era": "late 2010s agency sites", "year_start": 2017},
    "summary_en": "Photos ripple, warp or melt into each other through a displacement shader on hover or during slideshow transitions.",
    "sources": [
      {"title": "codrops/LiquidDistortion (GitHub)", "url": "https://github.com/codrops/LiquidDistortion", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "codrops/CrosshairDistortion (GitHub)", "url": "https://github.com/codrops/CrosshairDistortion", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://github.com/codrops/LiquidDistortion"],
    "confidence": "low",
    "in_seed": false,
    "notes": "LiquidDistortion: created 2017-10-10, no license, 'liquid distortion effects in WebGL powered by PixiJS and GSAP'. Only Codrops evidence opened; independent live sites not verified."
  },
  {
    "slug": "lottie-animation",
    "name": {"en": "Lottie animation", "es": "Animación Lottie"},
    "aliases": {"en": ["Lottie", "Bodymovin", "dotLottie", "JSON vector animation"], "es": []},
    "kinds": ["technique"],
    "origin": {"era": "2010s, from After Effects to web and mobile", "year_start": 2015},
    "summary_en": "Vector animations designed in After Effects (or Lottie tools), exported as JSON and played crisply in the page, common for icons, loaders and micro-interactions.",
    "sources": [
      {"title": "airbnb/lottie-web README (GitHub)", "url": "https://github.com/airbnb/lottie-web", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "Lottie Docs (Airbnb)", "url": "https://airbnb.io/lottie/", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "LottieFiles", "url": "https://lottiefiles.com/", "type": "other", "accessed_at": "2026-11-04"},
      {"title": "LottieFiles/lottie-player (GitHub)", "url": "https://github.com/LottieFiles/lottie-player", "type": "repo", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://lottiefiles.com/", "https://github.com/LottieFiles/dotlottie-web"],
    "confidence": "high",
    "in_seed": false,
    "notes": "The README says Lottie 'parses Adobe After Effects animations exported as json with Bodymovin'. The lottie-web repo was created 2015-02-20 (MIT), but npm 'lottie-web' was only created 2017-11-21; the 2015 repo date probably reflects its Bodymovin origins, [inference]. lottie-player: 2019-05-06, MIT; dotlottie-web: 2023-10-20, MIT. The airbnb.io/lottie docs are a JS app and returned only the title to curl."
  },
  {
    "slug": "micro-interactions",
    "name": {"en": "Micro-interactions", "es": "Microinteracciones"},
    "aliases": {"en": ["microinteractions", "hover animations", "UI feedback animation", "boop"], "es": []},
    "kinds": ["interaction"],
    "origin": {"era": "2010s product design", "year_start": null},
    "summary_en": "Small, single-purpose animated responses to one user action, such as a toggle, like or hover, that give feedback and personality.",
    "sources": [
      {"title": "Boop! A whimsical twist on hover transitions (Josh W. Comeau)", "url": "https://www.joshwcomeau.com/react/boop/", "type": "article", "accessed_at": "2026-11-04"},
      {"title": "React Bits", "url": "https://reactbits.dev/", "type": "other", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://www.joshwcomeau.com/react/boop/", "https://reactbits.dev/"],
    "confidence": "low",
    "in_seed": false,
    "notes": "This is an umbrella category, and several entries above (magnetic button, Lottie, spotlight hover) are instances of it; consider making it a parent tag rather than a style. Comeau's post is dated November 23rd, 2020 (updated August 21st, 2025). The term is widely attributed to Dan Saffer's book 'Microinteractions' [unverified]: the O'Reilly page returned no readable content. WARNING: microinteractions.com now serves a counterfeit-banknote shop; never cite it. year_start is null for lack of a sourced origin. React Bits is under 'MIT + Commons Clause' per its README; the GitHub API reports NOASSERTION."
  },
  {
    "slug": "gradient-border-glow",
    "name": {"en": "Gradient border / glow", "es": "Borde degradado con brillo"},
    "aliases": {"en": ["glowing border", "border beam", "shine border", "animated gradient border", "neon glow"], "es": []},
    "kinds": ["effect"],
    "origin": {"era": "2020s SaaS and dev-tool sites", "year_start": null},
    "summary_en": "Cards and buttons framed by a colourful gradient or soft glowing edge, often animated so light travels around the border.",
    "sources": [
      {"title": "border-image (MDN)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-image", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Magic UI – Magic Card docs (component menu lists Border Beam, Shine Border)", "url": "https://magicui.design/docs/components/magic-card", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "Aceternity UI – Spotlight (component menu lists Glowing Effect)", "url": "https://ui.aceternity.com/components/spotlight", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://magicui.design/docs/components/magic-card", "https://ui.aceternity.com/components/spotlight"],
    "confidence": "low",
    "in_seed": false,
    "notes": "MDN shows border-image taking a linear-gradient(). The evidence is component libraries (Magic UI repo created 2023-06-26, MIT), not a dated origin, so year_start is null. Overlaps the seeds cyberpunk-ui (neon glow) and aurora-ui."
  },
  {
    "slug": "spotlight-hover",
    "name": {"en": "Spotlight hover", "es": "Foco al pasar el cursor"},
    "aliases": {"en": ["cursor spotlight", "spotlight card", "mouse-follow glow", "magic card"], "es": []},
    "kinds": ["interaction", "effect"],
    "origin": {"era": "2020s SaaS landing pages", "year_start": 2023},
    "summary_en": "A soft radial light follows the pointer across a card or section and brightens the borders it passes near.",
    "sources": [
      {"title": "Magic Card (Magic UI docs)", "url": "https://magicui.design/docs/components/magic-card", "type": "docs", "accessed_at": "2026-11-04"},
      {"title": "magicuidesign/magicui (GitHub)", "url": "https://github.com/magicuidesign/magicui", "type": "repo", "accessed_at": "2026-11-04"},
      {"title": "Spotlight Effect for React & Tailwind CSS (Aceternity UI)", "url": "https://ui.aceternity.com/components/spotlight", "type": "docs", "accessed_at": "2026-11-04"}
    ],
    "example_urls": ["https://magicui.design/docs/components/magic-card", "https://ui.aceternity.com/components/spotlight"],
    "confidence": "low",
    "in_seed": false,
    "notes": "Magic UI: 'A spotlight effect that follows your mouse cursor and highlights borders on hover'. 2023 is the Magic UI repo creation date, a weak floor. I could not find which site popularised it (I opened no source for the commonly cited Linear or Vercel cards). Aceternity's own license was not checked."
  }
]
```

## 2. Naming disputes

- **"Stripe gradient" and Kevin Hufnagl.** Hufnagl did not invent the effect. His 2020-07-22 tutorial says it reverse-engineers 'Stripe's new website', credits 'the Stripe team' and names Stripe's own WebGL helper 'minigl' ([kevinhufnagl.com](https://kevinhufnagl.com/how-to-stripe-website-gradient-effect/)). Who at Stripe built it is not documented in anything I opened. Today's stripe.com HTML shows no gradient canvas ([stripe.com](https://stripe.com/)), so 'Stripe gradient' now names a historical reference.
- **"Mesh gradient".** In design tools the term comes from Adobe Illustrator's gradient-mesh or Mesh tool ([Adobe blog, 2017-08-24](https://blog.adobe.com/en/publish/2017/08/24/create-abstract-gradient-graphics-with-the-mesh-tool-in-adobe-illustrator)). Web shader libraries reuse 'mesh gradient' for blob-blended shader backgrounds that use no actual mesh of control points ([Paper Shaders](https://shaders.paper.design/)). Who coined the term, and when Illustrator introduced it, is unverified; the Adobe help page (helpx.adobe.com/illustrator/using/meshes.html) returned no content.
- **Scroll-driven vs scroll-linked, scroll-triggered and scroll-based.** The CSSWG/W3C title is 'Scroll-driven Animations' ([W3C](https://www.w3.org/TR/scroll-animations-1/)). GSAP markets 'scroll-based animations' and separates 'trigger' from 'scrub' ([GSAP](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)). In practice 'scroll-triggered' means it plays once at a threshold, and 'scroll-driven/scrubbed' means progress follows the scroll position. Recommend the canonical 'scroll-driven', with the others as aliases.
- **Lottie vs Bodymovin.** Bodymovin is the After Effects exporter and Lottie the player ([lottie-web README](https://github.com/airbnb/lottie-web)). People use both names for the format.
- **Glass naming.** 'Glassmorphism' (CSS blur), 'Liquid Glass' (Apple's style) and 'glass refraction shader' (WebGL distortion) are often used interchangeably. liquid-glass-js uses the Apple name for a shader library ([GitHub](https://github.com/dashersw/liquid-glass-js)). Recommend keeping the three apart: two seeds plus this technique entry.
- **Text scramble vs decode vs typewriter.** GSAP calls it ScrambleText and compares it to computer decoding ([GSAP](https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/)). glitched-writer frames it as 'glitched' writing ([GitHub](https://github.com/thetarnav/glitched-writer)). Typewriter (letters appear in sequence without random characters) is a different effect.
- **Morph.** Codrops uses 'morph' both for SVG path interpolation ([MorphingBackgroundShapes](https://github.com/codrops/MorphingBackgroundShapes)) and for one element growing into another ([ButtonComponentMorph](https://github.com/codrops/ButtonComponentMorph)); View Transitions now covers the second sense.

## 3. Excluded

- **Spatial / visionOS depth.** Apple's HIG has a 'Depth' section for Apple Vision Pro ('People rely on visual cues like distance, occlusion, and shadow to perceive depth') ([Apple HIG JSON](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/spatial-layout.json)). It is native-platform guidance, and I opened no web site that uses it, so it does not yet meet 'used by more than one site'. Re-examine together with the seed liquid-glass.
- **Typewriter effect.** I opened only the title of the CSS-Tricks snippet ([css-tricks.com](https://css-tricks.com/snippets/css/typewriter-effect/)), not its content, so it is a candidate only.
- **Smooth-scroll and post-processing libraries as entries** (pmndrs/postprocessing, Zlib, 2015-12-08). These are tools, not nameable looks; mentioned only inside entries.
- **microinteractions.com.** The domain now hosts a counterfeit-banknote shop. Excluded as a source and flagged.
- **blobmaker.app and liquid.paper.design.** Both returned an empty body to curl, so they are not used as examples.
- **Codrops article pages (tympanus.net).** HTTP 403 to both curl and WebFetch; replaced by Codrops' GitHub repos.

## 4. Not verified

- Whether ScrollTrigger first shipped in GSAP 3.3 (npm 3.3.0 dated 2020-05-31; the release blog page returned a 404).
- That MagneticButtons was inspired by Cuberto (search snippet only).
- Dan Saffer as the person who coined 'microinteractions' (O'Reilly page unreadable).
- Lucas Bebber's original gooey-effect post (credited by Codrops; not opened).
- The original <marquee> introduction date and browser.
- Origin of 'mesh gradient' as a term; the Illustrator release that introduced the gradient mesh.
- Who popularised spotlight hover cards (Linear, Vercel or others).
- The licenses of ShaderGradient on npm (MIT per the earlier catalog) and of paper-design/liquid-logo (PolyForm Shield per the earlier catalog; the API says NOASSERTION).
- The identity of the author behind whatamesh.vercel.app.
- Any live third-party site animating variable-font axes.
- Spanish names: all `name.es` values and es aliases are unsourced proposals.
