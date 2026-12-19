import { SITE_URL } from "../config/seo";

type FaqItem = { question: string; answer: string };

type FaqStructuredDataProps = {
  /** Route path of the page, e.g. "/" or "/doctor". */
  path: string;
  faqs: readonly FaqItem[];
};

/** FAQPage JSON-LD. Only emit it for FAQs that are visible on the same page. */
export function FaqStructuredData({ path, faqs }: FaqStructuredDataProps) {
  if (faqs.length === 0) return null;
  const pageUrl = `${SITE_URL}${path === "/" ? "" : path}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}/#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
