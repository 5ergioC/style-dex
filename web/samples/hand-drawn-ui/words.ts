import type { TemplateWords, Words } from "../words";

/** doodle.board, an invented whiteboard for teams who would rather sketch than polish. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Sketch the plan before you build it",
    heroLead: "A whiteboard that stays messy on purpose, so your team argues about ideas and not pixels.",
    primary: "Start sketching",
    secondary: "Watch demo",
    cardTitle: "Why it wobbles",
    cardBody: "Show people a finished screen and they talk about the blue. Show them this and they ask what happens if the login fails.",
    specimenHeading: "One pen, two sizes",
    specimenBody: "Big for ideas, small for doubts.",
    label: "Send me an invite",
    placeholder: "you@yourteam.example",
    helper: "You get an empty board. The mess is up to you.",
  },
  es: {
    heroTitle: "Dibuja el plan antes de construirlo",
    heroLead: "Una pizarra que se queda desordenada a propósito, para que tu equipo discuta ideas y no píxeles.",
    primary: "Empezar a dibujar",
    secondary: "Ver la demo",
    cardTitle: "Por qué tiembla",
    cardBody: "Muestra una pantalla terminada y te hablan del azul. Muestra esto y te preguntan qué pasa si falla el acceso.",
    specimenHeading: "Un marcador, dos tamaños",
    specimenBody: "Grande para ideas, chico para dudas.",
    label: "Mándenme una invitación",
    placeholder: "tu@tuequipo.example",
    helper: "Llega una pizarra vacía. El desorden lo pones tú.",
  },
};

export const page: Words<{ links: string[]; note: string; sprint: string; tasks: string[] }> = {
  en: {
    links: ["features", "pricing", "login"],
    note: "free for teams of up to 5! no card needed",
    sprint: "Sprint 14",
    tasks: ["login flow", "onboarding copy", "empty states"],
  },
  es: {
    links: ["funciones", "precios", "entrar"],
    note: "¡gratis para equipos de hasta 5! sin tarjeta",
    sprint: "Sprint 14",
    tasks: ["flujo de acceso", "textos de bienvenida", "estados vacíos"],
  },
};
