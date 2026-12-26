import type { TemplateWords, Words } from "../words";

/** Scraps!, an invented zine made only of things its readers found. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Scraps!",
    heroLead: "Found in a box at the flea market, Sunday.",
    primary: "Open issue 07",
    secondary: "Send a scrap",
    cardTitle: "Nobody knows who he is",
    cardBody: "The seller threw him in with a pair of scissors. There is no name on the back, only a shopping list: thread, lamp oil, two pears.",
    specimenHeading: "Letters from six magazines",
    specimenBody: "We ran out of vowels in March.",
    label: "Get issue 08",
    placeholder: "name@example.com",
    helper: "Tell us if you want a real stamp on it.",
  },
  es: {
    heroTitle: "¡Retazos!",
    heroLead: "Lo encontramos en una caja del mercado de pulgas, el domingo.",
    primary: "Abrir el n.º 07",
    secondary: "Enviar un retazo",
    cardTitle: "Nadie sabe quién es",
    cardBody: "El vendedor lo regaló con unas tijeras. Atrás no dice ningún nombre, solo una lista de compras: hilo, aceite de lámpara, dos peras.",
    specimenHeading: "Letras de seis revistas",
    specimenBody: "Las vocales se acabaron en marzo.",
    label: "Recibe el n.º 08",
    placeholder: "nombre@example.com",
    helper: "Dinos si lo quieres con estampilla de verdad.",
  },
};

export const page: Words<{ links: string[]; stamp: [string, string] }> = {
  en: { links: ["issue 07", "archive", "submit"], stamp: ["ZINE", "POST"] },
  es: { links: ["n.º 07", "archivo", "enviar"], stamp: ["CORREO", "FANZINE"] },
};
