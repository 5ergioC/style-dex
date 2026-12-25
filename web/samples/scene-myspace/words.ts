import type { TemplateWords, Words } from "../words";

/** Moxie's page, as the template's five parts. The compare page keeps the shared texts. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "My Top 8 is not a ranking. (It is a ranking.)",
    heroLead:
      "Hi, I’m Moxie. I play keytar in goodnight, vending machine, a band of two people and one cat. I run the shoe counter at the roller rink, I cut my own bangs, and I answer every comment, usually around three in the morning.",
    primary: "Add Moxie",
    secondary: "Send a message",
    cardTitle: "About the Top 8 incident",
    cardBody: "Kit is number 6 now, because Kit borrowed my crimper in March and gave it back “with character”. This is not revenge. It’s filing.",
    specimenHeading: "Band shirt font, final vote",
    specimenBody: "Option B. Kit says it looks sticky. Good.",
    label: "Get the show bulletin",
    placeholder: "you@example.com",
    helper: "One email per show. We have played four.",
  },
  es: {
    heroTitle: "Mi Top 8 no es un ranking. (Sí es un ranking.)",
    heroLead:
      "Hola, soy Moxie. Toco el keytar en goodnight, vending machine, una banda de dos personas y un gato. Atiendo el mostrador de patines de la pista, me corto el flequillo yo misma y respondo todos los comentarios, casi siempre a las tres de la mañana.",
    primary: "Agregar a Moxie",
    secondary: "Enviar mensaje",
    cardTitle: "Sobre el incidente del Top 8",
    cardBody: "Kit bajó al número 6 porque en marzo le presté mi plancha de frizar y me la devolvió “con personalidad”. No es venganza. Es archivo.",
    specimenHeading: "Letra para la camiseta, voto final",
    specimenBody: "Opción B. Kit dice que se ve pegajosa. Bien.",
    label: "Recibe el boletín de shows",
    placeholder: "tu@ejemplo.com",
    helper: "Un correo por show. Hemos tocado cuatro.",
  },
};

type Row = [name: string, value: string];
type Comment = { from: number; date: string; text: string };

type ProfileWords = {
  nav: string[];
  headline: string;
  facts: string[];
  online: string;
  lastLogin: string;
  mood: Row;
  view: Row;
  contact: string;
  contactLinks: string[];
  interests: string;
  interestRows: Row[];
  details: string;
  detailRows: Row[];
  playing: string;
  plays: string;
  blog: string;
  blurbs: string;
  about: string;
  meet: string;
  meetBody: string;
  friends: string;
  friendCount: string;
  pet: string;
  petRows: Row[];
  friendNames: string[];
  friendNotes: string[];
  comments: string;
  commentCount: string;
  commentList: Comment[];
  poll: string;
  list: string;
  footer: string;
};

/** Song titles are names, so they stay the same in every language. */
export const SONGS: [title: string, length: string, plays: string][] = [
  ["E4 (Exact Change Only)", "2:41", "1,204"],
  ["Karaoke for Ghosts", "3:07", "866"],
  ["Emotional Support Arcade", "2:19", "731"],
  ["Tuna Walks on the Keytar", "0:48", "2,950"],
];

