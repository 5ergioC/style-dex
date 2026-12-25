import type { TemplateWords, Words } from "../words";

/** The main menu of "Orbis Somni", an invented CD-ROM of ray-traced rooms by an invented studio. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Four rooms. No floor plan.",
    heroLead: "An interactive reel by three people and one very warm computer. Pick a room, stay as long as you like, and please do not lean on the horizon.",
    primary: "Enter the disc",
    secondary: "Open the booklet",
    cardTitle: "How Room 1 got its door",
    cardBody: "We left the first picture tracing over a long weekend. On Monday there was a door in it. Nobody here had modeled a door, so we kept it, and built the steps to be polite.",
    specimenHeading: "Titles are objects. Captions are not.",
    specimenBody: "Anything you must read stays flat.",
    label: "Register your copy",
    placeholder: "name@example.com",
    helper: "We write once, when disc two has finished rendering.",
  },
  es: {
    heroTitle: "Cuatro salas. Ningún plano.",
    heroLead: "Una muestra interactiva de tres personas y una computadora muy caliente. Elige una sala, quédate el tiempo que quieras y, por favor, no te apoyes en el horizonte.",
    primary: "Entrar al disco",
    secondary: "Abrir el folleto",
    cardTitle: "Cómo llegó la puerta a la sala 1",
    cardBody: "Dejamos la primera imagen calculándose durante un puente. El lunes había una puerta en ella. Aquí nadie había modelado una puerta, así que la dejamos y le hicimos los escalones por cortesía.",
    specimenHeading: "Los títulos son objetos. Los textos, no.",
    specimenBody: "Lo que hay que leer se queda plano.",
    label: "Registra tu copia",
    placeholder: "nombre@ejemplo.com",
    helper: "Escribimos una sola vez, cuando el disco dos termine de calcularse.",
  },
};

type Room = { name: string; caption: string; traced: string };

type ConsoleWords = {
  studio: string;
  reel: string;
  rooms: string;
  room: string;
  traced: string;
  list: Room[];
  lamps: string[];
  motion: string;
  wire: string;
  drive: string;
  discRing: string;
  volume: string;
  bookletPage: string;
  mailRoom: string;
  model: string;
  modelSize: string;
  legal: string;
  eject: string;
};

export const consoleWords: Words<ConsoleWords> = {
  en: {
    studio: "Paraboloid Pictures",
    reel: "Interactive reel no. 1",
    rooms: "Rooms",
    room: "Room",
    traced: "Traced in",
    list: [
      { name: "The landing", caption: "Somebody made of mirror is coming out. Let them pass.", traced: "41 h 12 min" },
      { name: "The corridor", caption: "Each arch leans a little more than the last. You notice at the sixth.", traced: "63 h 05 min" },
      { name: "The lagoon", caption: "The shape on the left has not decided yet. Do not rush it.", traced: "29 h 48 min" },
      { name: "The long game", caption: "The clock has every hour and no hands. It is still your move.", traced: "37 h 30 min" },
    ],
    lamps: ["Power", "Disc", "Dream"],
    motion: "Motion",
    wire: "Wire",
    drive: "Drive D:",
    discRing: "ORBIS SOMNI  •  DISC ONE OF ONE  •  DO NOT PLAY ON A STEREO  •  ",
    volume: "Volume",
    bookletPage: "Booklet, page 6",
    mailRoom: "Room 5 (being modeled)",
    model: "sleeper_03",
    modelSize: "Our whole cast, bent to fit.",
    legal: "© 1993 Paraboloid Pictures. All rooms reserved. 640 × 480, 256 colors.",
    eject: "Wait for the lamp to go out before you eject.",
  },
  es: {
    studio: "Paraboloid Pictures",
    reel: "Muestra interactiva n.º 1",
    rooms: "Salas",
    room: "Sala",
    traced: "Cálculo:",
    list: [
      { name: "El rellano", caption: "Sale alguien hecho de espejo. Déjale pasar.", traced: "41 h 12 min" },
      { name: "El corredor", caption: "Cada arco se inclina un poco más que el anterior. Se nota en el sexto.", traced: "63 h 05 min" },
      { name: "La laguna", caption: "La forma de la izquierda aún no se decide. No la apures.", traced: "29 h 48 min" },
      { name: "La partida larga", caption: "El reloj tiene todas las horas y ninguna aguja. Todavía te toca a ti.", traced: "37 h 30 min" },
    ],
    lamps: ["Luz", "Disco", "Sueño"],
    motion: "Movimiento",
    wire: "Malla",
    drive: "Unidad D:",
    discRing: "ORBIS SOMNI  •  DISCO UNO DE UNO  •  NO USAR EN EQUIPO DE MÚSICA  •  ",
    volume: "Volumen",
    bookletPage: "Folleto, página 6",
    mailRoom: "Sala 5 (en construcción)",
    model: "durmiente_03",
    modelSize: "Todo el elenco, doblado a medida.",
    legal: "© 1993 Paraboloid Pictures. Todas las salas reservadas. 640 × 480, 256 colores.",
    eject: "Espera a que la luz se apague antes de expulsar.",
  },
};
