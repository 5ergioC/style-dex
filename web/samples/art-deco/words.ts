import type { TemplateWords, Words } from "../words";

/** The Aurelia, a grand hotel that has just reopened. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "The Aurelia",
    heroLead: "A grand hotel on the promenade, restored to its first season.",
    primary: "Reserve",
    secondary: "See the rooms",
    cardTitle: "The ballroom",
    cardBody: "Dancing from nine, Thursday to Saturday. The floor is the original oak, so please, no stilettos.",
    specimenHeading: "Room 214",
    specimenBody: "Sea side, brass bed, a bath you can float in.",
    label: "Send my confirmation to",
    placeholder: "you@example.com",
    helper: "The night porter answers too, usually before six.",
  },
  es: {
    heroTitle: "El Aurelia",
    heroLead: "Un gran hotel frente al malecón, restaurado como en su primera temporada.",
    primary: "Reservar",
    secondary: "Ver habitaciones",
    cardTitle: "El salón de baile",
    cardBody: "Se baila desde las nueve, de jueves a sábado. El piso es el roble original: por favor, sin tacones de aguja.",
    specimenHeading: "Habitación 214",
    specimenBody: "Vista al mar, cama de bronce y una tina para flotar.",
    label: "Enviar mi confirmación a",
    placeholder: "tu@ejemplo.com",
    helper: "El portero de noche también responde, casi siempre antes de las seis.",
  },
};

/** The hotel's menu and the line over its name. */
export const page: Words<{ nav: string[]; since: string }> = {
  en: { nav: ["Rooms", "Bar", "Ballroom", "Reserve"], since: "Est. 1929" },
  es: { nav: ["Cuartos", "Bar", "Salón", "Reservas"], since: "Desde 1929" },
};
