import type { TemplateWords, Words } from "../words";

/** Ticktock, a small app that plans the week of a café: the page of the photo, with the shifts now movable. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Shifts and rotas without the spreadsheet",
    heroLead: "Plan the week for your café in ten minutes.",
    primary: "Try it free",
    secondary: "See a sample week",
    cardTitle: "Drag to schedule",
    cardBody: "Move a shift and everyone is told. Nobody has to photograph the sheet on the fridge.",
    specimenHeading: "Swap requests",
    specimenBody: "Staff trade shifts, you approve.",
    label: "Hours report",
    placeholder: "you@yourcafe.example",
    helper: "Ready for payroll on Friday. Tell us where to send it.",
  },
  es: {
    heroTitle: "Turnos y horarios sin la hoja de cálculo",
    heroLead: "Planea la semana de tu café en diez minutos.",
    primary: "Probar gratis",
    secondary: "Ver una semana",
    cardTitle: "Arrastra y listo",
    cardBody: "Mueve un turno y todos se enteran. Ya nadie le toma fotos a la hoja de la nevera.",
    specimenHeading: "Cambios de turno",
    specimenBody: "El equipo los negocia, tú los apruebas.",
    label: "Reporte de horas",
    placeholder: "tu@tucafe.example",
    helper: "Listo para la nómina del viernes. Dinos a dónde lo mandamos.",
  },
};

export const page: Words<{ menu: string[]; shifts: string[]; hint: string; told: string; move: string }> = {
  en: {
    menu: ["Features", "Pricing", "Sign in"],
    shifts: ["Mon, Ana", "Tue, Leo", "Wed, Sam", "Thu, Iris"],
    hint: "Tap a shift to move it down.",
    told: "moved. Everyone has been told.",
    move: "Move down:",
  },
  es: {
    menu: ["Funciones", "Precios", "Entrar"],
    shifts: ["Lun, Ana", "Mar, Leo", "Mié, Sam", "Jue, Iris"],
    hint: "Toca un turno para bajarlo.",
    told: "cambió. Ya les avisamos a todos.",
    move: "Bajar:",
  },
};
