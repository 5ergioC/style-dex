import type { TemplateWords, Words } from "../words";

/** Signal Loss, one guitarist and a broken transmitter, have a record out. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "No\nsignal",
    heroLead: "Nine songs recorded off a broken television transmitter. We asked them to fix it. They said this was fixed.",
    primary: "Listen",
    secondary: "Tour dates",
    cardTitle: "Track 4 skips",
    cardBody: "It is not your copy. The mast lost power for three seconds and Ida kept playing. We left the hole in, because the next note is better after it.",
    specimenHeading: "Side A, 21 min 07 s",
    specimenBody: "Side B is mostly weather.",
    label: "Tell me when it is on air",
    placeholder: "you@channel0.example",
    helper: "One message on Friday. If it arrives in pieces, that is us.",
  },
  es: {
    heroTitle: "Sin\nseñal",
    heroLead: "Nueve canciones grabadas de un transmisor de televisión dañado. Les pedimos que lo arreglaran. Dijeron que ya estaba arreglado.",
    primary: "Escuchar",
    secondary: "Fechas de la gira",
    cardTitle: "El tema 4 salta",
    cardBody: "No es tu copia. La antena se quedó sin luz tres segundos e Ida siguió tocando. Dejamos el hueco, porque la nota que viene suena mejor después.",
    specimenHeading: "Lado A, 21 min 07 s",
    specimenBody: "El lado B es casi todo clima.",
    label: "Avísenme cuando salga al aire",
    placeholder: "tu@canal0.example",
    helper: "Un mensaje el viernes. Si llega en pedazos, somos nosotros.",
  },
};

export const page: Words<{ tour: string; record: string; date: string }> = {
  en: { tour: "TOUR 2026", record: "New album", date: "Out Friday" },
  es: { tour: "GIRA 2026", record: "Disco nuevo", date: "Sale el viernes" },
};
