// Tarifas de envio a domicilio por colonia y horario.
// Para cambiar precios o agregar colonias, edita solo este archivo.

export type DeliveryWindowId = "day" | "night";

export type DeliveryWindow = {
  id: DeliveryWindowId;
  label: string;
  /** Hora de inicio (formato 24 h, incluida). */
  start: number;
  /** Hora de fin (formato 24 h, excluida). */
  end: number;
};

export const DELIVERY_WINDOWS: DeliveryWindow[] = [
  { id: "day", label: "1:00 a 6:00 p.m.", start: 13, end: 18 },
  { id: "night", label: "6:00 a 8:00 p.m.", start: 18, end: 20 },
];

export type DeliveryZone = {
  name: string;
  /** Costo de 1:00 a 6:00 p.m. */
  day: number;
  /** Costo de 6:00 a 8:00 p.m. Si no se indica, se cobra el costo de dia. */
  night?: number;
};

export const DELIVERY_ZONES: DeliveryZone[] = [
  { name: "Sarabia", day: 35 },
  { name: "Cañada", day: 35 },
  { name: "Refugio", day: 35 },
  { name: "San Rafael", day: 35 },
  { name: "Calvario", day: 35 },
  { name: "Xahuaxolco", day: 35 },
  { name: "Mirador", day: 35 },
  { name: "Guarneros", day: 35 },
  { name: "Palmar", day: 35 },
  { name: "San Pedro", day: 35 },
  { name: "Infonavit", day: 35 },
  { name: "Fonapo", day: 35 },
  { name: "Herradura", day: 35 },
  { name: "Federados", day: 40 },
  { name: "Espejel", day: 40 },
  { name: "Volcanes", day: 40, night: 45 },
  { name: "La Joya", day: 40, night: 45 },
  { name: "Nazaret", day: 40, night: 45 },
  { name: "Calpulli", day: 40 },
  { name: "Belén", day: 40, night: 45 },
  { name: "Hospital", day: 40, night: 45 },
];

/** Valor del select para colonias que no estan en la lista. */
export const OTHER_ZONE = "__other__";

const TIME_ZONE = "America/Mexico_City";

/** Ventana de entrega vigente segun la hora de Mexico, o null si esta fuera de horario. */
export function getCurrentWindow(date: Date = new Date()): DeliveryWindow | null {
  const hour = Number(
    new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: TIME_ZONE }).format(date)
  );
  return DELIVERY_WINDOWS.find((w) => hour >= w.start && hour < w.end) ?? null;
}

export function findZone(name: string): DeliveryZone | undefined {
  return DELIVERY_ZONES.find((z) => z.name === name);
}

/** Costo de envio de una colonia en la ventana dada (fuera de horario se usa el costo de dia). */
export function getZoneCost(zone: DeliveryZone, windowId: DeliveryWindowId | undefined): number {
  return windowId === "night" ? zone.night ?? zone.day : zone.day;
}

/** Colonias y costo para mostrar la tabla de una ventana, agrupadas por precio. */
export function getRatesByWindow(windowId: DeliveryWindowId): { price: number; zones: string[] }[] {
  const groups = new Map<number, string[]>();
  for (const zone of DELIVERY_ZONES) {
    const price = getZoneCost(zone, windowId);
    groups.set(price, [...(groups.get(price) ?? []), zone.name]);
  }
  return [...groups.entries()].sort(([a], [b]) => a - b).map(([price, zones]) => ({ price, zones }));
}

export const formatMoney = (value: number) => `$${value.toFixed(2)}`;
