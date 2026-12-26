import type { TemplateWords, Words } from "../words";

/** The first evening with a new PC: the Welcome Center of the photo, over its green valley. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Get started with your PC",
    heroLead: "Connect to the internet, add your photos and personalise the colours of your windows.",
    primary: "Connect",
    secondary: "Learn more",
    cardTitle: "Weather, today",
    cardBody: "19 degrees in the valley and a light wind from the west. Good evening for bubbles.",
    specimenHeading: "Segoe UI, a friendly face",
    specimenBody: "Made to be read on a bright screen.",
    label: "Your first e-mail address",
    placeholder: "name@example.com",
    helper: "You can add the rest of the family later.",
  },
  es: {
    heroTitle: "Primeros pasos con tu PC",
    heroLead: "Conéctate a internet, agrega tus fotos y ponle tu color a las ventanas.",
    primary: "Conectar",
    secondary: "Saber más",
    cardTitle: "El clima de hoy",
    cardBody: "19 grados en el valle y viento suave del oeste. Buena tarde para hacer burbujas.",
    specimenHeading: "Segoe UI, una letra amable",
    specimenBody: "Hecha para leerse en una pantalla con mucha luz.",
    label: "Tu primera dirección de correo",
    placeholder: "nombre@ejemplo.com",
    helper: "Después puedes agregar al resto de la familia.",
  },
};

export const center: Words<{ window: string; tint: string; tints: string[] }> = {
  en: { window: "Welcome Center", tint: "Colour of the windows", tints: ["Sky", "Lagoon", "Leaf", "Dusk"] },
  es: { window: "Centro de bienvenida", tint: "Color de las ventanas", tints: ["Cielo", "Laguna", "Hoja", "Atardecer"] },
};
