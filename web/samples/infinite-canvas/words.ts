import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Spring campaign board",
    heroLead: "Warmer light on the landing page?",
    primary: "Share",
    secondary: "Present",
    cardTitle: "Friday review",
    cardBody: "Ana picks the hero image, Leo brings the second palette. Anything still on a yellow note by noon moves to summer.",
    specimenHeading: "Headline, 48",
    specimenBody: "Body 16, and nothing smaller on the site.",
    label: "Invite someone to the board",
    placeholder: "name@example.com",
    helper: "They can move things. So can you: drag a photo.",
  },
  es: {
    heroTitle: "Campaña de primavera",
    heroLead: "¿Luz más cálida en la página de inicio?",
    primary: "Compartir",
    secondary: "Presentar",
    cardTitle: "Revisión del viernes",
    cardBody: "Ana elige la imagen principal y Leo trae la segunda paleta. Lo que siga en una nota amarilla al mediodía pasa a verano.",
    specimenHeading: "Titular, 48",
    specimenBody: "Texto a 16, y nada más pequeño en el sitio.",
    label: "Invita a alguien al tablero",
    placeholder: "nombre@example.com",
    helper: "Podrá mover cosas. Tú también: arrastra una foto.",
  },
};

type BoardWords = {
  dunes: string;
  palette: string;
  hero: string;
  due: string;
  empty: string;
  note: string;
  shape: string;
  tools: { select: string; hand: string; rect: string; ellipse: string; note: string; pen: string };
};

/** The board's own objects and tools (Decor.tsx). */
export const board: Words<BoardWords> = {
  en: {
    dunes: "Moodboard / dunes",
    palette: "Palette ref",
    hero: "Hero image",
    due: "v2 due Friday",
    empty: "Use the dunes for the empty state",
    note: "One more idea",
    shape: "Shape",
    tools: { select: "Select and move", hand: "Pan the board", rect: "Add a rectangle", ellipse: "Add a circle", note: "Add a note", pen: "Draw" },
  },
  es: {
    dunes: "Moodboard / dunas",
    palette: "Paleta de ref.",
    hero: "Imagen principal",
    due: "v2 para el viernes",
    empty: "Usar las dunas en el estado vacío",
    note: "Otra idea más",
    shape: "Forma",
    tools: { select: "Seleccionar y mover", hand: "Mover el tablero", rect: "Agregar un rectángulo", ellipse: "Agregar un círculo", note: "Agregar una nota", pen: "Dibujar" },
  },
};
