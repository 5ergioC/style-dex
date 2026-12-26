import type { TemplateWords, Words } from "../words";

/** Dot Records, a label that presses the singers of one city. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "New\nvoices\nvol. 2",
    heroLead: "Twelve singers from the city, pressed on yellow vinyl. Release party on Friday.",
    primary: "Pre-order",
    secondary: "Hear side A",
    cardTitle: "Volume 1 sold out in a week",
    cardBody: "So we pressed 800 this time. The yellow comes out a little different every hundred records, because Omar mixes it by eye.",
    specimenHeading: "33 rpm, 180 grams",
    specimenBody: "Sleeve printed in three inks.",
    label: "Keep one for me",
    placeholder: "you@yourblock.example",
    helper: "You pay when you pick it up. We keep it until Sunday.",
  },
  es: {
    heroTitle: "Voces\nnuevas\nvol. 2",
    heroLead: "Doce cantantes de la ciudad, en vinilo amarillo. Fiesta de lanzamiento el viernes.",
    primary: "Reservar",
    secondary: "Oír el lado A",
    cardTitle: "El volumen 1 se agotó en una semana",
    cardBody: "Así que esta vez prensamos 800. El amarillo sale un poco distinto cada cien discos, porque Omar lo mezcla a ojo.",
    specimenHeading: "33 rpm, 180 gramos",
    specimenBody: "Funda impresa a tres tintas.",
    label: "Guárdenme uno",
    placeholder: "tu@tubarrio.example",
    helper: "Pagas al recogerlo. Te lo guardamos hasta el domingo.",
  },
};

export const page: Words<{ nav: string[] }> = {
  en: { nav: ["Dot Records", "Artists", "Shop"] },
  es: { nav: ["Dot Records", "Artistas", "Tienda"] },
};
