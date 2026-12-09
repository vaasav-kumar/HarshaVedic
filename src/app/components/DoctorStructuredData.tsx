import {
  BUSINESS,
  DOCTOR_CREDENTIALS,
  GOOGLE_MAPS_LISTING_URL,
  SITE_NAME,
  SITE_URL,
} from "../config/seo";
import { DOCTOR_PAGE, getDoctorPageUrl } from "../config/doctorPage";

export function DoctorStructuredData() {
  const pageUrl = getDoctorPageUrl();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}/#webpage`,
        url: pageUrl,
        name: DOCTOR_PAGE.title,
        description: DOCTOR_PAGE.metaDescription,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#physician` },
        inLanguage: "en-IN",
      },
      {
        "@type": "Physician",
        "@id": `${SITE_URL}/#physician`,
        name: BUSINESS.doctor,
        description: DOCTOR_PAGE.overview,
        url: pageUrl,
        medicalSpecialty: "Ayurvedic medicine",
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
        worksFor: {
          "@type": ["MedicalBusiness", "MedicalClinic", "LocalBusiness"],
          name: SITE_NAME,
          url: SITE_URL,
          telephone: BUSINESS.phone,
          hasMap: GOOGLE_MAPS_LISTING_URL,
          address: {
            "@type": "PostalAddress",
            streetAddress: BUSINESS.address.street,
            addressLocality: BUSINESS.address.city,
            addressRegion: BUSINESS.address.region,
            postalCode: BUSINESS.address.postalCode,
            addressCountry: BUSINESS.address.country,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: DOCTOR_PAGE.h1,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}/#faq`,
        mainEntity: DOCTOR_PAGE.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
