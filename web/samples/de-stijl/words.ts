import type { TemplateWords, Words } from "../words";

/** Grid House, a studio that makes furniture in right angles. Line breaks set the title's three lines. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Line,\nplane,\ncolour",
    heroLead: "A new chair collection in lacquered beech.",
    primary: "See the collection",
    secondary: "Visit us",
    cardTitle: "Chair no. 4",
    cardBody: "Thirteen rails, two boards, no curves. Harder than it looks to build and softer than it looks to sit on.",
    specimenHeading: "One red, one blue",
    specimenBody: "Six coats of lacquer, sanded by hand.",
    label: "Ask for the drawings",
    placeholder: "you@example.com",
    helper: "A sheet at 1:5, folded twice.",
  },
  es: {
    heroTitle: "Línea,\nplano,\ncolor",
    heroLead: "Una nueva colección de sillas en haya lacada.",
    primary: "Ver la colección",
    secondary: "Visítanos",
    cardTitle: "Silla n.º 4",
    cardBody: "Trece listones, dos tableros, ninguna curva. Más difícil de armar de lo que parece y más cómoda de lo que parece.",
    specimenHeading: "Un rojo, un azul",
    specimenBody: "Seis manos de laca, lijadas a mano.",
    label: "Pide los planos",
    placeholder: "tu@ejemplo.com",
    helper: "Una hoja a escala 1:5, doblada en dos.",
  },
};

/** Menu and the studio's one-line introduction. */
export const page: Words<{ nav: string[]; about: string }> = {
  en: { nav: ["Work", "Studio"], about: "Furniture and interiors in right angles since 2009." },
  es: { nav: ["Obra", "Estudio"], about: "Muebles e interiores en ángulo recto desde 2009." },
};
