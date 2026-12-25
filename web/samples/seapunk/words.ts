import type { TemplateWords, Words } from "../words";

/** The blog of Marlo, night lifeguard at a town pool 611 km inland, who has never seen the sea. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "#No sea no problem",
    heroLead:
      "I'm Marlo, night lifeguard at a town pool 611 km from the nearest coast. I have never seen the sea. After closing we switch off the big lights, put the speaker in a bucket and dance in lane 4.",
    primary: "Play side A",
    secondary: "Ask me a fish",
    cardTitle: "Lane 4, Tuesdays after closing",
    cardBody:
      "Bring a towel and something that glows. Shoes stay at the door, the door stays shut, the pump room is the dance floor. No diving off the amp. If my boss asks, this is aqua aerobics.",
    specimenHeading: "The letters from our NO RUNNING sign",
    specimenBody: "Only the italics may run.",
    label: "Get vol. 4 by email",
    placeholder: "you@dryland.example",
    helper: "One message per tide. We have no tide, so about two a year.",
  },
  es: {
    heroTitle: "#Sin mar y sin drama",
    heroLead:
      "Soy Marlo, salvavidas nocturno de una piscina municipal a 611 km de la costa más cercana. Nunca he visto el mar. Después del cierre apagamos las luces grandes, metemos el parlante en un balde y bailamos en el carril 4.",
    primary: "Poner el lado A",
    secondary: "Pregúntame un pez",
    cardTitle: "Carril 4, los martes después del cierre",
    cardBody:
      "Trae una toalla y algo que brille. Los zapatos se quedan en la puerta, la puerta se queda cerrada y la pista es el cuarto de bombas. Nada de clavados desde el amplificador. Si pregunta mi jefa, son aeróbicos acuáticos.",
    specimenHeading: "Las letras del cartel de NO CORRER",
    specimenBody: "Aquí solo corre la cursiva.",
    label: "Recibe el vol. 4 por correo",
    placeholder: "tu@tierrafirme.example",
    helper: "Un mensaje por marea. Aquí no hay marea, así que serán dos al año.",
  },
};

/** Posts carry one of these; the tag list in the sidebar shows one and sinks the rest. */
export type Tag = "dolphins" | "shells" | "mixtape" | "lane4";

type Post = { text: string; from: string; notes: string };

type Page = {
  blog: string;
  bio: string;
  tagsHeading: string;
  all: string;
  tags: { id: Tag; name: string; count: number }[];
  stats: { name: string; value: string }[];
  friendsHeading: string;
  sea: Post;
  spin: Post;
  plate: Post;
  lanes: Post;
  tape: { title: string; by: string; side: string; tracks: { name: string; who: string; time: string }[]; total: string; from: string; notes: string };
  ask: { who: string; question: string; replies: { who: string; text: string }[]; from: string; notes: string };
};

