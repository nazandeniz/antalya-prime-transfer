"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import transport from "../img/transport.jpeg";
import transport1 from "../img/maybach.jpg";
import transport6 from "../img/maybachfamiliy.jpg";

import transport2 from "../img/transport-2.jpg";
import transport3 from "../img/transport-3.jpg";
import transport4 from "../img/transport.jpg";
import transport5 from "../img/transport-4.jpg";
import transportation1 from "../img/transportation1.jpeg";

const PHOTOS = [
  {
    src: transport,
    alt: "Airport transfer",
  },
 {
    src: transport6,
    alt: "Family airport transfer",
  },
  {
    src: transport2,
    alt: "Spacious minivan interior",
  },
  {
    src: transport3,
    alt: "Group transfer vehicle",
  },
  {
    src: transport4,
    alt: "Premium vehicle exterior",
  },
  {
    src: transport5,
    alt: "Comfortable cabin details",
  },
   {
    src: transportation1,
    alt: "Luxury airport transfer",
  },
   {
    src: transport1,
    alt: "Luxury antalya kemer transfer",
  },
];

function HeroCarousel({ lang }: { lang: "tr" | "en" }) {
  const [index, setIndex] = React.useState(0);
  const len = PHOTOS.length;
  const controls = lang === "tr"
    ? { previous: "Önceki görsel", next: "Sonraki görsel", slide: "Slayta git" }
    : { previous: "Previous image", next: "Next image", slide: "Go to slide" };
  const turkishAlt = [
    "Havalimanı transfer aracı",
    "Aile havalimanı transferi",
    "Geniş minivan iç mekânı",
    "Grup transfer aracı",
    "Premium araç dış görünümü",
    "Konforlu araç içi detayları",
    "Lüks havalimanı transferi",
    "Antalya Kemer lüks transferi",
  ];

  // autoplay (4s)
  React.useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % len), 4000);
    return () => clearInterval(id);
  }, [len]);

  const prev = () => setIndex((i) => (i - 1 + len) % len);
  const next = () => setIndex((i) => (i + 1) % len);

  // basit swipe desteği
  const startX = React.useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 40) {
      if (dx > 0) {
        prev();
      } else {
        next();
      }
    }
    startX.current = null;
  };

  return (
    <div
      className="relative h-[400px] md:h-[500px] rounded-2xl shadow-lg overflow-hidden bg-slate-100"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {PHOTOS.map((p, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{
            opacity: i === index ? 1 : 0,
            scale: i === index ? 1 : 1.02,
          }}
          transition={{ duration: 0.6 }}
          aria-hidden={i !== index}
        >
          <Image
            src={p.src}
            alt={lang === "tr" ? turkishAlt[i] : p.alt}
            fill
            priority={i === 0}
            className="object-cover object-center select-none"
            sizes="(min-width: 1024px) 800px, 100vw"
          />
        </motion.div>
      ))}

      {/* arrows */}
      <button
        onClick={prev}
        aria-label={controls.previous}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 hover:bg-white px-3 py-2 text-slate-700"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label={controls.next}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 hover:bg-white px-3 py-2 text-slate-700"
      >
        ›
      </button>

      {/* dots */}
      <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-2 z-10">
        {PHOTOS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`${controls.slide} ${i + 1}`}
            className={`h-2 w-2 rounded-full transition ${
              i === index ? "bg-white" : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
export default HeroCarousel;