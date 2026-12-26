import type { TemplateWords, Words } from "../words";

/** Paloma moves money between banks. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Money moves\nlike water",
    heroLead: "Get paid in one currency, pay in another, and watch it arrive the same afternoon. Paloma does the part between two banks.",
    primary: "Open an account",
    secondary: "Talk to sales",
    cardTitle: "Sent at 14:02, there at 14:09",
    cardBody: "Most transfers take minutes. If one gets stuck, you see at which bank and why, and a person writes to you before you have to ask.",
    specimenHeading: "One fee, 0.4%",
    specimenBody: "You see it before you send, not after.",
    label: "Work e-mail",
    placeholder: "you@yourcompany.example",
    helper: "We reply the same day with three questions about your payments.",
  },
  es: {
    heroTitle: "La plata corre\ncomo el agua",
    heroLead: "Cobra en una moneda, paga en otra y mira cómo llega esa misma tarde. Paloma se encarga de lo que pasa entre un banco y el otro.",
    primary: "Abrir una cuenta",
    secondary: "Hablar con ventas",
    cardTitle: "Sale a las 14:02, llega a las 14:09",
    cardBody: "Casi todas las transferencias tardan minutos. Si una se atasca, ves en qué banco y por qué, y una persona te escribe antes de que preguntes.",
    specimenHeading: "Una sola tarifa, 0,4 %",
    specimenBody: "La ves antes de enviar, no después.",
    label: "Correo del trabajo",
    placeholder: "tu@tuempresa.example",
    helper: "Respondemos el mismo día con tres preguntas sobre tus pagos.",
  },
};

export const page: Words<{ nav: string }> = {
  en: { nav: "Payments · Developers · Company" },
  es: { nav: "Pagos · Desarrolladores · Empresa" },
};
