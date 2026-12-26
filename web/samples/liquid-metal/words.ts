import type { TemplateWords, Words } from "../words";

/** Argent draws marks that move. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Fluid\nidentity",
    heroLead: "Motion identities for brands that refuse to sit still.",
    primary: "Watch the reel",
    secondary: "Start a project",
    cardTitle: "A logo in three states",
    cardBody: "We draw it at rest, in motion and in the half second between. The third is the one people remember, so we start there.",
    specimenHeading: "Poured, not extruded",
    specimenBody: "One form, one light, no colour.",
    label: "What should move?",
    placeholder: "you@yourbrand.example",
    helper: "Send us your mark. We send back four seconds of it.",
  },
  es: {
    heroTitle: "Identidad\nfluida",
    heroLead: "Identidades en movimiento para marcas que no saben quedarse quietas.",
    primary: "Ver el reel",
    secondary: "Empezar un proyecto",
    cardTitle: "Un logo en tres estados",
    cardBody: "Lo dibujamos quieto, en movimiento y en el medio segundo que hay entre los dos. El tercero es el que la gente recuerda, así que empezamos por ahí.",
    specimenHeading: "Vertido, no extruido",
    specimenBody: "Una forma, una luz, ningún color.",
    label: "¿Qué debería moverse?",
    placeholder: "tu@tumarca.example",
    helper: "Mándanos tu logo. Te devolvemos cuatro segundos de él.",
  },
};

export const page: Words<{ nav: string[]; reel: string; stir: string }> = {
  en: { nav: ["Studio", "Work", "Contact"], reel: "Showreel 2025", stir: "Move the pointer to stir" },
  es: { nav: ["Estudio", "Trabajo", "Contacto"], reel: "Reel 2025", stir: "Mueve el puntero para revolver" },
};
