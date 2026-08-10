"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhyChooseUs from "@/components/WhyChooseUs";
import {
  Car,
  ShieldCheck,
  Clock,
  Phone,
  MapPin,
  Languages,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const company = {
  name: "Antalya Prime Transfer",
  city: "Antalya, Türkiye",
  phone: "+90 537 823 75 24",
  whatsapp: "https://wa.me/905378237524",
  email: "booking@antalyaprimetransfer.com",
  instagram: "https://instagram.com/primetransfer_antalya",
};

const dict = {
  tr: {
    nav: {
      services: "Hizmetler",
      fleet: "Araçlarımız",
      faq: "SSS",
      contact: "İletişim",
      whyChooseUs: "Neden Bizi Tercih Etmelisiniz?",
    },

    hero: {
      title: "Antalya Havalimanı Transfer, VIP Transfer ve Günlük Turlar",
      subtitle:
        "Antalya Havalimanı Transfer, Otel Transfer ve Özel Günlük Turlar hizmetlerimizle tatilinize konforlu bir başlangıç yapın. Uçuş takibi, profesyonel şoförler ve VIP araçlarımızla 7/24 güvenilir ulaşım sağlıyoruz.",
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
      title: "Araçlarımız · En İyi Fiyat Garantisi",

      note: "Tüm araçlarımız full klimalı, sigortalı ve düzenli bakımlıdır.",

      viewImages: "Görselleri incele",

      cars: [
        {
          name: "Vito Minivan (1–6 kişi)",

          features: ["Havaalanında karşılama", "6 valiz", "Bebek koltuğu opsiyonel", "USB şarj, Ücretsiz Wi-Fi ve TV"],

          price:
            "Antalya Havalimanı → Aksu: 1500 TL'den\nAntalya Havalimanı → Muratpaşa: 1500 TL'den\nAntalya Havalimanı → Kepez: 1500 TL'den\nAntalya Havalimanı → Kundu: 1600 TL'den\nAntalya Havalimanı → Lara: 1600 TL'den\nAntalya Havalimanı → Konyaaltı: 1700 TL'den\nAntalya Havalimanı → Döşemealtı: 1800 TL'den\nAntalya Havalimanı → Serik: 2000 TL'den\nAntalya Havalimanı → Belek: 2200 TL'den\nAntalya Havalimanı → Kemer: 2500 TL'den\nAntalya Havalimanı → Beldibi: 2500 TL'den\nAntalya Havalimanı → Göynük: 2600 TL'den\nAntalya Havalimanı → Manavgat: 2700 TL'den\nAntalya Havalimanı → Side: 2900 TL'den\nAntalya Havalimanı → Evrenseki: 3100 TL'den\nAntalya Havalimanı → Korkuteli: 3100 TL'den\nAntalya Havalimanı → Çıralı: 3300 TL'den\nAntalya Havalimanı → Kumluca: 3600 TL'den\nAntalya Havalimanı → Alanya: 4600 TL'den\nAntalya Havalimanı → Avsallar: 4800 TL'den\nAntalya Havalimanı → Mahmutlar: 5100 TL'den\nAntalya Havalimanı → Finike: 5100 TL'den\nAntalya Havalimanı → Elmalı: 4600 TL'den\nAntalya Havalimanı → Akseki: 4800 TL'den\nAntalya Havalimanı → Gazipaşa: 5300 TL'den\nAntalya Havalimanı → Gündoğmuş: 5300 TL'den\nAntalya Havalimanı → Demre: 5700 TL'den\nAntalya Havalimanı → İbradı: 5900 TL'den\nAntalya Havalimanı → Kaş: 7400 TL'den\nBaşlayan fiyatlarla.",
        },

        {
          name: "Maybach (1–4 kişi)",

          features: ["Havaalanında karşılama", "6 valiz", "Geniş iç hacim", "USB şarj, Ücretsiz Wi-Fi ve TV"],

          price:
            "Antalya Havalimanı → Aksu: 2000 TL'den\nAntalya Havalimanı → Muratpaşa: 2000 TL'den\nAntalya Havalimanı → Kepez: 2000 TL'den\nAntalya Havalimanı → Kundu: 2100 TL'den\nAntalya Havalimanı → Lara: 2100 TL'den\nAntalya Havalimanı → Konyaaltı: 2200 TL'den\nAntalya Havalimanı → Döşemealtı: 2300 TL'den\nAntalya Havalimanı → Serik: 2500 TL'den\nAntalya Havalimanı → Belek: 2700 TL'den\nAntalya Havalimanı → Kemer: 3100 TL'den\nAntalya Havalimanı → Beldibi: 3100 TL'den\nAntalya Havalimanı → Göynük: 3300 TL'den\nAntalya Havalimanı → Manavgat: 3400 TL'den\nAntalya Havalimanı → Side: 3600 TL'den\nAntalya Havalimanı → Evrenseki: 3800 TL'den\nAntalya Havalimanı → Korkuteli: 3800 TL'den\nAntalya Havalimanı → Çıralı: 4100 TL'den\nAntalya Havalimanı → Kumluca: 4600 TL'den\nAntalya Havalimanı → Alanya: 5500 TL'den\nAntalya Havalimanı → Avsallar: 5900 TL'den\nAntalya Havalimanı → Mahmutlar: 6100 TL'den\nAntalya Havalimanı → Finike: 6100 TL'den\nAntalya Havalimanı → Elmalı: 5400 TL'den\nAntalya Havalimanı → Akseki: 6000 TL'den\nAntalya Havalimanı → Gazipaşa: 6500 TL'den\nAntalya Havalimanı → Gündoğmuş: 6500 TL'den\nAntalya Havalimanı → Demre: 7000 TL'den\nAntalya Havalimanı → İbradı: 7300 TL'den\nAntalya Havalimanı → Kaş: 9400 TL'den\nBaşlayan fiyatlarla.",
        },

        {
          name: "Minibüs (1–16 kişi)",

          features: ["Havaalanında karşılama", "12 valiz", "Tur grupları için ideal", "USB şarj, Ücretsiz Wi-Fi ve TV"],

          price:
            "Antalya Havalimanı → Aksu: 2300 TL'den\nAntalya Havalimanı → Muratpaşa: 2300 TL'den\nAntalya Havalimanı → Kepez: 2300 TL'den\nAntalya Havalimanı → Kundu: 2400 TL'den\nAntalya Havalimanı → Lara: 2400 TL'den\nAntalya Havalimanı → Konyaaltı: 2500 TL'den\nAntalya Havalimanı → Döşemealtı: 2600 TL'den\nAntalya Havalimanı → Serik: 2800 TL'den\nAntalya Havalimanı → Belek: 3600 TL'den\nAntalya Havalimanı → Kemer: 4200 TL'den\nAntalya Havalimanı → Beldibi: 4200 TL'den\nAntalya Havalimanı → Göynük: 4400 TL'den\nAntalya Havalimanı → Manavgat: 4600 TL'den\nAntalya Havalimanı → Side: 4800 TL'den\nAntalya Havalimanı → Evrenseki: 5100 TL'den\nAntalya Havalimanı → Korkuteli: 5100 TL'den\nAntalya Havalimanı → Çıralı: 5300 TL'den\nAntalya Havalimanı → Kumluca: 5700 TL'den\nAntalya Havalimanı → Alanya: 7200 TL'den\nAntalya Havalimanı → Avsallar: 7400 TL'den\nAntalya Havalimanı → Mahmutlar: 7800 TL'den\nAntalya Havalimanı → Finike: 8100 TL'den\nAntalya Havalimanı → Elmalı: 7200 TL'den\nAntalya Havalimanı → Akseki: 7400 TL'den\nAntalya Havalimanı → Gazipaşa: 8100 TL'den\nAntalya Havalimanı → Gündoğmuş: 8100 TL'den\nAntalya Havalimanı → Demre: 8800 TL'den\nAntalya Havalimanı → İbradı: 9100 TL'den\nAntalya Havalimanı → Kaş: 11200 TL'den\nBaşlayan fiyatlarla.",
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
        {
          q: "Fatura?",
          a: "Şahıs şirketi faturası e-posta ile gönderilir.",
        },
      ],
    },

    contact: {
      title: "İletişim",

      desc: "WhatsApp, arama veya e-posta ile 7/24 ulaşabilirsiniz.",

      form_note:
        "Rezervasyon ve transfer talepleriniz için formu doldurun. En kısa sürede sizinle iletişime geçelim.",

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
      fleet: "Our Vehicles",
      faq: "FAQ",
      contact: "Contact",
      whyChooseUs: "Why Choose Us",
    },

    hero: {
      title: "Private Antalya Airport Transfer & VIP Transfer Services",

      subtitle:
        "Licensed, safe, and punctual rides. Professional drivers with fully insured, well-maintained vehicles. Private Antalya Airport Transfer, VIP Transfer, Hotel Transfer and Daily Tours to Lara, Belek, Side, Kemer and Alanya. Fixed prices, flight tracking and professional English-speaking drivers available 24/7.",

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
      title: "Our Vehicles · Best Price Guaranteed",

      note: "All vehicles are air-conditioned, insured and regularly serviced.",

      viewImages: "View Images",

      cars: [
        {
          name: "Vito Minivan (1–6 pax)",

          features: ["Airport pickup", "6 suitcases", "Infant seat on request", "USB charging, Free Wi-Fi and TV"],

          price:
            "Antalya Airport → Aksu: from €29\nAntalya Airport → Muratpaşa: from €29\nAntalya Airport → Kepez: from €29\nAntalya Airport → Kundu: from €31\nAntalya Airport → Lara: from €31\nAntalya Airport → Konyaaltı: from €33\nAntalya Airport → Döşemealtı: from €35\nAntalya Airport → Serik: from €39\nAntalya Airport → Belek: from €43\nAntalya Airport → Kemer: from €49\nAntalya Airport → Beldibi: from €49\nAntalya Airport → Göynük: from €51\nAntalya Airport → Manavgat: from €53\nAntalya Airport → Side: from €57\nAntalya Airport → Evrenseki: from €61\nAntalya Airport → Korkuteli: from €61\nAntalya Airport → Çıralı: from €65\nAntalya Airport → Kumluca: from €70\nAntalya Airport → Alanya: from €90\nAntalya Airport → Avsallar: from €94\nAntalya Airport → Mahmutlar: from €100\nAntalya Airport → Finike: from €100\nAntalya Airport → Elmalı: from €90\nAntalya Airport → Akseki: from €94\nAntalya Airport → Gazipaşa: from €104\nAntalya Airport → Gündoğmuş: from €104\nAntalya Airport → Demre: from €112\nAntalya Airport → İbradı: from €116\nAntalya Airport → Kaş: from €145",
        },

        {
          name: "Maybach (1–3 pax)",

          features: ["Airport pickup", "5 suitcases", "Spacious interior", "USB charging, Free Wi-Fi and TV"],
          price:
            "Antalya Airport → Aksu: from €39\nAntalya Airport → Muratpaşa: from €39\nAntalya Airport → Kepez: from €39\nAntalya Airport → Kundu: from €41\nAntalya Airport → Lara: from €41\nAntalya Airport → Konyaaltı: from €43\nAntalya Airport → Döşemealtı: from €45\nAntalya Airport → Serik: from €49\nAntalya Airport → Belek: from €53\nAntalya Airport → Kemer: from €61\nAntalya Airport → Beldibi: from €61\nAntalya Airport → Göynük: from €65\nAntalya Airport → Manavgat: from €67\nAntalya Airport → Side: from €71\nAntalya Airport → Evrenseki: from €75\nAntalya Airport → Korkuteli: from €75\nAntalya Airport → Çıralı: from €80\nAntalya Airport → Kumluca: from €90\nAntalya Airport → Alanya: from €108\nAntalya Airport → Avsallar: from €116\nAntalya Airport → Mahmutlar: from €120\nAntalya Airport → Finike: from €120\nAntalya Airport → Elmalı: from €106\nAntalya Airport → Akseki: from €118\nAntalya Airport → Gazipaşa: from €127\nAntalya Airport → Gündoğmuş: from €127\nAntalya Airport → Demre: from €137\nAntalya Airport → İbradı: from €143\nAntalya Airport → Kaş: from €184",
        },

        {
          name: "Minibus (1–16 pax)",

          features: ["Airport pickup", "12 suitcases", "Great for groups, A/C", "USB charging, Free Wi-Fi and TV"],

          price:
            "Antalya Airport → Aksu: from €45\nAntalya Airport → Muratpaşa: from €45\nAntalya Airport → Kepez: from €45\nAntalya Airport → Kundu: from €47\nAntalya Airport → Lara: from €47\nAntalya Airport → Konyaaltı: from €49\nAntalya Airport → Döşemealtı: from €51\nAntalya Airport → Serik: from €55\nAntalya Airport → Belek: from €71\nAntalya Airport → Kemer: from €82\nAntalya Airport → Beldibi: from €82\nAntalya Airport → Göynük: from €86\nAntalya Airport → Manavgat: from €90\nAntalya Airport → Side: from €94\nAntalya Airport → Evrenseki: from €100\nAntalya Airport → Korkuteli: from €100\nAntalya Airport → Çıralı: from €104\nAntalya Airport → Kumluca: from €112\nAntalya Airport → Alanya: from €141\nAntalya Airport → Avsallar: from €145\nAntalya Airport → Mahmutlar: from €153\nAntalya Airport → Finike: from €159\nAntalya Airport → Elmalı: from €141\nAntalya Airport → Akseki: from €145\nAntalya Airport → Gazipaşa: from €159\nAntalya Airport → Gündoğmuş: from €159\nAntalya Airport → Demre: from €173\nAntalya Airport → İbradı: from €178\nAntalya Airport → Kaş: from €220",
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

        {
          q: "Invoice?",
          a: "We issue Turkish e-invoice and send via e-mail.",
        },
      ],
    },

    contact: {
      title: "Contact",

      desc: "Reach us 24/7 via WhatsApp, phone or e-mail.",

      form_note:
        "Please fill out the form for your reservation and transfer requests. We will contact you as soon as possible.",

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

export default function AntalyaTransferLanding() {
  const [lang, setLang] = useState<"tr" | "en">("tr");

  const t = (dict as any)[lang];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      <Navbar company={company} lang={lang} t={t} setLang={setLang} />

      <Hero company={company} t={t} />

      {/* Services */}
      <Services t={t} />

      {/* Fleet */}
      <Fleet t={t} />

      {/* FAQ */}
      <FAQ t={t} />

      {/* Contact */}
      <Contact company={company} t={t} />

      {/* Why Choose Us */}
      <WhyChooseUs lang={lang} />

      {/* Footer */}
      <Footer company={company} />

      {/* SEO / JSON-LD */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",

            "@type": "TaxiService",

            name: company.name,

            url: "https://antalyaprimetransfer.com",

            image: "https://antalyaprimetransfer.com/og-image.jpg",

            logo: "https://antalyaprimetransfer.com/logo.png",

            telephone: company.phone,

            email: company.email,

            areaServed: [
              "Antalya",
              "Lara",
              "Belek",
              "Kemer",
              "Side",
              "Alanya",
              "Kadriye",
              "Boğazkent",
            ],

            priceRange: "€€",

            openingHours: "Mo-Su 00:00-23:59",

            address: {
              "@type": "PostalAddress",
              addressLocality: "Antalya",
              addressCountry: "TR",
            },

            sameAs: [company.instagram],

            makesOffer: [
              {
                "@type": "Offer",
                name: "Airport Transfer",
              },
              {
                "@type": "Offer",
                name: "VIP Transfer",
              },
              {
                "@type": "Offer",
                name: "Daily Tour",
              },
            ],
          }),
        }}
      />
    </div>
  );
}