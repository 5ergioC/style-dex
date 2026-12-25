import type { TemplateWords, Words } from "../words";

/**
 * The page of a lost property office that keeps places instead of umbrellas. Somebody's front door has been
 * handed in. Replaces the shared template texts on this style's own page; the compare page keeps the shared ones.
 */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "We found your front door.",
    heroLead: "It was handed in on Tuesday. It was standing in the corridor, shut, with a light on behind it. Nobody has opened it. We thought you should go first.",
    primary: "It is mine",
    secondary: "It only looks like mine",
    cardTitle: "About the light",
    cardBody: "It has been on since you left. We are not allowed to turn it off. The switch is on your side.",
    specimenHeading: "Signs on this floor",
    specimenBody: "Set in the letters that were already on the computer.",
    label: "What was your address before this one?",
    placeholder: "the one you still know by heart",
    helper: "We will write to the house. Someone there will pass it on.",
  },
  es: {
    heroTitle: "Encontramos la puerta de tu casa.",
    heroLead: "La entregaron el martes. Estaba de pie en el pasillo, cerrada, con una luz encendida detrás. Nadie la ha abierto. Pensamos que te tocaba a ti primero.",
    primary: "Es la mía",
    secondary: "Solo se parece a la mía",
    cardTitle: "Sobre la luz",
    cardBody: "Está encendida desde que te fuiste. No tenemos permiso para apagarla. El interruptor queda de tu lado.",
    specimenHeading: "Letreros de este piso",
    specimenBody: "Hechos con las letras que ya venían en la computadora.",
    label: "¿Cuál era tu dirección antes de esta?",
    placeholder: "la que todavía te sabes de memoria",
    helper: "Le escribiremos a la casa. Alguien de allí te pasará el mensaje.",
  },
};

/** Rooms on the plan, in the order they are numbered. The last one is not on this floor. */
export const ROOMS = ["waiting", "pool", "classroom", "stairs", "bedroom", "corridor", "carpark"] as const;
export type Room = (typeof ROOMS)[number];

type DecorWords = {
  office: string;
  floor: string;
  menu: string[];
  shout: string;
  plan: { title: string; note: string; here: string; look: string };
  rooms: Record<Room, { name: string; photo: string; note: string }>;
  still: { title: string; ask: string; yes: string; notYet: string; answers: [string, string] };
  log: { title: string; head: [string, string, string]; rows: [string, string, string][]; foot: string };
  way: { title: string; steps: string[] };
  house: string;
  leave: string;
  leaveNote: string;
};

