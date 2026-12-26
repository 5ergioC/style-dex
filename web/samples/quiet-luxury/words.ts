import type { TemplateWords, Words } from "../words";

/** Maison Vere, an invented tableware house, and the one thing it is showing this season. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "The Stone Service, unglazed",
    heroLead: "Twelve pieces thrown in one studio and fired once. Nothing printed, nothing polished.",
    primary: "Discover",
    secondary: "Add to bag",
    cardTitle: "In use",
    cardBody: "The clay is left porous, so it darkens a little with tea and oil. After a year no two cups look alike.",
    specimenHeading: "Didot, once per page",
    specimenBody: "Everything else is small and far apart.",
    label: "Letters from the studio",
    placeholder: "name@example.com",
    helper: "Two a year, when the kiln is opened.",
  },
  es: {
    heroTitle: "La vajilla Piedra, sin esmaltar",
    heroLead: "Doce piezas torneadas en un solo taller y cocidas una vez. Nada impreso, nada pulido.",
    primary: "Descubrir",
    secondary: "Añadir a la bolsa",
    cardTitle: "Con el uso",
    cardBody: "El barro queda poroso y se oscurece un poco con el té y el aceite. Al cabo de un año no hay dos tazas iguales.",
    specimenHeading: "Didot, una vez por página",
    specimenBody: "Todo lo demás, pequeño y con aire.",
    label: "Cartas del taller",
    placeholder: "nombre@example.com",
    helper: "Dos al año, cuando se abre el horno.",
  },
};

export const page: Words<{ shop: string[]; tools: string[] }> = {
  en: { shop: ["Table", "Linen", "Objects"], tools: ["Search", "Bag (0)"] },
  es: { shop: ["Mesa", "Lino", "Objetos"], tools: ["Buscar", "Bolsa (0)"] },
};
