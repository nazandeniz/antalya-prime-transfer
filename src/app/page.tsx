"use client";

import Image from "next/image";
import transport from "../img/transport.jpeg";
import transport4 from "../img/transport.jpg";
import transport2 from "../img/transport-2.jpg";
import transport3 from "../img/transport-3.jpg";
import transport5 from "../img/transport-4.jpg";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Car,
  ShieldCheck,
  Clock,
  Phone,
  MapPin,
  Languages,
  ChevronRight,
  Star,
  Mail,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// --- TODO: Fill these with your real info ---
const COMPANY = {
  name: "Antalya Prime Transfers",
  city: "Antalya, Türkiye",
  phone: "+90 5378237524",
  whatsapp: "https://wa.me/905378237524",
  email: "info@antalyaprimetransfers.com",
  instagram: "https://instagram.com/yourhandle",
};

// Lightweight i18n (TR/EN)
const dict = {
  tr: {
    nav: {
      services: "Hizmetler",
      fleet: "Araçlarımız",
      faq: "SSS",
      contact: "İletişim",
    },
    hero: {
      title: "Antalya Havalimanı Transfer ve Günlük Turlar",
      subtitle:
        "Antalya Airport Transfer, Hotel Transfer ve Private Daily Tours hizmetlerimizle tatilinize konforlu bir başlangıç yapın. Uçuş takibi, profesyonel şoförler ve VIP araçlarımızla 7/24 güvenilir ulaşım sağlıyoruz.",
      cta1: "WhatsApp ile Yaz",
      cta2: "Hemen Ara",
    },
    badges: ["Lisanslı işletme", "7/24 Destek", "Ücretsiz iptal*"],
    services: {
      title: "Hizmetler",
      items: [
        {
          icon: <Car className="w-6 h-6" />,
          title: "Havalimanı Karşılama",
          desc: "Kapıdan kapıya özel transfer. Uçuş takibi ile gecikmelerde ek ücret yok.",
        },
        {
          icon: <MapPin className="w-6 h-6" />,
          title: "Günlük Turlar",
          desc: "Perge–Aspendos–Side, Termessos, Köprülü Kanyon, Yanartaş ve daha fazlası.",
        },
        {
          icon: <ShieldCheck className="w-6 h-6" />,
          title: "Kurumsal & Otel",
          desc: "Otel, acente ve etkinlik transferlerinde sözleşmeli çözümler.",
        },
      ],
    },
    fleet: {
      title: "Araçlarımız",
      note: "Tüm araçlarımız full klimalı, sigortalı ve düzenli bakımlıdır.",
      cars: [
        {
          name: "Sedan (1–3 kişi)",
          features: ["3 valiz", "Bebek koltuğu opsiyonel", "USB şarj"],
          price: "Havaalanı → Lara: 35€'den",
        },
        {
          name: "Minivan (1–6 kişi)",
          features: ["6 valiz", "Geniş iç hacim", "Wi-Fi opsiyonel"],
          price: "Havaalanı → Belek: 45€'den",
        },
        {
          name: "Minibüs (1–12 kişi)",
          features: ["12 valiz", "Tur grupları için ideal", "Klima"],
          price: "Havaalanı → Kemer: 60€'den",
        },
      ],
    },
    faq: {
      title: "Sık Sorulan Sorular",
      items: [
        {
          q: "Ücretler sabit mi?",
          a: "Bölge bazlı sabit fiyat uygularız. Uzun mesafe / gece farkı önceden bildirilir.",
        },
        {
          q: "Uçuşum gecikirse?",
          a: "Uçuş takibi yapıyoruz. Gecikmelerde ek bekleme ücreti alınmaz.",
        },
        {
          q: "Ödeme şekilleri?",
          a: "Nakit, kart veya güvenli link ile çevrim içi ödeme seçenekleri sunulur.",
        },
        { q: "Fatura?", a: "Şahıs şirketi faturası e-posta ile gönderilir." },
      ],
    },
    contact: {
      title: "İletişim",
      desc: "WhatsApp, arama veya e-posta ile 7/24 ulaşabilirsiniz.",
      form_note:
        "Form demo amaçlıdır. Gerçek isteklere WhatsApp'tan daha hızlı dönüş yapıyoruz.",
      name: "Ad Soyad",
      message: "Mesajınız",
      send: "Gönder",
    },
    legal: {
      note: "*Ücretsiz iptal, araç çıkışına 12 saat kalaya kadar geçerlidir.",
      kvkk: "KVKK Aydınlatma Metni",
      privacy: "Gizlilik Politikası",
    },
  },
  en: {
    nav: {
      services: "Services",
      fleet: "Fleet",
      faq: "FAQ",
      contact: "Contact",
    },
    hero: {
      title: "Antalya Airport Transfers & Daily Tours",
      subtitle:
        "Licensed, safe, and punctual rides. Professional drivers with fully insured, well-maintained vehicles.",
      cta1: "Chat on WhatsApp",
      cta2: "Call Now",
    },
    badges: ["Licensed business", "24/7 Support", "Free cancellation*"],
    services: {
      title: "Services",
      items: [
        {
          icon: <Car className="w-6 h-6" />,
          title: "Airport Meet & Greet",
          desc: "Private door-to-door transfer. Flight tracking, no extra fee on delays.",
        },
        {
          icon: <MapPin className="w-6 h-6" />,
          title: "Daily Tours",
          desc: "Perge–Aspendos–Side, Termessos, Köprülü Canyon, Yanartaş and more.",
        },
        {
          icon: <ShieldCheck className="w-6 h-6" />,
          title: "Corporate & Hotels",
          desc: "Contracted solutions for hotels, agencies and events.",
        },
      ],
    },
    fleet: {
      title: "Fleet",
      note: "All vehicles are air-conditioned, insured and regularly serviced.",
      cars: [
        {
          name: "Sedan (1–3 pax)",
          features: ["3 suitcases", "Infant seat on request", "USB charging"],
          price: "Airport → Lara: from €35",
        },
        {
          name: "Minivan (1–6 pax)",
          features: ["6 suitcases", "Spacious interior", "Wi-Fi optional"],
          price: "Airport → Belek: from €45",
        },
        {
          name: "Minibus (1–12 pax)",
          features: ["12 suitcases", "Great for groups", "A/C"],
          price: "Airport → Kemer: from €60",
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          q: "Are prices fixed?",
          a: "We use zone-based fixed pricing. Long distance / night surcharges are disclosed in advance.",
        },
        {
          q: "If my flight is delayed?",
          a: "We track your flight. No extra waiting fee for delays.",
        },
        {
          q: "Payment methods?",
          a: "Cash, card or secure online payment link are available.",
        },
        { q: "Invoice?", a: "We issue Turkish e-invoice and send via e-mail." },
      ],
    },
    contact: {
      title: "Contact",
      desc: "Reach us 24/7 via WhatsApp, phone or e-mail.",
      form_note: "This form is a demo. For fastest response, use WhatsApp.",
      name: "Name",
      message: "Your Message",
      send: "Send",
    },
    legal: {
      note: "*Free cancellation until 12h before vehicle dispatch.",
      kvkk: "KVKK Notice",
      privacy: "Privacy Policy",
    },
  },
};

