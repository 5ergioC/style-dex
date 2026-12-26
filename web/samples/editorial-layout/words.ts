import type { TemplateWords, Words } from "../words";

/** A magazine profile, signed by the invented Marta Ilves, of a photographer who used to model. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "The quiet after the runway",
    heroLead: "She left modelling at twenty-four. Now she photographs the people who stayed.",
    primary: "Keep reading",
    secondary: "See the portraits",
    cardTitle: "I wanted to be on the other side of the lens.",
    cardBody: "Most of her subjects are former colleagues. Some still work; most have moved on to quieter jobs.",
    specimenHeading: "Georgia, roman and italic",
    specimenBody: "One family sets the whole issue.",
    label: "The next issue, by email",
    placeholder: "name@example.com",
    helper: "Four long reads, every season.",
  },
  es: {
    heroTitle: "El silencio después de la pasarela",
    heroLead: "Dejó de modelar a los veinticuatro. Ahora fotografía a quienes se quedaron.",
    primary: "Seguir leyendo",
    secondary: "Ver los retratos",
    cardTitle: "Quería estar del otro lado de la cámara.",
    cardBody: "Casi todos sus retratados son antiguos colegas. Algunos siguen trabajando; la mayoría pasó a oficios más tranquilos.",
    specimenHeading: "Georgia, redonda y cursiva",
    specimenBody: "Una sola familia compone todo el número.",
    label: "El próximo número, por correo",
    placeholder: "nombre@example.com",
    helper: "Cuatro lecturas largas en cada estación.",
  },
};

/** `em` is the word of heroTitle set in italics. */
export const page: Words<{ em: string; by: string; caption: string; opening: string }> = {
  en: {
    em: "after",
    by: "By Marta Ilves · 12 min read",
    caption: "Studio portrait",
    opening: "The studio is a converted print shop with one window and a radiator that knocks all afternoon. She shoots on film, slowly, and asks every sitter the same question before she lifts the camera.",
  },
  es: {
    em: "después",
    by: "Por Marta Ilves · 12 min de lectura",
    caption: "Retrato de estudio",
    opening: "El estudio es una antigua imprenta con una sola ventana y un radiador que golpea toda la tarde. Trabaja con película, despacio, y a cada persona le hace la misma pregunta antes de levantar la cámara.",
  },
};
