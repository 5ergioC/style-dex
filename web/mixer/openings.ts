import type { PageBlock, PageWireframe, ShapeBlock } from "./pages";

/** The blocks a style may rearrange, from the title until the first that holds content of its own. */
const OPENING_ROLES = ["title", "text", "actions", "tags", "image"] as const;
type Role = (typeof OPENING_ROLES)[number];

type Place = [x: number, y: number, w: number, h: number];
type Opening = Partial<Record<Role, Place>> & { center?: boolean; shapes?: [form: ShapeBlock["form"], ...Place][] };

/**
 * How each style places a first screen, drawn from the `composition` of its entry (data/styles). Rows count from the
 * first one under the menu. `plain` is for pages that open without an image. Each role keeps rows of its own when the
 * others may be missing: those rows close up.
 */
const OPENINGS: Record<string, { image: Opening; plain: Opening }> = {
  "acid-graphics": {
    image: { image: [0, 0, 12, 5], title: [0, 5, 12, 2], text: [0, 7, 6, 1], actions: [7, 7, 5, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "anti-design": {
    image: { title: [0, 0, 8, 2], actions: [8, 0, 4, 2], image: [3, 2, 9, 6], text: [0, 4, 3, 3] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "art-deco": {
    image: { center: true, image: [0, 0, 12, 5], title: [1, 5, 10, 2], text: [2, 7, 8, 1], actions: [2, 8, 8, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "art-nouveau": {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [2, 4, 8, 5] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "ascii-rendering": {
    image: { title: [0, 0, 5, 2], text: [0, 2, 5, 2], actions: [0, 4, 5, 1], image: [5, 0, 7, 7] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "aurora-ui": {
    image: { title: [0, 0, 7, 3], image: [7, 0, 5, 7], text: [0, 3, 7, 1], actions: [0, 4, 7, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  bauhaus: {
    image: { title: [0, 0, 6, 4], image: [6, 0, 6, 4], shapes: [["circle", 0, 4, 3, 3], ["block", 3, 4, 2, 3], ["triangle", 5, 4, 3, 3]], text: [8, 4, 4, 2], actions: [8, 6, 4, 1] },
    plain: { title: [0, 0, 6, 3], shapes: [["circle", 6, 0, 3, 3], ["triangle", 9, 0, 3, 3]], text: [0, 3, 12, 1], tags: [0, 4, 12, 1] },
  },
  "bento-box-grid": {
    image: { title: [0, 0, 7, 3], image: [7, 0, 5, 6], text: [0, 3, 7, 2], actions: [0, 5, 7, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "broken-grid-layout": {
    image: { image: [6, 0, 6, 6], title: [0, 1, 6, 2], text: [1, 4, 4, 2], actions: [1, 6, 4, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  brutalism: {
    image: { text: [0, 0, 3, 2], actions: [0, 2, 3, 1], title: [4, 0, 8, 3], image: [4, 3, 6, 4] },
    plain: { text: [0, 0, 3, 3], title: [4, 0, 8, 3], tags: [4, 3, 8, 1] },
  },
  "card-based-layout": {
    image: { title: [0, 0, 8, 2], text: [0, 2, 8, 1], actions: [0, 3, 8, 1], image: [0, 4, 12, 6] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "classic-mac-ui": {
    image: { title: [0, 0, 12, 2], text: [0, 2, 8, 1], actions: [0, 3, 8, 1], image: [1, 4, 10, 5] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  claymorphism: {
    image: { image: [7, 0, 5, 6], title: [0, 1, 7, 2], text: [0, 3, 6, 1], actions: [0, 4, 6, 1] },
    plain: { title: [0, 0, 8, 2], shapes: [["circle", 8, 0, 2, 2], ["block", 10, 1, 2, 2]], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  collage: {
    image: { title: [0, 0, 7, 2], text: [0, 2, 5, 2], actions: [0, 4, 5, 1], image: [5, 2, 7, 6] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  constructivism: {
    image: { title: [0, 0, 8, 3], text: [0, 3, 8, 1], actions: [0, 5, 8, 1], image: [8, 0, 4, 6] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  cybercore: {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [0, 4, 12, 5] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "cyberpunk-ui": {
    image: { title: [0, 0, 7, 3], text: [0, 3, 6, 1], actions: [0, 4, 6, 1], image: [7, 0, 5, 6] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "de-stijl": {
    image: { title: [0, 0, 7, 3], text: [0, 3, 4, 2], actions: [4, 3, 3, 2], image: [7, 0, 5, 5] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  dithering: {
    image: { title: [0, 0, 12, 2], text: [0, 2, 4, 2], actions: [0, 4, 4, 1], image: [4, 2, 8, 6] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  duotone: {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [2, 4, 8, 6] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "editorial-layout": {
    image: { title: [0, 0, 12, 2], image: [5, 2, 7, 5], text: [0, 4, 4, 2], actions: [0, 6, 5, 1] },
    plain: { title: [0, 0, 12, 2], text: [7, 2, 5, 1], tags: [0, 3, 12, 1] },
  },
  "flat-design": {
    image: { image: [0, 0, 12, 5], title: [0, 5, 7, 2], text: [7, 5, 5, 1], actions: [7, 6, 5, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "fluent-design": {
    image: { title: [0, 0, 8, 2], text: [0, 2, 7, 1], actions: [0, 3, 7, 1], image: [0, 4, 12, 5] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "frutiger-aero": {
    image: { title: [0, 0, 9, 2], text: [0, 2, 8, 1], actions: [0, 3, 8, 1], image: [0, 4, 12, 6] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  glassmorphism: {
    image: { image: [6, 0, 6, 6], title: [0, 1, 6, 2], text: [0, 3, 5, 1], actions: [0, 4, 5, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "glitch-effect": {
    image: { image: [0, 0, 12, 5], title: [0, 5, 8, 2], text: [8, 5, 4, 1], actions: [8, 6, 4, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "grain-noise-texture": {
    image: { title: [0, 0, 8, 2], text: [0, 2, 6, 1], actions: [0, 3, 6, 1], image: [0, 4, 12, 6] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  halftone: {
    image: { text: [0, 0, 6, 2], actions: [0, 2, 6, 1], image: [6, 0, 6, 5], title: [0, 5, 12, 2] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "hand-drawn-ui": {
    image: { image: [6, 0, 6, 6], title: [0, 1, 6, 2], text: [0, 3, 5, 1], actions: [0, 4, 5, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "indie-web-revival": {
    image: { center: true, title: [1, 0, 10, 2], image: [0, 2, 12, 5], text: [2, 7, 8, 1], actions: [2, 8, 8, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "infinite-canvas": {
    image: { center: true, title: [2, 1, 8, 2], text: [2, 3, 8, 1], actions: [2, 4, 8, 1], image: [1, 5, 10, 6] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "kinetic-typography": {
    image: { title: [0, 0, 12, 2], image: [4, 2, 8, 4], text: [0, 2, 4, 2], actions: [0, 4, 4, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "lain-web": {
    image: { title: [0, 0, 6, 2], image: [6, 0, 6, 6], text: [0, 3, 5, 1], actions: [0, 4, 5, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "liquid-glass": {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [0, 4, 12, 6] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "liquid-metal": {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], image: [1, 3, 10, 7], actions: [2, 10, 8, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "masonry-layout": {
    image: { title: [0, 0, 7, 2], text: [0, 2, 7, 1], actions: [0, 3, 7, 1], image: [0, 4, 12, 7] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "material-design": {
    image: { image: [6, 0, 6, 6], title: [0, 1, 6, 2], text: [0, 3, 5, 1], actions: [0, 4, 5, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "material-you": {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [0, 4, 12, 5] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "maximalism-web": {
    image: { image: [0, 0, 12, 6], title: [0, 6, 12, 2], text: [0, 8, 7, 1], actions: [7, 8, 5, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "memphis-design": {
    image: { title: [0, 0, 12, 2], text: [0, 2, 5, 2], actions: [0, 4, 5, 1], image: [6, 2, 6, 5] },
    plain: { title: [0, 0, 12, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  metalheart: {
    image: { center: true, image: [1, 0, 10, 5], title: [1, 5, 10, 2], text: [2, 7, 8, 1], actions: [2, 8, 8, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "mid-century-modern": {
    image: { title: [0, 0, 7, 2], actions: [7, 0, 5, 2], text: [0, 2, 8, 1], image: [0, 3, 12, 5] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "minimalism-swiss": {
    image: { title: [0, 0, 11, 3], image: [0, 4, 5, 4], text: [6, 4, 6, 1], actions: [6, 5, 6, 1] },
    plain: { title: [0, 0, 11, 2], text: [7, 2, 5, 1], tags: [0, 3, 12, 1] },
  },
  "neo-gothic": {
    image: { center: true, title: [1, 0, 10, 2], image: [0, 2, 12, 6], text: [2, 8, 8, 1], actions: [2, 9, 8, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "net-art": {
    image: { image: [0, 0, 12, 6], title: [0, 6, 5, 2], text: [5, 6, 7, 1], actions: [5, 7, 7, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  neubrutalism: {
    image: { center: true, shapes: [["circle", 0, 0, 2, 2], ["block", 10, 1, 2, 2]], title: [2, 0, 8, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [2, 4, 8, 4] },
    plain: { center: true, shapes: [["circle", 0, 0, 2, 2], ["block", 10, 0, 2, 2]], title: [2, 0, 8, 2], text: [2, 2, 8, 1], tags: [2, 3, 8, 1] },
  },
  neumorphism: {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [1, 4, 10, 5] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "op-art": {
    image: { image: [0, 0, 12, 5], title: [0, 5, 7, 2], text: [7, 5, 5, 1], actions: [7, 6, 5, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "parallax-scrolling": {
    image: { center: true, image: [0, 0, 12, 8], title: [1, 8, 10, 2], text: [2, 10, 8, 1], actions: [2, 11, 8, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "particle-effects": {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [0, 4, 12, 6] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "pc-98": {
    image: { center: true, title: [0, 0, 12, 2], image: [0, 2, 5, 5], text: [5, 2, 7, 3], actions: [5, 5, 7, 1] },
    plain: { center: true, title: [0, 0, 12, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "pixel-art-ui": {
    image: { title: [0, 0, 8, 2], image: [8, 0, 4, 4], text: [0, 2, 8, 1], actions: [0, 3, 8, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  pointillism: {
    image: { image: [6, 0, 6, 6], title: [0, 1, 6, 2], text: [0, 3, 5, 1], actions: [0, 4, 5, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "pop-art": {
    image: { title: [0, 0, 12, 2], text: [0, 2, 7, 1], actions: [7, 2, 5, 1], image: [0, 3, 12, 5] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  psychedelic: {
    image: { center: true, image: [0, 0, 12, 6], title: [0, 6, 12, 2], text: [2, 8, 8, 1], actions: [2, 9, 8, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "punk-zine": {
    image: { center: true, title: [0, 0, 12, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [1, 4, 10, 5] },
    plain: { center: true, title: [0, 0, 12, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "quiet-luxury": {
    image: { center: true, image: [0, 0, 12, 7], title: [1, 7, 10, 2], text: [2, 9, 8, 1], actions: [2, 10, 8, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "retro-windows-ui": {
    image: { title: [0, 0, 12, 2], text: [0, 2, 8, 1], actions: [0, 3, 8, 1], image: [0, 4, 12, 5] },
    plain: { title: [0, 0, 12, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  risograph: {
    image: { image: [0, 0, 12, 6], title: [0, 6, 7, 2], text: [8, 6, 4, 1], actions: [8, 7, 4, 1] },
    plain: { title: [0, 0, 12, 2], text: [0, 2, 6, 1], tags: [0, 3, 12, 1] },
  },
  "scene-myspace": {
    image: { image: [0, 0, 12, 5], title: [0, 5, 8, 2], text: [8, 5, 4, 1], actions: [8, 6, 4, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  scrollytelling: {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [0, 4, 12, 7] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  seapunk: {
    image: { title: [0, 0, 7, 2], image: [0, 2, 8, 5], text: [8, 2, 4, 2], actions: [8, 4, 4, 2] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "shader-mesh-gradient": {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [0, 4, 12, 6] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "silicon-dreams": {
    image: { center: true, title: [1, 0, 10, 2], image: [0, 2, 12, 6], text: [2, 8, 8, 1], actions: [2, 9, 8, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  skeuomorphism: {
    image: { center: true, image: [1, 0, 10, 5], title: [1, 5, 10, 2], text: [2, 7, 8, 1], actions: [2, 8, 8, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "split-screen-layout": {
    image: { image: [6, 0, 6, 8], title: [0, 1, 6, 2], text: [0, 4, 5, 2], actions: [0, 6, 5, 1] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "synthwave-outrun": {
    image: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], actions: [2, 3, 8, 1], image: [0, 4, 12, 5] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "terminal-ui": {
    image: { title: [0, 0, 9, 1], text: [0, 1, 8, 1], actions: [0, 2, 8, 1], image: [0, 4, 12, 4] },
    plain: { title: [0, 0, 9, 1], text: [0, 1, 8, 1], tags: [0, 2, 12, 1] },
  },
  "ukiyo-e": {
    image: { image: [0, 0, 6, 6], title: [7, 0, 5, 3], text: [7, 3, 5, 1], actions: [7, 4, 5, 1] },
    plain: { title: [0, 0, 8, 2], text: [0, 2, 6, 1], tags: [0, 3, 12, 1] },
  },
  vaporwave: {
    image: { center: true, title: [0, 0, 12, 2], image: [2, 2, 8, 5], text: [2, 7, 8, 1], actions: [2, 8, 8, 1] },
    plain: { center: true, title: [0, 0, 12, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "web-1-0-geocities": {
    image: { center: true, image: [1, 0, 10, 5], title: [1, 5, 10, 2], text: [2, 7, 8, 1], actions: [2, 8, 8, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  "webgl-3d-scene": {
    image: { title: [0, 0, 7, 2], text: [0, 2, 6, 1], actions: [0, 3, 6, 1], image: [0, 4, 12, 7] },
    plain: { title: [0, 0, 10, 2], text: [0, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  weirdcore: {
    image: { center: true, title: [1, 0, 10, 2], image: [2, 2, 8, 5], text: [1, 7, 7, 1], actions: [5, 8, 6, 1] },
    plain: { center: true, title: [1, 0, 10, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
  y2k: {
    image: { center: true, shapes: [["circle", 0, 1, 3, 3], ["circle", 9, 0, 3, 3]], title: [3, 0, 6, 2], text: [3, 2, 6, 1], actions: [3, 3, 6, 1], image: [0, 4, 12, 4] },
    plain: { center: true, shapes: [["circle", 0, 0, 2, 2], ["circle", 10, 0, 2, 2]], title: [2, 0, 8, 2], text: [2, 2, 8, 1], tags: [0, 3, 12, 1] },
  },
};

export const hasOpening = (style: string) => style in OPENINGS;

const isOpening = (block: PageBlock): block is Extract<PageBlock, { role: Role }> => (OPENING_ROLES as readonly string[]).includes(block.role);

/** The blocks right under the menu. None when something stands beside them, such as the side menu of a dashboard. */
function openingOf({ blocks }: PageWireframe) {
  const end = blocks.findIndex((block, i) => i > 0 && !isOpening(block));
  const found = blocks.slice(1, end < 0 ? undefined : end).filter(isOpening);
  return blocks[0]?.role === "nav" && found[0]?.role === "title" ? found : [];
}

export const canRearrange = (page: PageWireframe) => openingOf(page).length > 0;

/** The page with its first screen placed by the style; what follows keeps its order and moves up or down as one piece. */
export function arrange(page: PageWireframe, style: string): PageWireframe {
  const opening = openingOf(page);
  if (!opening.length || !hasOpening(style)) return page;
  const { center, shapes = [], ...places } = OPENINGS[style][opening.some(({ role }) => role === "image") ? "image" : "plain"];
  const missing = opening.find(({ role }) => !places[role]);
  if (missing) throw new Error(`openings.ts: ${style} has no place for "${missing.role}", which ${page.slug} needs`);

  const used = new Set<string>(opening.map(({ role }) => role));
  const covers = ([, y, , h]: Place, row: number) => row >= y && row < y + h;
  const kept = [...opening.map(({ role }) => places[role]!), ...shapes.map(([, ...place]) => place)];
  const absent = OPENING_ROLES.flatMap((role) => (used.has(role) || !places[role] ? [] : [places[role]]));
  const rows = Math.max(...kept.concat(absent).map(([, y, , h]) => y + h));
  // Rows that only an absent block needed. Rows left empty on purpose stay.
  const closed = Array.from({ length: rows }, (_, row) => row).filter((row) => absent.some((place) => covers(place, row)) && !kept.some((place) => covers(place, row)));
  const top = page.blocks[0].h;
  const put = ([x, y, w, h]: Place) => ({ x, y: top + y - closed.filter((row) => row < y).length, w, h });

  const shift = top + rows - closed.length - Math.max(...opening.map(({ y, h }) => y + h));
  const placed = opening.map((block) => ({ ...block, ...put(places[block.role]!), align: center && block.role !== "image" ? ("center" as const) : undefined }));
  const rest = page.blocks.slice(1 + opening.length).map((block) => ({ ...block, y: block.y + shift }));
  const drawn = shapes.map(([form, ...place]): ShapeBlock => ({ role: "shape", form, ...put(place) }));
  return { ...page, rows: page.rows + shift, blocks: [page.blocks[0], ...placed, ...drawn, ...rest] };
}
