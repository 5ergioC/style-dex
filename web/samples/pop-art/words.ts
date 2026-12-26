import type { TemplateWords, Words } from "../words";

/** Pop Gallery, where everything is art and everything is loud. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "I can't believe it's art!",
    heroLead: "One smile, four colours, four times the price. Come and argue about it.",
    primary: "Get tickets",
    secondary: "See the wall",
    cardTitle: "Meanwhile, in room 2...",
    cardBody: "A soup tin the size of a bus! Forty identical bananas! One of them is real and we have lost track of which!",
    specimenHeading: "Print no. 3 of 500",
    specimenBody: "Orange sold out first. It always does.",
    label: "Join the fan club",
    placeholder: "you@example.com",
    helper: "A sticker by post and one loud email a month.",
  },
  es: {
    heroTitle: "¡No puedo creer que sea arte!",
    heroLead: "Una sonrisa, cuatro colores, cuatro veces el precio. Ven a discutirlo.",
    primary: "Comprar entradas",
    secondary: "Ver la pared",
    cardTitle: "Mientras tanto, en la sala 2...",
    cardBody: "¡Una lata de sopa del tamaño de un bus! ¡Cuarenta bananos idénticos! ¡Uno es de verdad y ya no sabemos cuál!",
    specimenHeading: "Copia n.º 3 de 500",
    specimenBody: "El naranja se agotó primero. Siempre pasa.",
    label: "Únete al club",
    placeholder: "tu@ejemplo.com",
    helper: "Una calcomanía por correo y un mensaje ruidoso al mes.",
  },
};

/** The gallery's line and the word in the starburst. */
export const page: Words<{ nav: string; burst: string }> = {
  en: { nav: "Pop Gallery · Now showing", burst: "WOW!" },
  es: { nav: "Pop Gallery · En exhibición", burst: "¡GUAU!" },
};
