import type { TemplateWords, Words } from "../words";

/** Replaces the shared template texts on this style's own page. The compare page keeps the shared ones. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Big tide tonight. Move small boats by six.",
    heroLead: "High water at Hesk Quay is 4.9 m at 21:12, half a metre over the steps. Take dinghies and nets off the slip.",
    primary: "Find a berth",
    secondary: "Call the watch",
    cardTitle: "Light out on Little Gannet",
    cardBody: "The red light on the north rock has been dark since Tuesday. Pass well to the west until the keeper can row out.",
    specimenHeading: "Bold for what moves.",
    specimenBody: "Plain for what stays put.",
    label: "Tide mail",
    placeholder: "you@boat.example",
    helper: "One message when your quay will flood.",
  },
  es: {
    heroTitle: "Marea grande hoy. Muevan los botes antes de las seis.",
    heroLead: "La pleamar en Hesk Quay será de 4,9 m a las 21:12, medio metro sobre los escalones. Saquen botes y redes de la rampa.",
    primary: "Pedir amarre",
    secondary: "Llamar al 12",
    cardTitle: "Sin luz en Little Gannet",
    cardBody: "La luz roja de la roca norte está apagada desde el martes. Pasen bien al oeste hasta que el farero pueda ir a remo.",
    specimenHeading: "Negrita: lo que se mueve.",
    specimenBody: "Normal: lo que se queda.",
    label: "Aviso de marea",
    placeholder: "tu@barco.example",
    helper: "Un mensaje cuando tu muelle se vaya a inundar.",
  },
};

type WatchWords = {
  place: string;
  today: string;
  channel: string;
  ports: string;
  portColumns: [string, string, string];
  flooded: string;
  chart: string;
  chartNote: string;
  tide: string;
  dayPicker: string;
  days: [string, string, string];
  metres: string;
  quay: string;
  nextHigh: string;
  waiting: (hours: number, minutes: number) => string;
  high: string;
  now: string;
  boats: string;
  boatColumns: [string, string, string, string];
  ferry: string;
  late: string;
  boatsNote: string;
  weather: string;
  wind: string;
  moon: string;
  weatherLines: [string, string];
  radio: string;
  radioNote: string;
  watch: string;
  /** Time, speaker (empty for the watch itself) and what was said, oldest first. */
  calls: [string, string, string][];
  notice: string;
  labels: string;
  /** The light's rhythm as charted, and as it is tonight. */
  charted: string;
  tonight: string;
  keys: [string, string][];
};

export const watch: Words<WatchWords> = {
  en: {
    place: "harbour watch for Hesk Sound",
    today: "Fri 14:32",
    channel: "channel 12 open",
    ports: "Ports",
    portColumns: ["port", "now", "next high"],
    flooded: "over the quay",
    chart: "Hesk Sound",
    chartNote: "ferry course",
    tide: "Tide",
    dayPicker: "Day",
    days: ["Fri", "Sat", "Sun"],
    metres: "metres",
    quay: "quay",
    nextHigh: "next high water",
    waiting: (hours, minutes) => `in ${hours} h ${minutes} min`,
    high: "high",
    now: "now",
    boats: "Boats",
    boatColumns: ["due", "boat", "port", "berth"],
    ferry: "Corrow ferry",
    late: "late",
    boatsNote: "9 of 23",
    weather: "Weather",
    wind: "wind, knots",
    moon: "moon",
    weatherLines: ["South-west 14, up to 27 by dawn", "Full moon, up at 15:58"],
    radio: "Radio",
    radioNote: "7 of 212",
    watch: "Watch",
    calls: [
      ["13:48", "Gudrun", "Two lobster pots adrift off Mewstane, orange floats."],
      ["13:51", "", "Thank you Gudrun. Marked on the chart."],
      ["14:07", "Corrow ferry", "Leaving with 31 people and a piano."],
      ["14:09", "", "Say again the last part?"],
      ["14:09", "Corrow ferry", "A piano."],
      ["14:26", "Quiet Otto", "Can I leave her on the slip tonight?"],
      ["14:27", "", "No, Otto. Not tonight."],
    ],
    notice: "Notice 41",
    labels: "Label printer",
    charted: "chart",
    tonight: "tonight",
    keys: [["↑↓", "choose a port"], ["Tab", "next pane"], ["Click", "works too"]],
  },
  es: {
    place: "guardia del puerto, Hesk Sound",
    today: "vie 14:32",
    channel: "canal 12 libre",
    ports: "Puertos",
    portColumns: ["puerto", "ahora", "pleamar"],
    flooded: "sobre el muelle",
    chart: "Hesk Sound",
    chartNote: "ruta del ferry",
    tide: "Marea",
    dayPicker: "Día",
    days: ["vie", "sáb", "dom"],
    metres: "metros",
    quay: "muro",
    nextHigh: "próxima pleamar",
    waiting: (hours, minutes) => `en ${hours} h ${minutes} min`,
    high: "alta",
    now: "ahora",
    boats: "Barcos",
    boatColumns: ["hora", "barco", "puerto", "muelle"],
    ferry: "Ferry Corrow",
    late: "tarde",
    boatsNote: "9 de 23",
    weather: "Tiempo",
    wind: "viento, nudos",
    moon: "luna",
    weatherLines: ["Suroeste 14, sube a 27 al alba", "Luna llena, sale a las 15:58"],
    radio: "Radio",
    radioNote: "7 de 212",
    watch: "Guardia",
    calls: [
      ["13:48", "Gudrun", "Dos nasas a la deriva cerca de Mewstane, boyas naranjas."],
      ["13:51", "", "Gracias, Gudrun. Ya están en la carta."],
      ["14:07", "Ferry Corrow", "Salimos con 31 personas y un piano."],
      ["14:09", "", "¿Puede repetir lo último?"],
      ["14:09", "Ferry Corrow", "Un piano."],
      ["14:26", "Quiet Otto", "¿Puedo dejarlo en la rampa esta noche?"],
      ["14:27", "", "No, Otto. Esta noche no."],
    ],
    notice: "Aviso 41",
    labels: "Etiquetadora",
    charted: "carta",
    tonight: "hoy",
    keys: [["↑↓", "elegir puerto"], ["Tab", "siguiente panel"], ["Clic", "también sirve"]],
  },
};
