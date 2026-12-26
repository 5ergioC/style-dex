import type { TemplateWords, Words } from "../words";

/** A student spring show whose poster was made by a committee that could not agree on anything. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Ugly on purpose",
    heroLead: "Three of us made this page. Nobody would back down, so all three versions are still here.",
    primary: "click me i guess",
    secondary: "who are we",
    cardTitle: "Spring show",
    cardBody: "Twelve students who refused the brief. Opening Friday at 19:00, free beer while it lasts.",
    specimenHeading: "> layout.css not found",
    specimenBody: "> using defaults\n> kerning: no\n> grid: what grid\n> ok",
    label: "RSVP",
    placeholder: "you@wherever.example",
    helper: "We read the addresses out loud at the door.",
  },
  es: {
    heroTitle: "Feo a propósito",
    heroLead: "Esta página la hicimos entre tres. Nadie quiso ceder, así que aquí siguen las tres versiones.",
    primary: "dale clic, supongo",
    secondary: "quiénes somos",
    cardTitle: "Muestra de primavera",
    cardBody: "Doce estudiantes que ignoraron la consigna. Abre el viernes a las 19:00, con cerveza gratis hasta que se acabe.",
    specimenHeading: "> layout.css no existe",
    specimenBody: "> uso lo que haya\n> kerning: no\n> retícula: ¿cuál?\n> ok",
    label: "ANÓTATE",
    placeholder: "tu@dondesea.example",
    helper: "Leemos los correos en voz alta en la entrada.",
  },
};

export const page: Words<{ choice: string; sticker: string; marquee: string }> = {
  en: { choice: "(it's a choice)", sticker: "FREE!!", marquee: "SPRING SHOW" },
  es: { choice: "(es adrede)", sticker: "¡¡GRATIS!!", marquee: "MUESTRA DE PRIMAVERA" },
};
