import type { TemplateWords, Words } from "../words";

/** Dana's homepage, April 1999. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "~*~ Welcome 2 My Homepage ~*~",
    heroLead: "Hi!! My name is Dana and this is my page about my 3 cats, my fav bands and other kewl stuff.",
    primary: "Enter",
    secondary: "pics of Whiskers",
    cardTitle: "~ GUESTBOOK ~",
    cardBody: "\"luv ur page!!\" - kat\n\"the cat pics r so cute\" - mike99\n\"which band is the song from??\" - lu",
    specimenHeading: "My fav fonts",
    specimenBody: "If they look weird u need Comic Sans!!",
    label: "Sign my guestbook!!",
    placeholder: "you@yourhouse.example",
    helper: "I read ALL of them (after homework).",
  },
  es: {
    heroTitle: "~*~ Bienvenidos a mi página ~*~",
    heroLead: "¡¡Hola!! Me llamo Dana y esta es mi página sobre mis 3 gatos, mis bandas favoritas y otras cosas geniales.",
    primary: "Entrar",
    secondary: "fotos de Whiskers",
    cardTitle: "~ LIBRO DE VISITAS ~",
    cardBody: "\"me encanta tu página!!\" - kat\n\"qué lindos los gatos\" - mike99\n\"de qué banda es la canción??\" - lu",
    specimenHeading: "Mis letras favoritas",
    specimenBody: "¡¡Si se ven raras te falta Comic Sans!!",
    label: "¡¡Firma mi libro de visitas!!",
    placeholder: "tu@tucasa.example",
    helper: "Los leo TODOS (después de la tarea).",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ marquee: string; construction: string; links: string; list: string[]; webring: string; fresh: string; news: string; visitor: string; badges: string[] }> = {
  en: {
    marquee: "★ ★ ★ thanx 4 visiting!! sign my guestbook!! ★ ★ ★",
    construction: "Under construction",
    links: "~ LINKS ~",
    list: ["My Cats", "Cool MIDI files", "X-Files fan page"],
    webring: "Webring << prev | next >>",
    fresh: "NEW!!",
    news: "pics of Whiskers added 4/12/99",
    visitor: "You are visitor number",
    badges: ["BEST VIEWED 800x600", "GUESTBOOK", "MADE W/ NOTEPAD"],
  },
  es: {
    marquee: "★ ★ ★ ¡¡gracias x visitarme!! ¡¡firma mi libro!! ★ ★ ★",
    construction: "En construcción",
    links: "~ ENLACES ~",
    list: ["Mis gatos", "MIDIs geniales", "Página fan de X-Files"],
    webring: "Webring << ant. | sig. >>",
    fresh: "¡¡NUEVO!!",
    news: "fotos de Whiskers, 12/4/99",
    visitor: "Eres la visita número",
    badges: ["SE VE MEJOR EN 800x600", "LIBRO DE VISITAS", "HECHO CON NOTEPAD"],
  },
};
