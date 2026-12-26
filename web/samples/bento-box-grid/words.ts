import type { TemplateWords, Words } from "../words";

/** A travel app's look back at one person's year. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Your year in travel. All in one place.",
    heroLead: "31 trips, 7 countries and one lost umbrella.",
    primary: "Share my year",
    secondary: "See 2025",
    cardTitle: "Canyon country",
    cardBody: "Most visited",
    specimenHeading: "Big numbers, short words",
    specimenBody: "One idea fits in each box.",
    label: "Send me the photo book",
    placeholder: "name@example.com",
    helper: "48 pages, printed in January. You choose the cover.",
  },
  es: {
    heroTitle: "Tu año de viajes. Todo en un solo lugar.",
    heroLead: "31 viajes, 7 países y un paraguas perdido.",
    primary: "Compartir mi año",
    secondary: "Ver 2025",
    cardTitle: "Tierra de cañones",
    cardBody: "Lo más visitado",
    specimenHeading: "Cifras grandes, frases cortas",
    specimenBody: "En cada caja cabe una sola idea.",
    label: "Quiero el libro de fotos",
    placeholder: "nombre@example.com",
    helper: "48 páginas, impreso en enero. Tú eliges la portada.",
  },
};

export const page: Words<{ walk: [string, string]; countries: string; trips: string; months: string[]; saved: [string, string] }> = {
  en: {
    walk: ["Longest walk", "18 km across the dunes, before breakfast"],
    countries: "Countries",
    trips: "Trips by month",
    months: ["Jan", "Mar", "May", "Jul", "Sep", "Nov"],
    saved: ["Saved places", "42 cafés, 9 bookshops and one very good bakery"],
  },
  es: {
    walk: ["La caminata más larga", "18 km por las dunas, antes del desayuno"],
    countries: "Países",
    trips: "Viajes por mes",
    months: ["Ene", "Mar", "May", "Jul", "Sep", "Nov"],
    saved: ["Lugares guardados", "42 cafés, 9 librerías y una panadería buenísima"],
  },
};
