"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock3,
  Plane,
  BadgeCheck,
  Baby,
  Headphones,
} from "lucide-react";

type WhyChooseUsProps = {
  lang: "tr" | "en";
};

const content = {
  tr: {
    label: "NEDEN BİZİ TERCİH ETMELİSİNİZ?",
    title: "Neden Antalya Prime Transfer?",
    description:
      "Profesyonel sürücülerimiz, sabit fiyatlarımız ve premium araçlarımızla güvenli, konforlu ve güvenilir bir yolculuk sunuyoruz.",

    features: [
      {
        icon: ShieldCheck,
        title: "Lisanslı & Sigortalı",
        description:
          "Profesyonel sürücülerimiz ve tamamen lisanslı, sigortalı araçlarımızla güvenli ulaşım sağlıyoruz.",
      },
      {
        icon: Plane,
        title: "Uçuş Takibi",
        description:
          "Uçuşunuzu takip ediyor ve gecikmelerde karşılama saatinizi ek ücret olmadan güncelliyoruz.",
      },
      {
        icon: Clock3,
        title: "7/24 Hizmet",
        description:
          "Havalimanı transferleri ve özel turlar için gece ve gündüz 7/24 hizmetinizdeyiz.",
      },
      {
        icon: BadgeCheck,
        title: "Sabit Fiyatlar",
        description:
          "Gizli ücret yok. Rezervasyon sırasında gördüğünüz fiyat, ödeyeceğiniz fiyattır.",
      },
      {
        icon: Baby,
        title: "Çocuk Koltuğu",
        description:
          "Bebek ve çocuk koltukları talep üzerine ücretsiz olarak sunulmaktadır.",
      },
      {
        icon: Headphones,
        title: "Hızlı Destek",
        description:
          "WhatsApp veya telefon üzerinden dilediğiniz zaman bize ulaşabilir, hızlı destek alabilirsiniz.",
      },
    ],
  },

  en: {
    label: "WHY CHOOSE US",
    title: "Why Choose Antalya Prime Transfer?",
    description:
      "We provide reliable Antalya Airport Transfers, VIP Transfers and Daily Tours with professional drivers, fixed prices and premium vehicles for a safe and comfortable journey.",

    features: [
      {
        icon: ShieldCheck,
        title: "Licensed & Insured",
        description:
          "Professional drivers with fully licensed and insured vehicles.",
      },
      {
        icon: Plane,
        title: "Flight Tracking",
        description:
          "We monitor your flight and adjust pickup times for delays at no extra cost.",
      },
      {
        icon: Clock3,
        title: "24/7 Service",
        description:
          "Available day and night for airport transfers and private tours.",
      },
      {
        icon: BadgeCheck,
        title: "Fixed Prices",
        description:
          "No hidden fees. The price you book is the price you pay.",
      },
      {
        icon: Baby,
        title: "Child Seats",
        description:
          "Baby and child seats are available on request.",
      },
      {
        icon: Headphones,
        title: "Fast Support",
        description:
          "Reach us anytime via WhatsApp or phone for instant assistance.",
      },
    ],
  },
};

export default function WhyChooseUs({ lang }: WhyChooseUsProps) {
  const current = content[lang];

  return (
    <section
      id="why-choose-us"
      className="bg-slate-50 py-20 md:py-24 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#D4AF37] font-semibold uppercase tracking-widest text-sm">
            {current.label}
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-slate-900">
            {current.title}
          </h2>

          <p className="text-slate-600 mt-4 max-w-3xl mx-auto leading-relaxed">
            {current.description}
          </p>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {current.features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 p-7 hover:shadow-xl transition-all duration-300 hover:border-[#D4AF37] hover:-translate-y-1"
              >
                {/* Icon */}
               <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center mb-5">
                  <Icon
                    className="w-7 h-7 text-[#D4AF37]"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Title */}
                <h3 className="font-semibold text-xl mb-2 text-slate-900">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}