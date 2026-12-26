import type { TemplateWords, Words } from "../words";

/** A home computer in 2001, online at 4 am, with an angel somewhere on the network. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "Cyber",
    heroLead: "> dialing 2001.net ...\n> handshake OK\n> uploading dreams 87%\n> signal: angel_04 found\n> ",
    primary: "Answer her",
    secondary: "Hang up",
    cardTitle: "guestbook.txt",
    cardBody: "angel_04 was here at 04:20. She left one song, a lamp switched on and a map of the sky over your modem. Write something back before the line drops.",
    specimenHeading: "Chrome letters, 98 points",
    specimenBody: "Everything you have to read stays plain.",
    label: "Where can the signal find you?",
    placeholder: "you@dreams.example",
    helper: "No newsletter. Only the signal, when there is one.",
  },
  es: {
    heroTitle: "Cyber",
    heroLead: "> llamando a 2001.net ...\n> conexión OK\n> subiendo sueños 87%\n> señal: angel_04 encontrada\n> ",
    primary: "Responderle",
    secondary: "Colgar",
    cardTitle: "visitas.txt",
    cardBody: "angel_04 pasó por aquí a las 04:20. Dejó una canción, una lámpara encendida y un mapa del cielo sobre tu módem. Escríbele algo antes de que se corte la línea.",
    specimenHeading: "Letras cromadas, 98 puntos",
    specimenBody: "Todo lo que hay que leer va sin adornos.",
    label: "¿Dónde te encuentra la señal?",
    placeholder: "tu@suenos.example",
    helper: "Sin boletines. Solo la señal, cuando la haya.",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ start: string; badge: string }> = {
  en: { start: "Start", badge: "love.exe running" },
  es: { start: "Inicio", badge: "love.exe en marcha" },
};
