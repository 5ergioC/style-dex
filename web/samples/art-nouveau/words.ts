import type { TemplateWords, Words } from "../words";

/** A museum's exhibition of Alphonse Mucha's posters. A line break in the title sets its small gold first line. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "The posters of\nAlphonse\nMucha",
    heroLead: "Lithographs, decorative panels and theatre posters from the 1890s.",
    primary: "Plan your visit",
    secondary: "See the posters",
    cardTitle: "Lorenzaccio, 1896",
    cardBody: "Printed for the Théâtre de la Renaissance in Paris. Stand close: the dragon at the top is easy to miss.",
    specimenHeading: "The lettering room",
    specimenBody: "Drawn by hand, leaf by leaf, never set in type.",
    label: "Tell me when tickets open",
    placeholder: "you@example.com",
    helper: "One letter, the week before we open.",
  },
  es: {
    heroTitle: "Los carteles de\nAlphonse\nMucha",
    heroLead: "Litografías, paneles decorativos y carteles de teatro de la década de 1890.",
    primary: "Planea tu visita",
    secondary: "Ver los carteles",
    cardTitle: "Lorenzaccio, 1896",
    cardBody: "Impreso para el Théâtre de la Renaissance de París. Acércate: es fácil pasar por alto el dragón de arriba.",
    specimenHeading: "La sala de las letras",
    specimenBody: "Dibujadas a mano, hoja por hoja, nunca con tipos.",
    label: "Avísame cuando abra la taquilla",
    placeholder: "tu@ejemplo.com",
    helper: "Una sola carta, la semana antes de abrir.",
  },
};

/** The museum's menu. */
export const page: Words<{ nav: string[] }> = {
  en: { nav: ["Exhibitions", "Collection", "Visit"] },
  es: { nav: ["Exposiciones", "Colección", "Visita"] },
};
