import type { TemplateWords, Words } from "../words";

/** bauhaus woche, a week of exhibition and workshops. The brand and the title stay in German, as on the poster. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "form folgt",
    heroLead: "posters, type and teaching material from the weimar and dessau years.",
    primary: "see the week",
    secondary: "visit",
    cardTitle: "calendar",
    cardBody: "monday, paper folding. wednesday, wood type. friday we hang everything and argue about it.",
    specimenHeading: "collection",
    specimenBody: "chairs, lamps, one very good teapot.",
    label: "tickets",
    placeholder: "you@example.com",
    helper: "we send the ticket and a map. nothing else.",
  },
  es: {
    heroTitle: "form folgt",
    heroLead: "carteles, tipografía y material de enseñanza de los años de weimar y dessau.",
    primary: "ver la semana",
    secondary: "visitar",
    cardTitle: "calendario",
    cardBody: "lunes, plegado de papel. miércoles, tipos de madera. el viernes colgamos todo y lo discutimos.",
    specimenHeading: "colección",
    specimenBody: "sillas, lámparas, una tetera muy buena.",
    label: "entradas",
    placeholder: "tu@ejemplo.com",
    helper: "te enviamos la entrada y un mapa. nada más.",
  },
};

/** Menu line and the side column's heading. */
export const page: Words<{ nav: string; workshop: string }> = {
  en: { nav: "exhibition · workshop · visit", workshop: "workshop for print and advertising" },
  es: { nav: "exposición · taller · visita", workshop: "taller de impresión y publicidad" },
};
