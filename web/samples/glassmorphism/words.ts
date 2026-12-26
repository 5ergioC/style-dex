import type { TemplateWords, Words } from "../words";

/** lumen, the bank of the photo. The hero is the balance and the card is this morning's bread. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "€2,418.60",
    heroLead: "Balance, + €320 this week",
    primary: "Add money",
    secondary: "Send",
    cardTitle: "Bakery Lumbre",
    cardBody: "Today, 08:12",
    specimenHeading: "Statement, in one typeface",
    specimenBody: "Amounts line up, cents included.",
    label: "Send the monthly statement to",
    placeholder: "name@example.com",
    helper: "First of the month, before breakfast.",
  },
  es: {
    heroTitle: "€2.418,60",
    heroLead: "Saldo, + €320 esta semana",
    primary: "Agregar",
    secondary: "Enviar",
    cardTitle: "Panadería Lumbre",
    cardBody: "Hoy, 08:12",
    specimenHeading: "El extracto, en una sola letra",
    specimenBody: "Los montos quedan alineados, con centavos y todo.",
    label: "Enviar el extracto mensual a",
    placeholder: "nombre@ejemplo.com",
    helper: "El primero de cada mes, antes del desayuno.",
  },
};

export const bank: Words<{ menu: string; card: string; holder: string; expires: string; show: string; hide: string; paid: string }> = {
  en: { menu: "Cards · Savings · Help", card: "lumen debit", holder: "Card holder", expires: "Expires", show: "Show the card number", hide: "Hide the card number", paid: "− €6.40" },
  es: { menu: "Tarjetas · Ahorro · Ayuda", card: "lumen débito", holder: "Titular", expires: "Vence", show: "Mostrar el número de la tarjeta", hide: "Ocultar el número de la tarjeta", paid: "− €6,40" },
};
