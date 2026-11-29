"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, MapPin, Search, Users } from "lucide-react";

type TransferSearchProps = {
  phone: string;
};

const locations = [
  "Antalya Airport",
  "Antalya City Center",
  "Aksu",
  "Lara",
  "Kundu",
  "Konyaaltı",
  "Kepez",
  "Döşemealtı",
  "Serik",
  "Belek",
  "Kadriye",
  "Boğazkent",
  "Kemer",
  "Beldibi",
  "Göynük",
  "Manavgat",
  "Side",
  "Evrenseki",
  "Alanya",
  "Avsallar",
  "Mahmutlar",
  "Gazipaşa",
  "Kaş",
  "Demre",
  "Finike",
  "Kumluca",
  "Çıralı",
];

export default function TransferSearch({ phone }: TransferSearchProps) {
  const [pickup, setPickup] = useState("Antalya Airport");
  const [destination, setDestination] = useState("");
  const [passengers, setPassengers] = useState("2");
  const [error, setError] = useState("");

  const whatsappNumber = useMemo(() => phone.replace(/\D/g, ""), [phone]);

  const swapLocations = () => {
    setPickup(destination);
    setDestination(pickup);
    setError("");
  };

  const handleSearch = () => {
    if (!pickup || !destination) {
      setError("Please select both pickup and drop-off locations.");
      return;
    }

    if (pickup === destination) {
      setError("Pickup and drop-off locations must be different.");
      return;
    }

    const message = [
      "Hello, I would like to request a private transfer.",
      "",
      `Pick-up: ${pickup}`,
      `Drop-off: ${destination}`,
      `Passengers: ${passengers}`,
      "",
      "Please share availability and the total price.",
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
            Find Your Transfer
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Choose your route and request a personalised transfer quote.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_170px_auto] md:items-end">
          <label className="block rounded-xl bg-white px-4 py-3 text-slate-800">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              From / Pick-up
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-5 w-5 shrink-0 text-[#B58A32]" />
              <select
                aria-label="Pick-up location"
                value={pickup}
                onChange={(event) => {
                  setPickup(event.target.value);
                  setError("");
                }}
                className="w-full min-w-0 bg-transparent text-sm font-medium outline-none"
              >
                <option value="">Select pick-up</option>
                {locations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </span>
          </label>

          <button
            type="button"
            onClick={swapLocations}
            aria-label="Swap pick-up and drop-off locations"
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-white/10 text-[#E6C56F] transition hover:bg-white/20 md:mb-1"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>

          <label className="block rounded-xl bg-white px-4 py-3 text-slate-800">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              To / Drop-off
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-5 w-5 shrink-0 text-[#B58A32]" />
              <select
                aria-label="Drop-off location"
                value={destination}
                onChange={(event) => {
                  setDestination(event.target.value);
                  setError("");
                }}
                className="w-full min-w-0 bg-transparent text-sm font-medium outline-none"
              >
                <option value="">Select destination</option>
                {locations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </span>
          </label>

          <label className="block rounded-xl bg-white px-4 py-3 text-slate-800">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Passengers
            </span>
            <span className="flex items-center gap-2">
              <Users className="h-5 w-5 shrink-0 text-[#B58A32]" />
              <select
                aria-label="Number of passengers"
                value={passengers}
                onChange={(event) => setPassengers(event.target.value)}
                className="w-full bg-transparent text-sm font-medium outline-none"
              >
                {Array.from({ length: 7 }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={String(count)}>{count} {count === 1 ? "Passenger" : "Passengers"}</option>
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
            Search
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-center text-sm text-rose-300 md:text-left">
            {error}
          </p>
        )}
        <p className="mt-3 text-center text-xs text-slate-400 md:text-left">
          Your request will be sent via WhatsApp. Availability and final price are confirmed by our team.
        </p>
      </div>
    </section>
  );
}