// --- Hero Carousel ---
const PHOTOS = [
  { src: transport, alt: "Airport transfer sedan" },
  { src: transport2, alt: "Spacious minivan interior" },
  { src: transport3, alt: "Group transfer minibus" },
  { src: transport4, alt: "Premium vehicle exterior" },
  { src: transport5, alt: "Comfortable cabin details" },
];

function HeroCarousel() {
  const [index, setIndex] = React.useState(0);
  const len = PHOTOS.length;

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
      dx > 0 ? prev() : next();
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
            alt={p.alt}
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
        aria-label="Previous"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 hover:bg-white px-3 py-2 text-slate-700"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Next"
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
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 w-2 rounded-full transition ${
              i === index ? "bg-white" : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function AntalyaTransferLanding() {
  const [lang, setLang] = useState<"tr" | "en">("tr");
  const t = (dict as any)[lang];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Car className="w-6 h-6" />
            <div className="font-semibold">{COMPANY.name}</div>
            <span className="hidden md:inline text-sm text-slate-500">
              {COMPANY.city}
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:underline">
              {t.nav.services}
            </a>
            <a href="#fleet" className="hover:underline">
              {t.nav.fleet}
            </a>
            <a href="#faq" className="hover:underline">
              {t.nav.faq}
            </a>
            <a href="#contact" className="hover:underline">
              {t.nav.contact}
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              className="flex items-center gap-2"
              onClick={() => setLang(lang === "tr" ? "en" : "tr")}
            >
              <Languages className="w-4 h-4" /> {lang === "tr" ? "EN" : "TR"}
            </Button>
            <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>
              <Button className="hidden sm:flex items-center gap-2">
                <Phone className="w-4 h-4" /> {COMPANY.phone}
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              {t.hero.title}
            </h1>
            <p className="mt-4 text-lg text-slate-600">{t.hero.subtitle}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={COMPANY.whatsapp} target="_blank" rel="noreferrer">
                <Button className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white">
  <MessageSquare className="w-4 h-4" /> {t.hero.cta1}
</Button>
              </a>
              <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>
                <Button variant="outline" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" /> {t.hero.cta2}
                </Button>
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
              {t.badges.map((b: string, i: number) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> {b}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <HeroCarousel />
            <div className="mt-3 text-xs text-slate-400">
              Luxury interior of one of our VIP transfer vehicles.
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">
            {t.services.title}
          </h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {t.services.items.map((s: any, i: number) => (
              <Card key={i} className="rounded-2xl shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    {s.icon}
                    <div className="font-semibold">{s.title}</div>
                  </div>
                  <p className="mt-3 text-slate-600 text-sm">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section id="fleet" className="py-14 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">
            {t.fleet.title}
          </h2>
          <p className="mt-1 text-slate-600 text-sm">{t.fleet.note}</p>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {t.fleet.cars.map((c: any, i: number) => (
              <Card key={i} className="rounded-2xl shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">{c.name}</div>
                    <div
                      className="flex items-center gap-1 text-amber-500"
                      aria-label="rating"
                    >
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {c.features.map((f: string, j: number) => (
                      <li key={j} className="flex items-center gap-2">
                        <ChevronRight className="w-3 h-3" /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 text-sm font-medium">{c.price}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">{t.faq.title}</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {t.faq.items.map((f: any, i: number) => (
              <Card key={i} className="rounded-2xl shadow-sm">
                <CardContent className="p-6">
                  <div className="font-semibold">{f.q}</div>
                  <p className="mt-2 text-slate-600 text-sm">{f.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-14 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">
            {t.contact.title}
          </h2>
          <p className="mt-1 text-slate-600">{t.contact.desc}</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6 space-y-4">
                <a
                  href={COMPANY.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="block"
                >
                  <Button className="w-full flex items-center justify-center gap-2">
                    <MessageSquare className="w-4 h-4" /> WhatsApp
                  </Button>
                </a>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="block"
                >
                  <Button
                    variant="outline"
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" /> {COMPANY.phone}
                  </Button>
                </a>
                <a href={`mailto:${COMPANY.email}`} className="block">
                  <Button
                    variant="ghost"
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" /> {COMPANY.email}
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <div className="grid gap-3">
                  <label className="text-sm">{t.contact.name}</label>
                  <input
                    className="border rounded-xl px-3 py-2"
                    placeholder=""
                  />
                  <label className="text-sm">E-mail</label>
                  <input
                    className="border rounded-xl px-3 py-2"
                    placeholder=""
                  />
                  <label className="text-sm">{t.contact.message}</label>
                  <textarea
                    className="border rounded-xl px-3 py-2 h-28"
                    placeholder=""
                  />
                  <Button className="mt-2">{t.contact.send}</Button>
                  <p className="text-xs text-slate-500 mt-1">
                    {t.contact.form_note}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 text-xs text-slate-500">
            <div>
              {COMPANY.name} • {COMPANY.city}
            </div>
            <div>
              <a className="underline" href="#">
                {t.legal.kvkk}
              </a>{" "}
              •{" "}
              <a className="underline" href="#">
                {t.legal.privacy}
              </a>{" "}
              — {t.legal.note}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t white">
        <div className="max-w-6xl mx-auto px-4 text-sm text-slate-500 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a
              className="hover:underline"
              href={COMPANY.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a className="hover:underline" href={`mailto:${COMPANY.email}`}>
              E-mail
            </a>
            <a
              className="hover:underline"
              href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
            >
              Telefon
            </a>
          </div>
        </div>
      </footer>

      {/* SEO / JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: COMPANY.name,
            telephone: COMPANY.phone,
            email: COMPANY.email,
            address: {
              "@type": "PostalAddress",
              addressLocality: COMPANY.city,
            },
            areaServed: "Antalya",
            url: "https://example.com",
            sameAs: [COMPANY.instagram],
            openingHours: "Mo-Su 00:00-23:59",
            makesOffer: [
              { "@type": "Offer", name: "Airport Transfer" },
              { "@type": "Offer", name: "Daily Tour" },
            ],
          }),
        }}
      />
    </div>
  );
}
