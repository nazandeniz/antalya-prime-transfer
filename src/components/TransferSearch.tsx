"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, CalendarDays, MapPin, Search, Users } from "lucide-react";
import { transferLocations } from "@/lib/fleet-pricing";
import type { Language } from "@/lib/content-types";
import { trackEvent } from "@/lib/analytics";

type TransferSearchProps = {
  phone: string;
  lang: Language;
};

const copy = {
  tr: {
    title: "Transferini Bul",
    subtitle: "Güzergâhını seç ve sana özel transfer teklifi iste.",
    pickup: "Nereden / Alış",
    pickupPlaceholder: "Alış noktası seçin",
    dropoff: "Nereye / Varış",
    dropoffPlaceholder: "Varış noktası seçin",
    date: "Transfer Tarihi",
    dateMessage: "Transfer tarihi",
    dateRequired: "Lütfen transfer tarihini seçin.",
    datePast: "Geçmiş bir tarih seçemezsiniz.",
    passengers: "Yolcu Sayısı",
    passenger: "Yolcu",
    search: "Ara",
    required: "Lütfen alış ve varış noktalarını seçin.",
    same: "Alış ve varış noktaları farklı olmalıdır.",
    note: "Talebiniz WhatsApp üzerinden iletilir. Müsaitlik ve kesin fiyat ekibimiz tarafından onaylanır.",
    message: "Merhaba, özel transfer için fiyat ve müsaitlik bilgisi almak istiyorum.",
    pickupMessage: "Alış noktası",
    dropoffMessage: "Varış noktası",
    passengerMessage: "Yolcu sayısı",
    priceRequest: "Müsaitlik ve toplam fiyat bilgisini paylaşabilir misiniz?",
    swap: "Alış ve varış noktalarını değiştir",
  },
  en: {
    title: "Find Your Transfer",
    subtitle: "Choose your route and request a personalised transfer quote.",
    pickup: "From / Pick-up",
    pickupPlaceholder: "Select pick-up",
    dropoff: "To / Drop-off",
    dropoffPlaceholder: "Select destination",
    date: "Transfer Date",
    dateMessage: "Transfer date",
    dateRequired: "Please select your transfer date.",
    datePast: "Please choose today or a future date.",
    passengers: "Passengers",
    passenger: "Passenger",
    search: "Search",
    required: "Please select both pick-up and drop-off locations.",
    same: "Pick-up and drop-off locations must be different.",
    note: "Your request will be sent via WhatsApp. Availability and final price are confirmed by our team.",
    message: "Hello, I would like to request a private transfer.",
    pickupMessage: "Pick-up",
    dropoffMessage: "Drop-off",
    passengerMessage: "Passengers",
    priceRequest: "Please share availability and the total price.",
    swap: "Swap pick-up and drop-off locations",
  },
  de: {
    title: "Finden Sie Ihren Transfer", subtitle: "Wählen Sie Ihre Route und fordern Sie ein persönliches Angebot an.",
    pickup: "Abholort", pickupPlaceholder: "Abholort auswählen", dropoff: "Zielort", dropoffPlaceholder: "Zielort auswählen",
    date: "Transferdatum", dateMessage: "Transferdatum", dateRequired: "Bitte wählen Sie ein Transferdatum.",
    datePast: "Bitte wählen Sie heute oder ein zukünftiges Datum.", passengers: "Fahrgäste", passenger: "Fahrgast",
    search: "Angebot anfragen", required: "Bitte wählen Sie Abhol- und Zielort.", same: "Abhol- und Zielort müssen unterschiedlich sein.",
    note: "Ihre Anfrage wird über WhatsApp gesendet. Verfügbarkeit und Gesamtpreis werden von unserem Team bestätigt.",
    message: "Guten Tag, ich möchte einen privaten Transfer anfragen.", pickupMessage: "Abholort", dropoffMessage: "Zielort",
    passengerMessage: "Fahrgäste", priceRequest: "Bitte teilen Sie mir die Verfügbarkeit und den Gesamtpreis mit.",
    swap: "Abhol- und Zielort tauschen",
  },
  ru: {
    title: "Заказать трансфер", subtitle: "Выберите маршрут и запросите индивидуальное предложение.",
    pickup: "Место отправления", pickupPlaceholder: "Выберите место отправления", dropoff: "Место назначения",
    dropoffPlaceholder: "Выберите место назначения", date: "Дата трансфера", dateMessage: "Дата трансфера",
    dateRequired: "Пожалуйста, выберите дату трансфера.", datePast: "Выберите сегодняшнюю или будущую дату.",
    passengers: "Пассажиры", passenger: "Пассажир", search: "Запросить цену",
    required: "Выберите место отправления и назначения.", same: "Места отправления и назначения должны отличаться.",
    note: "Запрос будет отправлен через WhatsApp. Наличие автомобиля и итоговую стоимость подтвердит наша команда.",
    message: "Здравствуйте! Хочу запросить индивидуальный трансфер.", pickupMessage: "Откуда", dropoffMessage: "Куда",
    passengerMessage: "Количество пассажиров", priceRequest: "Пожалуйста, сообщите о наличии автомобиля и полной стоимости.",
    swap: "Поменять местами отправление и назначение",
  },
};

