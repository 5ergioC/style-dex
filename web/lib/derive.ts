import { MOODS, type Mood, type Style } from "@schema/style.schema";

export { MOODS, type Mood };

/**
 * Fallback for entries whose `moods` field is still empty: keywords in the English traits and summary,
 * mapped to the schema's controlled vocabulary. Recorded moods always win (see moodsOf).
 */
const MOOD_KEYWORDS: Record<Mood, RegExp> = {
  calm: /\b(soft|minimal\w*|clean|spacious|subtle|pastel|white space|negative space|calm|serene|quiet)\b/i,
  playful: /\b(playful|toy-like|bubbly|bubblegum|chunky|squiggles|fun|quirky|comic|speech bubbles|sparkles)\b/i,
  bold: /\b(bold|high[- ]contrast|stark|thick|primary colou?rs|loud|heavy|saturated)\b/i,
  elegant: /\b(elegant|gold|brass|champagne|luxur\w*|refined|ceremonial)\b/i,
  futuristic: /\b(futuris\w*|sci-fi|hud|neon|chrome|iridescent|luminous|holographic|cyber\w*|metallic)\b/i,
  nostalgic: /\b(retro\w*|80s|90s|2000s|nostalgi\w*|synthwave|vintage|y2k|print-shop|comic)\b/i,
  raw: /\b(raw|anti-design|unstyled|brutal\w*|browser defaults|exposed|photocopy|misregistration)\b/i,
  warm: /\b(warm|cream|kraft|earthy|washi|paper)\b/i,
  technical: /\b(modular grid|render loop|timeline|declarative|shader|monospace|terminal|canvas element)\b/i,
  dreamy: /\b(dreamy|aurora|ethereal|drifting|organic movement|no visible edges|glow\w*)\b/i,
  energetic: /\b(energetic|diagonal|urgency|dynamic|punchy|starbursts?|vibrant|onomatopoeia)\b/i,
  serious: /\b(serious|corporate|objective|restrained|formal|swiss)\b/i,
};

/** Moods recorded in the data when present; otherwise inferred from English traits and summary. */
export function moodsOf(style: Style): { moods: Mood[]; inferred: boolean } {
  if (style.moods.length) return { moods: style.moods, inferred: false };
  const text = [...style.traits.en, style.summary.en, ...style.tags].join(" ; ");
  return { moods: MOODS.filter((mood) => MOOD_KEYWORDS[mood].test(text)), inferred: true };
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
