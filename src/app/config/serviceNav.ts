/** Lightweight nav/footer/route list — no image imports (keeps main bundle small). */
export type ServiceNavItem = {
  slug: string;
  /** Short label for menus (h1 without location suffix). */
  label: string;
  subtitle: string;
};

export const SERVICE_NAV: ServiceNavItem[] = [
  {
    slug: "panchakarma",
    label: "Panchakarma Centre",
    subtitle:
      "Kerala Ayurveda treatment in Chennai — authentic Panchakarma detox and rejuvenation at our Medavakkam centre",
  },
  {
    slug: "shirodhara",
    label: "Shirodhara Treatment",
    subtitle:
      "Classical warm-oil Shirodhara for nervous-system calm, stress, and migraine support — planned after physician assessment",
  },
  {
    slug: "ayurvedic-massage",
    label: "Ayurvedic Massage",
    subtitle:
      "Physician-guided Abhyanga and therapeutic oil massage for joint ease, circulation, and deep relaxation",
  },
  {
    slug: "knee-pain-treatment",
    label: "Ayurvedic Treatment for Joint Pain",
    subtitle:
      "Physician-led Ayurvedic treatment for joint pain, knee arthritis, and stiffness — including Abhyanga and Janu Basti",
  },
  {
    slug: "migraine-treatment",
    label: "Ayurvedic Migraine Treatment",
    subtitle:
      "Physician-led Ayurvedic care for chronic migraines, headaches, and stress-related triggers",
  },
  {
    slug: "pcos-treatment",
    label: "PCOS Ayurveda Treatment",
    subtitle:
      "Women's wellness Ayurveda for PCOS, PCOD, hormonal balance, and fertility at our Medavakkam clinic",
  },
  {
    slug: "weight-loss",
    label: "Ayurvedic Weight Management",
    subtitle:
      "Sustainable, natural weight management through metabolic balance – not crash diets or harmful supplements",
  },
  {
    slug: "skin-care",
    label: "Ayurvedic Skin & Hair Care",
    subtitle:
      "Ayurvedic skin and hair care for acne, eczema, pigmentation, and hair fall",
  },
  {
    slug: "back-pain-treatment",
    label: "Ayurvedic Back Pain Treatment",
    subtitle:
      "Ayurvedic care for lower back pain, sciatica, and cervical spondylosis, including Kati Basti and medicated oils",
  },
  {
    slug: "diabetes-treatment",
    label: "Ayurvedic Diabetes Treatment",
    subtitle:
      "Ayurvedic consultation, herbal support, diet guidance, and lifestyle advice for people with diabetes",
  },
  {
    slug: "fatty-liver-treatment",
    label: "Ayurvedic Fatty Liver Treatment",
    subtitle:
      "Ayurvedic consultation, herbal support, diet guidance, and selected detox therapies for fatty liver",
  },
  {
    slug: "wellness-programs",
    label: "Ayurvedic Wellness Programs",
    subtitle:
      "Personalised multi-day programmes that combine traditional therapies, lifestyle guidance, and rejuvenation",
  },
];

export const SERVICE_SLUGS = SERVICE_NAV.map((item) => item.slug);
