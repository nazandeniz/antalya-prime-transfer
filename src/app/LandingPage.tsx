"use client";

import { useEffect } from "react";
import { Car, ShieldCheck, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TransferSearch from "@/components/TransferSearch";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import FAQ from "@/components/FAQ";
import DestinationLinks from "@/components/DestinationLinks";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhyChooseUs from "@/components/WhyChooseUs";
import { fleetVehicleSpecs, formatFleetPriceList } from "@/lib/fleet-pricing";
import type { Language, LandingContent } from "@/lib/content-types";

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
      destinations: "Destinasyonlar",
    },

    hero: {
      title: "Antalya Havalimanı Transfer, VIP Transfer ve Günlük Turlar",
      subtitle:
        "Antalya Havalimanı Transfer, Otel Transfer ve Özel Günlük Turlar hizmetlerimizle tatilinize konforlu bir başlangıç yapın. Uçuş takibi, profesyonel şoförler ve VIP araçlarımızla 7/24 güvenilir ulaşım sağlıyoruz.",
      cta1: "WhatsApp ile Yaz",
      cta2: "Hemen Ara",
      caption: "Güvenilir Antalya Havalimanı Transferi • 7/24 Hizmet",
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
      ratingLabel: "5 yıldız",

      cars: [
        {
          name: `Vito Minivan (${fleetVehicleSpecs.vito.passengers} kişi)`,

          features: ["Havaalanında karşılama", `${fleetVehicleSpecs.vito.suitcases} valiz`, "Bebek koltuğu opsiyonel", "USB şarj, Ücretsiz Wi-Fi ve TV"],

          price: formatFleetPriceList("vito", "tr"),
        },

        {
          name: `Maybach (${fleetVehicleSpecs.maybach.passengers} kişi)`,

          features: ["Havaalanında karşılama", `${fleetVehicleSpecs.maybach.suitcases} valiz`, "Geniş iç hacim", "USB şarj, Ücretsiz Wi-Fi ve TV"],

          price: formatFleetPriceList("maybach", "tr"),
        },

        {
          name: `Minibüs (${fleetVehicleSpecs.minibus.passengers} kişi)`,

          features: ["Havaalanında karşılama", `${fleetVehicleSpecs.minibus.suitcases} valiz`, "Tur grupları için ideal", "USB şarj, Ücretsiz Wi-Fi ve TV"],

          price: formatFleetPriceList("minibus", "tr"),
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
      emailLabel: "E-posta",
      sending: "Gönderiliyor...",
      success: "Mesajınız gönderildi.",
      successDesc: "En kısa sürede size dönüş yapacağız.",
      error: "Mesaj gönderilemedi.",
      errorDesc: "Lütfen birkaç dakika sonra tekrar deneyin.",

      message: "Mesajınız",

      send: "Gönder",
    },

    legal: {
      note: "*Ücretsiz iptal, araç çıkışına 12 saat kalaya kadar geçerlidir.",

      kvkk: "KVKK Aydınlatma Metni (hazırlanıyor)",

      privacy: "Gizlilik Politikası (hazırlanıyor)",
    },
  },

  en: {
    nav: {
      services: "Services",
      fleet: "Our Vehicles",
      faq: "FAQ",
      contact: "Contact",
      whyChooseUs: "Why Choose Us",
      destinations: "Destinations",
    },

    hero: {
      title: "Private Antalya Airport Transfer & VIP Transfer Services",

      subtitle:
        "Licensed, safe, and punctual rides. Professional drivers with fully insured, well-maintained vehicles. Private Antalya Airport Transfer, VIP Transfer, Hotel Transfer and Daily Tours to Lara, Belek, Side, Kemer and Alanya. Fixed prices, flight tracking and professional English-speaking drivers available 24/7.",

      cta1: "Chat on WhatsApp",

      cta2: "Call Now",
      caption: "Reliable Antalya Airport Transfer • Available 24/7",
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
      ratingLabel: "5-star rating",

      cars: [
        {
          name: `Vito Minivan (${fleetVehicleSpecs.vito.passengers} passengers)`,

          features: ["Airport pickup", `${fleetVehicleSpecs.vito.suitcases} suitcases`, "Child seat available on request", "USB charging, Free Wi-Fi and TV"],

          price: formatFleetPriceList("vito", "en"),
        },

        {
          name: `Maybach (${fleetVehicleSpecs.maybach.passengers} passengers)`,

          features: ["Airport pickup", `${fleetVehicleSpecs.maybach.suitcases} suitcases`, "Spacious interior", "USB charging, Free Wi-Fi and TV"],
          price: formatFleetPriceList("maybach", "en"),
        },

        {
          name: `Minibus (${fleetVehicleSpecs.minibus.passengers} passengers)`,

          features: ["Airport pickup", `${fleetVehicleSpecs.minibus.suitcases} suitcases`, "Ideal for tour groups", "USB charging, Free Wi-Fi and TV"],

          price: formatFleetPriceList("minibus", "en"),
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

      name: "Full Name",
      emailLabel: "Email",
      sending: "Sending...",
      success: "Message sent successfully!",
      successDesc: "We will get back to you as soon as possible.",
      error: "Message could not be sent.",
      errorDesc: "Please try again in a few moments.",

      message: "Your Message",

      send: "Send",
    },

    legal: {
      note: "*Free cancellation until 12h before vehicle dispatch.",

      kvkk: "Data Protection Notice (coming soon)",

      privacy: "Privacy Policy (coming soon)",
    },
  },

};

const localizedDict: Record<Language, LandingContent> = {
  ...dict,
  de: {
    ...dict.en,
    nav: { services: "Leistungen", fleet: "Unsere Fahrzeuge", faq: "FAQ", contact: "Kontakt", whyChooseUs: "Warum wir?", destinations: "Reiseziele" },
    hero: {
      title: "Privater Flughafentransfer Antalya & VIP-Transfer",
      subtitle: "Planen Sie Ihren privaten Transfer vom Flughafen Antalya zu Hotels und Urlaubsorten in Belek, Lara, Kemer, Side und Alanya. Komfortable Fahrzeuge, Flugüberwachung und persönliche Unterstützung rund um die Uhr.",
      cta1: "WhatsApp-Anfrage",
      cta2: "Jetzt anrufen",
      caption: "Zuverlässiger Flughafentransfer Antalya · 24/7 erreichbar",
    },
    badges: ["Professionelle Fahrer", "24/7 Unterstützung", "Klare Preisangebote"],
    services: {
      title: "Unsere Leistungen",
      items: dict.en.services.items.map((item, i) => ({
        ...item,
        title: ["Flughafentransfer", "Private Tagestouren", "Firmen- & Hoteltransfers"][i],
        desc: [
          "Privater Tür-zu-Tür-Transfer mit Flugüberwachung und abgestimmter Abholzeit.",
          "Individuelle Ausflüge zu Perge, Aspendos, Side, Termessos und weiteren Zielen.",
          "Individuelle Transferlösungen für Hotels, Reiseveranstalter und Veranstaltungen.",
        ][i],
      })),
    },
    fleet: {
      ...dict.en.fleet,
      title: "Unsere Fahrzeuge · Komfort für jede Gruppe",
      note: "Klimatisierte Fahrzeuge mit verschiedenen Kapazitäten. Fahrzeug- und Gepäckverfügbarkeit bitte vor der Buchung bestätigen.",
      viewImages: "Fahrzeug ansehen",
      cars: dict.en.fleet.cars.map((car, i) => ({
        ...car,
        price: formatFleetPriceList((["vito", "maybach", "minibus"] as const)[i], "de"),
        name: ["Vito Minivan (1–6 Fahrgäste)", "Maybach (1–4 Fahrgäste)", "Minibus (1–16 Fahrgäste)"][i],
        features: [
          ["Abholung am Flughafen", "Platz für bis zu 6 Koffer", "Kindersitz auf Anfrage", "USB, WLAN und TV"],
          ["Abholung am Flughafen", "Platz für bis zu 6 Koffer", "Großzügiger Innenraum", "USB, WLAN und TV"],
          ["Abholung am Flughafen", "Platz für bis zu 12 Koffer", "Ideal für Gruppen", "USB, WLAN und TV"],
        ][i],
      })),
    },
    faq: {
      title: "Häufig gestellte Fragen",
      items: [
        { q: "Sind die Preise fest?", a: "Die Preise richten sich nach der Route und dem Fahrzeug. Den Gesamtpreis bestätigen wir vor der Buchung." },
        { q: "Was passiert bei einer Flugverspätung?", a: "Bitte teilen Sie uns Ihre Flugdaten mit. Wir stimmen die Abholung anhand der Fluginformationen ab." },
        { q: "Welche Zahlungsmethoden gibt es?", a: "Die verfügbaren Zahlungsmöglichkeiten werden bei der Angebotsbestätigung mitgeteilt." },
        { q: "Erhalte ich eine Rechnung?", a: "Rechnungsdetails können bei der Buchungsanfrage mit unserem Team abgestimmt werden." },
      ],
    },
    contact: {
      ...dict.en.contact,
      title: "Kontakt & Buchungsanfrage",
      desc: "Kontaktieren Sie uns per WhatsApp, Telefon oder E-Mail.",
      form_note: "Senden Sie Ihre Transferanfrage. Unser Team meldet sich mit Verfügbarkeit und Preisangaben.",
      name: "Vor- und Nachname", emailLabel: "E-Mail-Adresse", sending: "Wird gesendet...",
      success: "Nachricht gesendet.", successDesc: "Wir melden uns so bald wie möglich.",
      error: "Nachricht konnte nicht gesendet werden.", errorDesc: "Bitte versuchen Sie es später erneut.",
      message: "Ihre Nachricht", send: "Anfrage senden",
    },
    legal: { note: "Bedingungen und Stornierungsdetails werden vor der Buchung bestätigt.", kvkk: "Datenschutzhinweis", privacy: "Datenschutzerklärung" },
  },
  ru: {
    ...dict.en,
    nav: { services: "Услуги", fleet: "Наши автомобили", faq: "Вопросы", contact: "Контакты", whyChooseUs: "Почему мы?", destinations: "Направления" },
    hero: {
      title: "Индивидуальный трансфер из аэропорта Антальи и VIP-трансфер",
      subtitle: "Закажите индивидуальный трансфер из аэропорта Антальи в отели и курортные районы Белек, Лара, Кемер, Сиде и Аланья. Комфортабельные автомобили, отслеживание рейса и поддержка при бронировании 24/7.",
      cta1: "Написать в WhatsApp",
      cta2: "Позвонить",
      caption: "Надёжный трансфер из аэропорта Антальи · Поддержка 24/7",
    },
    badges: ["Профессиональные водители", "Поддержка 24/7", "Понятные условия"],
    services: {
      title: "Наши услуги",
      items: dict.en.services.items.map((item, i) => ({
        ...item,
        title: ["Трансфер из аэропорта", "Индивидуальные экскурсии", "Трансферы для отелей и компаний"][i],
        desc: [
          "Индивидуальный трансфер от двери до двери с учётом информации о рейсе.",
          "Индивидуальные поездки в Перге, Аспендос, Сиде, Термессос и другие места.",
          "Транспортные решения для отелей, туристических агентств и мероприятий.",
        ][i],
      })),
    },
    fleet: {
      ...dict.en.fleet,
      title: "Наш автопарк · Комфорт для каждой поездки",
      note: "Автомобили с кондиционером и разной вместимостью. Вместимость для пассажиров и багажа подтвердите перед бронированием.",
      viewImages: "Посмотреть автомобиль",
      cars: dict.en.fleet.cars.map((car, i) => ({
        ...car,
        price: formatFleetPriceList((["vito", "maybach", "minibus"] as const)[i], "ru"),
        name: ["Vito Minivan (1–6 пассажиров)", "Maybach (1–4 пассажира)", "Микроавтобус (1–16 пассажиров)"][i],
        features: [
          ["Встреча в аэропорту", "До 6 чемоданов", "Детское кресло по запросу", "USB, Wi-Fi и TV"],
          ["Встреча в аэропорту", "До 6 чемоданов", "Просторный салон", "USB, Wi-Fi и TV"],
          ["Встреча в аэропорту", "До 12 чемоданов", "Подходит для групп", "USB, Wi-Fi и TV"],
        ][i],
      })),
    },
    faq: {
      title: "Часто задаваемые вопросы",
      items: [
        { q: "Цены фиксированные?", a: "Стоимость зависит от маршрута и выбранного автомобиля. Итоговую цену мы подтверждаем до бронирования." },
        { q: "Что будет, если рейс задержится?", a: "Сообщите нам данные рейса. Мы согласуем время встречи с учётом информации о прибытии." },
        { q: "Какие способы оплаты доступны?", a: "Доступные способы оплаты сообщим при подтверждении предложения." },
        { q: "Можно получить счёт?", a: "Вопросы оформления счёта можно согласовать с нашей командой при запросе бронирования." },
      ],
    },
    contact: {
      ...dict.en.contact,
      title: "Контакты и запрос бронирования",
      desc: "Свяжитесь с нами через WhatsApp, по телефону или электронной почте.",
      form_note: "Отправьте запрос на трансфер. Наша команда уточнит наличие автомобиля и стоимость.",
      name: "Имя и фамилия", emailLabel: "Электронная почта", sending: "Отправка...",
      success: "Сообщение отправлено.", successDesc: "Мы свяжемся с вами в ближайшее время.",
      error: "Не удалось отправить сообщение.", errorDesc: "Пожалуйста, попробуйте позже.",
      message: "Ваше сообщение", send: "Отправить запрос",
    },
    legal: { note: "Условия поездки и отмены подтверждаются до бронирования.", kvkk: "Уведомление о конфиденциальности", privacy: "Политика конфиденциальности" },
  },
};


type LandingPageProps = {
  lang: Language;
};

export default function LandingPage({ lang }: LandingPageProps) {
  const t = localizedDict[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "tr" ? "tr" : lang === "de" ? "de" : lang === "ru" ? "ru" : "en";
  }, [lang]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      <Navbar company={company} lang={lang} t={t} />
      <main>
        <Hero company={company} t={t} lang={lang} />
        <TransferSearch phone={company.phone} lang={lang} />
        <Services t={t} />
        <DestinationLinks lang={lang} />
        <Fleet t={t} lang={lang} />
        <FAQ t={t} />
        <Contact company={company} t={t} lang={lang} />
        <WhyChooseUs lang={lang} />
      </main>
      <Footer company={company} lang={lang} />
    </div>
  );
}