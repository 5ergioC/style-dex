import type { TemplateWords, Words } from "../words";

/** Floating World Prints, a print room showing Hokusai's series. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Thirty-six Views of Mount Fuji",
    heroLead: "Woodblock prints by Hokusai, ca. 1830.",
    primary: "See the series",
    secondary: "Visit",
    cardTitle: "Under the wave",
    cardBody: "Three boats, one mountain. Fuji is the small white triangle most people take for another wave.",
    specimenHeading: "Thirty-six, plus ten",
    specimenBody: "The series sold so well that ten more were added.",
    label: "Print of the month",
    placeholder: "you@example.com",
    helper: "One picture, a few lines about the paper and the ink.",
  },
  es: {
    heroTitle: "Treinta y seis vistas del monte Fuji",
    heroLead: "Grabados en madera de Hokusai, hacia 1830.",
    primary: "Ver la serie",
    secondary: "Visita",
    cardTitle: "Bajo la ola",
    cardBody: "Tres barcas, una montaña. El Fuji es ese triangulito blanco que casi todos confunden con otra ola.",
    specimenHeading: "Treinta y seis, más diez",
    specimenBody: "La serie se vendió tan bien que se añadieron diez más.",
    label: "El grabado del mes",
    placeholder: "tu@ejemplo.com",
    helper: "Una imagen y unas líneas sobre el papel y la tinta.",
  },
};

/** The print room's header. */
export const page: Words<{ brand: string; nav: string[] }> = {
  en: { brand: "Floating World Prints", nav: ["Prints", "Artists", "Visit"] },
  es: { brand: "Floating World Prints", nav: ["Grabados", "Artistas", "Visita"] },
};
