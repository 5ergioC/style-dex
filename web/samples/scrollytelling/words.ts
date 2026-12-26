import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Water level, by year",
    heroLead: "Illustrative series: one reservoir, measured every April",
    primary: "Read part two",
    secondary: "Get the numbers",
    cardTitle: "The bell came back first",
    cardBody: "Divers had left it in the tower in case the lake ever dropped. In year eight a farmer walked in and rang it.",
    specimenHeading: "41 metres, then 11",
    specimenBody: "The dam was built for 43.",
    label: "Tell me when part two is out",
    placeholder: "name@example.com",
    helper: "One letter, in autumn, when the measuring is done.",
  },
  es: {
    heroTitle: "Nivel del agua, por año",
    heroLead: "Serie ilustrativa: un embalse, medido cada abril",
    primary: "Leer la segunda parte",
    secondary: "Ver los datos",
    cardTitle: "Primero volvió la campana",
    cardBody: "Los buzos la habían dejado en la torre por si algún día bajaba el lago. En el año ocho entró un campesino y la hizo sonar.",
    specimenHeading: "41 metros, después 11",
    specimenBody: "La presa se hizo para 43.",
    label: "Avísame cuando salga la segunda parte",
    placeholder: "nombre@example.com",
    helper: "Una sola carta, en otoño, cuando terminen de medir.",
  },
};

type StoryWords = {
  title: string;
  kind: string;
  /** Text steps; a part between asterisks is the one the chart marks. */
  steps: string[];
  decade: string;
  church: string;
  year: string;
};

export const story: Words<StoryWords> = {
  en: {
    title: "The Long Drought",
    kind: "An illustrated story",
    steps: [
      "In the first years the reservoir refilled every spring.",
      "Then came *the dry decade*: four winters in a row with almost no snow on the ridge.",
      "By the end, *the old village church* stood clear of the water again.",
    ],
    decade: "the dry decade",
    church: "church door",
    year: "Y",
  },
  es: {
    title: "La larga sequía",
    kind: "Una historia ilustrada",
    steps: [
      "Los primeros años, el embalse se llenaba de nuevo cada primavera.",
      "Después llegó *la década seca*: cuatro inviernos seguidos casi sin nieve en la sierra.",
      "Al final, *la vieja iglesia del pueblo* volvió a asomar sobre el agua.",
    ],
    decade: "la década seca",
    church: "puerta de la iglesia",
    year: "A",
  },
};
