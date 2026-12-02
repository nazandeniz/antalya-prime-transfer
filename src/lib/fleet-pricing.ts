export type SiteLanguage = "tr" | "en" | "de" | "ru";
export type FleetVehicleKey = "vito" | "maybach" | "minibus";

/** Shared vehicle capacities used by both language versions. */
export const fleetVehicleSpecs = {
  vito: { passengers: "1–6", suitcases: 6 },
  maybach: { passengers: "1–4", suitcases: 6 },
  minibus: { passengers: "1–16", suitcases: 12 },
} as const;

type AirportPriceRow = {
  destination: string;
  vito: number;
  maybach: number;
  minibus: number;
};

/** Canonical prices. Both / and /en/ render these exact TL amounts. */
const airportPrices: readonly AirportPriceRow[] = [
  { destination: 'Aksu', vito: 1500, maybach: 2000, minibus: 2300 },
  { destination: 'Muratpaşa', vito: 1500, maybach: 2000, minibus: 2300 },
  { destination: 'Kepez', vito: 1500, maybach: 2000, minibus: 2300 },
  { destination: 'Kundu', vito: 1600, maybach: 2100, minibus: 2400 },
  { destination: 'Lara', vito: 1600, maybach: 2100, minibus: 2400 },
  { destination: 'Konyaaltı', vito: 1700, maybach: 2200, minibus: 2500 },
  { destination: 'Döşemealtı', vito: 1800, maybach: 2300, minibus: 2600 },
  { destination: 'Serik', vito: 2000, maybach: 2500, minibus: 2800 },
  { destination: 'Belek', vito: 2200, maybach: 2700, minibus: 3600 },
  { destination: 'Kemer', vito: 2500, maybach: 3100, minibus: 4200 },
  { destination: 'Beldibi', vito: 2500, maybach: 3100, minibus: 4200 },
  { destination: 'Göynük', vito: 2600, maybach: 3300, minibus: 4400 },
  { destination: 'Manavgat', vito: 2700, maybach: 3400, minibus: 4600 },
  { destination: 'Side', vito: 2900, maybach: 3600, minibus: 4800 },
  { destination: 'Evrenseki', vito: 3100, maybach: 3800, minibus: 5100 },
  { destination: 'Korkuteli', vito: 3100, maybach: 3800, minibus: 5100 },
  { destination: 'Çıralı', vito: 3300, maybach: 4100, minibus: 5300 },
  { destination: 'Kumluca', vito: 3600, maybach: 4600, minibus: 5700 },
  { destination: 'Alanya', vito: 4600, maybach: 5500, minibus: 7200 },
  { destination: 'Avsallar', vito: 4800, maybach: 5900, minibus: 7400 },
  { destination: 'Mahmutlar', vito: 5100, maybach: 6100, minibus: 7800 },
  { destination: 'Finike', vito: 5100, maybach: 6100, minibus: 8100 },
  { destination: 'Elmalı', vito: 4600, maybach: 5400, minibus: 7200 },
  { destination: 'Akseki', vito: 4800, maybach: 6000, minibus: 7400 },
  { destination: 'Gazipaşa', vito: 5300, maybach: 6500, minibus: 8100 },
  { destination: 'Gündoğmuş', vito: 5300, maybach: 6500, minibus: 8100 },
  { destination: 'Demre', vito: 5700, maybach: 7000, minibus: 8800 },
  { destination: 'İbradı', vito: 5900, maybach: 7300, minibus: 9100 },
  { destination: 'Kaş', vito: 7400, maybach: 9400, minibus: 11200 },
];


/** Read route landing-page prices from the same canonical table used by the homepage. */
export function getAirportDestinationPrices(
  destination: string,
): Record<FleetVehicleKey, number> {
  const row = airportPrices.find((item) => item.destination === destination);
  if (!row) {
    throw new Error(`No canonical airport transfer prices found for destination: ${destination}`);
  }

  return { vito: row.vito, maybach: row.maybach, minibus: row.minibus };
}

export function formatFleetPriceList(
  vehicle: FleetVehicleKey,
  language: SiteLanguage,
): string {
  const lines = airportPrices.map(({ destination, ...prices }) => {
    const amount = new Intl.NumberFormat(
      ({ tr: "tr-TR", en: "en-US", de: "de-DE", ru: "ru-RU" })[language],
    ).format(prices[vehicle]);

    if (language === "tr") return `Antalya Havalimanı → ${destination}: ${amount} TL`;
    if (language === "de") return `Flughafen Antalya → ${destination}: ab ${amount} TRY`;
    if (language === "ru") return `Аэропорт Антальи → ${destination}: от ${amount} TRY`;
    return `Antalya Airport → ${destination}: from ${amount} TRY`;
  });

  lines.push(({ tr: "Başlangıç fiyatlarıdır.", en: "Starting prices.", de: "Es gelten Einstiegspreise.", ru: "Указаны начальные цены." })[language]);
  return lines.join("\n");
}

export type TransferLocation = {
  value: string;
  tr: string;
  en: string;
  de: string;
  ru: string;
};

/**
 * All price-listed destinations are generated from the canonical price table.
 * Kadriye and Boğazkent remain available as quote-only destinations.
 */
export const transferLocations: readonly TransferLocation[] = [
  { value: "Antalya Airport", tr: "Antalya Havalimanı", en: "Antalya Airport", de: "Flughafen Antalya", ru: "Аэропорт Антальи" },
  { value: "Antalya City Center", tr: "Antalya Şehir Merkezi", en: "Antalya City Center", de: "Stadtzentrum Antalya", ru: "Центр Антальи" },
  ...airportPrices.map(({ destination }) => ({
    value: destination,
    tr: destination,
    en: destination,
    de: destination,
    ru: destination,
  })),
  { value: "Kadriye", tr: "Kadriye", en: "Kadriye", de: "Kadriye", ru: "Кадрие" },
  { value: "Boğazkent", tr: "Boğazkent", en: "Boğazkent", de: "Boğazkent", ru: "Богазкент" },
];
