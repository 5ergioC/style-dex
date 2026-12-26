import type { TemplateWords, Words } from "../words";

/** Haus of More, a shop for people who own eleven vases. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "More is more, actually",
    heroLead: "Prints, plates and party shirts from 30 independent makers. Nothing beige.",
    primary: "Shop everything",
    secondary: "Read the zine",
    cardTitle: "The shelf that won",
    cardBody: "Eleven vases, a plastic lobster and somebody's grandmother's clock. We asked which piece we should take away. The answer was another candle.",
    specimenHeading: "Five typefaces, no regrets",
    specimenBody: "Pick one for the headline. Then four more.",
    label: "Get the party list",
    placeholder: "you@haus.example",
    helper: "One loud letter a month. Confetti not included.",
  },
  es: {
    heroTitle: "Más es más, en serio",
    heroLead: "Láminas, platos y camisas de fiesta de 30 talleres independientes. Nada beige.",
    primary: "Ver todo",
    secondary: "Leer el zine",
    cardTitle: "El estante ganador",
    cardBody: "Once jarrones, una langosta de plástico y el reloj de la abuela de alguien. Preguntamos qué pieza debíamos quitar. La respuesta fue otra vela.",
    specimenHeading: "Cinco tipografías, cero culpa",
    specimenBody: "Elige una para el título. Luego otras cuatro.",
    label: "Entrar a la lista de fiestas",
    placeholder: "tu@haus.example",
    helper: "Una carta ruidosa al mes. El confeti va aparte.",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ nav: string; drop: string; shipping: string; handmade: string }> = {
  en: { nav: "Shop · Zine · Parties · Cart (3)", drop: "New drop", shipping: "Free shipping!", handmade: "handmade ♥" },
  es: { nav: "Tienda · Zine · Fiestas · Carrito (3)", drop: "Todo nuevo", shipping: "¡Envío gratis!", handmade: "hecho a mano ♥" },
};
