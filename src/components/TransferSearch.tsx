"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, MapPin, Search, Users } from "lucide-react";

type TransferSearchProps = {
  phone: string;
  lang: "tr" | "en";
};

type LocationOption = { value: string; tr: string; en: string };

const locations: LocationOption[] = [
  { value: "Antalya Airport", tr: "Antalya Havalimanı", en: "Antalya Airport" },
  { value: "Antalya City Center", tr: "Antalya Şehir Merkezi", en: "Antalya City Center" },
  { value: "Aksu", tr: "Aksu", en: "Aksu" },
  { value: "Lara", tr: "Lara", en: "Lara" },
  { value: "Kundu", tr: "Kundu", en: "Kundu" },
  { value: "Konyaaltı", tr: "Konyaaltı", en: "Konyaaltı" },
  { value: "Kepez", tr: "Kepez", en: "Kepez" },
  { value: "Döşemealtı", tr: "Döşemealtı", en: "Döşemealtı" },
  { value: "Serik", tr: "Serik", en: "Serik" },
  { value: "Belek", tr: "Belek", en: "Belek" },
  { value: "Kadriye", tr: "Kadriye", en: "Kadriye" },
  { value: "Boğazkent", tr: "Boğazkent", en: "Boğazkent" },
  { value: "Kemer", tr: "Kemer", en: "Kemer" },
  { value: "Beldibi", tr: "Beldibi", en: "Beldibi" },
  { value: "Göynük", tr: "Göynük", en: "Göynük" },
  { value: "Manavgat", tr: "Manavgat", en: "Manavgat" },
  { value: "Side", tr: "Side", en: "Side" },
  { value: "Evrenseki", tr: "Evrenseki", en: "Evrenseki" },
  { value: "Alanya", tr: "Alanya", en: "Alanya" },
  { value: "Avsallar", tr: "Avsallar", en: "Avsallar" },
  { value: "Mahmutlar", tr: "Mahmutlar", en: "Mahmutlar" },
  { value: "Gazipaşa", tr: "Gazipaşa", en: "Gazipaşa" },
  { value: "Kaş", tr: "Kaş", en: "Kaş" },
  { value: "Demre", tr: "Demre", en: "Demre" },
  { value: "Finike", tr: "Finike", en: "Finike" },
  { value: "Kumluca", tr: "Kumluca", en: "Kumluca" },
  { value: "Çıralı", tr: "Çıralı", en: "Çıralı" },
];

const copy = {
  tr: {
    title: "Transferini Bul",
    subtitle: "Güzergâhını seç ve sana özel transfer teklifi iste.",
    pickup: "Nereden / Alış",
    pickupPlaceholder: "Alış noktası seçin",
    dropoff: "Nereye / Varış",
    dropoffPlaceholder: "Varış noktası seçin",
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
};

export default function TransferSearch({ phone, lang }: TransferSearchProps) {
  const [pickup, setPickup] = useState("Antalya Airport");
  const [destination, setDestination] = useState("");
  const [passengers, setPassengers] = useState("2");
  const [error, setError] = useState("");

  const t = copy[lang];
  const whatsappNumber = useMemo(() => phone.replace(/\D/g, ""), [phone]);
  const getLocationLabel = (value: string) =>
    locations.find((location) => location.value === value)?.[lang] ?? value;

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

    const message = [
      t.message,
      "",
      `${t.pickupMessage}: ${getLocationLabel(pickup)}`,
      `${t.dropoffMessage}: ${getLocationLabel(destination)}`,
      `${t.passengerMessage}: ${passengers}`,
      "",
      t.priceRequest,
    ].join("\n");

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

        <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_170px_auto] md:items-end">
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
                {locations.map((location) => (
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
                {locations.map((location) => (
                  <option key={location.value} value={location.value}>{location[lang]}</option>
                ))}
              </select>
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
                {Array.from({ length: 7 }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={String(count)}>
                    {count} {lang === "tr" ? "kişi" : count === 1 ? t.passenger : `${t.passenger}s`}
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