export const profile: Words<ProfileWords> = {
  en: {
    nav: ["Home", "Browse", "Search", "Invite", "Mail (3)", "Blog", "Bulletins", "Groups", "Events", "Music", "Log out"],
    headline: "“sorry about my hair, it’s load-bearing”",
    facts: ["19 years old", "Dull Harbor", "(the end with the rink)"],
    online: "Online now!",
    lastLogin: "Last login: 3:12 a.m., obviously",
    mood: ["Mood", "dramatic, but hungry"],
    view: ["View my", "Pics (412) | Videos (1)"],
    contact: "Contacting Moxie",
    contactLinks: ["Send message", "Forward to friend", "Add to friends", "Add to favorites", "Instant message", "Block (rude)", "Add to group", "Rank (brave)"],
    interests: "Moxie’s interests",
    interestRows: [
      ["General", "Hairspray, roller rinks, snacks I can’t identify through the glass"],
      ["Music", "Anything with a scream AND a keytar"],
      ["Movies", "Anything with bats. Bats as extras count"],
      ["Books", "I own one. It’s for height"],
      ["Heroes", "My cat, and the lady at the craft store who found the good ribbon"],
    ],
    details: "Moxie’s details",
    detailRows: [
      ["Status", "It’s complicated (with my straightener)"],
      ["Sign", "Scorpio, sorry"],
      ["Job", "Skate counter, Rollerama. We’re out of size 7"],
    ],
    playing: "Now playing",
    plays: "plays",
    blog: "Moxie’s latest blog entry",
    blurbs: "Moxie’s blurbs",
    about: "About me:",
    meet: "Who I’d like to meet",
    meetBody: "Whoever keeps leaving one mitten in slot E4 of the vending machine. I just want to talk.",
    friends: "Moxie’s friend space (Top 8)",
    friendCount: "Moxie has 648 friends and has met 31 of them.",
    pet: "Moxie’s virtual pet",
    petRows: [
      ["Name", "Grubbs"],
      ["Last fed", "Tuesday, sorry"],
      ["Feelings", "see face"],
      ["Likes", "zips, revenge"],
    ],
    friendNames: ["Tuna", "goodnight, v.m.", "Jonny Two-Shoes", "BEX!!", "Sir Nibbles", "Kit", "Rollerama", "Desmond"],
    friendNotes: ["my cat, #1 for life", "my own band, legal", "owns three shoes", "holding Grubbs", "Bex’s hamster", "see blog", "they pay me", "Kit’s dog, neutral"],
    comments: "Moxie’s friends comments",
    commentCount: "Displaying 3 of 1,077 comments",
    commentList: [
      { from: 3, date: "Oct 21 2007, 11:48 p.m.", text: "Grubbs says hi. Grubbs also says you still have my good safety pins." },
      { from: 6, date: "Oct 21 2007, 9:02 a.m.", text: "Flyers are up! Please stop putting them inside the skates." },
      { from: 5, date: "Oct 21 2007, 2:55 a.m.", text: "I read the blog. SIX?? Your crimper was boring before me. See you at practice, I’m bringing nachos." },
    ],
    poll: "Bulletin: please vote",
    list: "Band mail",
    footer: "Layout by Moxie. Don’t steal it. Okay, steal it, but say hi.",
  },
  es: {
    nav: ["Inicio", "Explorar", "Buscar", "Invitar", "Correo (3)", "Blog", "Boletines", "Grupos", "Eventos", "Música", "Salir"],
    headline: "“perdón por mi pelo, es estructural”",
    facts: ["19 años", "Dull Harbor", "(del lado de la pista)"],
    online: "¡En línea!",
    lastLogin: "Último ingreso: 3:12 a. m., obvio",
    mood: ["Ánimo", "dramático, pero con hambre"],
    view: ["Ver mis", "Fotos (412) | Videos (1)"],
    contact: "Contacta a Moxie",
    contactLinks: ["Enviar mensaje", "Reenviar perfil", "Agregar", "A favoritos", "Chatear", "Bloquear (qué feo)", "Sumar a un grupo", "Calificar (valiente)"],
    interests: "Los intereses de Moxie",
    interestRows: [
      ["General", "Laca, pistas de patinaje, snacks que no logro identificar tras el vidrio"],
      ["Música", "Lo que tenga un grito Y un keytar"],
      ["Cine", "Lo que tenga murciélagos. De extras también cuentan"],
      ["Libros", "Tengo uno. Lo uso para ganar altura"],
      ["Ídolos", "Mi gato, y la señora de la mercería que encontró la cinta buena"],
    ],
    details: "Los datos de Moxie",
    detailRows: [
      ["Estado", "Es complicado (con mi plancha de pelo)"],
      ["Signo", "Escorpio, perdón"],
      ["Trabajo", "Patines, en Rollerama. No queda talla 38"],
    ],
    playing: "Suena ahora",
    plays: "veces",
    blog: "Lo último en el blog de Moxie",
    blurbs: "Moxie en sus palabras",
    about: "Sobre mí:",
    meet: "A quién quiero conocer",
    meetBody: "A quien siempre deja un solo guante en la ranura E4 de la máquina de snacks. Solo quiero hablar.",
    friends: "Los amigos de Moxie (Top 8)",
    friendCount: "Moxie tiene 648 amigos y conoce en persona a 31.",
    pet: "La mascota virtual de Moxie",
    petRows: [
      ["Nombre", "Grubbs"],
      ["Comió", "el martes, perdón"],
      ["Siente", "ver cara"],
      ["Le gusta", "cierres, venganza"],
    ],
    friendNames: ["Tuna", "goodnight, v.m.", "Jonny Two-Shoes", "BEX!!", "Sir Nibbles", "Kit", "Rollerama", "Desmond"],
    friendNotes: ["mi gato, #1 de por vida", "mi propia banda, se vale", "tiene tres zapatos", "con Grubbs en brazos", "el hámster de Bex", "ver el blog", "me pagan", "el perro de Kit, neutral"],
    comments: "Comentarios de los amigos de Moxie",
    commentCount: "Mostrando 3 de 1.077 comentarios",
    commentList: [
      { from: 3, date: "21 oct 2007, 11:48 p. m.", text: "Grubbs te manda saludos. También dice que todavía tienes mis alfileres buenos." },
      { from: 6, date: "21 oct 2007, 9:02 a. m.", text: "¡Ya pegamos los volantes! Por favor, deja de meterlos en los patines." },
      { from: 5, date: "21 oct 2007, 2:55 a. m.", text: "Leí el blog. ¿¿SEIS?? Tu plancha era aburrida antes de mí. Nos vemos en el ensayo, llevo nachos." },
    ],
    poll: "Boletín: vota, por favor",
    list: "Correo de la banda",
    footer: "Diseño de Moxie. No lo robes. Bueno, róbalo, pero saluda.",
  },
};
