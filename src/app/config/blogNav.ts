/** Lightweight blog list for footer — no image imports. */
export type BlogNavItem = {
  slug: string;
  h1: string;
};

export const BLOG_NAV: BlogNavItem[] = [
  {
    slug: "benefits-of-panchakarma",
    h1: "What Kerala Panchakarma Involves",
  },
  {
    slug: "is-panchakarma-painful",
    h1: "What Panchakarma Can Feel Like",
  },
  {
    slug: "ayurveda-for-fatty-liver",
    h1: "Ayurveda for Fatty Liver: How NAFLD Is Approached",
  },
  {
    slug: "ayurveda-for-diabetes",
    h1: "Ayurveda for Diabetes: How Madhumeha Is Approached",
  },
  {
    slug: "best-foods-after-panchakarma",
    h1: "Best Foods After Panchakarma: Your Post-Detox Diet Guide",
  },
  {
    slug: "home-remedies-for-acidity",
    h1: "Home Remedies for Acidity: Ayurvedic Solutions That Work",
  },
  {
    slug: "ayurveda-for-cervical-pain",
    h1: "Ayurveda for Cervical Pain: Natural Relief for Neck Pain",
  },
  {
    slug: "ayurveda-for-pcos",
    h1: "Ayurveda for PCOS: How Hormonal Imbalance Is Approached",
  },
  {
    slug: "ayurveda-for-migraine",
    h1: "Ayurveda for Migraine: How Headaches Are Approached",
  },
  {
    slug: "ayurveda-for-sinus",
    h1: "Ayurveda for Sinus: How Congestion Is Approached",
  },
  {
    slug: "how-to-describe-symptoms-ayurveda",
    h1: "How to Describe Symptoms to an Ayurveda Doctor",
  },
];

export const BLOG_SLUGS = BLOG_NAV.map((item) => item.slug);
