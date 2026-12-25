import type { TemplateWords, Words } from "../words";

/** The shop of an invented incense maker, laid out like a book of hours. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Eight smokes for the eight old hours",
    heroLead: "We roll incense by hand in a cellar with one good window. Each stick is made for an hour of the day, and burns best in it.",
    primary: "Order the eight",
    secondary: "How it is rolled",
    cardTitle: "Batch 41 is still drying",
    cardBody: "It rained all week, so the sticks need nine more days on the racks. Order now and yours leave on the 14th, with a clay ash dish for the wait.",
    specimenHeading: "Our labels are set in black letter",
    specimenBody: "Printed by hand, two hundred a night. No two sit straight.",
    label: "Letters by candle",
    placeholder: "you@example.com",
    helper: "One letter with every new batch, and nothing in between.",
  },
  es: {
    heroTitle: "Ocho humos para las ocho horas antiguas",
    heroLead: "Enrollamos incienso a mano en un sótano con una sola ventana buena. Cada vara está hecha para una hora del día, y en ella arde mejor.",
    primary: "Pedir los ocho",
    secondary: "Cómo se enrolla",
    cardTitle: "El lote 41 aún se está secando",
    cardBody: "Llovió toda la semana, así que las varas necesitan nueve días más en los bastidores. Si pides ahora, las tuyas salen el 14, con un platito de barro para la ceniza por la espera.",
    specimenHeading: "Nuestras etiquetas van en letra gótica",
    specimenBody: "Impresas a mano, doscientas por noche. No hay dos derechas.",
    label: "Cartas a la luz de una vela",
    placeholder: "tu@ejemplo.com",
    helper: "Una carta con cada lote nuevo, y nada entre medias.",
  },
};

type Hour = { name: string; time: string; beast: string; notes: string };
type Day = { day: string; letter: string; text: string; feast?: boolean };

type DecorWords = {
  nav: string[];
  basket: string;
  trade: string;
  rubric: string;
  /** The painted initial is a D, so the text goes on after that letter. */
  opening: string;
  facts: [string, string][];
  hoursTitle: string;
  hoursNote: string;
  hours: Hour[];
  /** How far the batch in the card has dried: 21 sticks of the drawn rack are red. */
  rack: string;
  month: string;
  days: Day[];
};

export const decor: Words<DecorWords> = {
  en: {
    nav: ["The eight", "Burners", "Resins", "The cellar"],
    basket: "Basket (2)",
    trade: "Incense makers, open after dark",
    rubric: "Here begins the smoke",
    opening: "o not hurry it. A stick burns for forty minutes, and the good part starts at the tenth, when the tip goes grey and the room forgets what you had for dinner.",
    facts: [
      ["Burns for", "40 minutes"],
      ["In a box", "20 sticks"],
      ["Made of", "wood, resin, water"],
      ["All eight", "$148"],
    ],
    hoursTitle: "The eight hours",
    hoursNote: "$21 a box. Light the one that is nearest.",
    hours: [
      { name: "Matins", time: "2 am", beast: "Two Owls", notes: "Birch tar, black tea, cold ash" },
      { name: "Lauds", time: "5 am", beast: "Cockerel", notes: "Hay, clove, wet slate" },
      { name: "Prime", time: "7 am", beast: "Two Heads", notes: "Warm milk, cedar, pillow" },
      { name: "Terce", time: "9 am", beast: "The Jug", notes: "Beeswax, quince, warm bread" },
      { name: "Sext", time: "Noon", beast: "Lions", notes: "Saffron, amber, hot stone" },
      { name: "None", time: "3 pm", beast: "Bears at Rest", notes: "Fir, honey, wool blanket" },
      { name: "Vespers", time: "6 pm", beast: "Bats", notes: "Fig leaf, rain, old paper" },
      { name: "Compline", time: "9 pm", beast: "Salamander", notes: "Frankincense, red pepper, ember" },
    ],
    rack: "21 nights dry, 9 to go",
    month: "December has 31 days, and long nights for all of them",
    days: [
      { day: "1", letter: "f", text: "New sticks go up on the racks" },
      { day: "6", letter: "d", text: "Cedar arrives, if the road is dry" },
      { day: "13", letter: "d", text: "Open night: smell before you buy", feast: true },
      { day: "14", letter: "e", text: "Batch 41 leaves the cellar" },
      { day: "21", letter: "e", text: "Longest night. We burn all eight", feast: true },
      { day: "24", letter: "A", text: "Closed at noon. The bears keep the keys" },
      { day: "31", letter: "A", text: "Ash is weighed and sold for soap" },
    ],
  },
  es: {
    nav: ["Los ocho", "Incensarios", "Resinas", "El sótano"],
    basket: "Cesta (2)",
    trade: "Incienso hecho a mano, abierto de noche",
    rubric: "Aquí empieza el humo",
    opening: "éjalo arder sin prisa. Una vara dura cuarenta minutos, y lo bueno empieza en el décimo, cuando la punta se pone gris y el cuarto olvida lo que cenaste.",
    facts: [
      ["Arde", "40 minutos"],
      ["Por caja", "20 varas"],
      ["Hecho de", "madera, resina, agua"],
      ["Los ocho", "$148"],
    ],
    hoursTitle: "Las ocho horas",
    hoursNote: "$21 la caja. Enciende la que tengas más cerca.",
    hours: [
      { name: "Maitines", time: "2:00", beast: "Dos búhos", notes: "Brea de abedul, té negro, ceniza fría" },
      { name: "Laudes", time: "5:00", beast: "Gallo", notes: "Heno, clavo, pizarra mojada" },
      { name: "Prima", time: "7:00", beast: "Dos cabezas", notes: "Leche tibia, cedro, almohada" },
      { name: "Tercia", time: "9:00", beast: "La jarra", notes: "Cera de abejas, membrillo, pan tibio" },
      { name: "Sexta", time: "12:00", beast: "Leones", notes: "Azafrán, ámbar, piedra caliente" },
      { name: "Nona", time: "15:00", beast: "Osos en reposo", notes: "Abeto, miel, manta de lana" },
      { name: "Vísperas", time: "18:00", beast: "Murciélagos", notes: "Hoja de higuera, lluvia, papel viejo" },
      { name: "Completas", time: "21:00", beast: "Salamandra", notes: "Olíbano, pimienta roja, brasa" },
    ],
    rack: "21 noches de secado, faltan 9",
    month: "Diciembre tiene 31 días, y noches largas para todos",
    days: [
      { day: "1", letter: "f", text: "Las varas nuevas suben a los bastidores" },
      { day: "6", letter: "d", text: "Llega el cedro, si el camino está seco" },
      { day: "13", letter: "d", text: "Noche abierta: huele antes de comprar", feast: true },
      { day: "14", letter: "e", text: "El lote 41 sale del sótano" },
      { day: "21", letter: "e", text: "La noche más larga. Encendemos los ocho", feast: true },
      { day: "24", letter: "A", text: "Cerramos a mediodía. Los osos guardan las llaves" },
      { day: "31", letter: "A", text: "Se pesa la ceniza y se vende para jabón" },
    ],
  },
};
