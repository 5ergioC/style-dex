import type { TemplateWords, Words } from "../words";

/** Replaces the shared template texts on this style's own page. The compare page keeps the shared ones. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Turn your light off and on, so I know which window is you.",
    heroLead: "We have written every night since October. Yesterday you mentioned the sign shop next to your door. I can see that shop from my chair.",
    primary: "My light",
    secondary: "Wait one hour",
    cardTitle: "To the tenants of number 14",
    cardBody: "The light on the stairs goes off by itself after 40 seconds. It is not a fault and it is not a message. The owner",
    specimenHeading: "Signs painted here.",
    specimenBody: "Open when the light is on.",
    label: "Letterbox",
    placeholder: "you@window.example",
    helper: "If you do not like signals, leave your address. I answer the same night.",
  },
  es: {
    heroTitle: "Apaga y enciende tu luz, para saber qué ventana eres.",
    heroLead: "Nos escribimos todas las noches desde octubre. Ayer mencionaste la tienda de letreros junto a tu puerta. Yo veo esa tienda desde mi silla.",
    primary: "Mi luz",
    secondary: "Esperar una hora",
    cardTitle: "A los inquilinos del número 14",
    cardBody: "La luz de la escalera se apaga sola a los 40 segundos. No es una avería y tampoco es un mensaje. El propietario",
    specimenHeading: "Se pintan letreros.",
    specimenBody: "Abierto cuando hay luz.",
    label: "Buzón",
    placeholder: "tu@ventana.example",
    helper: "Si no te gustan las señales, deja tu dirección. Contesto esa misma noche.",
  },
};

export type FlatId =
  | "6A" | "6B" | "6C"
  | "5A" | "5B" | "5C" | "5D"
  | "4A" | "4B" | "4C"
  | "3A" | "3B" | "3C" | "3D"
  | "2A" | "2B" | "2C"
  | "1A" | "1B" | "1C";

/** `bell`: the name by the doorbell. `who`: what can be seen from across the street. `you`: the answer when the visitor picks it. */
type Flat = { bell: string; who: string; you: string };

type NetArtWords = {
  flats: Record<FlatId, Flat>;
  /** What is written inside the windows. */
  room: {
    one: string;
    asleep: string[];
    novel: string;
    days: string[];
    dinner: string[];
    notFound: string;
    notFoundWhy: string;
    she: string;
    he: string;
    cushion: string;
    secret: string;
    notes: string[];
    complaint: string;
    send: string;
    busy: string;
    stillBusy: string;
    goodNight: string;
    otherCup: string;
    rent: string;
    paid: string;
    picture: string;
    television: string;
    guests: string[];
  };
  light: string;
  once: string;
  onceMore: string;
  you: string;
  me: string;
  /** One line per hour of the night, 23:00 to 04:00. */
  hours: string[];
  lights: [one: string, many: string];
  /** The letters the narrator has kept, newest first. None of them gives a window away. */
  inbox: string;
  letters: { time: string; subject: string; text: string }[];
  start: string;
  skip: string;
  sky: string;
  star: string;
  moon: string;
  wish: string;
  house: string;
  bells: string;
  door: string;
  locked: string;
  open: string;
  doorLocked: string;
  doorOpen: string;
  lift: string;
  up: string;
  down: string;
  liftAt: string;
  bus: string;
  stops: string[];
  laundry: string[];
  pigeon: string;
  cellar: string;
  columns: [name: string, modified: string, size: string, description: string];
  parent: string;
  parentNote: string;
  files: { name: string; date: string; size: string; note: string }[];
  signed: string;
};

