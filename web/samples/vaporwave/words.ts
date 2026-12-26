import type { TemplateWords, Words } from "../words";

/** Mall 95, a shopping plaza that only opens after closing time. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "ＡＥＳＴＨＥＴＩＣ",
    heroLead: "Welcome to the plaza. The fountain is closed for the night.",
    primary: "OK",
    secondary: "Cancel",
    cardTitle: "Lost and found",
    cardBody: "One umbrella, one marble hand and a cassette with nothing on it but the sound of the escalator. Collect them at the desk beside the palm that isn't real.",
    specimenHeading: "Sign lettering, level 2",
    specimenBody: "Open late. Open always. Closed.",
    label: "Join the plaza club",
    placeholder: "guest@mall95.example",
    helper: "Members get free parking and a reason to stay.",
  },
  es: {
    heroTitle: "ＡＥＳＴＨＥＴＩＣ",
    heroLead: "Te damos la bienvenida a la plaza. La fuente está cerrada por esta noche.",
    primary: "Aceptar",
    secondary: "Cancelar",
    cardTitle: "Objetos perdidos",
    cardBody: "Un paraguas, una mano de mármol y un casete que solo tiene grabado el ruido de la escalera eléctrica. Se recogen en el mostrador, al lado de la palmera falsa.",
    specimenHeading: "Letreros del nivel 2",
    specimenBody: "Abierto hasta tarde. Abierto siempre. Cerrado.",
    label: "Únete al club de la plaza",
    placeholder: "visita@mall95.example",
    helper: "Con la membresía el parqueo es gratis y hay un motivo para quedarse.",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ start: string }> = {
  en: { start: "Start" },
  es: { start: "Inicio" },
};
