import { COMPANY } from "./company";

export const localBusinessSchema = {
  "@context": "https://schema.org",

  "@type": "TaxiService",

  name: COMPANY.name,

  url: COMPANY.url,

  image: `${COMPANY.url}/og-image.jpg`,

  logo: `${COMPANY.url}/logo.png`,

  telephone: COMPANY.phone,

  email: COMPANY.email,

  areaServed: "Antalya",

  priceRange: COMPANY.priceRange,

  openingHours: COMPANY.openingHours,

  address: {
    "@type": "PostalAddress",
    addressLocality: "Antalya",
    addressCountry: "TR",
  },

  sameAs: [COMPANY.instagram],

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
};