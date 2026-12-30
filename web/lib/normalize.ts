/** Lower case and without accents, to compare what someone types with a name. */
export const normalize = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
