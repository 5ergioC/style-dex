import type { TemplateWords, Words } from "../words";

/** Far Out, a one-day festival in a meadow. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Far out",
    heroLead: "Saturday · Golden Meadow · 4 pm till late",
    primary: "Get a ticket",
    secondary: "Who's playing",
    cardTitle: "The slow stage",
    cardBody: "Every song here lasts at least twenty minutes. Bring a blanket and a friend who doesn't need to talk.",
    specimenHeading: "Posters by hand",
    specimenBody: "If you can read it at once, it isn't finished.",
    label: "Save me a patch of grass",
    placeholder: "you@example.com",
    helper: "We write twice: once with the map, once if it rains.",
  },
  es: {
    heroTitle: "Far out",
    heroLead: "Sábado · Pradera Dorada · 4 pm hasta tarde",
    primary: "Quiero mi entrada",
    secondary: "Quién toca",
    cardTitle: "El escenario lento",
    cardBody: "Aquí cada canción dura por lo menos veinte minutos. Trae una manta y a alguien que no necesite hablar.",
    specimenHeading: "Carteles a mano",
    specimenBody: "Si se lee a la primera, le falta trabajo.",
    label: "Guárdame un pedazo de pasto",
    placeholder: "tu@ejemplo.com",
    helper: "Escribimos dos veces: con el mapa y si llueve.",
  },
};

/** The line that runs under the swirl. */
export const page: Words<{ sub: string }> = {
  en: { sub: "festival of sound" },
  es: { sub: "festival de sonido" },
};
