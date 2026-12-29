import { z } from "zod";

/** Controlled vocabulary: a style can carry several kinds at once. */
export const KINDS = [
  "visual-style",
  "art-movement",
  "effect",
  "technique",
  "layout-pattern",
  "interaction",
] as const;

/** Controlled vocabulary for how a style feels; the "pick a style" tool filters on it. */
export const MOODS = [
  "calm",
  "playful",
  "bold",
  "elegant",
  "futuristic",
  "nostalgic",
  "raw",
  "warm",
  "technical",
  "dreamy",
  "energetic",
  "serious",
] as const;

export const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "kebab-case slug");
export const text = z.object({ en: z.string().min(1), es: z.string().min(1).optional() });
/** A plain string is English; use {en, es} to localize. Keeps older entries valid. */
const maybeText = z.union([z.string().min(1), text]);
export const list = z.object({ en: z.array(z.string().min(1)), es: z.array(z.string().min(1)).optional() });

export const ExampleSchema = z.object({
  title: z.string().min(1),
  /** Language of `title` (and a plain-string `note`), as a BCP 47 code. Defaults to English; set it when a title is Spanish so the site can mark it. */
  lang: z.string().regex(/^[a-z]{2,3}(-[A-Za-z0-9]+)*$/).optional(),
  url: z.url(),
  type: z.enum(["site", "video", "article", "codepen", "repo", "artwork"]),
  note: maybeText.optional(),
  /** SPDX id or "proprietary" for what is shown; null when no license applies (e.g. an art movement). Never copy assets without an open license. */
  license: z.string().nullable(),
  /** ISO date (YYYY-MM-DD) when the link was last opened and confirmed to show the style. */
  checked_at: z.iso.date().optional(),
});

export const SourceSchema = z.object({
  title: z.string().min(1),
  /** Language of `title` (and a plain-string `note`), as a BCP 47 code. Defaults to English; set it when a title is Spanish so the site can mark it. */
  lang: z.string().regex(/^[a-z]{2,3}(-[A-Za-z0-9]+)*$/).optional(),
  url: z.url().optional(),
  type: z.enum(["dataset", "book", "article", "docs", "repo", "museum", "other"]),
  license: z.string().nullable().optional(),
  accessed_at: z.iso.date().optional(),
  note: maybeText.optional(),
});

/** What a block of a wireframe stands for. The vocabulary is shared by every style, so a wireframe can be drawn in any of them. */
export const BLOCK_ROLES = ["nav", "title", "text", "action", "image", "shape", "panel", "rule"] as const;
export const WIREFRAME_COLUMNS = 12;

const cell = z.number().int().min(0);
export const BlockSchema = z.object({
  role: z.enum(BLOCK_ROLES),
  /** Position and size in grid cells, counted from the top left. */
  x: cell,
  y: cell,
  w: cell.min(1),
  h: cell.min(1),
  /** Place in the reading order: the matching line of `hierarchy`, counted from 1. */
  step: z.number().int().min(1).optional(),
  align: z.enum(["start", "center"]).optional(),
  /** Outline of a "shape" block. */
  form: z.enum(["block", "circle", "triangle"]).optional(),
  /** A secondary action, drawn as an outline. */
  quiet: z.boolean().optional(),
});

/** How the style arranges a first screen: one common arrangement, not the only one. */
export const CompositionSchema = z
  .object({
    /** Reviewed apart from the entry, because it was added after the entries were verified. */
    status: z.enum(["draft", "verified"]).default("draft"),
    hero: text,
    /** What is seen first, second and third. */
    hierarchy: list,
    structure: text,
    wireframe: z.object({ rows: z.number().int().min(4).max(16), blocks: z.array(BlockSchema).min(1) }),
    /** Addresses of this entry's examples and sources that the text rests on. */
    based_on: z.array(z.url()).min(1),
    /** ISO date (YYYY-MM-DD) when they were last looked at for this. */
    checked_at: z.iso.date(),
  })
  .superRefine(({ hierarchy, wireframe }, ctx) => {
    const issue = (path: (string | number)[], message: string) => ctx.addIssue({ code: "custom", path, message });
    wireframe.blocks.forEach((block, i) => {
      if (block.x + block.w > WIREFRAME_COLUMNS || block.y + block.h > wireframe.rows) issue(["wireframe", "blocks", i], "block leaves the grid");
    });
    const steps = wireframe.blocks.flatMap((block) => block.step ?? []).sort((a, b) => a - b);
    if (steps.join() !== hierarchy.en.map((_, i) => i + 1).join()) issue(["wireframe", "blocks"], "every line of hierarchy needs exactly one block with its step");
    if (hierarchy.es && hierarchy.es.length !== hierarchy.en.length) issue(["hierarchy", "es"], "needs as many lines as the English list");
  });

