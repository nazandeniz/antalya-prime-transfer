import type { ReactNode } from "react";

export type Language = "tr" | "en" | "de" | "ru";

export type CompanyInfo = {
  name: string;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
};

export type LandingContent = {
  nav: {
    services: string;
    fleet: string;
    faq: string;
    contact: string;
    whyChooseUs: string;
    destinations: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta1: string;
    cta2: string;
    caption: string;
  };
  badges: string[];
  services: {
    title: string;
    items: Array<{
      icon: ReactNode;
      title: string;
      desc: string;
    }>;
  };
  fleet: {
    title: string;
    note: string;
    viewImages: string;
    ratingLabel: string;
    cars: Array<{
      name: string;
      features: string[];
      price: string;
    }>;
  };
  faq: {
    title: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  contact: {
    title: string;
    desc: string;
    form_note: string;
    name: string;
    emailLabel: string;
    sending: string;
    success: string;
    successDesc: string;
    error: string;
    errorDesc: string;
    message: string;
    send: string;
  };
  legal: {
    note: string;
    kvkk: string;
    privacy: string;
  };
};
