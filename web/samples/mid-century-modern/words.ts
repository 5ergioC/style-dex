import type { TemplateWords, Words } from "../words";

/** Atomic Home, an invented workshop that restores fifties furniture. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Furniture for the space age living room",
    heroLead: "Teak sideboards, kidney tables and sunburst clocks, restored in our workshop.",
    primary: "Shop the catalogue",
    secondary: "Book a visit",
    cardTitle: "The kidney table",
    cardBody: "It came from a dentist's waiting room, one leg short. We turned a new leg in beech and left the old varnish alone.",
    specimenHeading: "Our price tags, since day one",
    specimenBody: "Round letters, easy to read across a shop.",
    label: "New pieces, by email",
    placeholder: "name@example.com",
    helper: "Every other Friday, before the shop window changes.",
  },
  es: {
    heroTitle: "Muebles para la sala de la era espacial",
    heroLead: "Aparadores de teca, mesas riñón y relojes de rayos, restaurados en nuestro taller.",
    primary: "Ver el catálogo",
    secondary: "Agendar visita",
    cardTitle: "La mesa riñón",
    cardBody: "Llegó de la sala de espera de un dentista, con una pata menos. Torneamos una nueva en haya y dejamos el barniz como estaba.",
    specimenHeading: "Nuestras etiquetas de siempre",
    specimenBody: "Letras redondas que se leen desde la puerta.",
    label: "Piezas nuevas, por correo",
    placeholder: "nombre@example.com",
    helper: "Un viernes sí y otro no, antes de cambiar la vitrina.",
  },
};

/** `accent` is the phrase of heroTitle set in teal. */
export const page: Words<{ accent: string; links: string }> = {
  en: { accent: "space age", links: "Furniture · Lighting · Visit" },
  es: { accent: "era espacial", links: "Muebles · Lámparas · Visítanos" },
};
