import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "How the tide turns twice a day",
    heroLead: "The sea climbs the harbour wall at noon and again after midnight, pulled by a moon most of us never look at.",
    primary: "Keep reading",
    secondary: "Today's tide table",
    cardTitle: "The harbour master's notebook",
    cardBody: "Forty years of high water in pencil, two lines a day. Only one entry is missing, and nobody will say why.",
    specimenHeading: "High water, 12:14",
    specimenBody: "4.6 metres on the north wall.",
    label: "The Tide Report by email",
    placeholder: "name@example.com",
    helper: "It leaves on Fridays, at high tide.",
  },
  es: {
    heroTitle: "Cómo cambia la marea dos veces al día",
    heroLead: "El mar trepa por el muro del puerto al mediodía y otra vez pasada la medianoche, atraído por una luna que casi nadie mira.",
    primary: "Seguir leyendo",
    secondary: "Mareas de hoy",
    cardTitle: "El cuaderno del capitán de puerto",
    cardBody: "Cuarenta años de pleamares a lápiz, dos líneas por día. Falta una sola anotación y nadie quiere decir por qué.",
    specimenHeading: "Pleamar, 12:14",
    specimenBody: "4,6 metros en el muro norte.",
    label: "El Diario de Mareas por correo",
    placeholder: "nombre@example.com",
    helper: "Sale los viernes, con la marea alta.",
  },
};

/** Words of the article around the template (Decor.tsx). */
export const article = {
  en: {
    paper: "The Tide Report",
    time: "6 min read",
    caption: "Spring tide on the north coast.",
    quote: "Every tide table is a forecast written by the moon.",
    steps: ["Moon", "Pull", "Shore", "Charts"],
  },
  es: {
    paper: "El Diario de Mareas",
    time: "6 min de lectura",
    caption: "Marea viva en la costa norte.",
    quote: "Toda tabla de mareas es un pronóstico escrito por la luna.",
    steps: ["Luna", "Atracción", "Costa", "Tablas"],
  },
};
