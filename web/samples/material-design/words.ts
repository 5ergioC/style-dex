import type { TemplateWords, Words } from "../words";

/** The mail client of the photo, on the week of a train trip to Porto. The hero is the trip card. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Porto",
    heroLead: "Train 4:05 pm, coach 6, seat 42. Check-in opens two hours before.",
    primary: "Open",
    secondary: "Share",
    cardTitle: "Tomás left a comment",
    cardBody: "Page 3 is almost there. The map still shows the old tram stop, and the bakery closes on Mondays, not Sundays.",
    specimenHeading: "Roboto, reading size",
    specimenBody: "Change it in Settings, Display.",
    label: "New message to",
    placeholder: "name@example.com",
    helper: "Drafts save themselves every few seconds.",
  },
  es: {
    heroTitle: "Oporto",
    heroLead: "Tren 16:05, vagón 6, asiento 42. El registro abre dos horas antes.",
    primary: "Abrir",
    secondary: "Compartir",
    cardTitle: "Tomás dejó un comentario",
    cardBody: "La página 3 ya casi está. El mapa todavía muestra la parada vieja del tranvía, y la panadería cierra los lunes, no los domingos.",
    specimenHeading: "Roboto, tamaño de lectura",
    specimenBody: "Se cambia en Ajustes, Pantalla.",
    label: "Mensaje nuevo para",
    placeholder: "nombre@ejemplo.com",
    helper: "Los borradores se guardan solos cada pocos segundos.",
  },
};

export type Folder = "inbox" | "starred" | "sent" | "drafts" | "travel" | "receipts";
type Mail = { id: string; from: string; subject: string; time: string; tint: string; in: Folder[] };

export const mail: Words<{
  folders: Record<Folder, string>;
  labels: string;
  menu: string;
  search: string;
  compose: string;
  archive: string;
  archived: string;
  undo: string;
  empty: string;
  mails: Mail[];
}> = {
  en: {
    folders: { inbox: "Inbox", starred: "Starred", sent: "Sent", drafts: "Drafts", travel: "Travel", receipts: "Receipts" },
    labels: "Labels",
    menu: "Show or hide folders",
    search: "Search mail",
    compose: "Write a message",
    archive: "Archive",
    archived: "Conversation archived",
    undo: "Undo",
    empty: "Nothing here. Enjoy it.",
    mails: [
      { id: "bike", from: "Bike shop", subject: "Your back wheel is ready", time: "10:02", tint: "#546e7a", in: ["inbox"] },
      { id: "lucia", from: "Lucía Ferrer", subject: "Tickets for Saturday are confirmed", time: "9:41", tint: "#7e57c2", in: ["inbox", "starred"] },
      { id: "tomas", from: "Tomás Okafor", subject: "Draft of the brochure, page 3", time: "8:15", tint: "#00796b", in: ["inbox"] },
      { id: "rail", from: "Rail Pass", subject: "Your trip to Porto, 12 June", time: "Mon", tint: "#c4460a", in: ["inbox", "starred", "travel", "receipts"] },
      { id: "anna", from: "Anna Kowalski", subject: "Photos from the weekend", time: "Sun", tint: "#5160b4", in: ["inbox"] },
      { id: "hotel", from: "Casa do Largo", subject: "Room 9 has the balcony", time: "Fri", tint: "#6d4c41", in: ["travel", "receipts"] },
      { id: "me", from: "Me", subject: "Is the balcony one still free?", time: "Fri", tint: "#d81b60", in: ["sent", "travel"] },
      { id: "draft", from: "To Anna", subject: "I look asleep in all of th", time: "Sun", tint: "#616161", in: ["drafts"] },
    ],
  },
  es: {
    folders: { inbox: "Recibidos", starred: "Destacados", sent: "Enviados", drafts: "Borradores", travel: "Viajes", receipts: "Recibos" },
    labels: "Etiquetas",
    menu: "Mostrar u ocultar carpetas",
    search: "Buscar",
    compose: "Escribir un mensaje",
    archive: "Archivar",
    archived: "Conversación archivada",
    undo: "Deshacer",
    empty: "Aquí no hay nada. Disfrútalo.",
    mails: [
      { id: "bike", from: "Taller de bicis", subject: "Tu rueda de atrás está lista", time: "10:02", tint: "#546e7a", in: ["inbox"] },
      { id: "lucia", from: "Lucía Ferrer", subject: "Las entradas del sábado están listas", time: "9:41", tint: "#7e57c2", in: ["inbox", "starred"] },
      { id: "tomas", from: "Tomás Okafor", subject: "Borrador del folleto, página 3", time: "8:15", tint: "#00796b", in: ["inbox"] },
      { id: "rail", from: "Rail Pass", subject: "Tu viaje a Oporto, 12 de junio", time: "Lun", tint: "#c4460a", in: ["inbox", "starred", "travel", "receipts"] },
      { id: "anna", from: "Anna Kowalski", subject: "Fotos del fin de semana", time: "Dom", tint: "#5160b4", in: ["inbox"] },
      { id: "hotel", from: "Casa do Largo", subject: "La habitación 9 tiene balcón", time: "Vie", tint: "#6d4c41", in: ["travel", "receipts"] },
      { id: "me", from: "Yo", subject: "¿Sigue libre la del balcón?", time: "Vie", tint: "#d81b60", in: ["sent", "travel"] },
      { id: "draft", from: "Para Anna", subject: "En todas parezco dormid", time: "Dom", tint: "#616161", in: ["drafts"] },
    ],
  },
};
