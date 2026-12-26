import type { TemplateWords, Words } from "../words";

/** Meshwork connects the devices of a building or a field. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Every device,\none network",
    heroLead: "Connect sensors, gateways and dashboards with a single secure mesh.",
    primary: "Request access",
    secondary: "Read the docs",
    cardTitle: "If one goes down",
    cardBody: "Its neighbours notice in two seconds and pass the messages around it. You get one alert with the name of the shelf it is on.",
    specimenHeading: "4,096 devices per mesh",
    specimenBody: "Two years on a coin battery.",
    label: "Where should we send the kit?",
    placeholder: "you@yourplant.example",
    helper: "Three sensors and a gateway, on loan for a month.",
  },
  es: {
    heroTitle: "Mil equipos,\nuna sola red",
    heroLead: "Conecta sensores, puertas de enlace y tableros con una sola malla segura.",
    primary: "Pedir acceso",
    secondary: "Leer la guía",
    cardTitle: "Si uno se cae",
    cardBody: "Sus vecinos lo notan en dos segundos y pasan los mensajes por otro lado. A ti te llega una sola alerta, con el nombre del estante donde está.",
    specimenHeading: "4.096 equipos por malla",
    specimenBody: "Dos años con una pila de botón.",
    label: "¿A dónde mandamos el kit?",
    placeholder: "tu@tuplanta.example",
    helper: "Tres sensores y una puerta de enlace, prestados por un mes.",
  },
};

export const page: Words<{ nav: string }> = {
  en: { nav: "Platform · Customers · Docs" },
  es: { nav: "Plataforma · Clientes · Docs" },
};
