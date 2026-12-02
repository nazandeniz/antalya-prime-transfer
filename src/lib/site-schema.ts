export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://antalyaprimetransfer.com/#business",
      name: "Antalya Prime Transfer",
      url: "https://antalyaprimetransfer.com/",
      logo: "https://antalyaprimetransfer.com/logo.png",
      description:
        "Private airport transfers from Antalya Airport to Belek, Lara, Kemer, Side, Alanya and destinations across Antalya. Request vehicle availability and a confirmed quote.",
      telephone: "+905378237524",
      email: "booking@antalyaprimetransfer.com",
      sameAs: ["https://instagram.com/primetransfer_antalya"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Antalya",
        addressCountry: "TR",
      },
      areaServed: [
        { "@type": "City", name: "Antalya" },
        { "@type": "Place", name: "Antalya Airport" },
        { "@type": "AdministrativeArea", name: "Antalya Province" },
        { "@type": "City", name: "Belek" },
        { "@type": "City", name: "Lara" },
        { "@type": "City", name: "Kemer" },
        { "@type": "City", name: "Side" },
        { "@type": "City", name: "Alanya" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://antalyaprimetransfer.com/#organization",
      name: "Antalya Prime Transfer",
      url: "https://antalyaprimetransfer.com/",
      logo: "https://antalyaprimetransfer.com/logo.png",
    },
    {
      "@type": "WebSite",
      "@id": "https://antalyaprimetransfer.com/#website",
      url: "https://antalyaprimetransfer.com/",
      name: "Antalya Prime Transfer",
      publisher: {
        "@id": "https://antalyaprimetransfer.com/#organization",
      },
      inLanguage: ["tr-TR", "en", "de", "ru"],
    },
  ],
} as const;