export const StyleSchema = z
  .object({
    slug,
    /** Canonical name in English; `es` is the Spanish name or interpretation. */
    name: text,
    aliases: z.object({ en: z.array(z.string()).default([]), es: z.array(z.string()).default([]) }).default({ en: [], es: [] }),
    kinds: z.array(z.enum(KINDS)).min(1),
    tags: z.array(z.string()).default([]),
    moods: z.array(z.enum(MOODS)).default([]),
    summary: text,
    traits: list,
    /** Layout of a first screen. Left out where it does not apply, such as a cursor effect. */
    composition: CompositionSchema.optional(),
    origin: z.object({
      era: z.string().min(1),
      place: z.string().optional(),
      year_start: z.number().int().optional(),
      notes: text.optional(),
    }),
    use_when: list.optional(),
    avoid_when: list.optional(),
    /** Guidance beats exact colors: "works best with pastels", "neon on dark". Swatches are optional. */
    palette: z.object({ guidance: text.optional(), swatches: z.array(z.string().regex(/^#[0-9a-fA-F]{3,8}$/)).default([]) }).optional(),
    typography: z.object({ guidance: text.optional() }).optional(),
    motion: text.optional(),
    /** Design-system variables as the style is usually documented. Descriptive: the live samples are implemented in web/samples, not generated from this. */
    tokens: z.record(z.string().regex(/^--[a-z0-9-]+$/), z.string()).default({}),
    css_hints: z.array(z.string()).default([]),
    checklist: list.optional(),
    tech: z
      .object({
        libraries: z.array(z.object({ name: z.string(), url: z.url(), license: z.string().nullable().optional() })).default([]),
        notes: text.optional(),
      })
      .optional(),
    ratings: z
      .object({
        complexity: z.enum(["low", "medium", "high"]).optional(),
        performance: z.enum(["excellent", "good", "moderate", "heavy"]).optional(),
        accessibility: z.enum(["aaa", "aa", "needs-care", "risky"]).optional(),
        notes: maybeText.optional(),
      })
      .optional(),
    /** Prompt a person can give an AI agent to get this style. */
    prompt: text.optional(),
    examples: z.array(ExampleSchema).default([]),
    related: z.array(slug).default([]),
    derived_from: z.array(slug).default([]),
    sources: z.array(SourceSchema).default([]),
    provenance: z.object({
      origin: z.enum(["ui-ux-pro-max", "research", "original", "community"]),
      license: z.string(),
      note: z.string().optional(),
    }),
    status: z.enum(["draft", "verified"]).default("draft"),
    review: z
      .object({ en_reviewed_by: z.string().optional(), es_reviewed_by: z.string().optional(), reviewed_at: z.iso.date().optional() })
      .optional(),
  })
  .superRefine((style, ctx) => {
    const known = new Set([...style.examples, ...style.sources].map((item) => item.url));
    style.composition?.based_on.forEach((url, i) => {
      if (!known.has(url)) ctx.addIssue({ code: "custom", path: ["composition", "based_on", i], message: "must be one of the entry's examples or sources" });
    });
    if (style.status !== "verified") return;
    const need = (ok: boolean, path: (string | number)[], message: string) => {
      if (!ok) ctx.addIssue({ code: "custom", path, message });
    };
    need(style.examples.length >= 1, ["examples"], "verified styles need at least 1 real example");
    need(style.sources.length >= 1, ["sources"], "verified styles need at least 1 source");
    need(Boolean(style.name.es && style.summary.es), ["name"], "verified styles need Spanish name and summary");
    need(Boolean(style.review?.en_reviewed_by && style.review?.es_reviewed_by), ["review"], "verified styles need an English and a Spanish reviewer");
    style.examples.forEach((ex, i) => need(Boolean(ex.checked_at), ["examples", i, "checked_at"], "example must record when its link was checked"));
  });

export type Style = z.infer<typeof StyleSchema>;
export type Composition = z.infer<typeof CompositionSchema>;
export type Wireframe = Composition["wireframe"];
export type WireframeBlock = z.infer<typeof BlockSchema>;
export type Kind = (typeof KINDS)[number];
export type Mood = (typeof MOODS)[number];
