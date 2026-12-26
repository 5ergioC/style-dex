import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Let's build something together",
    heroLead: "Independent product designer working with small teams on interfaces that feel alive.",
    primary: "Get in touch",
    secondary: "See the work",
    cardTitle: "Two weeks to a first version",
    cardBody: "We sit down on a Monday with the hardest screen. By the second Friday you can click through it.",
    specimenHeading: "Drawn, then coded",
    specimenBody: "I hand over working parts, not pictures.",
    label: "Your email",
    placeholder: "name@example.com",
    helper: "I read these myself and answer within two days.",
  },
  es: {
    heroTitle: "Hagamos algo entre todos",
    heroLead: "Diseño producto por mi cuenta y trabajo con equipos pequeños en interfaces que se sienten vivas.",
    primary: "Escríbeme",
    secondary: "Ver trabajos",
    cardTitle: "Una primera versión en dos semanas",
    cardBody: "Un lunes nos sentamos con la pantalla más difícil. El segundo viernes ya puedes recorrerla.",
    specimenHeading: "Dibujado y luego programado",
    specimenBody: "Entrego piezas que funcionan, no imágenes.",
    label: "Tu correo",
    placeholder: "nombre@example.com",
    helper: "Los leo yo y respondo en dos días.",
  },
};

/** Words of the portfolio itself (Decor.tsx). */
export const page = {
  en: { brand: "Ines Varga, designer", nav: ["Work", "About", "Contact"] },
  es: { brand: "Ines Varga, diseño", nav: ["Trabajos", "Sobre mí", "Contacto"] },
};
