import {
  BUSINESS,
  SITE_NAME,
  SITE_URL,
} from "../config/seo";
import {
  SYMPTOM_TRACKER_DESCRIPTION,
  SYMPTOM_TRACKER_FAQS,
  SYMPTOM_TRACKER_H1,
  SYMPTOM_TRACKER_PATH,
  SYMPTOM_TRACKER_STEPS,
  SYMPTOM_TRACKER_TITLE,
} from "../config/symptomTracker";

const pageUrl = `${SITE_URL}${SYMPTOM_TRACKER_PATH}`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}/#webpage`,
      url: pageUrl,
      name: SYMPTOM_TRACKER_TITLE,
      headline: SYMPTOM_TRACKER_H1,
      description: SYMPTOM_TRACKER_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og-image.jpg`,
      },
    },
    {
      "@type": "MedicalWebPage",
      "@id": `${pageUrl}/#medicalwebpage`,
      url: pageUrl,
      name: SYMPTOM_TRACKER_H1,
      description: SYMPTOM_TRACKER_DESCRIPTION,
      audience: {
        "@type": "PeopleAudience",
        geographicArea: {
          "@type": "Place",
          name: "Medavakkam, Chennai",
        },
      },
      specialty: "Ayurvedic medicine",
      lastReviewed: "2026-11-23",
      reviewedBy: {
        "@type": "Physician",
        name: BUSINESS.doctor,
        url: SITE_URL,
      },
      about: {
        "@type": "MedicalBusiness",
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
    {
      "@type": "HowTo",
      "@id": `${pageUrl}/#howto`,
      name: "How to use the Harsha Vedic Ayurveda symptom tracker",
      description:
        "Share your symptoms in a guided chat so Dr. Harsita Devi J.K. can review your case at our Medavakkam clinic.",
      totalTime: "PT5M",
      step: SYMPTOM_TRACKER_STEPS.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.description,
        url: `${pageUrl}#step-${index + 1}`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}/#faq`,
      mainEntity: SYMPTOM_TRACKER_FAQS.map((item) => ({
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
          name: "Symptom Tracker",
          item: pageUrl,
        },
      ],
    },
  ],
};

export function SymptomTrackerStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
