import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Cloud forest",
    heroLead: "Fourteen kilometres under the cloud line, from the lower hut to the pass.",
    primary: "See the route",
    secondary: "Book a bunk",
    cardTitle: "The lower hut",
    cardBody: "Twelve bunks, one stove, and a cook who will not tell you what is in the soup. Bring dry socks for the evening.",
    specimenHeading: "1,240 m to 2,015 m",
    specimenBody: "Most of the climb comes before lunch.",
    label: "Trail conditions",
    placeholder: "name@example.com",
    helper: "We write when the bridge floods or the path opens.",
  },
  es: {
    heroTitle: "Bosque de niebla",
    heroLead: "Catorce kilómetros por debajo de las nubes, desde el refugio de abajo hasta el paso.",
    primary: "Ver la ruta",
    secondary: "Reservar litera",
    cardTitle: "El refugio de abajo",
    cardBody: "Doce literas, una estufa y una cocinera que no cuenta qué lleva la sopa. Trae medias secas para la noche.",
    specimenHeading: "De 1.240 m a 2.015 m",
    specimenBody: "Casi toda la subida es antes de almorzar.",
    label: "Estado del sendero",
    placeholder: "nombre@example.com",
    helper: "Escribimos cuando el río tapa el puente o se abre el camino.",
  },
};

/** Words of the trail guide around the template (Decor.tsx). */
export const guide = {
  en: { nav: ["Trails", "Huts", "Journal"], day: "Day one: into the valley" },
  es: { nav: ["Rutas", "Refugios", "Diario"], day: "Día uno: hacia el valle" },
};
