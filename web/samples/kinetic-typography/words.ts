import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "In motion",
    heroLead: "Five days of talks and workshops on letters that will not sit still. Bring a laptop and shoes you can dance in.",
    primary: "Get a ticket",
    secondary: "See the talks",
    cardTitle: "Wednesday, room 2",
    cardBody: "One word, one minute, no pictures. Thirty people animate the same six letters and we watch them all in a row.",
    specimenHeading: "Heavy, then heavier",
    specimenBody: "Thin strokes vanish at 24 frames a second.",
    label: "Hold me a seat",
    placeholder: "name@example.com",
    helper: "We answer the same day. Fridays are nearly full.",
  },
  es: {
    heroTitle: "En marcha",
    heroLead: "Cinco días de charlas y talleres sobre letras que no se quedan quietas. Trae portátil y zapatos para bailar.",
    primary: "Quiero entrada",
    secondary: "Ver las charlas",
    cardTitle: "Miércoles, sala 2",
    cardBody: "Una palabra, un minuto, sin imágenes. Treinta personas animan las mismas seis letras y las vemos todas seguidas.",
    specimenHeading: "Gruesa y más gruesa",
    specimenBody: "Los trazos finos se pierden a 24 cuadros por segundo.",
    label: "Guárdame un puesto",
    placeholder: "nombre@example.com",
    helper: "Respondemos el mismo día. El viernes está casi lleno.",
  },
};

/** Words of the festival poster around the template (Decor.tsx). */
export const poster = {
  en: { brand: "Type Week 25", nav: "Talks · Workshops · Tickets", outline: "Move type", leap: "Motion", band: ["Motion", "Type", "Rhythm"] },
  es: { brand: "Semana Tipo 25", nav: "Charlas · Talleres · Entradas", outline: "Mueve letras", leap: "Salta", band: ["Salto", "Letra", "Ritmo"] },
};
