import type { TemplateWords, Words } from "../words";

/** Kinetic Gallery, showing paintings that seem to move. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Moving\nStill",
    heroLead: "Paintings that seem to swell, ripple and turn while you stand still.",
    primary: "Book a slot",
    secondary: "See the rooms",
    cardTitle: "Room 2, the wide one",
    cardBody: "Start at the far wall and walk in slowly. Around the fourth step the floor stops feeling flat.",
    specimenHeading: "Benches in every room",
    specimenBody: "Look at your shoes for a minute. It helps.",
    label: "Where do we send the ticket?",
    placeholder: "you@example.com",
    helper: "Slots are twenty minutes. Most people need ten.",
  },
  es: {
    heroTitle: "Quietud\nmóvil",
    heroLead: "Pinturas que parecen hincharse, ondular y girar mientras tú no te mueves.",
    primary: "Reservar turno",
    secondary: "Ver las salas",
    cardTitle: "Sala 2, la ancha",
    cardBody: "Empieza en la pared del fondo y acércate despacio. Al cuarto paso el piso deja de sentirse plano.",
    specimenHeading: "Hay bancas en cada sala",
    specimenBody: "Mírate los zapatos un minuto. Ayuda.",
    label: "¿A dónde enviamos la entrada?",
    placeholder: "tu@ejemplo.com",
    helper: "Los turnos son de veinte minutos. A casi todos les bastan diez.",
  },
};

/** Labels on the gallery's wall. */
export const page: Words<{ brand: string; nav: string; now: string }> = {
  en: { brand: "Kinetic Gallery", nav: "Exhibitions · Visit", now: "Now showing" },
  es: { brand: "Galería Cinética", nav: "Muestras · Visita", now: "En sala" },
};
