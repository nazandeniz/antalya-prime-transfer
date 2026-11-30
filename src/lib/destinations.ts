import type { FleetVehicleKey } from "@/lib/fleet-pricing";

export type Destination = {
  key: string;
  name: string;
  region: string;
  trSlug: string;
  enSlug: string;
  prices: Record<FleetVehicleKey, number>;
  tr: {
    title: string;
    description: string;
    intro: string;
    details: string[];
    faq: { question: string; answer: string }[];
  };
  en: {
    title: string;
    description: string;
    intro: string;
    details: string[];
    faq: { question: string; answer: string }[];
  };
};

export const destinations: Destination[] = [
  {
    key: "belek",
    name: "Belek",
    region: "Serik, Antalya",
    trSlug: "antalya-havalimani-belek-transfer",
    enSlug: "antalya-airport-to-belek-transfer",
    prices: { vito: 2200, maybach: 2700, minibus: 3600 },
    tr: {
      title: "Antalya Havalimanı Belek Transfer",
      description: "Antalya Havalimanı Belek transfer seçenekleri, Vito, VIP ve minibüs araçlarının başlangıç fiyatları. Özel transfer teklifinizi WhatsApp üzerinden isteyin.",
      intro: "Antalya Havalimanı ile Belek'teki otel ve konaklama noktaları arasında özel transfer talebinizi kolayca planlayın. Güzergâhınızı ve yolcu sayınızı seçerek size uygun araç için fiyat ve müsaitlik bilgisi isteyin.",
      details: [
        "Belek otelleri ve konaklama noktaları için havalimanından özel transfer talebi",
        "Vito, Maybach ve minibüs seçenekleriyle farklı yolcu gruplarına uygun araç alternatifleri",
        "Rezervasyon öncesinde araç, müsaitlik ve toplam fiyatı ekibimizle teyit etme imkânı",
      ],
      faq: [
        { question: "Antalya Havalimanı Belek transfer fiyatı ne kadar?", answer: "Başlangıç fiyatları araç tipine göre Vito 2.200 TL, Maybach 2.700 TL ve minibüs 3.600 TL'dir. Kesin toplam fiyat ve müsaitlik rezervasyon öncesinde teyit edilir." },
        { question: "Belek transferi için hangi araçları seçebilirim?", answer: "Vito, Maybach ve minibüs seçenekleri bulunur. Yolcu ve bagaj sayınıza uygun aracı seçmek için rezervasyon öncesinde ekibimizden teyit alın." },
        { question: "Transfer talebimi nasıl iletebilirim?", answer: "Alış ve varış noktanızı, transfer tarihinizi ve yolcu sayınızı WhatsApp üzerinden göndererek fiyat ve müsaitlik isteyebilirsiniz." },
      ],
    },
    en: {
      title: "Antalya Airport to Belek Transfer",
      description: "Arrange a private Antalya Airport to Belek transfer. Compare starting prices for Vito, Maybach and minibus vehicles and request a confirmed quote.",
      intro: "Plan a private transfer from Antalya Airport to your hotel or accommodation in Belek. Share your route, travel date and passenger count to request vehicle availability and a confirmed total price.",
      details: [
        "Private airport transfer requests for hotels and accommodation in Belek",
        "Vito, Maybach and minibus options for different passenger groups",
        "Confirm the vehicle, availability and total quote with the team before booking",
      ],
      faq: [
        { question: "How much is an Antalya Airport to Belek transfer?", answer: "Starting prices are TRY 2,200 for a Vito, TRY 2,700 for a Maybach and TRY 3,600 for a minibus. Confirm the final total and availability before booking." },
        { question: "Which vehicles are available for Belek transfers?", answer: "Vito, Maybach and minibus options are listed. Contact the team to confirm the vehicle that fits your passenger and luggage requirements." },
        { question: "How can I request a transfer?", answer: "Send your pick-up point, destination, transfer date and passenger count via WhatsApp to request a quote and availability." },
      ],
    },
  },
  {
    key: "side",
    name: "Side",
    region: "Manavgat, Antalya",
    trSlug: "antalya-havalimani-side-transfer",
    enSlug: "antalya-airport-to-side-transfer",
    prices: { vito: 2900, maybach: 3600, minibus: 4800 },
    tr: {
      title: "Antalya Havalimanı Side Transfer",
      description: "Antalya Havalimanı Side transfer hizmeti için Vito, VIP ve minibüs başlangıç fiyatlarını inceleyin. Özel transfer teklifinizi WhatsApp'tan alın.",
      intro: "Antalya Havalimanı'ndan Side ve Manavgat bölgesindeki konaklama noktanıza özel transfer talep edin. Yolcu sayınıza ve bagajınıza uygun araç seçeneği için fiyat ve müsaitlik bilgisini önceden teyit edin.",
      details: [
        "Side ve Manavgat çevresindeki otel ve konaklama noktaları için transfer talebi",
        "Farklı yolcu grupları için Vito, Maybach ve minibüs araç alternatifleri",
        "Rezervasyon öncesinde güzergâh, araç ve toplam fiyatı teyit etme imkânı",
      ],
      faq: [
        { question: "Antalya Havalimanı Side transfer fiyatı ne kadar?", answer: "Başlangıç fiyatları Vito 2.900 TL, Maybach 3.600 TL ve minibüs 4.800 TL'dir. Kesin toplam fiyat ve müsaitlik rezervasyon öncesinde teyit edilir." },
        { question: "Side transferinde kaç kişilik araç seçebilirim?", answer: "Vito 1–6, Maybach 1–4 ve minibüs 1–16 yolcu kapasitesiyle listelenmiştir. Bagaj ihtiyacınızı da belirterek uygunluğu teyit edin." },
        { question: "Side transferi için nasıl rezervasyon talep ederim?", answer: "Transfer tarihi, alış noktası, varış noktası ve yolcu sayısını WhatsApp üzerinden göndererek teklif isteyin." },
      ],
    },
    en: {
      title: "Antalya Airport to Side Transfer",
      description: "Request a private Antalya Airport to Side transfer. View starting prices for Vito, Maybach and minibus vehicles and confirm your quote before booking.",
      intro: "Request a private ride from Antalya Airport to your accommodation in Side or the Manavgat area. Check vehicle suitability, availability and the total quote before confirming your transfer.",
      details: [
        "Transfer requests for hotels and accommodation in Side and the Manavgat area",
        "Vito, Maybach and minibus vehicle options for different group sizes",
        "Confirm your route, vehicle and total quote before booking",
      ],
      faq: [
        { question: "How much is an Antalya Airport to Side transfer?", answer: "Starting prices are TRY 2,900 for a Vito, TRY 3,600 for a Maybach and TRY 4,800 for a minibus. Confirm the final total and availability before booking." },
        { question: "How many passengers can the vehicles carry?", answer: "The listed capacities are 1–6 passengers for the Vito, 1–4 for the Maybach and 1–16 for the minibus. Confirm luggage suitability with the team." },
        { question: "How do I request a Side transfer?", answer: "Send your transfer date, pick-up point, destination and passenger count via WhatsApp to request a quote." },
      ],
    },
  },
  {
    key: "lara",
    name: "Lara",
    region: "Antalya",
    trSlug: "antalya-havalimani-lara-transfer",
    enSlug: "antalya-airport-to-lara-transfer",
    prices: { vito: 1600, maybach: 2100, minibus: 2400 },
    tr: {
      title: "Antalya Havalimanı Lara Transfer",
      description: "Antalya Havalimanı Lara transfer için özel araç seçenekleri ve başlangıç fiyatları. Vito, Maybach ve minibüs teklifinizi alın.",
      intro: "Antalya Havalimanı ile Lara'daki otel ve konaklama noktaları arasında özel transfer talebi oluşturun. Yolcu sayınızı ve transfer tarihinizi paylaşarak uygun araç ve toplam fiyat bilgisini teyit edin.",
      details: [
        "Lara bölgesindeki otel ve konaklama noktaları için özel transfer talebi",
        "Vito, Maybach ve minibüs araç seçenekleri",
        "Rezervasyon öncesinde müsaitlik ve toplam fiyatı teyit etme imkânı",
      ],
      faq: [
        { question: "Antalya Havalimanı Lara transfer fiyatı ne kadar?", answer: "Başlangıç fiyatları Vito 1.600 TL, Maybach 2.100 TL ve minibüs 2.400 TL'dir. Kesin toplam fiyat rezervasyon öncesinde teyit edilir." },
        { question: "Lara transferi için hangi araçlar mevcut?", answer: "Vito, Maybach ve minibüs seçenekleri listelenmiştir. Yolcu ve bagaj sayınıza göre uygun aracı ekibimizle teyit edin." },
        { question: "Transferimi nasıl talep edebilirim?", answer: "Tarih, alış noktası, varış noktası ve yolcu sayısını WhatsApp üzerinden göndererek teklif isteyin." },
      ],
    },
    en: {
      title: "Antalya Airport to Lara Transfer",
      description: "Arrange a private Antalya Airport to Lara transfer. Compare starting prices for Vito, Maybach and minibus vehicles and request a quote.",
      intro: "Request a private transfer from Antalya Airport to your hotel or accommodation in Lara. Share your travel date and passenger count to confirm a suitable vehicle, availability and total price.",
      details: [
        "Private transfer requests for hotels and accommodation in Lara",
        "Vito, Maybach and minibus vehicle options",
        "Confirm vehicle availability and the total quote before booking",
      ],
      faq: [
        { question: "How much is an Antalya Airport to Lara transfer?", answer: "Starting prices are TRY 1,600 for a Vito, TRY 2,100 for a Maybach and TRY 2,400 for a minibus. Confirm the final total before booking." },
        { question: "Which vehicles can I request for Lara?", answer: "Vito, Maybach and minibus options are listed. Confirm passenger and luggage suitability with the team." },
        { question: "How do I request a transfer?", answer: "Send your date, pick-up point, destination and passenger count via WhatsApp to request a quote." },
      ],
    },
  },
  {
    key: "kemer",
    name: "Kemer",
    region: "Antalya",
    trSlug: "antalya-havalimani-kemer-transfer",
    enSlug: "antalya-airport-to-kemer-transfer",
    prices: { vito: 2500, maybach: 3100, minibus: 4200 },
    tr: {
      title: "Antalya Havalimanı Kemer Transfer",
      description: "Antalya Havalimanı Kemer transfer seçenekleri ve Vito, Maybach, minibüs başlangıç fiyatları. Özel transfer teklifinizi isteyin.",
      intro: "Antalya Havalimanı'ndan Kemer'deki otel ve konaklama noktanıza özel transfer talep edin. Araç kapasitesini, transfer tarihinizi ve toplam fiyatı rezervasyon öncesinde teyit edebilirsiniz.",
      details: [
        "Kemer bölgesindeki otel ve konaklama noktaları için transfer talebi",
        "Vito, Maybach ve minibüs seçenekleri",
        "Yolcu ve bagaj ihtiyacına göre araç uygunluğunu önceden teyit etme",
      ],
      faq: [
        { question: "Antalya Havalimanı Kemer transfer fiyatı ne kadar?", answer: "Başlangıç fiyatları Vito 2.500 TL, Maybach 3.100 TL ve minibüs 4.200 TL'dir. Kesin toplam fiyat rezervasyon öncesinde teyit edilir." },
        { question: "Kemer transferi için kaç kişilik araç var?", answer: "Vito 1–6, Maybach 1–4 ve minibüs 1–16 yolcu kapasitesiyle listelenmiştir. Bagaj durumunu da belirterek uygunluğu teyit edin." },
        { question: "Kemer transferi için nasıl teklif alırım?", answer: "Transfer tarihi, alış-varış noktaları ve yolcu sayısını WhatsApp üzerinden iletin." },
      ],
    },
    en: {
      title: "Antalya Airport to Kemer Transfer",
      description: "Request a private Antalya Airport to Kemer transfer. Compare Vito, Maybach and minibus starting prices and confirm availability.",
      intro: "Arrange a private transfer from Antalya Airport to your accommodation in Kemer. Share your travel date and group size to confirm vehicle suitability, availability and the total quote.",
      details: [
        "Transfer requests for hotels and accommodation in Kemer",
        "Vito, Maybach and minibus vehicle options",
        "Confirm passenger and luggage suitability before booking",
      ],
      faq: [
        { question: "How much is an Antalya Airport to Kemer transfer?", answer: "Starting prices are TRY 2,500 for a Vito, TRY 3,100 for a Maybach and TRY 4,200 for a minibus. Confirm the final total before booking." },
        { question: "How many passengers can the vehicles carry?", answer: "The listed capacities are 1–6 for the Vito, 1–4 for the Maybach and 1–16 for the minibus. Confirm luggage suitability with the team." },
        { question: "How can I request a Kemer transfer quote?", answer: "Send your travel date, pick-up and drop-off points and passenger count via WhatsApp." },
      ],
    },
  },
  {
    key: "alanya",
    name: "Alanya",
    region: "Antalya",
    trSlug: "antalya-havalimani-alanya-transfer",
    enSlug: "antalya-airport-to-alanya-transfer",
    prices: { vito: 4600, maybach: 5500, minibus: 7200 },
    tr: {
      title: "Antalya Havalimanı Alanya Transfer",
      description: "Antalya Havalimanı Alanya transfer hizmeti için Vito, Maybach ve minibüs başlangıç fiyatları. Özel transfer teklifinizi WhatsApp'tan alın.",
      intro: "Antalya Havalimanı ile Alanya'daki otel ve konaklama noktaları arasında özel transfer talep edin. Yolcu ve bagaj sayınızı paylaşarak araç uygunluğu, müsaitlik ve toplam fiyatı önceden teyit edin.",
      details: [
        "Alanya'daki otel ve konaklama noktaları için özel transfer talebi",
        "Farklı grup büyüklükleri için Vito, Maybach ve minibüs alternatifleri",
        "Uzun güzergâh planlaması için tarih, varış noktası ve araç bilgisini önceden teyit etme",
      ],
      faq: [
        { question: "Antalya Havalimanı Alanya transfer fiyatı ne kadar?", answer: "Başlangıç fiyatları Vito 4.600 TL, Maybach 5.500 TL ve minibüs 7.200 TL'dir. Kesin toplam fiyat rezervasyon öncesinde teyit edilir." },
        { question: "Alanya transferi için hangi araçları seçebilirim?", answer: "Vito, Maybach ve minibüs seçenekleri listelenmiştir. Yolcu ve bagaj sayınıza uygun aracı ekibimizle teyit edin." },
        { question: "Alanya transferi için nasıl rezervasyon talep ederim?", answer: "Transfer tarihi, alış noktası, varış adresi ve yolcu sayısını WhatsApp üzerinden ileterek teklif isteyin." },
      ],
    },
    en: {
      title: "Antalya Airport to Alanya Transfer",
      description: "Book a private Antalya Airport to Alanya transfer. Compare starting prices for Vito, Maybach and minibus vehicles and request a confirmed quote.",
      intro: "Request a private ride from Antalya Airport to your hotel or accommodation in Alanya. Share your exact destination, travel date and passenger count to confirm vehicle availability and the total quote.",
      details: [
        "Private airport transfer requests for hotels and accommodation in Alanya",
        "Vito, Maybach and minibus alternatives for different group sizes",
        "Confirm the exact destination, vehicle and total quote before booking",
      ],
      faq: [
        { question: "How much is an Antalya Airport to Alanya transfer?", answer: "Starting prices are TRY 4,600 for a Vito, TRY 5,500 for a Maybach and TRY 7,200 for a minibus. Confirm the final total before booking." },
        { question: "Which vehicles are available for Alanya transfers?", answer: "Vito, Maybach and minibus options are listed. Confirm passenger and luggage suitability with the team." },
        { question: "How do I request an Alanya transfer?", answer: "Send your travel date, exact destination, pick-up point and passenger count via WhatsApp to request a quote." },
      ],
    },
  },
];

export function getDestinationBySlug(slug: string, lang: "tr" | "en") {
  return destinations.find((destination) =>
    lang === "tr" ? destination.trSlug === slug : destination.enSlug === slug,
  );
}
