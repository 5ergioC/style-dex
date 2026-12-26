import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Off the grid",
    heroLead: "Interiors, objects and the people who live with them, photographed where they are actually used.",
    primary: "Read the issue",
    secondary: "Order in print",
    cardTitle: "A library with a door in it",
    cardBody: "They took out one shelf to pass the coffee through, and now the neighbours use it to say good morning.",
    specimenHeading: "Set too big on purpose",
    specimenBody: "The captions make up for it.",
    label: "Tell us about your room",
    placeholder: "name@example.com",
    helper: "Two lines are enough. We bring the camera.",
  },
  es: {
    heroTitle: "Fuera de la grilla",
    heroLead: "Interiores, objetos y la gente que vive con ellos, fotografiados donde de verdad se usan.",
    primary: "Leer el número",
    secondary: "Pedir en papel",
    cardTitle: "Una biblioteca con ventanilla",
    cardBody: "Quitaron una repisa para pasarse el café y ahora los vecinos la usan para dar los buenos días.",
    specimenHeading: "Demasiado grande, a propósito",
    specimenBody: "Los pies de foto lo compensan.",
    label: "Cuéntanos de tu cuarto",
    placeholder: "nombre@example.com",
    helper: "Con dos líneas basta. La cámara la ponemos nosotros.",
  },
};

/** Words of the magazine around the template (Decor.tsx). */
export const magazine = {
  en: { nav: "Projects · Studio · Contact" },
  es: { nav: "Proyectos · Estudio · Contacto" },
};
