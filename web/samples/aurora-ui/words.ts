import type { TemplateWords, Words } from "../words";

/** Fernlight, the search tool of the photo. Below the fold, one answer with its source. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Answers from your own knowledge base",
    heroLead: "Connect your wiki and tickets. Ask in plain language.",
    primary: "Start for free",
    secondary: "Book a demo",
    cardTitle: "Can I carry over vacation days?",
    cardBody: "Yes, up to five, until March 31. Found in: Leave policy, page 3.",
    specimenHeading: "Every answer shows its page",
    specimenBody: "If nobody wrote it down, Fernlight says so.",
    label: "Your work email",
    placeholder: "name@example.com",
    helper: "Free for ten people. No card needed.",
  },
  es: {
    heroTitle: "Respuestas de lo que tu equipo ya escribió",
    heroLead: "Conecta tu wiki y tus tickets. Pregunta como hablas.",
    primary: "Empezar gratis",
    secondary: "Pedir una demo",
    cardTitle: "¿Puedo guardar días de vacaciones?",
    cardBody: "Sí, hasta cinco, y se usan antes del 31 de marzo. Está en: Política de permisos, página 3.",
    specimenHeading: "Cada respuesta muestra su página",
    specimenBody: "Si nadie lo escribió, Fernlight lo dice.",
    label: "Tu correo del trabajo",
    placeholder: "nombre@ejemplo.com",
    helper: "Gratis para diez personas. Sin tarjeta.",
  },
};

export const nav: Words<string[]> = {
  en: ["Product", "Docs", "Pricing", "Log in"],
  es: ["Producto", "Guías", "Precios", "Entrar"],
};
