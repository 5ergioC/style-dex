import type { TemplateWords, Words } from "../words";

/** Plant Swap Zine, issue 3. Line breaks set the title's three lines, one ink each. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Plant\nSwap\nZine",
    heroLead: "Issue 3: cuttings, care notes and a map of every windowsill in the building.",
    primary: "Get a copy",
    secondary: "Swap a cutting",
    cardTitle: "The fern on floor 4",
    cardBody: "It has had five owners and outlived two landlords. Water it on Sundays, talk to it if you like.",
    specimenHeading: "Pink first, then blue",
    specimenBody: "It never lines up. We stopped trying at issue 1.",
    label: "Tell us what you grow",
    placeholder: "you@example.com",
    helper: "We'll match you with someone who has a spare pot.",
  },
  es: {
    heroTitle: "Plant\nSwap\nZine",
    heroLead: "Número 3: esquejes, cuidados y un mapa de todas las ventanas del edificio.",
    primary: "Quiero uno",
    secondary: "Cambiar esqueje",
    cardTitle: "El helecho del piso 4",
    cardBody: "Ha tenido cinco dueños y sobrevivió a dos caseros. Riégalo los domingos y háblale si quieres.",
    specimenHeading: "Primero rosa, luego azul",
    specimenBody: "Nunca queda alineado. Dejamos de intentarlo en el número 1.",
    label: "Cuéntanos qué cultivas",
    placeholder: "tu@ejemplo.com",
    helper: "Te conectamos con alguien a quien le sobra una maceta.",
  },
};

/** The yellow tag and the line under the photo. */
export const page: Words<{ tag: string; caption: string; price: string }> = {
  en: { tag: "2 colours · 200 copies", caption: "printed on a riso, pink + blue", price: "£4" },
  es: { tag: "2 colores · 200 copias", caption: "impreso en riso, rosa + azul", price: "£4" },
};
