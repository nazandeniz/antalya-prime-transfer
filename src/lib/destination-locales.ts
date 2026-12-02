import type { Language } from "@/lib/content-types";
import type { Destination } from "@/lib/destinations";

const slugs: Record<"de" | "ru", Record<string, string>> = {
  de: {
    belek: "antalya-flughafentransfer-belek",
    side: "antalya-flughafentransfer-side",
    lara: "antalya-flughafentransfer-lara",
    kemer: "antalya-flughafentransfer-kemer",
    alanya: "antalya-flughafentransfer-alanya",
  },
  ru: {
    belek: "transfer-iz-aeroporta-antalii-v-belek",
    side: "transfer-iz-aeroporta-antalii-v-side",
    lara: "transfer-iz-aeroporta-antalii-v-lara",
    kemer: "transfer-iz-aeroporta-antalii-v-kemer",
    alanya: "transfer-iz-aeroporta-antalii-v-alanyu",
  },
};

export function getDestinationSlug(destination: Destination, lang: Language) {
  if (lang === "tr") return destination.trSlug;
  if (lang === "en") return destination.enSlug;
  return slugs[lang][destination.key];
}

export function getDestinationLocale(destination: Destination, lang: "de" | "ru") {
  const prices = destination.prices;
  const locale = lang === "de" ? "de-DE" : "ru-RU";
  const money = (amount: number) => new Intl.NumberFormat(locale).format(amount);
  if (lang === "de") {
    return {
      title: `Privater Transfer vom Flughafen Antalya nach ${destination.name}`,
      description: `Privater Flughafentransfer vom Flughafen Antalya nach ${destination.name}. Vergleichen Sie Vito-, Maybach- und Minibus-Optionen und fordern Sie Ihr persönliches Angebot an.`,
      intro: `Planen Sie Ihren privaten Transfer vom Flughafen Antalya zu Ihrem Hotel oder Ihrer Unterkunft in ${destination.name}. Teilen Sie uns Reisedatum, Zieladresse und Personenzahl mit, damit wir Fahrzeugverfügbarkeit und Gesamtpreis bestätigen können.`,
      details: [
        `Private Transferanfragen vom Flughafen Antalya zu Hotels und Unterkünften in ${destination.name}`,
        "Vito-, Maybach- und Minibus-Optionen für unterschiedliche Gruppengrößen",
        "Fahrzeug, Verfügbarkeit und Gesamtpreis vor der Buchung bestätigen",
      ],
      faq: [
        { question: `Was kostet ein Transfer vom Flughafen Antalya nach ${destination.name}?`, answer: `Die veröffentlichten Einstiegspreise betragen ${money(prices.vito)} TRY für einen Vito, ${money(prices.maybach)} TRY für einen Maybach und ${money(prices.minibus)} TRY für einen Minibus. Den endgültigen Gesamtpreis bestätigen wir vor der Buchung.` },
        { question: "Welches Fahrzeug kann ich wählen?", answer: "Je nach Gruppengröße stehen Vito, Maybach und Minibus zur Anfrage. Bitte bestätigen Sie die passende Passagier- und Gepäckkapazität vor der Buchung." },
        { question: "Wie kann ich ein Angebot anfordern?", answer: "Senden Sie Reisedatum, Abholort, Zieladresse und Personenzahl über WhatsApp, um Verfügbarkeit und Preis anzufragen." },
      ],
    };
  }
  return {
    title: `Индивидуальный трансфер из аэропорта Антальи в ${destination.name}`,
    description: `Закажите индивидуальный трансфер из аэропорта Антальи в ${destination.name}. Сравните варианты Vito, Maybach и микроавтобус и запросите стоимость поездки.`,
    intro: `Запланируйте индивидуальный трансфер из аэропорта Антальи до отеля или места проживания в районе ${destination.name}. Отправьте дату поездки, точный адрес и количество пассажиров, чтобы уточнить наличие автомобиля и итоговую стоимость.`,
    details: [
      `Индивидуальные поездки из аэропорта Антальи к отелям и местам проживания в районе ${destination.name}`,
      "Автомобили Vito, Maybach и микроавтобусы для групп разного размера",
      "Подтверждение автомобиля, наличия и полной стоимости до бронирования",
    ],
    faq: [
      { question: `Сколько стоит трансфер из аэропорта Антальи в ${destination.name}?`, answer: `Начальная стоимость составляет ${money(prices.vito)} TRY для Vito, ${money(prices.maybach)} TRY для Maybach и ${money(prices.minibus)} TRY для микроавтобуса. Итоговую стоимость подтвердим до бронирования.` },
      { question: "Какой автомобиль можно выбрать?", answer: "Можно запросить Vito, Maybach или микроавтобус. Перед бронированием уточните вместимость для пассажиров и багажа." },
      { question: "Как запросить предложение?", answer: "Отправьте дату поездки, место отправления, адрес назначения и количество пассажиров через WhatsApp." },
    ],
  };
}
