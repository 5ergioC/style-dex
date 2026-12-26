import type { TemplateWords, Words } from "../words";

/** Pebble, the maths practice for children of the photo. The card is this week's goal; stickers push it along. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Maths practice that feels like play",
    heroLead: "Ten minutes a day of puzzles for ages six to ten, with stickers for every streak.",
    primary: "Start free",
    secondary: "See a puzzle",
    cardTitle: "This week's goal",
    cardBody: "Fractions, level 3",
    specimenHeading: "Big, round numbers",
    specimenBody: "So a 6 is never mistaken for an 8.",
    label: "Send Sunday's summary to",
    placeholder: "name@example.com",
    helper: "One e-mail a week, for the grown-ups.",
  },
  es: {
    heroTitle: "Matemáticas que se sienten como un juego",
    heroLead: "Diez minutos al día de acertijos para niños de seis a diez años, con una calcomanía por cada racha.",
    primary: "Empezar gratis",
    secondary: "Ver un acertijo",
    cardTitle: "La meta de esta semana",
    cardBody: "Fracciones, nivel 3",
    specimenHeading: "Números grandes y redondos",
    specimenBody: "Para que un 6 nunca parezca un 8.",
    label: "Enviar el resumen del domingo a",
    placeholder: "nombre@ejemplo.com",
    helper: "Un correo por semana, para los grandes.",
  },
};

export const page: Words<{ menu: string; signUp: string; streak: string; days: string; stickers: string; collected: string; add: string }> = {
  en: { menu: "Lessons · Parents · Pricing", signUp: "Sign up", streak: "Streak", days: "12 days", stickers: "Stickers", collected: "collected", add: "Tap for one more" },
  es: { menu: "Lecciones · Familias · Precios", signUp: "Registrarse", streak: "Racha", days: "12 días", stickers: "Calcomanías", collected: "reunidas", add: "Toca y gana otra" },
};
