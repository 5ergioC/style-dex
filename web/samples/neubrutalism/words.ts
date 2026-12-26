import type { TemplateWords, Words } from "../words";

/** Shelfmade: a shop page for people who sell small digital things. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Sell what you make, keep what you earn",
    heroLead: "Ebooks, presets, courses and fonts. One page, one link, paid out every Friday.",
    primary: "Start selling",
    secondary: "See examples",
    cardTitle: "Pay what you want",
    cardBody: "Let fans choose the price above your minimum.",
    specimenHeading: "0% fee on your first $1,000",
    specimenBody: "After that it's 5% a sale. There is no monthly plan.",
    label: "Get the weekly tips",
    placeholder: "you@studio.example",
    helper: "One email on Mondays, usually about pricing.",
  },
  es: {
    heroTitle: "Vende lo que haces, quédate con lo que ganas",
    heroLead: "Ebooks, presets, cursos y tipografías. Una página, un enlace y te pagamos cada viernes.",
    primary: "Empezar a vender",
    secondary: "Ver ejemplos",
    cardTitle: "Paga lo que quieras",
    cardBody: "Tú pones el mínimo y tus fans deciden cuánto más.",
    specimenHeading: "0% de comisión en tus primeros $1,000",
    specimenBody: "Después es el 5% por venta. No hay plan mensual.",
    label: "Consejos cada semana",
    placeholder: "tu@estudio.example",
    helper: "Un correo los lunes, casi siempre sobre precios.",
  },
};

/** `mark` is the phrase of heroTitle that gets the highlighter. */
export const page: Words<{ mark: string; links: string[] }> = {
  en: { mark: "make", links: ["Pricing", "Creators"] },
  es: { mark: "haces", links: ["Precios", "Creadores"] },
};
