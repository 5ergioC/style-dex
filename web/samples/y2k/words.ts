import type { TemplateWords, Words } from "../words";

/** ZAP Records and the album it put out on every format it could find. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "Future sound",
    heroLead: "The new album, out now on CD, minidisc and the internet.",
    primary: "Listen now",
    secondary: "Join the club",
    cardTitle: "The hidden track",
    cardBody: "Let the last song end and wait two minutes. There is a robot, a phone call and our drummer laughing. Don't tell the forum which second it starts.",
    specimenHeading: "Sleeve lettering",
    specimenBody: "Chrome in front, bubblegum behind.",
    label: "Get the screensaver",
    placeholder: "you@zaprecords.example",
    helper: "1.2 MB. About four minutes on a good line.",
  },
  es: {
    heroTitle: "Future sound",
    heroLead: "El álbum nuevo, ya disponible en CD, minidisc e internet.",
    primary: "Escuchar",
    secondary: "Unirme al club",
    cardTitle: "La pista escondida",
    cardBody: "Deja que termine la última canción y espera dos minutos. Hay un robot, una llamada y la risa de nuestro baterista. No cuentes en el foro en qué segundo empieza.",
    specimenHeading: "Letras de la carátula",
    specimenBody: "Cromo adelante, chicle atrás.",
    label: "Pide el protector de pantalla",
    placeholder: "tu@zaprecords.example",
    helper: "1,2 MB. Unos cuatro minutos con buena línea.",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ nav: string; track: string; next: string }> = {
  en: { nav: "releases · tour · club", track: "Track", next: "Next track" },
  es: { nav: "discos · gira · club", track: "Pista", next: "Pista siguiente" },
};
