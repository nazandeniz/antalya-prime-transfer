"use client";

import React from "react";
import type { Language } from "@/lib/content-types";
import Image from "next/image";

import transport from "../img/transport.jpeg";
import transport1 from "../img/maybach.jpg";
import transport6 from "../img/maybachfamiliy.jpg";
import transport2 from "../img/transport-2.jpg";
import transport3 from "../img/transport-3.jpg";
import transport4 from "../img/transport.jpg";
import transport5 from "../img/transport-4.jpg";
import transportation1 from "../img/transportation1.jpeg";

const PHOTOS = [
  { src: transport, alt: "Airport transfer", trAlt: "Havalimanı transfer aracı" },
  { src: transport6, alt: "Family airport transfer", trAlt: "Aile havalimanı transferi" },
  { src: transport2, alt: "Spacious minivan interior", trAlt: "Geniş minivan iç mekânı" },
  { src: transport3, alt: "Group transfer vehicle", trAlt: "Grup transfer aracı" },
  { src: transport4, alt: "Premium vehicle exterior", trAlt: "Premium araç dış görünümü" },
  { src: transport5, alt: "Comfortable cabin details", trAlt: "Konforlu araç içi detayları" },
  { src: transportation1, alt: "Luxury airport transfer", trAlt: "Lüks havalimanı transferi" },
  { src: transport1, alt: "Luxury Antalya Kemer transfer", trAlt: "Antalya Kemer lüks transferi" },
];

function HeroCarousel({ lang }: { lang: Language }) {
  const [index, setIndex] = React.useState(0);
  const len = PHOTOS.length;
  const controls = {
    tr: { previous: "Önceki görsel", next: "Sonraki görsel", slide: "Slayta git" },
    en: { previous: "Previous image", next: "Next image", slide: "Go to slide" },
    de: { previous: "Vorheriges Bild", next: "Nächstes Bild", slide: "Zu Bild" },
    ru: { previous: "Предыдущее фото", next: "Следующее фото", slide: "Перейти к фото" },
  }[lang];

  React.useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % len), 5000);
    return () => window.clearInterval(id);
  }, [len]);

  const prev = () => setIndex((i) => (i - 1 + len) % len);
  const next = () => setIndex((i) => (i + 1) % len);

  const startX = React.useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 40) {
      if (dx > 0) prev();
      else next();
    }
    startX.current = null;
  };

  const photo = PHOTOS[index];

  return (
    <div
      className="relative h-[360px] overflow-hidden rounded-2xl bg-slate-100 shadow-lg md:h-[500px]"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <Image
        src={photo.src}
        alt={lang === "tr" ? photo.trAlt : photo.alt}
        fill
        priority={index === 0}
        loading={index === 0 ? "eager" : "lazy"}
        quality={65}
        className="select-none object-cover object-center"
        sizes="(min-width: 1280px) 576px, (min-width: 768px) 50vw, 100vw"
      />

      <button
        onClick={prev}
        aria-label={controls.previous}
        className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-slate-800 shadow hover:bg-white"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label={controls.next}
        className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-slate-800 shadow hover:bg-white"
      >
        ›
      </button>

      <div className="absolute bottom-2 left-0 right-0 z-10 flex items-center justify-center gap-1">
        {PHOTOS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`${controls.slide} ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            className="flex h-11 w-8 items-center justify-center rounded-full"
          >
            <span
              className={`h-2.5 w-2.5 rounded-full transition ${i === index ? "bg-white shadow" : "bg-white/60 hover:bg-white"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default HeroCarousel;