function getLocalDateInputValue() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatTransferDate(value: string, lang: Language) {
  const [year, month, day] = value.split("-").map(Number);

  return new Intl.DateTimeFormat(({ tr: "tr-TR", en: "en-GB", de: "de-DE", ru: "ru-RU" })[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

export default function TransferSearch({ phone, lang }: TransferSearchProps) {
  const [pickup, setPickup] = useState("Antalya Airport");
  const [destination, setDestination] = useState("");
  const [passengers, setPassengers] = useState("2");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  const t = copy[lang];

  const minDate = getLocalDateInputValue();

  const whatsappNumber = useMemo(() => phone.replace(/\D/g, ""), [phone]);
  const getLocationLabel = (value: string) =>
    transferLocations.find((location) => location.value === value)?.[lang] ?? value;

  const swapLocations = () => {
    setPickup(destination);
    setDestination(pickup);
    setError("");
  };

  const handleSearch = () => {
    if (!pickup || !destination) {
      setError(t.required);
      return;
    }

    if (pickup === destination) {
      setError(t.same);
      return;
    }

    if (!date) {
      setError(t.dateRequired);
      return;
    }

    if (minDate && date < minDate) {
      setError(t.datePast);
      return;
    }

    const message = [
      t.message,
      "",
      `${t.pickupMessage}: ${getLocationLabel(pickup)}`,
      `${t.dropoffMessage}: ${getLocationLabel(destination)}`,
      `${t.dateMessage}: ${formatTransferDate(date, lang)}`,
      `${t.passengerMessage}: ${passengers}`,
      "",
      t.priceRequest,
    ].join("\n");

    trackEvent("generate_lead", {
      method: "whatsapp",
      pickup,
      destination,
      passengers: Number(passengers),
      transfer_date: date,
      language: lang,
    });
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      aria-labelledby="transfer-search-title"
      className="relative z-10 mx-auto -mt-2 max-w-6xl px-4 pb-8 md:-mt-5"
    >
      <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#111827] p-3 shadow-[0_20px_60px_rgba(15,23,42,0.18)] md:p-5">
        <div className="mb-3 px-1 text-center md:text-left">
          <h2 id="transfer-search-title" className="text-lg font-semibold text-white md:text-xl">
            {t.title}
          </h2>
          <p className="mt-1 text-sm text-slate-300">{t.subtitle}</p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1fr_auto_1fr_170px_170px_auto] xl:items-end">
          <label className="block rounded-xl bg-white px-4 py-3 text-slate-800">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {t.pickup}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-5 w-5 shrink-0 text-[#B58A32]" />
              <select
                aria-label={t.pickup}
                value={pickup}
                onChange={(event) => {
                  setPickup(event.target.value);
                  setError("");
                }}
                className="w-full min-w-0 bg-transparent text-sm font-medium outline-none"
              >
                <option value="">{t.pickupPlaceholder}</option>
                {transferLocations.map((location) => (
                  <option key={location.value} value={location.value}>{location[lang]}</option>
                ))}
              </select>
            </span>
          </label>

          <button
            type="button"
            onClick={swapLocations}
            aria-label={t.swap}
            title={t.swap}
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-white/10 text-[#E6C56F] transition hover:bg-white/20 md:mb-1"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>

          <label className="block rounded-xl bg-white px-4 py-3 text-slate-800">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {t.dropoff}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-5 w-5 shrink-0 text-[#B58A32]" />
              <select
                aria-label={t.dropoff}
                value={destination}
                onChange={(event) => {
                  setDestination(event.target.value);
                  setError("");
                }}
                className="w-full min-w-0 bg-transparent text-sm font-medium outline-none"
              >
                <option value="">{t.dropoffPlaceholder}</option>
                {transferLocations.map((location) => (
                  <option key={location.value} value={location.value}>{location[lang]}</option>
                ))}
              </select>
            </span>
          </label>

          <label className="block rounded-xl bg-white px-4 py-3 text-slate-800">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {t.date}
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 shrink-0 text-[#B58A32]" />
              <input
                type="date"
                aria-label={t.date}
                value={date}
                min={minDate}
                required
                onChange={(event) => {
                  setDate(event.target.value);
                  setError("");
                }}
                className="w-full min-w-0 bg-transparent text-sm font-medium outline-none"
              />
            </span>
          </label>

          <label className="block rounded-xl bg-white px-4 py-3 text-slate-800">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {t.passengers}
            </span>
            <span className="flex items-center gap-2">
              <Users className="h-5 w-5 shrink-0 text-[#B58A32]" />
              <select
                aria-label={t.passengers}
                value={passengers}
                onChange={(event) => setPassengers(event.target.value)}
                className="w-full bg-transparent text-sm font-medium outline-none"
              >
                {Array.from({ length: 16 }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={String(count)}>
                    {count} {lang === "tr" ? "kişi" : lang === "ru" ? "чел." : lang === "de" ? "Pers." : count === 1 ? t.passenger : `${t.passenger}s`}
                  </option>
                ))}
              </select>
            </span>
          </label>

          <button
            type="button"
            onClick={handleSearch}
            className="flex min-h-[58px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F2D477] to-[#D4AF37] px-6 font-bold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C56F]"
          >
            <Search className="h-4 w-4" />
            {t.search}
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-center text-sm text-rose-300 md:text-left">
            {error}
          </p>
        )}
        <p className="mt-3 text-center text-xs text-slate-400 md:text-left">{t.note}</p>
      </div>
    </section>
  );
}