export const decor: Words<DecorWords> = {
  en: {
    office: "Fernhill Building",
    floor: "Lost property, 2nd floor",
    menu: ["Home", "Found this week", "Home", "Where you parked"],
    shout: "you left the light on",
    plan: {
      title: "Plan of the 2nd floor",
      note: "This floor has 6 rooms. Please do not count them.",
      here: "you are here",
      look: "Look into the room",
    },
    rooms: {
      waiting: { name: "Waiting room", photo: "Empty waiting room; the pictures on its wall show the same waiting room", note: "The pictures on the wall are of this room. A new one is taken every evening." },
      pool: { name: "Pool", photo: "Indoor swimming pool filled with sky and clouds", note: "We let the water out in spring. This is what came in." },
      classroom: { name: "Classroom", photo: "Empty classroom with the same window repeated along the wall", note: "There were two windows when you sat here." },
      stairs: { name: "Stairs (up)", photo: "Staircase photographed upside down", note: "These go up to the 2nd floor. You are on the 2nd floor." },
      bedroom: { name: "Bedroom", photo: "Bedroom with a yellow playground slide that ends on the bed", note: "Handed in with the lamp still warm. The slide is not ours." },
      corridor: { name: "Corridor", photo: "Hotel corridor that ends in a garden", note: "It used to end at a door." },
      carpark: { name: "No name", photo: "A made bed standing in an empty rooftop car park", note: "This room is not on this floor. We made the bed anyway." },
    },
    still: {
      title: "Fernhill",
      ask: "Are you still there?",
      yes: "Yes",
      notYet: "Not yet",
      answers: ["Good. Please stay where you are remembered.", "That is all right. We will ask again yesterday."],
    },
    log: {
      title: "Visitors today",
      head: ["name", "in", "out"],
      rows: [
        ["post", "08:55", "08:55"],
        ["M. Aldana", "09:20", "09:05"],
        ["cleaner", "22:10", "21:40"],
        ["M. Aldana", "09:20", "-"],
        ["you", "11:32", "-"],
        ["you", "11:33", "-"],
        ["", "03:00", "03:00"],
      ],
      foot: "Please sign out, even if you stay.",
    },
    way: {
      title: "How to find us",
      steps: [
        "Come in by the front door. There is no front door at present.",
        "Take the stairs up to the 2nd floor, or down to it.",
        "Turn left at the pool. If you reach the pool, you have gone too far.",
        "Do not mind the eye. It is only checking.",
        "We are the last room on the right. The corridor has no last room.",
      ],
    },
    house: "Your house, since the door was handed in.",
    leave: "Leave the building",
    leaveNote: "This one is an ordinary link.",
  },
  es: {
    office: "Edificio Fernhill",
    floor: "Objetos perdidos, 2.º piso",
    menu: ["Inicio", "Encontrado esta semana", "Inicio", "Donde te estacionaste"],
    shout: "dejaste la luz encendida",
    plan: {
      title: "Plano del 2.º piso",
      note: "Este piso tiene 6 salas. Por favor, no las cuentes.",
      here: "estás aquí",
      look: "Mirar dentro de la sala",
    },
    rooms: {
      waiting: { name: "Sala de espera", photo: "Sala de espera vacía; los cuadros de la pared muestran esa misma sala", note: "Los cuadros de la pared son de esta sala. Cada noche se toma uno nuevo." },
      pool: { name: "Piscina", photo: "Piscina cubierta llena de cielo y nubes", note: "Sacamos el agua en primavera. Esto fue lo que entró." },
      classroom: { name: "Salón de clases", photo: "Salón de clases vacío con la misma ventana repetida en la pared", note: "Había dos ventanas cuando te sentabas aquí." },
      stairs: { name: "Escalera (sube)", photo: "Escalera fotografiada al revés", note: "Sube al 2.º piso. Estás en el 2.º piso." },
      bedroom: { name: "Dormitorio", photo: "Dormitorio con un tobogán amarillo que termina en la cama", note: "Lo entregaron con la lámpara todavía tibia. El tobogán no es nuestro." },
      corridor: { name: "Pasillo", photo: "Pasillo de hotel que termina en un jardín", note: "Antes terminaba en una puerta." },
      carpark: { name: "Sin nombre", photo: "Una cama tendida en la azotea vacía de un estacionamiento", note: "Esta sala no está en este piso. Igual tendimos la cama." },
    },
    still: {
      title: "Fernhill",
      ask: "¿Sigues ahí?",
      yes: "Sí",
      notYet: "Todavía no",
      answers: ["Bien. Quédate donde te recuerdan.", "No pasa nada. Volveremos a preguntar ayer."],
    },
    log: {
      title: "Visitas de hoy",
      head: ["nombre", "entra", "sale"],
      rows: [
        ["correo", "08:55", "08:55"],
        ["M. Aldana", "09:20", "09:05"],
        ["limpieza", "22:10", "21:40"],
        ["M. Aldana", "09:20", "-"],
        ["tú", "11:32", "-"],
        ["tú", "11:33", "-"],
        ["", "03:00", "03:00"],
      ],
      foot: "Firma la salida, aunque te quedes.",
    },
    way: {
      title: "Cómo llegar",
      steps: [
        "Entra por la puerta principal. Por ahora no hay puerta principal.",
        "Sube por la escalera al 2.º piso, o baja hasta él.",
        "En la piscina, dobla a la izquierda. Si llegaste a la piscina, te pasaste.",
        "No te preocupes por el ojo. Solo está revisando.",
        "Somos la última sala a la derecha. El pasillo no tiene última sala.",
      ],
    },
    house: "Tu casa, desde que entregaron la puerta.",
    leave: "Salir del edificio",
    leaveNote: "Este es un enlace normal.",
  },
};
