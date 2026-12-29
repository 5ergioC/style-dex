import type { Locale } from "@/lib/i18n";

/** Texts of the mixer's own controls. The words of each page are in data/wireframes. */
type Copy = {
  ui: { title: string; lead: string; wireframe: string; style: string; dressed: string; basic: string; width: string; wide: string; phone: string; preview: string; copy: string; copied: string; failed: string; basicNote: string; page: string };
  brand: string;
};

const en: Copy = {
  ui: {
    title: "Mix a wireframe with a style",
    lead: "Prototype. Choose how the page is arranged, choose how it looks, and see both together.",
    wireframe: "1. Wireframe", style: "2. Style", dressed: "Dressed for this prototype", basic: "Colors, type and borders only",
    width: "Width", wide: "Computer", phone: "Phone", preview: "Preview",
    copy: "Copy brief for my agent", copied: "Copied", failed: "Copy failed",
    basicNote: "This style only lends its colors, type and borders here. Its own drawings and effects are missing.",
    page: "Page to build: {name}. Grid of 12 columns and {rows} rows; one column on a phone, in this order:",
  },
  brand: "Your brand",
};

const es: Copy = {
  ui: {
    title: "Combina un wireframe con un estilo",
    lead: "Prototipo. Elige cómo se ordena la página, elige cómo se ve y mira las dos cosas juntas.",
    wireframe: "1. Wireframe", style: "2. Estilo", dressed: "Vestidos para este prototipo", basic: "Solo colores, letra y bordes",
    width: "Ancho", wide: "Computador", phone: "Teléfono", preview: "Vista previa",
    copy: "Copiar brief para mi agente", copied: "Copiado", failed: "No se pudo copiar",
    basicNote: "Aquí este estilo solo presta sus colores, letra y bordes. Faltan sus dibujos y efectos propios.",
    page: "Página que hay que construir: {name}. Retícula de 12 columnas y {rows} filas; en teléfono, una sola columna en este orden:",
  },
  brand: "Tu marca",
};

export const copyFor = (locale: Locale): Copy => (locale === "es" ? es : en);
