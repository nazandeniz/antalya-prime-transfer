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
  name: "Antalya Prime Transfers",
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
      title: "Antalya Airport Transfer, VIP Transfer & Daily Tours",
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
      title: "Araçlarımız · En İyi Fiyat Garantisi",

      note: "Tüm araçlarımız full klimalı, sigortalı ve düzenli bakımlıdır.",

      viewImages: "Görselleri incele",

      cars: [
        {
          name: "Vito Minivan (1–6 kişi)",

          features: ["6 valiz", "Bebek koltuğu opsiyonel", "USB şarj"],

          price:
            "Havaalanı → Aksu: 1800 TL'den\nHavaalanı → Muratpaşa: 1800 TL'den\nHavaalanı → Kepez: 1800 TL'den\nHavaalanı → Kundu: 1900 TL'den\nHavaalanı → Lara: 1900 TL'den\nHavaalanı → Konyaaltı: 2000 TL'den\nHavaalanı → Döşemealtı: 2100 TL'den\nHavaalanı → Serik: 2300 TL'den\nHavaalanı → Belek: 2600 TL'den\nHavaalanı → Kemer: 2900 TL'den\nHavaalanı → Beldibi: 2900 TL'den\nHavaalanı → Göynük: 3100 TL'den\nHavaalanı → Manavgat: 3200 TL'den\nHavaalanı → Side: 3400 TL'den\nHavaalanı → Evrenseki: 3700 TL'den\nHavaalanı → Korkuteli: 3700 TL'den\nHavaalanı → Çıralı: 3900 TL'den\nHavaalanı → Kumluca: 4200 TL'den\nHavaalanı → Alanya: 5400 TL'den\nHavaalanı → Avsallar: 5700 TL'den\nHavaalanı → Mahmutlar: 6000 TL'den\nHavaalanı → Finike: 6000 TL'den\nHavaalanı → Elmalı: 5400 TL'den\nHavaalanı → Akseki: 5700 TL'den\nHavaalanı → Gazipaşa: 6200 TL'den\nHavaalanı → Gündoğmuş: 6200 TL'den\nHavaalanı → Demre: 6700 TL'den\nHavaalanı → İbradı: 6900 TL'den\nHavaalanı → Kaş: 8700 TL'den\nBaşlayan fiyatlarla.",
        },

        {
          name: "Maybach (1–3 kişi)",

          features: ["3 valiz", "Geniş iç hacim", "Wi-Fi opsiyonel"],

          price:
            "Havaalanı → Aksu: 2700 TL'den\nHavaalanı → Muratpaşa: 2700 TL'den\nHavaalanı → Kepez: 2700 TL'den\nHavaalanı → Kundu: 2800 TL'den\nHavaalanı → Lara: 2800 TL'den\nHavaalanı → Konyaaltı: 2900 TL'den\nHavaalanı → Döşemealtı: 3000 TL'den\nHavaalanı → Serik: 3300 TL'den\nHavaalanı → Belek: 3700 TL'den\nHavaalanı → Kemer: 4200 TL'den\nHavaalanı → Beldibi: 4200 TL'den\nHavaalanı → Göynük: 4500 TL'den\nHavaalanı → Manavgat: 4700 TL'den\nHavaalanı → Side: 4900 TL'den\nHavaalanı → Evrenseki: 5200 TL'den\nHavaalanı → Korkuteli: 5200 TL'den\nHavaalanı → Çıralı: 5400 TL'den\nHavaalanı → Kumluca: 6000 TL'den\nHavaalanı → Alanya: 6900 TL'den\nHavaalanı → Avsallar: 7200 TL'den\nHavaalanı → Mahmutlar: 7700 TL'den\nHavaalanı → Finike: 7700 TL'den\nHavaalanı → Elmalı: 6900 TL'den\nHavaalanı → Akseki: 7500 TL'den\nHavaalanı → Gazipaşa: 8000 TL'den\nHavaalanı → Gündoğmuş: 8000 TL'den\nHavaalanı → Demre: 8500 TL'den\nHavaalanı → İbradı: 8900 TL'den\nHavaalanı → Kaş: 11200 TL'den\nBaşlayan fiyatlarla.",
        },

        {
          name: "Minibüs (1–16 kişi)",

          features: ["12 valiz", "Tur grupları için ideal", "Klima"],

          price:
            "Havaalanı → Aksu: 2700 TL'den\nHavaalanı → Muratpaşa: 2700 TL'den\nHavaalanı → Kepez: 2700 TL'den\nHavaalanı → Kundu: 2800 TL'den\nHavaalanı → Lara: 2800 TL'den\nHavaalanı → Konyaaltı: 2900 TL'den\nHavaalanı → Döşemealtı: 3000 TL'den\nHavaalanı → Serik: 3300 TL'den\nHavaalanı → Belek: 4200 TL'den\nHavaalanı → Kemer: 4900 TL'den\nHavaalanı → Beldibi: 4900 TL'den\nHavaalanı → Göynük: 5200 TL'den\nHavaalanı → Manavgat: 5400 TL'den\nHavaalanı → Side: 5700 TL'den\nHavaalanı → Evrenseki: 6000 TL'den\nHavaalanı → Korkuteli: 6000 TL'den\nHavaalanı → Çıralı: 6200 TL'den\nHavaalanı → Kumluca: 6700 TL'den\nHavaalanı → Alanya: 8500 TL'den\nHavaalanı → Avsallar: 8700 TL'den\nHavaalanı → Mahmutlar: 9200 TL'den\nHavaalanı → Finike: 9500 TL'den\nHavaalanı → Elmalı: 8500 TL'den\nHavaalanı → Akseki: 8700 TL'den\nHavaalanı → Gazipaşa: 9500 TL'den\nHavaalanı → Gündoğmuş: 9500 TL'den\nHavaalanı → Demre: 10300 TL'den\nHavaalanı → İbradı: 10700 TL'den\nHavaalanı → Kaş: 13200 TL'den\nBaşlayan fiyatlarla.",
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

          features: ["6 suitcases", "Infant seat on request", "USB charging"],

          price:
            "Antalya Airport → Aksu: from €35\nAntalya Airport → Muratpaşa: from €35\nAntalya Airport → Kepez: from €35\nAntalya Airport → Kundu: from €35\nAntalya Airport → Lara: from €35\nAntalya Airport → Konyaaltı: from €40\nAntalya Airport → Döşemealtı: from €40\nAntalya Airport → Serik: from €45\nAntalya Airport → Belek: from €50\nAntalya Airport → Kemer: from €55\nAntalya Airport → Beldibi: from €55\nAntalya Airport → Göynük: from €60\nAntalya Airport → Manavgat: from €60\nAntalya Airport → Side: from €65\nAntalya Airport → Evrenseki: from €70\nAntalya Airport → Korkuteli: from €70\nAntalya Airport → Çıralı: from €75\nAntalya Airport → Kumluca: from €80\nAntalya Airport → Alanya: from €105\nAntalya Airport → Avsallar: from €105\nAntalya Airport → Mahmutlar: from €110\nAntalya Airport → Finike: from €110\nAntalya Airport → Elmalı: from €105\nAntalya Airport → Akseki: from €105\nAntalya Airport → Gazipaşa: from €115\nAntalya Airport → Gündoğmuş: from €115\nAntalya Airport → Demre: from €125\nAntalya Airport → İbradı: from €130\nAntalya Airport → Kaş: from €165",
        },

        {
          name: "Maybach (1–3 pax)",

          features: ["3 suitcases", "Spacious interior", "Wi-Fi optional"],

          price:
            "Antalya Airport → Aksu: from €50\nAntalya Airport → Muratpaşa: from €50\nAntalya Airport → Kepez: from €50\nAntalya Airport → Kundu: from €55\nAntalya Airport → Lara: from €55\nAntalya Airport → Konyaaltı: from €55\nAntalya Airport → Döşemealtı: from €55\nAntalya Airport → Serik: from €65\nAntalya Airport → Belek: from €70\nAntalya Airport → Kemer: from €80\nAntalya Airport → Beldibi: from €80\nAntalya Airport → Göynük: from €85\nAntalya Airport → Manavgat: from €90\nAntalya Airport → Side: from €95\nAntalya Airport → Evrenseki: from €100\nAntalya Airport → Korkuteli: from €100\nAntalya Airport → Çıralı: from €105\nAntalya Airport → Kumluca: from €110\nAntalya Airport → Alanya: from €130\nAntalya Airport → Avsallar: from €135\nAntalya Airport → Mahmutlar: from €145\nAntalya Airport → Finike: from €145\nAntalya Airport → Elmalı: from €130\nAntalya Airport → Akseki: from €140\nAntalya Airport → Gazipaşa: from €150\nAntalya Airport → Gündoğmuş: from €150\nAntalya Airport → Demre: from €160\nAntalya Airport → İbradı: from €170\nAntalya Airport → Kaş: from €210",
        },

        {
          name: "Minibus (1–16 pax)",

          features: ["12 suitcases", "Great for groups", "A/C"],

          price:
            "Antalya Airport → Aksu: from €50\nAntalya Airport → Muratpaşa: from €50\nAntalya Airport → Kepez: from €50\nAntalya Airport → Kundu: from €55\nAntalya Airport → Lara: from €55\nAntalya Airport → Konyaaltı: from €55\nAntalya Airport → Döşemealtı: from €55\nAntalya Airport → Serik: from €65\nAntalya Airport → Belek: from €80\nAntalya Airport → Kemer: from €95\nAntalya Airport → Beldibi: from €95\nAntalya Airport → Göynük: from €100\nAntalya Airport → Manavgat: from €105\nAntalya Airport → Side: from €105\nAntalya Airport → Evrenseki: from €110\nAntalya Airport → Korkuteli: from €110\nAntalya Airport → Çıralı: from €115\nAntalya Airport → Kumluca: from €125\nAntalya Airport → Alanya: from €160\nAntalya Airport → Avsallar: from €165\nAntalya Airport → Mahmutlar: from €175\nAntalya Airport → Finike: from €180\nAntalya Airport → Elmalı: from €160\nAntalya Airport → Akseki: from €165\nAntalya Airport → Gazipaşa: from €180\nAntalya Airport → Gündoğmuş: from €180\nAntalya Airport → Demre: from €195\nAntalya Airport → İbradı: from €200\nAntalya Airport → Kaş: from €250",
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