export const page: Words<Page> = {
  en: {
    blog: "landlocked",
    bio: "deep end only. sea level: theoretical.",
    tagsHeading: "Dive by tag",
    all: "everything",
    tags: [
      { id: "dolphins", name: "dolphins", count: 47 },
      { id: "shells", name: "shells", count: 31 },
      { id: "mixtape", name: "mixtape", count: 3 },
      { id: "lane4", name: "lane4", count: 88 },
    ],
    stats: [
      { name: "km to the sea", value: "611" },
      { name: "dolphins seen", value: "0" },
      { name: "dolphins rendered", value: "47" },
      { name: "water today", value: "27.5 °C" },
    ],
    friendsHeading: "Also wet",
    sea: { text: "the sea, the way I picture it. nine hours on my cousin's computer. is the ladder in the right place?", from: "made by me", notes: "1,204 notes" },
    spin: { text: "he goes round. that's the post", from: "made by me", notes: "2,611 notes" },
    plate: { text: "photocopied at the town library. they know me there", from: "Haeckel, 1904", notes: "590 notes" },
    lanes: { text: "6:55. lane 4 is the one looking at you", from: "from the high chair", notes: "88 notes" },
    tape: {
      title: "Landlocked vol. 3",
      by: "mixed by DJ Shallow End in the pump room",
      side: "side A",
      tracks: [
        { name: "Locker 88", who: "Chlorine Angel", time: "3:41" },
        { name: "Dolfin Dolfin", who: "Wet Floor Sign", time: "4:04" },
        { name: "Shell Phone", who: "Nautilus 3000", time: "2:58" },
        { name: "Filter Pump (slowed)", who: "Reef Madame", time: "6:11" },
        { name: "Lane 4 4ever", who: "DJ Shallow End", time: "5:20" },
        { name: "Jellyfish Don't Text Back", who: "Gillian Gills", time: "3:33" },
      ],
      total: "25:47, then it rewinds itself",
      from: "reblogged from gillian-gills",
      notes: "713 notes",
    },
    ask: {
      who: "anonymous",
      question: "is it true you have never seen the sea?",
      replies: [
        { who: "landlocked", text: "I have seen 14 pictures of it and it was blue in all of them, so I think I get the idea" },
        { who: "tidepoolparty", text: "it's salty" },
        { who: "landlocked", text: "no spoilers" },
      ],
      from: "reblogged from tidepoolparty",
      notes: "346 notes",
    },
  },
  es: {
    blog: "landlocked",
    bio: "solo parte honda. nivel del mar: teórico.",
    tagsHeading: "Bucea por etiqueta",
    all: "todo",
    tags: [
      { id: "dolphins", name: "delfines", count: 47 },
      { id: "shells", name: "conchas", count: 31 },
      { id: "mixtape", name: "mixtape", count: 3 },
      { id: "lane4", name: "carril4", count: 88 },
    ],
    stats: [
      { name: "km hasta el mar", value: "611" },
      { name: "delfines vistos", value: "0" },
      { name: "delfines en 3D", value: "47" },
      { name: "el agua hoy", value: "27,5 °C" },
    ],
    friendsHeading: "También mojados",
    sea: { text: "el mar, como me lo imagino. nueve horas en el computador de mi primo. ¿la escalera va ahí?", from: "hecho por mí", notes: "1.204 notas" },
    spin: { text: "da vueltas. ese es el post", from: "hecho por mí", notes: "2.611 notas" },
    plate: { text: "fotocopia de la biblioteca municipal. ahí ya me conocen", from: "Haeckel, 1904", notes: "590 notas" },
    lanes: { text: "6:55. el carril 4 es el que te está mirando", from: "desde la silla alta", notes: "88 notas" },
    tape: {
      title: "Landlocked vol. 3",
      by: "mezclado por DJ Shallow End en el cuarto de bombas",
      side: "lado A",
      tracks: [
        { name: "Locker 88", who: "Chlorine Angel", time: "3:41" },
        { name: "Dolfin Dolfin", who: "Wet Floor Sign", time: "4:04" },
        { name: "Shell Phone", who: "Nautilus 3000", time: "2:58" },
        { name: "Filter Pump (slowed)", who: "Reef Madame", time: "6:11" },
        { name: "Lane 4 4ever", who: "DJ Shallow End", time: "5:20" },
        { name: "Jellyfish Don't Text Back", who: "Gillian Gills", time: "3:33" },
      ],
      total: "25:47, y se rebobina solo",
      from: "reblogueado de gillian-gills",
      notes: "713 notas",
    },
    ask: {
      who: "anónimo",
      question: "¿es verdad que nunca has visto el mar?",
      replies: [
        { who: "landlocked", text: "he visto 14 fotos y en todas era azul, así que creo que ya entendí la idea" },
        { who: "tidepoolparty", text: "es salado" },
        { who: "landlocked", text: "sin spoilers" },
      ],
      from: "reblogueado de tidepoolparty",
      notes: "346 notas",
    },
  },
};
