/** An SVG as an address to put between double quotes in CSS, readable except for the characters that would break it. */
export const dataUri = (svg: string) => `data:image/svg+xml,${svg.replace(/\s*\r?\n\s*/g, " ").trim().replaceAll('"', "'").replace(/[%#<>\\]/g, (char) => encodeURIComponent(char))}`;
