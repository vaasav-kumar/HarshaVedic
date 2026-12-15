import {
  BUSINESS,
  DOCTOR_CREDENTIALS,
  FAQ_ITEMS,
  GOOGLE_MAPS_LISTING_URL,
  SERVICES,
  SITE_NAME,
  SITE_URL,
  SURROUNDING_AREAS,
} from "../config/seo";

function openingHoursSpecification() {
  return BUSINESS.hours.map(({ days, opens, closes }) => ({
    "@type": "OpeningHoursSpecification" as const,
    dayOfWeek: [...days],
    opens,
    closes,
  }));
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MedicalBusiness", "MedicalClinic", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      description:
        "Ayurvedic Clinic & Wellness Center in Medavakkam, Chennai offering Kerala Panchakarma, pain management, women's health, and natural healing by Dr. Harsita Devi J.K.",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/og-image.jpg`,
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      priceRange: "$$",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, UPI, Bank Transfer",
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.address.street,
        addressLocality: BUSINESS.address.city,
        addressRegion: BUSINESS.address.region,
        postalCode: BUSINESS.address.postalCode,
        addressCountry: BUSINESS.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: BUSINESS.geo.latitude,
        longitude: BUSINESS.geo.longitude,
      },
      hasMap: GOOGLE_MAPS_LISTING_URL,
      areaServed: [
        { "@type": "Place", name: "Medavakkam, Chennai" },
        ...SURROUNDING_AREAS.map((area) => ({
          "@type": "Place",
          name: `${area}, Chennai`,
        })),
      ],
      openingHoursSpecification: openingHoursSpecification(),
      sameAs: [
        BUSINESS.social.instagram,
        BUSINESS.social.youtube,
        BUSINESS.social.facebook,
        BUSINESS.social.linkedin,
        GOOGLE_MAPS_LISTING_URL,
        BUSINESS.citations.justdial,
        BUSINESS.citations.practo,
      ],
      medicalSpecialty: "Ayurvedic medicine",
      employee: { "@id": `${SITE_URL}/#physician` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Ayurvedic Services",
        itemListElement: SERVICES.map((service, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "MedicalTherapy",
            name: service.name,
            description: service.description,
            ...("url" in service && service.url
              ? { url: `${SITE_URL}${service.url}` }
              : {}),
          },
        })),
      },
    },
    {
      "@type": "Physician",
      "@id": `${SITE_URL}/#physician`,
      name: BUSINESS.doctor,
      description: `${BUSINESS.doctor}, BAMS, DNHE — Ayurveda doctor in Medavakkam at Harsha Vedic. Registered with ${DOCTOR_CREDENTIALS.registrationBody} (${DOCTOR_CREDENTIALS.registrationNumber}).`,
      url: `${SITE_URL}/doctor`,
      medicalSpecialty: "Ayurvedic medicine",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: DOCTOR_CREDENTIALS.college,
      },
      hasCredential: DOCTOR_CREDENTIALS.degrees.map((degree) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: degree.fullName,
        alternateName: degree.name,
      })),
      identifier: {
        "@type": "PropertyValue",
        name: "Registration number",
        propertyID: DOCTOR_CREDENTIALS.registrationBody,
        value: DOCTOR_CREDENTIALS.registrationNumber,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${SITE_NAME} – Ayurveda Clinic & Wellness Center in Medavakkam, Chennai`,
      description:
        "Kerala Panchakarma detox therapy, pain management, women's health, stress relief, and Ayurvedic consultation by Dr. Harsita Devi J.K.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
      ],
    },
  ],
};

export function SeoStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
