import type { TemplateWords, Words } from "../words";

/**
 * Replaces the shared template texts on this style's own page. The compare page keeps the shared ones.
 * No curly quotes: Japanese bitmap faces set them as wide as a kanji.
 */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "They scrapped the last boat in March. So who is calling me on channel 16?",
    heroLead:
      "Ritsu does not let go of the receiver. Out past the light a ferry is turning toward the pier, every window lit, right on its old timetable.",
    primary: "Answer the call",
    secondary: "Keep listening",
    cardTitle: "Tide log, page 41",
    cardBody:
      "02:10, high water, wind from the south. The entry for tonight is already filled in. The ink is dry, and Ritsu knows the handwriting: it is her own.",
    specimenHeading: "Radio room, night shift",
    specimenBody: "How the terminal prints a voice.",
    label: "E-mail for the user card",
    placeholder: "name@example.com",
    helper: "Send it in and we post you the hint booklet for disk 2.",
  },
  es: {
    heroTitle: "En marzo desguazaron el último barco. Entonces, ¿quién me llama por el canal 16?",
    heroLead:
      "Ritsu no suelta el auricular. Más allá del faro, un ferri vira hacia el muelle con todas las ventanas encendidas, puntual según su viejo horario.",
    primary: "Contestar",
    secondary: "Seguir escuchando",
    cardTitle: "Registro de mareas, página 41",
    cardBody:
      "02:10, pleamar, viento del sur. La anotación de esta noche ya está escrita. La tinta está seca y Ritsu reconoce la letra: es la suya.",
    specimenHeading: "Sala de radio, turno de noche",
    specimenBody: "Así imprime una voz la terminal.",
    label: "Correo para la tarjeta de usuario",
    placeholder: "nombre@ejemplo.com",
    helper: "Envíala y te mandamos el folleto de pistas del disco 2.",
  },
};

export type GameWords = {
  place: string;
  date: string;
  scene: string;
  disk: string;
  /** Japanese label and its meaning, in menu order. */
  commands: [string, string][];
  chart: string;
  role: string;
  channel: string;
  /** Caption of the signal trace: how long the call has been ringing. */
  ringing: string;
  items: string;
  /** Function keys f1 to f10. */
  keys: string[];
};

/** Texts of the game's interface. All of it is decoration around the template's parts. */
export const game: Words<GameWords> = {
  en: {
    place: "Kamome Pier, signal station 3F",
    date: "Sat 6 Nov 1993  2:17 AM",
    scene: "Scene 04",
    disk: "Disk",
    commands: [
      ["見る", "Look"],
      ["話す", "Talk"],
      ["聞く", "Listen"],
      ["移動", "Move"],
      ["持ち物", "Items"],
      ["記録", "Save"],
    ],
    chart: "Harbor chart",
    role: "Signal officer",
    channel: "CH 16  156.800 MHz",
    ringing: "Incoming  00:41",
    items: "Items 8/12",
    keys: ["Help", "Memo", "Log", "Chart", "Items", "Auto", "Skip", "Sound", "Save", "Load"],
  },
  es: {
    place: "Señales, muelle Kamome, 3F",
    date: "Sáb 6 nov 1993  2:17",
    scene: "Escena 04",
    disk: "Disco",
    commands: [
      ["見る", "Mirar"],
      ["話す", "Hablar"],
      ["聞く", "Escuchar"],
      ["移動", "Ir a"],
      ["持ち物", "Objetos"],
      ["記録", "Guardar"],
    ],
    chart: "Carta del puerto",
    role: "Oficial de señales",
    channel: "CANAL 16  156.800 MHz",
    ringing: "Llamada  00:41",
    items: "Objetos 8/12",
    keys: ["Ayuda", "Notas", "Diario", "Carta", "Objetos", "Auto", "Saltar", "Sonido", "Guardar", "Cargar"],
  },
};
