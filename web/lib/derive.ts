import type { Style } from "@schema/style.schema";

/** Moods are not in the schema yet; they are inferred from English traits and summary (see NOTES.md). */
export const MOODS = ["calm", "playful", "bold", "futuristic", "retro", "tactile"] as const;
export type Mood = (typeof MOODS)[number];

const MOOD_KEYWORDS: Record<Mood, RegExp> = {
  calm: /\b(soft|minimal\w*|clean|spacious|subtle|pastel|white space|simple|dreamy|calm|serene)\b/i,
  playful: /\b(playful|toy-like|bubbly|bubblegum|chunky|gen z|squiggles|fun|quirky)\b/i,
  bold: /\b(bold|high contrast|stark|raw|thick|primary colors|anti-design|loud)\b/i,
  futuristic: /\b(futuris\w*|sci-fi|hud|neon|chrome|iridescent|luminous|holographic|cyber\w*)\b/i,
  retro: /\b(retro\w*|80s|90s|2000s|80s-90s|nostalgi\w*|synthwave|vintage)\b/i,
  tactile: /\b(3d|depth|texture|tactile|realistic|embossed|debossed|material|double shadows|thick shadows)\b/i,
};

export function moodsOf(style: Style): Mood[] {
  const text = [...style.traits.en, style.summary.en, ...style.tags].join(" ; ");
  return MOODS.filter((mood) => MOOD_KEYWORDS[mood].test(text));
}

/** "1950s Swiss" -> "1950s", "2007-2012 iOS" -> "2000s", "Y2K 2000s" -> "2000s". */
export function decadeOf(era: string): string | null {
  const decade = era.match(/\b(\d{3})\d?s\b/);
  if (decade) return `${decade[1]}0s`;
  const year = era.match(/\b(1[89]\d{2}|20\d{2})\b/);
  if (year) return `${year[1].slice(0, 3)}0s`;
  if (/y2k/i.test(era)) return "2000s";
  return null;
}

export type Tech = "css" | "library";
export const techOf = (style: Style): Tech => ((style.tech?.libraries.length ?? 0) > 0 ? "library" : "css");

/**
 * The seed data split some CSS hints on commas ("rgba(255", "255", "0.15)").
 * Rejoin fragments until parentheses balance, for display only. Data itself is untouched.
 */
export function cssHintsOf(style: Style): string[] {
  const merged: string[] = [];
  let buffer: string | null = null;
  const depth = (s: string) => (s.match(/\(/g)?.length ?? 0) - (s.match(/\)/g)?.length ?? 0);
  for (const hint of style.css_hints) {
    buffer = buffer === null ? hint : `${buffer}, ${hint}`;
    if (depth(buffer) <= 0) {
      merged.push(buffer);
      buffer = null;
    }
  }
  if (buffer !== null) merged.push(buffer);
  return merged;
}

export const allAliases = (style: Style): string[] => [...style.aliases.en, ...style.aliases.es];