export const words: Words<NetArtWords> = {
  en: {
    flats: {
      "6A": { bell: "Pohl", who: "A room for one character.", you: "The smallest room. And you wrote that there was space for me." },
      "6B": { bell: "Adler", who: "Somebody has been going to sleep since nine.", you: "The one who does not sleep. So those letters at 4:12 really were from 4:12." },
      "6C": { bell: "Winter", who: "Somebody is writing a novel. It is always page 1.", you: "The novel. Your e-mails are better. Do not stop them for the novel." },
      "5A": { bell: "Haas", who: "Seven boxes, one for each day. Somebody forgets Thursday.", you: "The seven boxes. Today is Thursday. Take it, then come down." },
      "5B": { bell: "", who: "Nothing to see in 5B. That is exactly what it says.", you: "The hidden one. For two years I thought your window was a wall." },
      "5C": { bell: "Moreno", who: "Somebody opens the menu, reads all of it and eats bread.", you: "The bread. You wrote that you cook. We will talk about that." },
      "5D": { bell: "-", who: "The flat you requested was not found on this floor.", you: "But there is no 5D. I do not care. I am very happy that it is you." },
      "4A": { bell: "Brandt / Brandt", who: "Two frames. The same evening, told twice.", you: "One of the two frames. Come down both. I will make coffee." },
      "4B": { bell: "Miau", who: "Nobody is at home in 4B. Somebody should tell the cat.", you: "The cat. This explains the spelling." },
      "4C": { bell: "Sommer", who: "Somebody types the same secret every night. Eight letters.", you: "Eight stars, every night. I counted the letters of my name. Eight." },
      "3A": { bell: "Fischer", who: "The fish goes left. The fish goes right. Somebody watches.", you: "The fish. I always thought it was a television." },
      "3B": { bell: "Klein", who: "Somebody plays with no sound, because of 3C.", you: "The piano. Every night I saw you play and heard nothing. Come down and hum me something." },
      "3C": { bell: "Dr. Streng", who: "3C writes to 3B again.", you: "The one who complains. To me you never complained once." },
      "3D": { bell: "Linne", who: "The telephone is busy. It is the modem.", you: "The modem! All night your line was busy, and it was busy with me." },
      "2A": { bell: "Solo", who: "Somebody plays noughts and crosses alone, and loses.", you: "The one who plays alone. I can be the crosses." },
      "2B": { bell: "Lang + friends", who: "A party. Only one guest at a time can be the centre of it.", you: "You were at a party all this time, and still you wrote to me." },
      "2C": { bell: "Otto and Ada", who: "Two cups, two fields. One of them stays empty.", you: "The two cups. Then I bring nothing. There is already a cup." },
      "1A": { bell: "The owner", who: "The owner counts the lights that are on.", you: "The owner? Please do not raise the rent. Come down anyway." },
      "1B": { bell: "Rahm", who: "The picture did not load. They kept the frame.", you: "The empty frame. I have a picture for it. It is only 14 KB." },
      "1C": { bell: "Nacht", who: "A television watches somebody sleep.", you: "Asleep in front of the television. And for this you woke up." },
    },
    room: {
      one: "Room",
      asleep: ["sleep", "sleep", "later"],
      novel: "Chapter 1.\nIt was night.\n\nChapter 1.\nIt was late.\n\nChapter 1.\nIt was",
      days: ["M", "T", "W", "T", "F", "S", "S"],
      dinner: ["fish", "soup", "eggs", "bread"],
      notFound: "Not Found",
      notFoundWhy: "Try the next floor.",
      she: "I said: leave the window open. He closed it.",
      he: "She said: leave the window. So I closed it.",
      cushion: "It was only a cushion.",
      secret: "Secret",
      notes: ["do", "re", "mi", "fa", "sol", "la", "ti", "do", "re", "mi"],
      complaint: "Dear 3B,\nfor the ninth time:\nthe pedal.",
      send: "Send",
      busy: "busy",
      stillBusy: "still busy",
      goodNight: "good night, Otto",
      otherCup: "The other cup",
      rent: "Rent",
      paid: "Thank you. It is now more.",
      picture: "the sea, 1974",
      television: "Good night from Channel 2",
      guests: ["the cousin", "the tall one", "the one who sings", "nobody knows", "the birthday", "the neighbour", "the ex", "the guitar", "the one who leaves", "the one who cooks"],
    },
    light: "light",
    once: "Was that you? Once more.",
    onceMore: "once more?",
    you: "you",
    me: "me",
    hours: [
      "Everybody is at home.",
      "Dinner is over. The owner sleeps.",
      "Every window that goes dark is not you. Or it is you, tired.",
      "I can count them on one hand.",
      "One left. It is always the same one.",
      "Nobody. I leave mine on, so you can count too.",
    ],
    lights: ["light", "lights"],
    inbox: "Letters from you",
    letters: [
      { time: "04:12", subject: "The sign shop", text: "There is one next to my door. Since spring they only paint the letter A." },
      { time: "01:30", subject: "Re: Re: the noise", text: "It is an old house. Somebody plays, somebody complains, I write to you." },
      { time: "23:55", subject: "Rain", text: "It rains on my side of the street. On yours too?" },
      { time: "04:12", subject: "Are you awake", text: "I saw one light across the street and thought: that one also reads." },
    ],
    start: "Document: Done. Nothing else is.",
    skip: "Walk past the house",
    sky: "The sky: choose one star",
    star: "Star",
    moon: "Moon",
    wish: "You can choose only one. That is how wishes work.",
    house: "The house across the street, number 14",
    bells: "Doorbells",
    door: "Door",
    locked: "locked",
    open: "open",
    doorLocked: "The door is locked. That is why I write.",
    doorOpen: "The door is open. Mind the step.",
    lift: "Lift",
    up: "Lift up",
    down: "Lift down",
    liftAt: "The lift is on floor",
    bus: "Night bus",
    stops: ["N14 Harbour", "N14 Hospital", "N14 Your street", "N14 Last stop"],
    laundry: ["<shirt>", "</shirt>", "<towel>", "</towel>", "<sock>"],
    pigeon: "pigeon.gif",
    cellar: "Index of /number14/cellar",
    columns: ["Name", "Last modified", "Size", "Description"],
    parent: "Parent Directory",
    parentNote: "Up the stairs. You have 40 seconds of light.",
    files: [
      { name: "bicycle.old", date: "12-Jun-1989 18:20", size: "11K", note: "One wheel. The other one is in Lisbon." },
      { name: "skis_left.gif", date: "03-Jan-1994 09:05", size: "2K", note: "See also: hospital." },
      { name: "piano_stool/", date: "19-Oct-1998 23:58", size: "-", note: "3B has looked for it everywhere. 3C has not said a word." },
      { name: "sock.txt", date: "02-Nov-1998 07:14", size: "1", note: "</sock>" },
      { name: "letters_not_sent/", date: "Yesterday 04:12", size: "212K", note: "All to the same address. Yours." },
    ],
    signed: "Which window is you. Ines Varro, November 1998. 31 KB. Best seen at night.",
  },
  es: {
    flats: {
      "6A": { bell: "Pohl", who: "Un cuarto para un solo carácter.", you: "El cuarto más pequeño. Y me escribiste que había espacio para mí." },
      "6B": { bell: "Adler", who: "Alguien se está yendo a dormir desde las nueve.", you: "Quien no duerme. Entonces esas cartas de las 4:12 sí eran de las 4:12." },
      "6C": { bell: "Winter", who: "Alguien escribe una novela. Siempre va en la página 1.", you: "La novela. Tus correos son mejores. No los dejes por la novela." },
      "5A": { bell: "Haas", who: "Siete cajitas, una por día. Alguien olvida el jueves.", you: "Las siete cajitas. Hoy es jueves. Tómatela y luego baja." },
      "5B": { bell: "", who: "No hay nada que ver en el 5B. Es justo lo que dice.", you: "La ventana oculta. Durante dos años creí que era una pared." },
      "5C": { bell: "Moreno", who: "Alguien abre el menú, lo lee entero y come pan.", you: "El pan. Me escribiste que cocinabas. Ya hablaremos de eso." },
      "5D": { bell: "-", who: "El apartamento solicitado no se encontró en este piso.", you: "Pero el 5D no existe. No me importa. Me alegra mucho que seas tú." },
      "4A": { bell: "Brandt / Brandt", who: "Dos marcos. La misma noche, contada dos veces.", you: "Uno de los dos marcos. Bajen los dos. Yo hago café." },
      "4B": { bell: "Miau", who: "No hay nadie en el 4B. Alguien debería avisarle al gato.", you: "El gato. Esto explica la ortografía." },
      "4C": { bell: "Sommer", who: "Alguien escribe el mismo secreto cada noche. Ocho letras.", you: "Ocho asteriscos, cada noche. Conté las letras de mi nombre. Ocho." },
      "3A": { bell: "Fischer", who: "El pez va a la izquierda. El pez va a la derecha. Alguien mira.", you: "El pez. Siempre creí que era un televisor." },
      "3B": { bell: "Klein", who: "Alguien toca sin sonido, por culpa del 3C.", you: "El piano. Cada noche te vi tocar y no oí nada. Baja y tararéame algo." },
      "3C": { bell: "Dr. Streng", who: "El 3C le escribe otra vez al 3B.", you: "Quien se queja. Conmigo no te quejaste ni una vez." },
      "3D": { bell: "Linne", who: "El teléfono está ocupado. Es el módem.", you: "¡El módem! Toda la noche tu línea estuvo ocupada, y estaba ocupada conmigo." },
      "2A": { bell: "Solo", who: "Alguien juega al tres en línea a solas, y pierde.", you: "Quien juega a solas. Yo puedo ser las equis." },
      "2B": { bell: "Lang y amigos", who: "Una fiesta. Solo una persona a la vez puede ser el centro.", you: "Estuviste en una fiesta todo este tiempo, y aun así me escribiste." },
      "2C": { bell: "Otto y Ada", who: "Dos tazas, dos campos. Uno siempre queda vacío.", you: "Las dos tazas. Entonces no llevo nada. Ya hay una taza." },
      "1A": { bell: "El propietario", who: "El propietario cuenta las luces encendidas.", you: "¿El propietario? Por favor, no suba el alquiler. Baje igual." },
      "1B": { bell: "Rahm", who: "La imagen no cargó. Se quedaron con el marco.", you: "El marco vacío. Tengo una imagen para él. Pesa solo 14 KB." },
      "1C": { bell: "Nacht", who: "Un televisor mira dormir a alguien.", you: "Durmiendo frente al televisor. Y para esto te despertaste." },
    },
    room: {
      one: "Cuarto",
      asleep: ["dormir", "dormir", "luego"],
      novel: "Capítulo 1.\nEra de noche.\n\nCapítulo 1.\nEra tarde.\n\nCapítulo 1.\nEra",
      days: ["L", "M", "M", "J", "V", "S", "D"],
      dinner: ["pescado", "sopa", "huevos", "pan"],
      notFound: "No encontrado",
      notFoundWhy: "Pruebe otro piso.",
      she: "Le dije: deja la ventana abierta. La cerró.",
      he: "Me dijo: deja la ventana. Así que la cerré.",
      cushion: "Era solo un cojín.",
      secret: "Secreto",
      notes: ["do", "re", "mi", "fa", "sol", "la", "si", "do", "re", "mi"],
      complaint: "Estimado 3B:\npor novena vez,\nel pedal.",
      send: "Enviar",
      busy: "ocupado",
      stillBusy: "sigue ocupado",
      goodNight: "buenas noches, Otto",
      otherCup: "La otra taza",
      rent: "Alquiler",
      paid: "Gracias. Ahora cuesta más.",
      picture: "el mar, 1974",
      television: "Buenas noches del Canal 2",
      guests: ["la prima", "el alto", "quien canta", "nadie sabe", "el cumpleaños", "la vecina", "el ex", "la guitarra", "quien se va", "quien cocina"],
    },
    light: "luz",
    once: "¿Eras tú? Una vez más.",
    onceMore: "¿otra vez?",
    you: "tú",
    me: "yo",
    hours: [
      "Todo el mundo está en casa.",
      "Se acabó la cena. El propietario duerme.",
      "Cada ventana que se apaga no eres tú. O eres tú, con sueño.",
      "Las puedo contar con una mano.",
      "Queda una. Siempre es la misma.",
      "Nadie. Dejo la mía encendida, para que tú también cuentes.",
    ],
    lights: ["luz", "luces"],
    inbox: "Cartas tuyas",
    letters: [
      { time: "04:12", subject: "La tienda de letreros", text: "Hay una junto a mi puerta. Desde la primavera solo pintan la letra A." },
      { time: "01:30", subject: "Re: Re: el ruido", text: "Es una casa vieja. Alguien toca, alguien se queja, yo te escribo." },
      { time: "23:55", subject: "Lluvia", text: "Llueve de mi lado de la calle. ¿Del tuyo también?" },
      { time: "04:12", subject: "¿Hay alguien despierto?", text: "Vi una luz al otro lado de la calle y pensé: ahí también leen." },
    ],
    start: "Documento: listo. Lo demás no.",
    skip: "Pasar de largo la casa",
    sky: "El cielo: elige una estrella",
    star: "Estrella",
    moon: "Luna",
    wish: "Solo puedes elegir una. Así funcionan los deseos.",
    house: "La casa de enfrente, número 14",
    bells: "Timbres",
    door: "Puerta",
    locked: "cerrada",
    open: "abierta",
    doorLocked: "La puerta está cerrada. Por eso escribo.",
    doorOpen: "La puerta está abierta. Cuidado con el escalón.",
    lift: "Ascensor",
    up: "Subir el ascensor",
    down: "Bajar el ascensor",
    liftAt: "El ascensor está en el piso",
    bus: "Bus nocturno",
    stops: ["N14 Puerto", "N14 Hospital", "N14 Tu calle", "N14 Última parada"],
    laundry: ["<camisa>", "</camisa>", "<toalla>", "</toalla>", "<media>"],
    pigeon: "paloma.gif",
    cellar: "Índice de /numero14/sotano",
    columns: ["Nombre", "Última modificación", "Tamaño", "Descripción"],
    parent: "Directorio superior",
    parentNote: "Por la escalera. Tienes 40 segundos de luz.",
    files: [
      { name: "bicicleta.old", date: "12-06-1989 18:20", size: "11K", note: "Una rueda. La otra está en Lisboa." },
      { name: "esqui_izq.gif", date: "03-01-1994 09:05", size: "2K", note: "Ver también: hospital." },
      { name: "banco_del_piano/", date: "19-10-1998 23:58", size: "-", note: "El 3B lo buscó por todas partes. El 3C no ha dicho nada." },
      { name: "media.txt", date: "02-11-1998 07:14", size: "1", note: "</media>" },
      { name: "cartas_sin_enviar/", date: "Ayer 04:12", size: "212K", note: "Todas a la misma dirección. La tuya." },
    ],
    signed: "Qué ventana eres. Ines Varro, noviembre de 1998. 31 KB. Se ve mejor de noche.",
  },
};
