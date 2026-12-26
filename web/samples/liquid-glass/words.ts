import type { TemplateWords, Words } from "../words";

/** The Saturday flower market of the photo. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Spring Market",
    heroLead: "Flowers from 14 growers, Saturday mornings",
    primary: "Plan a visit",
    secondary: "What's in bloom",
    cardTitle: "Peony tulips, stall 6",
    cardBody: "Cut on Friday night, still closed. Put them in cold water and they open by Sunday lunch.",
    specimenHeading: "Chalk board, stall 9",
    specimenBody: "Yellow ones go first. Come before ten.",
    label: "Tell me when the peonies arrive",
    placeholder: "name@example.com",
    helper: "One message, usually the second week of May.",
  },
  es: {
    heroTitle: "Mercado de primavera",
    heroLead: "Flores de 14 cultivadores, los sábados en la mañana",
    primary: "Planear la visita",
    secondary: "Qué hay en flor",
    cardTitle: "Tulipanes dobles, puesto 6",
    cardBody: "Cortados el viernes en la noche, todavía cerrados. Ponlos en agua fría y abren para el almuerzo del domingo.",
    specimenHeading: "Pizarra del puesto 9",
    specimenBody: "Los amarillos se van primero. Ven antes de las diez.",
    label: "Avísame cuando lleguen las peonías",
    placeholder: "nombre@ejemplo.com",
    helper: "Un solo mensaje, casi siempre a mediados de mayo.",
  },
};

export const market: Words<{ menu: string; tabs: string; places: string[] }> = {
  en: { menu: "Library · For You · Search", tabs: "Market", places: ["Home", "Stalls", "Map", "Saved"] },
  es: { menu: "Archivo · Para ti · Buscar", tabs: "Mercado", places: ["Inicio", "Puestos", "Mapa", "Guardado"] },
};
