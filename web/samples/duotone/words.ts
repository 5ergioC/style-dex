import type { TemplateWords, Words } from "../words";

/** Sonar Nights, a run of concerts in an old circus theatre. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Nova\nlive",
    heroLead: "21 March\nTeatro Circo, doors at 20:00",
    primary: "Get tickets",
    secondary: "Hear a song",
    cardTitle: "One voice, one light",
    cardBody: "Nova sings from the middle of the ring, where the horses used to go round. No screens and no smoke. If you sit in row three you will hear her breathe in.",
    specimenHeading: "Two inks, 300 posters",
    specimenBody: "Navy first, pink when it is dry.",
    label: "Tell me about the next one",
    placeholder: "you@row3.example",
    helper: "One e-mail a month, always before the tickets go.",
  },
  es: {
    heroTitle: "Nova\nlive",
    heroLead: "21 de marzo\nTeatro Circo, puertas a las 20:00",
    primary: "Comprar",
    secondary: "Oír una canción",
    cardTitle: "Una voz, una luz",
    cardBody: "Nova canta desde el centro de la pista, donde antes daban vueltas los caballos. Sin pantallas y sin humo. Desde la tercera fila se la oye tomar aire.",
    specimenHeading: "Dos tintas, 300 afiches",
    specimenBody: "Primero el azul; el rosa, cuando seque.",
    label: "Avísenme del próximo",
    placeholder: "tu@fila3.example",
    helper: "Un correo al mes, siempre antes de que se acaben las entradas.",
  },
};

export const page: Words<{ nav: string[]; inks: string; pairs: string[] }> = {
  en: { nav: ["Line-up", "Venue", "Tickets"], inks: "Inks", pairs: ["Navy and pink", "Purple and yellow"] },
  es: { nav: ["Artistas", "Lugar", "Entradas"], inks: "Tintas", pairs: ["Azul y rosa", "Morado y amarillo"] },
};
