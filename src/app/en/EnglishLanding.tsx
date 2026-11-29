"use client";

import { useEffect } from "react";
import {
  Car,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TransferSearch from "@/components/TransferSearch";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhyChooseUs from "@/components/WhyChooseUs";

const company = {
  name: "Antalya Prime Transfer",
  city: "Antalya, Türkiye",
  phone: "+90 537 823 75 24",
  whatsapp: "https://wa.me/905378237524",
  email: "booking@antalyaprimetransfer.com",
  instagram: "https://instagram.com/primetransfer_antalya",
};

const englishContent = {
  nav: {
    services: "Services",
    fleet: "Our Vehicles",
    faq: "FAQ",
    contact: "Contact",
    whyChooseUs: "Why Choose Us",
  },
  hero: {
    title: "Antalya Airport Transfer, VIP Transfers & Private Tours",
    subtitle:
      "Start your holiday with a comfortable private transfer in Antalya. Choose your route, request a quote and travel with professional drivers. Airport pick-up, hotel transfers and private journeys are available around the clock, subject to confirmation.",
    cta1: "Chat on WhatsApp",
    cta2: "Call Now",
  },
  badges: ["Private transfer requests", "24/7 Support", "Route confirmation"],
  services: {
    title: "Our Transfer Services",
    items: [
      {
        icon: <Car className="h-6 w-6" />,
        title: "Airport Transfers",
        desc: "Private pick-up and drop-off between Antalya Airport, hotels and destinations across the region.",
      },
      {
        icon: <MapPin className="h-6 w-6" />,
        title: "Private Tours",
        desc: "Ask our team about private journeys to Perge, Aspendos, Side, Termessos and other local highlights.",
      },
      {
        icon: <ShieldCheck className="h-6 w-6" />,
        title: "Hotel & Business Transfers",
        desc: "Transfer requests for hotels, agencies and business trips can be discussed with our team.",
      },
    ],
  },
  fleet: {
    title: "Our Vehicles · Transfer Options",
    note: "Vehicle availability, passenger capacity and luggage allowance are confirmed for each request.",
    viewImages: "View Images",
    cars: [
      {
        name: "Vito Minivan (up to 7 passengers)",
        features: ["Private airport pick-up", "Comfortable passenger cabin", "Luggage space confirmed on request", "Child seat on request"],
        price: "Contact us for a route-specific quote.",
      },
      {
        name: "VIP Vehicle",
        features: ["Private transfer option", "Comfortable interior", "Availability confirmed before booking", "Details provided on request"],
        price: "Contact us for availability and pricing.",
      },
      {
        name: "Minibus",
        features: ["Group transfer option", "Passenger capacity confirmed on request", "Suitable for larger groups", "Availability subject to confirmation"],
        price: "Contact us for availability and pricing.",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Can I choose any pick-up and drop-off location?",
        a: "Yes. Select both locations in the transfer search form. Our team will confirm the route, availability and final price.",
      },
      {
        q: "Can I request a transfer from Belek to Antalya Airport?",
        a: "Yes. You can choose Belek as your pick-up location and Antalya Airport as your destination.",
      },
      {
        q: "How do I confirm my transfer?",
        a: "The search form opens WhatsApp with your route and passenger details. Our team will confirm availability and the total price before your booking is finalised.",
      },
      {
        q: "Can I request a child seat?",
        a: "Please mention the child's age and the type of seat you need in your WhatsApp message.",
      },
    ],
  },
  contact: {
    title: "Contact Us",
    desc: "Reach our team by WhatsApp, phone or email.",
    form_note: "Send us your question and we will get back to you.",
    name: "Full Name",
    message: "Your Message",
    send: "Send Message",
  },
  legal: {
    note: "Transfer requests are subject to availability and confirmation.",
    kvkk: "Privacy Notice",
    privacy: "Privacy Policy",
  },
};

export default function EnglishLanding() {
  useEffect(() => {
    document.documentElement.lang = "en";
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      <Navbar
        company={company}
        lang="en"
        t={englishContent}
        setLang={() => undefined}
      />
      <main>
        <Hero company={company} t={englishContent} />
        <TransferSearch phone={company.phone} />
        <Services t={englishContent} />
        <Fleet t={englishContent} />
        <FAQ t={englishContent} />
        <Contact company={company} t={englishContent} />
        <WhyChooseUs lang="en" />
      </main>
      <Footer company={company} />
    </div>
  );
}
