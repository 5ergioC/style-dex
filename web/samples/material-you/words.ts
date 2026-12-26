import type { TemplateWords, Words } from "../words";

/** Teo's trip app on the morning before Lisbon, as in the photo. The hero is the trip card. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Lisbon in May",
    heroLead: "4 days, 3 bookings confirmed",
    primary: "Open trip",
    secondary: "Invite",
    cardTitle: "Packing list",
    cardBody: "12 of 18 packed. Still missing: charger, swimsuit, the good umbrella.",
    specimenHeading: "Restaurant notes",
    specimenBody: "Seven places to try in Alfama",
    label: "Budget",
    placeholder: "name@example.com",
    helper: "€640 left this month. Send the summary to someone who will notice.",
  },
  es: {
    heroTitle: "Lisboa en mayo",
    heroLead: "4 días, 3 reservas confirmadas",
    primary: "Abrir viaje",
    secondary: "Invitar",
    cardTitle: "Lista de equipaje",
    cardBody: "12 de 18 cosas listas. Faltan: cargador, traje de baño, el paraguas bueno.",
    specimenHeading: "Notas de restaurantes",
    specimenBody: "Siete lugares para probar en Alfama",
    label: "Presupuesto",
    placeholder: "nombre@ejemplo.com",
    helper: "Quedan 640 € este mes. Mándale el resumen a alguien que lo note.",
  },
};

export const planner: Words<{
  compose: string;
  places: { name: string; title: string }[];
  search: string;
  filter: string;
  chips: string[];
  soon: string;
  events: { day: string; what: string; when: string }[];
}> = {
  en: {
    compose: "Send the budget",
    places: [
      { name: "Today", title: "Good morning, Teo" },
      { name: "Plans", title: "One trip, three lists" },
      { name: "Saved", title: "Saved for later" },
    ],
    search: "Search trips and notes",
    filter: "Show",
    chips: ["All", "Trips", "Notes", "Lists"],
    soon: "Coming up",
    events: [
      { day: "12", what: "Flight to Lisbon", when: "Thu, 07:40" },
      { day: "14", what: "Tram tour", when: "Sat, 10:00" },
    ],
  },
  es: {
    compose: "Enviar el presupuesto",
    places: [
      { name: "Hoy", title: "Buenos días, Teo" },
      { name: "Planes", title: "Un viaje, tres listas" },
      { name: "Guardado", title: "Guardado para después" },
    ],
    search: "Buscar viajes y notas",
    filter: "Mostrar",
    chips: ["Todo", "Viajes", "Notas", "Listas"],
    soon: "Lo que viene",
    events: [
      { day: "12", what: "Vuelo a Lisboa", when: "Jue, 07:40" },
      { day: "14", what: "Paseo en tranvía", when: "Sáb, 10:00" },
    ],
  },
};
