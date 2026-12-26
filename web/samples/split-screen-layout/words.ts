import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Autumn Winter 25",
    heroLead: "Waxed cotton, felted wool and hats built for wet northern weekends.",
    primary: "Shop women",
    secondary: "Shop men",
    cardTitle: "The waxed field jacket",
    cardBody: "Cut long enough to sit on a wet wall. The wax wears off in two winters and we put it back for free.",
    specimenHeading: "Sizes 34 to 52",
    specimenBody: "Cut roomy, for a jumper underneath.",
    label: "The first cold weekend",
    placeholder: "name@example.com",
    helper: "We write once, when the wool arrives.",
  },
  es: {
    heroTitle: "Otoño Invierno 25",
    heroLead: "Algodón encerado, lana afieltrada y sombreros para fines de semana de lluvia en el norte.",
    primary: "Ver mujer",
    secondary: "Ver hombre",
    cardTitle: "La chaqueta de campo encerada",
    cardBody: "Larga como para sentarse en un muro mojado. La cera dura dos inviernos y la reponemos gratis.",
    specimenHeading: "Tallas 34 a 52",
    specimenBody: "Corte amplio, para llevar suéter debajo.",
    label: "El primer fin de semana frío",
    placeholder: "nombre@example.com",
    helper: "Escribimos una vez, cuando llega la lana.",
  },
};

/** Words of the shop around the template (Decor.tsx). */
export const shop = {
  en: { nav: "Women · Men · Journal", look: "Look 04 · Waxed field jacket" },
  es: { nav: "Mujer · Hombre · Diario", look: "Look 04 · Chaqueta encerada" },
};
