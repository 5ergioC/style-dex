import type { TemplateWords, Words } from "../words";

/** pantry, a mail relay under Ilse's desk. She is fairly sure that somebody has moved into it, and is being polite. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "there is somebody in the pantry",
    heroLead:
      "pantry is a mail relay. It sits under my desk and passes other people's letters along at night. Since October it has been keeping a few of its own. I have not reported it. Whoever they are, they are tidy, and they fixed the clock.",
    primary: "Go in quietly",
    secondary: "Leave a light on",
    cardTitle: "why I don't switch it off",
    cardBody:
      "On the 9th I pulled the plug to clean the fan. When it came back there was a new file, one byte long. It said: k. I have apologised. Now I ask before I dust. If your letter arrives with a comma corrected, that was not me.",
    specimenHeading: "the letters it prefers",
    specimenBody: "It deleted every other typeface. I did not ask why.",
    label: "leave an address",
    placeholder: "you@yourhouse.example",
    helper: "I write once a month, if anything has moved.",
  },
  es: {
    heroTitle: "hay alguien en la despensa",
    heroLead:
      "pantry es un servidor de correo. Está debajo de mi escritorio y de noche reparte cartas ajenas. Desde octubre se queda con algunas propias. No lo he denunciado. Sea quien sea, es una visita ordenada, y arregló el reloj.",
    primary: "Entrar sin ruido",
    secondary: "Dejar una luz",
    cardTitle: "por qué no lo apago",
    cardBody:
      "El día 9 lo desenchufé para limpiar el ventilador. Al volver había un archivo nuevo, de un solo byte. Decía: k. Ya pedí disculpas. Ahora pregunto antes de sacudir el polvo. Si tu carta llega con una coma corregida, no fui yo.",
    specimenHeading: "las letras que prefiere",
    specimenBody: "Borró todas las demás. No pregunté por qué.",
    label: "deja una dirección",
    placeholder: "tu@tucasa.example",
    helper: "Escribo una vez al mes, si algo se movió.",
  },
};

type Line = { at: string; who: "ilse" | "pantry"; text: string };
/** One entry of the directory: depth in the tree, name, and the remark beside it. */
type Entry = [depth: number, name: string, remark?: string];

type Page = {
  keeper: string;
  menu: string[];
  chatTitle: string;
  chat: Line[];
  chatNote: string;
  treeTitle: string;
  tree: Entry[];
  logTitle: string;
  log: string[];
  humTitle: string;
  hum: string;
  stillsTitle: string;
  stillsNote: string;
  handshakeTitle: string;
  you: string;
  hello: string;
  nobody: string;
  dumpTitle: string;
  windowTitle: string;
  nodeTitle: string;
};

export const page: Words<Page> = {
  en: {
    keeper: "kept by ilse, third floor, north side",
    menu: ["letters", "fans", "weather", "upstairs"],
    chatTitle: "talk : pantry",
    chat: [
      { at: "03:58:02", who: "pantry", text: "because you breathe" },
      { at: "03:58:20", who: "ilse", text: "why is the window wet on the inside" },
      { at: "03:59:11", who: "pantry", text: "one. you counted the coat" },
      { at: "03:59:31", who: "ilse", text: "how many of you are in there" },
      { at: "04:00:05", who: "pantry", text: "no. go to bed" },
      { at: "04:00:40", who: "ilse", text: "should I be worried" },
      { at: "04:12:00", who: "pantry", text: "somebody is reading this. say hello" },
    ],
    chatNote: "I checked the clock twice. It is right.",
    treeTitle: "/pantry",
    tree: [
      [0, "letters", "214 waiting"],
      [0, "fans", "2 of 3"],
      [0, "ilse"],
      [1, "notes.txt"],
      [1, "dreams.txt", "not mine"],
      [0, "upstairs", "there is no upstairs"],
      [1, "chair"],
      [1, "lamp", "on"],
      [1, "coat", "damp"],
      [0, ".you", "opened just now"],
    ],
    logTitle: "traffic",
    log: ["04:11:52 north > pantry 2 KB", "04:11:57 pantry > south 2 KB", "04:12:00 pantry > pantry 1 B", "04:12:00 pantry > pantry 1 B", "04:12:01 desk > pantry 0 B", "         desk is not a machine", "04:12:09 north > pantry 4 KB"],
    humTitle: "fan 2, listening",
    hum: "somebody breathes in at 0:07",
    stillsTitle: "ceiling camera, the 14th",
    stillsNote: "I went to bed at two.",
    handshakeTitle: "the greeting",
    you: "you",
    hello: "hello",
    nobody: "?",
    dumpTitle: "memory, 04:12",
    windowTitle: "north",
    nodeTitle: "pantry, as it is",
  },
  es: {
    keeper: "al cuidado de ilse, tercer piso, lado norte",
    menu: ["cartas", "ventiladores", "clima", "arriba"],
    chatTitle: "charla : pantry",
    chat: [
      { at: "03:58:02", who: "pantry", text: "porque respiras" },
      { at: "03:58:20", who: "ilse", text: "por qué la ventana está mojada por dentro" },
      { at: "03:59:11", who: "pantry", text: "uno. contaste el abrigo" },
      { at: "03:59:31", who: "ilse", text: "cuántos son ahí adentro" },
      { at: "04:00:05", who: "pantry", text: "no. ve a dormir" },
      { at: "04:00:40", who: "ilse", text: "debería preocuparme" },
      { at: "04:12:00", who: "pantry", text: "alguien está leyendo esto. saluda" },
    ],
    chatNote: "Revisé el reloj dos veces. Está bien.",
    treeTitle: "/pantry",
    tree: [
      [0, "cartas", "214 en espera"],
      [0, "ventiladores", "2 de 3"],
      [0, "ilse"],
      [1, "notas.txt"],
      [1, "sueños.txt", "no es mío"],
      [0, "arriba", "no hay piso de arriba"],
      [1, "silla"],
      [1, "lámpara", "encendida"],
      [1, "abrigo", "húmedo"],
      [0, ".tú", "abierto ahora mismo"],
    ],
    logTitle: "tráfico",
    log: ["04:11:52 norte > pantry 2 KB", "04:11:57 pantry > sur 2 KB", "04:12:00 pantry > pantry 1 B", "04:12:00 pantry > pantry 1 B", "04:12:01 mesa > pantry 0 B", "         mesa no es una máquina", "04:12:09 norte > pantry 4 KB"],
    humTitle: "ventilador 2",
    hum: "alguien toma aire en 0:07",
    stillsTitle: "cámara del techo, día 14",
    stillsNote: "Me acosté a las dos.",
    handshakeTitle: "el saludo",
    you: "tú",
    hello: "hola",
    nobody: "?",
    dumpTitle: "memoria, 04:12",
    windowTitle: "norte",
    nodeTitle: "pantry, tal cual",
  },
};
