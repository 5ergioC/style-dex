import type { TemplateWords, Words } from "../words";

/** Replaces the shared template texts on this style's own page. The compare page keeps the shared ones. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Ten hours in the acid bath",
    heroLead: "Vitriol is a night of slow, corrosive techno in a former etching works. Two rooms, two sound systems, no pictures past the cloakroom.",
    primary: "Get tickets",
    secondary: "Find the door",
    cardTitle: "Set times",
    cardBody: "Bath is the cellar, where the tanks were. Press is upstairs and slower. Nobody plays for less than an hour.",
    specimenHeading: "Vitriol Display, third state",
    specimenBody: "Seven letters, drawn for one word and cast in metal. Everything you need to read is set in a plain grotesque.",
    label: "The mailing list",
    placeholder: "you@example.com",
    helper: "One letter a month, on the Thursday before. Leave whenever you like.",
  },
  es: {
    heroTitle: "Diez horas en el baño de ácido",
    heroLead: "Vitriol es una noche de techno lento y corrosivo en un antiguo taller de grabado. Dos salas, dos equipos de sonido y ninguna foto después del guardarropa.",
    primary: "Comprar entradas",
    secondary: "Cómo llegar",
    cardTitle: "Horarios",
    cardBody: "Baño es el sótano, donde estaban las cubetas. Prensa está arriba y va más despacio. Nadie toca menos de una hora.",
    specimenHeading: "Vitriol Display, tercer estado",
    specimenBody: "Siete letras dibujadas para una sola palabra y fundidas en metal. Todo lo que hay que leer va en una grotesca sencilla.",
    label: "Lista de correo",
    placeholder: "tu@ejemplo.com",
    helper: "Una carta al mes, el jueves anterior. Te das de baja cuando quieras.",
  },
};

type Tier = { name: string; note: string; price: string; gone?: boolean };

type PosterWords = {
  strip: string[];
  weekday: string;
  until: string;
  address: string[];
  bath: string;
  press: string;
  live: string;
  close: string;
  ticket: string;
  admit: string;
  tiers: Tier[];
  release: string;
  releaseNote: string;
  drawing: string;
  fine: string[];
  edgeLeft: string;
  edgeRight: string;
};

export const poster: Words<PosterWords> = {
  en: {
    strip: ["Night fourteen", "Saturday 13 February, 23:00 to 09:00", "Halde Works, Kiln Quay 9", "18 and over"],
    weekday: "Saturday",
    until: "23:00 until Sunday, 09:00",
    address: ["Halde Works, Kiln Quay 9", "Tram 4 to Slagbridge, then follow the pipe"],
    bath: "Bath",
    press: "Press",
    live: "live",
    close: "to close",
    ticket: "Ticket",
    admit: "Admits one, until 03:00",
    tiers: [
      { name: "First state", note: "sold out", price: "12", gone: true },
      { name: "Second state", note: "38 left", price: "16" },
      { name: "Final state", note: "at the door", price: "20" },
    ],
    release: "VTR—014, Three Bites",
    releaseNote: "Six tracks from the residents, on disc. 300 copies, sold at the cloakroom.",
    drawing: "Radii in thousandths of cap height",
    fine: [
      "Lockers take a coin and give it back.",
      "Earplugs are free at both bars.",
      "The floor of Bath is wet. Wear soles.",
      "Someone in a green vest is always there to help.",
    ],
    edgeLeft: "Vitriol, night fourteen. Etched, not printed",
    edgeRight: "Bite, rinse, repeat until the plate is clean",
  },
  es: {
    strip: ["Noche catorce", "Sábado 13 de febrero, 23:00 a 09:00", "Halde Works, Kiln Quay 9", "Mayores de 18"],
    weekday: "Sábado",
    until: "23:00 hasta el domingo, 09:00",
    address: ["Halde Works, Kiln Quay 9", "Tranvía 4 hasta Slagbridge y luego sigue la tubería"],
    bath: "Baño",
    press: "Prensa",
    live: "vivo",
    close: "hasta el cierre",
    ticket: "Entrada",
    admit: "Una persona, hasta las 03:00",
    tiers: [
      { name: "Primer estado", note: "agotado", price: "12", gone: true },
      { name: "Segundo estado", note: "quedan 38", price: "16" },
      { name: "Estado final", note: "en la puerta", price: "20" },
    ],
    release: "VTR—014, Three Bites",
    releaseNote: "Seis temas de los residentes, en disco. 300 copias, a la venta en el guardarropa.",
    drawing: "Radios en milésimas de la altura de mayúscula",
    fine: [
      "Los casilleros piden una moneda y la devuelven.",
      "Los tapones para los oídos son gratis en las dos barras.",
      "El piso de Baño está mojado. Trae buena suela.",
      "Siempre hay alguien con chaleco verde para ayudarte.",
    ],
    edgeLeft: "Vitriol, noche catorce. Grabado, no impreso",
    edgeRight: "Morder, enjuagar y repetir hasta que la plancha quede limpia",
  },
};
