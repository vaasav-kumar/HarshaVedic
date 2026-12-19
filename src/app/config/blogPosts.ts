import PanchakarmaDetox from "../../assets/panchakarma-detox.webp";
import ChronicDiseaseManagement from "../../assets/chronic-disease-management.webp";
import DietManagement from "../../assets/diet-management.webp";
import HerbalTreatments from "../../assets/herbal-treatments.webp";
import TherapeuticMassages from "../../assets/therapeutic-massages.webp";
import StressAndAnxietyRelief from "../../assets/stress-and-anxiety-relief.webp";
import PCOSTreatment from "../../assets/pcos-treatment.webp";
import NasyaAyurvedaTreatment from "../../assets/nasya-ayurveda-treatment.webp";
import {
  BUSINESS,
  SITE_NAME,
  SITE_URL,
} from "./seo";

export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  excerpt: string;
  publishedAt: string;
  /** Set only after a real edit. Shown as "Updated" and used as dateModified. */
  updatedAt?: string;
  author: string;
  category: string;
  heroImage: string;
  sections: BlogSection[];
  faq: { question: string; answer: string }[];
  relatedSlugs: string[];
  relatedServiceSlugs: string[];
  /** Optional secondary CTA shown beside Book Consultation */
  secondaryCta?: { label: string; href: string };
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "benefits-of-panchakarma",
    title: `Benefits of Panchakarma | ${SITE_NAME}`,
    metaDescription:
      "What Kerala Panchakarma involves: the five procedures, preparation, and post-care diet. General information, not a treatment promise.",
    keywords:
      "benefits of Panchakarma, Panchakarma detox benefits, Kerala Panchakarma, Ayurvedic detox therapy, Panchakarma Chennai, Ayurveda wellness",
    h1: "What Kerala Panchakarma Involves",
    excerpt:
      "Panchakarma is a classical Ayurvedic detox and rejuvenation programme. This guide explains the procedures and what a typical programme includes.",
    publishedAt: "2026-06-23",
    author: BUSINESS.doctor,
    category: "Panchakarma",
    heroImage: PanchakarmaDetox,
    sections: [
      {
        heading: "What Is Panchakarma?",
        paragraphs: [
          "Panchakarma — meaning 'five actions' in Sanskrit — is Ayurveda's flagship detox and rejuvenation therapy. Developed over thousands of years in Kerala, it uses five primary cleansing procedures (Vamana, Virechana, Basti, Nasya, and Raktamokshana) along with preparatory and follow-up therapies to remove accumulated toxins (Ama) from deep tissues.",
          "A programme is matched to Prakriti (body constitution) and current imbalance. It usually runs 7 to 21 days and moves through preparation, the main procedures, and post-care diet. Suitability is decided by a physician.",
        ],
      },
      {
        heading: "Top Benefits of Panchakarma",
        bullets: [
          "Ama — Classical texts describe Panchakarma as a way to clear accumulated toxins from tissues and digestive channels",
          "Agni — Preparation and diet are used to support digestion",
          "Ojas — Rejuvenation therapies are sometimes added after the main procedures",
          "Chronic concerns — Physicians may consider it for arthritis, skin conditions, migraines, PCOS, and lifestyle-related imbalance after assessment",
          "Nervous system — Shirodhara and Nasya are used when stress is part of the picture",
          "Rasayana — Post-procedure rejuvenation is a separate step, not a promise of anti-ageing",
          "Weight — Metabolic patterns may be reviewed; weight change is not guaranteed",
          "Sleep and energy — These are discussed at follow-up. Change varies from person to person",
        ],
      },
      {
        heading: "Who Should Consider Panchakarma?",
        paragraphs: [
          "Panchakarma is recommended for anyone experiencing chronic fatigue, digestive issues, recurring infections, skin problems, joint pain, hormonal imbalances, or mental stress. It is also ideal as a seasonal detox — especially during Ritu Sandhi (seasonal transitions) in spring and autumn.",
          "Even healthy individuals benefit from Panchakarma as preventive care. Regular detox every 1–2 years helps maintain optimal health and prevents the accumulation of toxins from modern diets and environmental exposure.",
        ],
      },
      {
        heading: "What Happens During a Panchakarma Program?",
        paragraphs: [
          "A typical programme has three phases: Purvakarma (preparation with oil massage and steam), Pradhanakarma (main cleansing procedures selected for the dosha), and Paschatkarma (post-treatment diet and lifestyle guidance). A physician should supervise each phase.",
        ],
      },
    ],
    faq: [
      {
        question: "How often should I do Panchakarma?",
        answer:
          "Most people benefit from Panchakarma once a year for maintenance, or twice a year during seasonal transitions. Those with chronic conditions may need a longer program initially, followed by shorter maintenance sessions.",
      },
      {
        question: "Are the benefits of Panchakarma permanent?",
        answer:
          "Diet and lifestyle after treatment affect how a person feels afterwards. Toxins can build up again without those follow-up habits. Lasting change is not guaranteed.",
      },
      {
        question: "Can I do Panchakarma if I am on medication?",
        answer:
          "Only with a qualified Ayurvedic physician who can coordinate with the existing treatment plan. Share all current medicines at the consultation, and do not stop a prescribed medicine on your own.",
      },
    ],
    relatedSlugs: [
      "is-panchakarma-painful",
      "best-foods-after-panchakarma",
      "ayurveda-for-cervical-pain",
    ],
    relatedServiceSlugs: ["panchakarma", "weight-loss", "wellness-programs"],
  },
  {
    slug: "is-panchakarma-painful",
    title: `Is Panchakarma Painful? What to Expect | ${SITE_NAME}`,
    metaDescription:
      "What Panchakarma can feel like, including temporary discomfort and common short-term effects. Comfort varies by procedure and person.",
    keywords:
      "is Panchakarma painful, Panchakarma side effects, Panchakarma experience, Virechana, Basti therapy, Panchakarma Chennai",
    h1: "What Panchakarma Can Feel Like",
    excerpt:
      "Comfort during Panchakarma varies by procedure and person. This guide describes common sensations, including temporary discomfort.",
    publishedAt: "2026-06-30",
    author: BUSINESS.doctor,
    category: "Panchakarma",
    heroImage: TherapeuticMassages,
    sections: [
      {
        heading: "Comfort Varies by Procedure",
        paragraphs: [
          "Panchakarma is a therapeutic cleansing process. Preparatory therapies such as Abhyanga (oil massage) and Shirodhara (warm oil on the forehead) are often described as calming. Other procedures can cause nausea, loose motions, or short-term discomfort. A physician should watch the response and adjust the protocol.",
          "Tell the physician about pain tolerance, anxiety, and existing conditions before the programme starts.",
        ],
      },
      {
        heading: "What Each Procedure Feels Like",
        bullets: [
          "Abhyanga (oil massage) — Warm, soothing, and deeply relaxing. Many patients fall asleep during this therapy",
          "Swedana (herbal steam) — Mild warmth and sweating. Feels like a gentle sauna session",
          "Vamana (therapeutic emesis) — Can cause nausea during the process, but is over within 1–2 hours. Patients feel lighter afterward",
          "Virechana (purgation) — Mild to moderate loose motions for several hours. Rest and hydration are provided at the clinic",
          "Basti (medicated enema) — Often brief discomfort. Warm herbal decoction is used for constipation and Vata-related pain; response varies",
          "Nasya (nasal drops) — Brief tingling or warmth in the sinuses. Used for headaches and sinus complaints",
          "Shirodhara — A continuous stream of warm oil on the forehead. Many people find it calming; comfort varies",
        ],
      },
      {
        heading: "Common Temporary Side Effects",
        paragraphs: [
          "During Panchakarma, it is normal to experience mild fatigue, increased sleep, changes in appetite, or emotional release. These are signs that the body is actively detoxifying — not side effects to worry about. Your physician monitors you daily and adjusts food, rest, and therapies accordingly.",
          "Panchakarma needs qualified supervision and proper preparation (Purvakarma). Self-administered or poorly prepared procedures carry more risk. Discuss your health conditions before starting.",
        ],
      },
      {
        heading: "What to Tell Your Physician",
        paragraphs: [
          "Share pain tolerance, anxiety, chronic illness, and current medicines before treatment. The physician can change the protocol, the pace, or the diet plan.",
          "Pre- and post-treatment diet guidance is part of keeping the procedure tolerable. Comfort is monitored; it is not guaranteed.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I work during Panchakarma?",
        answer:
          "Plan leave for the main cleansing procedures, often a few days. Preparatory and follow-up phases are usually lighter, and some people manage part-time work. Ask the supervising physician.",
      },
      {
        question: "Is Panchakarma safe for elderly patients?",
        answer:
          "Only after an individual assessment. Gentler oleation, mild Swedana, and Basti are often discussed instead of stronger procedures such as Vamana.",
      },
      {
        question: "What if I feel sick during treatment?",
        answer:
          "Inform your therapist or doctor immediately. Treatment intensity can be reduced, and supportive therapies like rest, warm fluids, and gentle massage are provided.",
      },
    ],
    relatedSlugs: [
      "benefits-of-panchakarma",
      "best-foods-after-panchakarma",
      "ayurveda-for-cervical-pain",
    ],
    relatedServiceSlugs: ["panchakarma", "wellness-programs"],
  },
  {
    slug: "ayurveda-for-fatty-liver",
    title: `Ayurveda for Fatty Liver: Natural Treatment Guide | ${SITE_NAME}`,
    metaDescription:
      "Ayurveda for fatty liver (NAFLD): herbs, diet, Panchakarma, and lifestyle notes. General information, not a treatment promise.",
    keywords:
      "Ayurveda for fatty liver, fatty liver treatment Ayurveda, NAFLD Ayurvedic treatment, liver detox Ayurveda, Medavakkam Ayurvedic clinic",
    h1: "Ayurveda for Fatty Liver: How NAFLD Is Approached",
    excerpt:
      "Fatty liver disease is often linked with diet and lifestyle. Ayurveda describes it through Pitta, Kapha, and Agni, and a physician decides whether diet, herbs, or Panchakarma are suitable.",
    publishedAt: "2026-07-07",
    author: BUSINESS.doctor,
    category: "Chronic Conditions",
    heroImage: ChronicDiseaseManagement,
    sections: [
      {
        heading: "Understanding Fatty Liver in Ayurveda",
        paragraphs: [
          "In Ayurveda, fatty liver is understood as a condition involving Medodushti (fat tissue corruption), Agnimandya (weakened digestive fire), and Srotorodha (channel obstruction). Excess Kapha and Ama accumulate in the liver (Yakrit), impairing its ability to process fats and toxins.",
          "Non-alcoholic fatty liver disease (NAFLD) is increasingly common due to sedentary lifestyles, processed foods, and metabolic syndrome. Ayurveda addresses the root cause rather than only managing liver enzyme levels.",
        ],
      },
      {
        heading: "Ayurvedic Treatment for Fatty Liver",
        bullets: [
          "Herbal formulations — Kutki, Bhumi Amla, Punarnava, and Kalmegh are classical herbs discussed in Ayurvedic liver care",
          "Diet correction — A Kapha-Pitta pacifying diet with bitter and astringent tastes (leafy greens, bitter gourd, barley, moong dal)",
          "Agni restoration — Light, warm, easily digestible meals eaten at regular times to rebuild metabolic fire",
          "Panchakarma — Virechana (Pitta cleansing) and Basti are classical procedures a physician may consider for liver care",
          "Exercise and Yoga — Regular walking, Surya Namaskar, and twisting asanas improve circulation and fat metabolism",
          "Stress management — Chronic stress elevates cortisol, which worsens fatty liver. Shirodhara and meditation help",
        ],
      },
      {
        heading: "Foods to Favor and Avoid",
        bullets: [
          "Favor: Bitter gourd, fenugreek, turmeric, barley, oats, green leafy vegetables, moong dal, warm water with lemon",
          "Avoid: Fried foods, refined sugar, white bread, alcohol, excessive dairy, cold and heavy foods, late-night eating",
          "Limit: Red meat, processed snacks, sweetened beverages, and excessive fruit juice",
        ],
      },
      {
        heading: "When to Seek Professional Help",
        paragraphs: [
          "If an ultrasound or blood tests show elevated liver enzymes or grade 2–3 fatty liver, speak with both your physician and an Ayurvedic physician. Any Ayurvedic plan should sit alongside regular medical monitoring. Share reports, current medicines, and related conditions such as diabetes or obesity.",
        ],
      },
    ],
    faq: [
      {
        question: "How does Ayurveda approach fatty liver?",
        answer:
          "Ayurvedic care may include diet changes, activity, herbal support, and selected therapies after reports are reviewed. Improvement is not the same at every stage. Advanced fatty liver needs longer follow-up and regular medical monitoring.",
      },
      {
        question: "How long does Ayurvedic fatty liver treatment take?",
        answer:
          "Duration depends on the stage, related conditions, and how consistently diet and activity guidance are followed. A physician should review liver reports rather than promise a fixed timeline.",
      },
      {
        question: "Can I take Ayurvedic herbs alongside my doctor's medication?",
        answer:
          "Only after both your Ayurvedic physician and your other doctors know the full medicine list, so interactions can be checked.",
      },
    ],
    relatedSlugs: [
      "ayurveda-for-diabetes",
      "benefits-of-panchakarma",
      "best-foods-after-panchakarma",
    ],
    relatedServiceSlugs: [
      "fatty-liver-treatment",
      "panchakarma",
      "weight-loss",
      "diabetes-treatment",
    ],
  },
  {
    slug: "ayurveda-for-diabetes",
    title: `Ayurveda for Diabetes: Madhumeha Management | ${SITE_NAME}`,
    metaDescription:
      "Ayurveda for diabetes (Madhumeha): herbs, diet, Panchakarma, and lifestyle notes. Do not change prescribed medicine on your own.",
    keywords:
      "Ayurveda for diabetes, Madhumeha treatment, Ayurvedic diabetes management, diabetes diet Ayurveda, Ayurvedic doctor Chennai",
    h1: "Ayurveda for Diabetes: How Madhumeha Is Approached",
    excerpt:
      "Ayurveda describes diabetes (Madhumeha) as a metabolic disorder linked with Kapha and Meda. This note covers diet, herbs, and Panchakarma as topics to discuss with a physician. Do not change prescribed medicine on your own.",
    publishedAt: "2026-07-14",
    author: BUSINESS.doctor,
    category: "Chronic Conditions",
    heroImage: DietManagement,
    sections: [
      {
        heading: "Diabetes in Ayurveda: The Madhumeha Perspective",
        paragraphs: [
          "Ayurveda describes diabetes as Madhumeha — literally 'honey urine' — a condition where excess Kapha and Meda (fat tissue) block channels, preventing proper glucose utilization. This leads to elevated blood sugar, frequent urination, thirst, and fatigue.",
          "Unlike symptomatic management alone, Ayurveda targets the underlying doshic imbalance, weakened Agni, and Ojas depletion that drive the disease. Treatment is personalized based on whether your diabetes is primarily Kapha-type (obesity-related), Pitta-type (inflammatory), or Vata-type (lean diabetes).",
        ],
      },
      {
        heading: "Ayurvedic Treatment Approach",
        bullets: [
          "Herbal medicines — Gudmar (Gymnema sylvestre), Vijaysar, Methi, Jamun seed, and Neem are classical herbs discussed for Madhumeha",
          "Diet management — A Kapha-reducing diet with low glycemic foods, bitter vegetables, and controlled portions",
          "Panchakarma — Virechana and Basti are classical procedures a physician may consider. They do not replace diabetes medicine",
          "Exercise — Daily walking (30–45 minutes), Yoga, and Pranayama improve insulin sensitivity",
          "Rasayana therapy — Amalaki, Shilajit, and Chyawanprash help rebuild Ojas and prevent complications",
          "Regular monitoring — Blood sugar tracking combined with Ayurvedic pulse diagnosis (Nadi Pariksha)",
        ],
      },
      {
        heading: "Ayurvedic Diet Tips for Diabetics",
        bullets: [
          "Eat at fixed times — Regular meal timing stabilizes blood sugar better than irregular eating",
          "Start with bitter foods — Bitter gourd juice, methi water, or a small salad of raw greens before meals",
          "Choose whole grains — Barley (Yava), millet, and brown rice over refined white rice",
          "Include spices — Turmeric, cinnamon, fenugreek, and cumin improve glucose metabolism",
          "Avoid — White sugar, sweets, fried snacks, heavy dairy, fruit juices, and excessive rice portions",
          "Stay hydrated — Warm water throughout the day. Avoid cold drinks which weaken Agni",
        ],
      },
      {
        heading: "Integrating Ayurveda with Modern Diabetes Care",
        paragraphs: [
          "Ayurveda is used as a complementary approach alongside conventional diabetes management. Do not stop or reduce prescribed diabetes medicine unless the prescribing doctor advises it.",
          "An Ayurvedic plan should consider HbA1c, BMI, other conditions, and Prakriti, and follow-up should include blood reports.",
        ],
      },
    ],
    faq: [
      {
        question: "How does Ayurveda approach Type 2 diabetes?",
        answer:
          "Ayurveda describes Type 2 diabetes as Madhumeha and may use diet, activity, and herbal support after assessment. Blood sugar response varies. Do not reduce prescribed medicine unless your doctor advises it. Long-standing diabetes still needs conventional monitoring.",
      },
      {
        question: "Is Ayurvedic treatment safe for Type 1 diabetes?",
        answer:
          "Ayurveda can support Type 1 diabetes management through diet, stress relief, and complication prevention, but insulin remains essential. Always coordinate with your endocrinologist.",
      },
      {
        question: "Which Panchakarma procedures are used in diabetes care?",
        answer:
          "Virechana (Pitta cleansing) and Basti (Vata balancing) are the procedures most often discussed. The choice depends on dosha and current blood sugar control, and only after a physician reviews your reports.",
      },
    ],
    relatedSlugs: [
      "ayurveda-for-fatty-liver",
      "home-remedies-for-acidity",
      "benefits-of-panchakarma",
    ],
    relatedServiceSlugs: [
      "diabetes-treatment",
      "weight-loss",
      "panchakarma",
      "fatty-liver-treatment",
    ],
  },
  {
    slug: "best-foods-after-panchakarma",
    title: `Best Foods After Panchakarma: Post-Detox Diet Guide | ${SITE_NAME}`,
    metaDescription:
      "What to eat after Panchakarma? Complete post-detox diet guide with recommended foods, meal timing, and foods to avoid for lasting Panchakarma benefits.",
    keywords:
      "best foods after Panchakarma, post Panchakarma diet, Paschatkarma diet, Ayurvedic diet after detox, Panchakarma recovery food",
    h1: "Best Foods After Panchakarma: Your Post-Detox Diet Guide",
    excerpt:
      "What you eat after Panchakarma is just as important as the treatment itself. Follow these dietary guidelines to preserve detox benefits and rebuild digestive strength.",
    publishedAt: "2026-07-21",
    author: BUSINESS.doctor,
    category: "Panchakarma",
    heroImage: DietManagement,
    sections: [
      {
        heading: "Why Post-Panchakarma Diet Matters",
        paragraphs: [
          "After Panchakarma, your digestive fire (Agni) is in a delicate reset state. The channels (Srotas) are open and clean, but your body is also weakened from the cleansing process. Eating the wrong foods at this stage can reintroduce toxins and undo weeks of treatment.",
          "Paschatkarma — the post-treatment phase — typically lasts 7 to 14 days after the main procedures. During this time, food is treated carefully. A physician should give a diet plan based on constitution and the procedures used.",
        ],
      },
      {
        heading: "Best Foods to Eat After Panchakarma",
        bullets: [
          "Khichdi — The quintessential post-Panchakarma meal. Soft, warm, and tridoshic when made with moong dal, rice, ghee, and mild spices",
          "Moong dal — Lightest of all lentils, easy to digest, and excellent for rebuilding strength",
          "Basmati rice — Nourishing and gentle on the digestive system",
          "Steamed vegetables — Lauki (bottle gourd), carrots, spinach, and pumpkin — cooked soft with minimal spices",
          "Ghee — Small amounts of pure cow ghee kindle Agni and nourish tissues without overloading digestion",
          "Warm soups — Vegetable or dal-based soups provide hydration and easy nutrition",
          "Fresh fruits — Stewed apple, papaya, or pomegranate in moderation (avoid raw cold fruits initially)",
          "Herbal teas — CCF tea (Cumin-Coriander-Fennel), ginger tea, or tulsi tea aid digestion",
        ],
      },
      {
        heading: "Foods to Strictly Avoid After Panchakarma",
        bullets: [
          "Raw salads and cold foods — They shock the weakened Agni and introduce Ama",
          "Heavy, fried, and oily foods — Difficult to digest and counterproductive after detox",
          "Dairy (except ghee) — Curd, cheese, and ice cream are heavy and Kapha-increasing",
          "Non-vegetarian food — Meat is heavy and takes days to digest; avoid for at least 2 weeks",
          "Processed and packaged foods — Preservatives and additives reintroduce toxins",
          "Cold beverages and ice — Always drink room temperature or warm water",
          "Excessive spices — Avoid chili, heavy masalas, and sour pickles initially",
        ],
      },
      {
        heading: "Sample Post-Panchakarma Meal Plan",
        paragraphs: [
          "Day 1–3: Only khichdi, moong dal soup, and warm water with ginger. Small, frequent meals (5–6 times daily).",
          "Day 4–7: Add steamed vegetables, soft roti, and stewed fruits. Gradually increase portion sizes.",
          "Day 8–14: Introduce a wider variety — other dals, mild curries, and soaked nuts. Resume normal activity levels.",
          "After 14 days: Transition to your regular Ayurvedic diet based on your Prakriti. Continue avoiding processed foods and eating mindfully.",
        ],
      },
      {
        heading: "General Guidelines",
        bullets: [
          "Eat only when hungry — Do not force meals during the recovery phase",
          "Chew thoroughly — Support your weakened Agni by eating slowly",
          "Maintain meal timing — Eat at the same times daily to rebuild routine",
          "Rest adequately — Sleep 7–8 hours; avoid strenuous exercise for the first week",
          "Stay warm — Keep the body warm; avoid air conditioning directly on you",
        ],
      },
    ],
    faq: [
      {
        question: "Can I eat fruits immediately after Panchakarma?",
        answer:
          "Stick to stewed or ripe fruits like papaya and apple for the first week. Raw, cold, or sour fruits should be avoided until Agni is fully restored.",
      },
      {
        question: "When can I resume my normal diet?",
        answer:
          "Most patients return to a regular Ayurvedic diet after 2–3 weeks. However, it is best to permanently reduce processed foods, cold items, and heavy meals.",
      },
      {
        question: "Can I drink coffee or tea after Panchakarma?",
        answer:
          "Avoid coffee for at least 2 weeks as it aggravates Vata and Pitta. Mild herbal teas and ginger tea are fine from day one.",
      },
    ],
    relatedSlugs: [
      "benefits-of-panchakarma",
      "is-panchakarma-painful",
      "home-remedies-for-acidity",
    ],
    relatedServiceSlugs: ["panchakarma", "wellness-programs", "weight-loss"],
  },
  {
    slug: "home-remedies-for-acidity",
    title: `Home Remedies for Acidity: Ayurvedic Solutions | ${SITE_NAME}`,
    metaDescription:
      "Simple Ayurvedic home remedies for acidity and GERD — ginger, fennel, amla, and lifestyle tips. When to try home care vs. consult an Ayurvedic doctor.",
    keywords:
      "home remedies for acidity, Ayurveda for acidity, GERD home remedies, acid reflux Ayurveda, natural acidity relief",
    h1: "Home Remedies for Acidity: Ayurvedic Solutions That Work",
    excerpt:
      "Kitchen measures sometimes used for occasional acidity, and the symptoms that need a physician instead.",
    publishedAt: "2026-07-28",
    author: BUSINESS.doctor,
    category: "Home Remedies",
    heroImage: HerbalTreatments,
    sections: [
      {
        heading: "Acidity in Ayurveda: Amlapitta",
        paragraphs: [
          "Ayurveda describes chronic acidity as Amlapitta — a condition where aggravated Pitta dosha produces excess acid in the stomach. Common triggers include spicy and fried foods, irregular eating, stress, late-night meals, and excessive tea or coffee.",
          "While occasional acidity responds well to home remedies, chronic or severe acid reflux (GERD) needs professional evaluation to prevent complications like ulcers or Barrett's esophagus.",
        ],
      },
      {
        heading: "Effective Home Remedies for Acidity",
        bullets: [
          "Fennel seeds (Saunf) — Chew 1 teaspoon after meals. A commonly used kitchen remedy",
          "Ginger tea — Boil fresh ginger in water. Drink 30 minutes before meals to kindle Agni without aggravating Pitta",
          "Amla (Indian gooseberry) — 1 teaspoon fresh amla juice or amla powder with honey on an empty stomach",
          "Cold milk — Half a cup of cold (not chilled) milk provides temporary relief by neutralizing stomach acid",
          "Coconut water — Naturally cooling and Pitta-pacifying. Drink fresh coconut water mid-morning",
          "Coriander-cumin-fennel tea — Boil equal parts of dhania, jeera, and saunf. Sip throughout the day",
          "Aloe vera juice — 2 tablespoons of fresh aloe juice before meals soothes the stomach lining",
          "Chewing tulsi leaves — 5–6 fresh basil leaves after meals reduce gas and acidity",
        ],
      },
      {
        heading: "Lifestyle Changes to Prevent Acidity",
        bullets: [
          "Eat on time — Skipping meals or eating late at night is a major acidity trigger",
          "Avoid lying down after meals — Wait at least 2–3 hours before sleeping",
          "Reduce spice and oil — Cut back on chili, fried foods, and heavy curries",
          "Manage stress — Practice 10 minutes of deep breathing or meditation daily",
          "Sleep with head elevated — If nighttime reflux is an issue, raise the head of your bed slightly",
          "Stay hydrated — Drink warm water between meals, not during meals",
        ],
      },
      {
        heading: "When Home Remedies Are Not Enough",
        paragraphs: [
          "Consult a physician if acidity occurs more than twice a week, or if there is blood in vomit or stool, unexplained weight loss, difficulty swallowing, or home measures stop helping after 2 weeks. These need an assessment before herbal medicines or Panchakarma.",
        ],
      },
    ],
    faq: [
      {
        question: "Is cold milk good for acidity?",
        answer:
          "Cold milk provides temporary relief by coating the stomach lining, but it can worsen acidity long-term by stimulating acid rebound. Use it sparingly for quick relief.",
      },
      {
        question: "Can I take antacids along with Ayurvedic remedies?",
        answer:
          "Occasional antacid use is fine alongside home remedies. For chronic acidity, Ayurvedic treatment can often reduce the need for antacids over time.",
      },
      {
        question: "Does stress cause acidity?",
        answer:
          "Yes. Stress aggravates Vata, which disturbs Agni and can push Pitta upward, causing acid reflux. Stress management is a key part of Ayurvedic acidity treatment.",
      },
    ],
    relatedSlugs: [
      "ayurveda-for-diabetes",
      "ayurveda-for-fatty-liver",
      "best-foods-after-panchakarma",
    ],
    relatedServiceSlugs: [
      "panchakarma",
      "wellness-programs",
      "fatty-liver-treatment",
    ],
  },
  {
    slug: "ayurveda-for-cervical-pain",
    title: `Ayurveda for Cervical Pain: Neck Pain Relief | ${SITE_NAME}`,
    metaDescription:
      "Ayurvedic notes on cervical pain and spondylosis: herbal oils, Greeva Basti, and Abhyanga. General information, not a pain promise.",
    keywords:
      "Ayurveda for cervical pain, cervical spondylosis Ayurveda, neck pain treatment Ayurveda, Greeva Basti, Ayurvedic doctor Chennai",
    h1: "Ayurveda for Cervical Pain: Natural Relief for Neck Pain",
    excerpt:
      "How Ayurveda describes cervical pain from desk work, posture, or spondylosis, including Greeva Basti, medicated oils, and simple exercises.",
    publishedAt: "2026-08-04",
    author: BUSINESS.doctor,
    category: "Pain Management",
    heroImage: TherapeuticMassages,
    sections: [
      {
        heading: "Cervical Pain in Ayurveda",
        paragraphs: [
          "Cervical pain — including cervical spondylosis, muscle strain, and nerve compression — is primarily a Vata disorder in Ayurveda. Prolonged sitting, poor posture, cold exposure, and stress aggravate Vata in the neck region (Greeva), causing stiffness, pain, and reduced mobility.",
          "Long hours at a computer or phone are a common reason for neck pain. Ayurveda describes this pattern as a Vata imbalance and may use oil therapies, herbal support, and posture advice after assessment.",
        ],
      },
      {
        heading: "Ayurvedic Treatments for Cervical Pain",
        bullets: [
          "Greeva Basti — A warm medicated oil pool is retained on the cervical spine using a dough ring. Deeply nourishing for discs and nerves",
          "Abhyanga — Full-body or local oil massage with Mahanarayan or Karpasasthyadi tailam reduces muscle tension",
          "Swedana — Herbal steam after oil massage improves circulation and flexibility",
          "Nasya — Medicated nasal drops treat cervical pain with associated headaches or vertigo",
          "Panchakarma — Basti (medicated enema) is a classical procedure used for chronic Vata disorders",
          "Herbal medicines — Yograj Guggulu, Rasna, Guggulu, and Shallaki are classical medicines a physician may consider for joints",
          "Kati/Greeva Pichu — Local oil application with cotton soaked in warm medicated oil",
        ],
      },
      {
        heading: "Exercises and Lifestyle Tips",
        bullets: [
          "Neck rotations — Gentle clockwise and anticlockwise rotations, 5 times each, twice daily",
          "Chin tucks — Pull chin toward chest, hold 5 seconds, repeat 10 times to correct forward head posture",
          "Avoid pillow stacking — Use a single firm pillow that supports the natural neck curve",
          "Take breaks — Every 45 minutes of desk work, stand and stretch for 2–3 minutes",
          "Apply warm sesame oil — Self-massage the neck and shoulders before bath, especially in cold weather",
          "Yoga — Bhujangasana (Cobra), Marjariasana (Cat-Cow), and Balasana (Child's Pose) gently mobilize the cervical spine",
          "Avoid — Cold air directly on the neck, heavy bags on one shoulder, and sleeping on the stomach",
        ],
      },
      {
        heading: "When to Visit a Clinic",
        paragraphs: [
          "See a physician if cervical pain lasts beyond 2 weeks, spreads to the arms with numbness or tingling, or comes with dizziness and headaches. Assessment comes before a decision about Greeva Basti, massage, or herbal medicine.",
        ],
      },
    ],
    faq: [
      {
        question: "How many Greeva Basti sessions are needed?",
        answer:
          "A physician usually discusses a course of several sessions. The number depends on severity and is not a promise that pain will stop after a set visit.",
      },
      {
        question: "Can Ayurveda treat cervical spondylosis?",
        answer:
          "Ayurveda does not reverse established bone changes. Oil therapies and herbal support are sometimes used for pain, stiffness, and nerve symptoms after assessment. They do not replace surgical advice when a specialist recommends it.",
      },
      {
        question: "Is cervical pain related to migraines?",
        answer:
          "Cervical nerve irritation can be linked with cervicogenic headaches. Nasya and Greeva Basti are therapies a physician may consider for neck pain with headache. Suitability is individual.",
      },
    ],
    relatedSlugs: [
      "ayurveda-for-sinus",
      "benefits-of-panchakarma",
      "ayurveda-for-migraine",
      "home-remedies-for-acidity",
    ],
    relatedServiceSlugs: [
      "back-pain-treatment",
      "knee-pain-treatment",
      "migraine-treatment",
      "panchakarma",
    ],
  },
  {
    slug: "ayurveda-for-pcos",
    title: `Ayurveda for PCOS: Natural Hormonal Balance | ${SITE_NAME}`,
    metaDescription:
      "Ayurvedic notes on PCOS and PCOD: dosha imbalance, diet, herbs, and Panchakarma. General information after assessment — not a cure promise.",
    keywords:
      "Ayurveda for PCOS, PCOD Ayurveda treatment, PCOS herbal medicine, hormonal imbalance Ayurveda, Ayurvedic doctor Chennai, women's wellness Ayurveda",
    h1: "Ayurveda for PCOS: How Hormonal Imbalance Is Approached",
    excerpt:
      "Ayurveda describes PCOS as a Kapha–Meda imbalance affecting cycles, weight, and skin. This guide covers diet, herbs, and therapies to discuss with a physician.",
    publishedAt: "2026-10-28",
    author: BUSINESS.doctor,
    category: "Women's Health",
    heroImage: PCOSTreatment,
    sections: [
      {
        heading: "PCOS in Ayurveda",
        paragraphs: [
          "Polycystic ovary syndrome (PCOS) and PCOD are described in Ayurveda as patterns of Kapha and Meda (fat tissue) aggravation, often with impaired Agni and accumulated Ama. Irregular cycles, weight gain, acne, hair fall, and insulin resistance are common presentations — each person's mix of symptoms differs.",
          "Care starts with Prakriti assessment and a review of diet, sleep, stress, and existing medicines. Plans are individual; cycle or fertility changes are not guaranteed.",
        ],
      },
      {
        heading: "Ayurvedic Approaches Discussed for PCOS",
        bullets: [
          "Diet — A Kapha-reducing, low-glycaemic pattern with warm cooked meals, bitter and astringent foods, and fewer sweets, fried snacks, and cold dairy",
          "Herbal support — Classical herbs such as Ashoka, Shatavari, Guduchi, and Triphala may be considered after assessment; self-medication is not advised",
          "Panchakarma — Virechana or selected Basti protocols are sometimes used to clear Ama and support metabolism when a physician judges them suitable",
          "Uttara Basti — A specialised reproductive-channel therapy considered only in selected cases under clinical supervision",
          "Lifestyle — Fixed meal times, daily walking, and stress reduction support insulin sensitivity and hormonal rhythm",
          "Skin and hair — Acne and hair fall linked with androgen patterns are addressed as part of the same doshic plan, not as isolated cosmetics",
        ],
      },
      {
        heading: "Daily Routine Tips Often Suggested",
        bullets: [
          "Wake and eat on a consistent schedule — irregular sleep and skipped meals aggravate Kapha and Vata",
          "Prefer warm water and light breakfasts; avoid fruit juices and sugary drinks",
          "Include bitter gourd, fenugreek, greens, millets, and spices such as turmeric and cumin when they suit your digestion",
          "Limit refined carbs, bakery foods, and late-night eating",
          "Practice gentle Yoga (Surya Namaskar, Bhujangasana, Baddha Konasana) and a few minutes of Pranayama daily",
          "Track cycles and share reports (thyroid, sugar, ultrasound) at follow-up so the plan can be adjusted",
        ],
      },
      {
        heading: "When to Seek a Consultation",
        paragraphs: [
          "See a physician if cycles stay irregular for several months, if weight or acne worsen despite lifestyle changes, or if you are planning pregnancy. Ayurveda can be used alongside conventional care; do not stop prescribed hormones or fertility medicine unless the prescribing doctor advises it.",
        ],
      },
    ],
    faq: [
      {
        question: "Can Ayurveda reverse PCOS?",
        answer:
          "Ayurveda aims to rebalance Kapha, Meda, and Agni. Symptom patterns such as cycles, weight, or skin may improve for some people after a supervised plan, but reversal is not promised and depends on severity, age, and consistency.",
      },
      {
        question: "How long does Ayurvedic PCOS care usually take?",
        answer:
          "Duration varies. Many plans are reviewed over several months with diet, herbs, and follow-up. Your physician sets the timeline after seeing history and reports.",
      },
      {
        question: "Is Ayurvedic care safe with birth control pills?",
        answer:
          "It can often be planned alongside existing medicines if you share the full list at consultation. Do not stop oral contraceptives on your own.",
      },
    ],
    relatedSlugs: [
      "ayurveda-for-diabetes",
      "benefits-of-panchakarma",
      "home-remedies-for-acidity",
    ],
    relatedServiceSlugs: [
      "pcos-treatment",
      "weight-loss",
      "skin-care",
      "wellness-programs",
    ],
  },
  {
    slug: "ayurveda-for-migraine",
    title: `Ayurveda for Migraine: Shirodhara & Natural Care | ${SITE_NAME}`,
    metaDescription:
      "Ayurvedic notes on migraine and headaches: Pitta–Vata imbalance, Shirodhara, Nasya, diet, and triggers. General information — not a cure promise.",
    keywords:
      "Ayurveda for migraine, Shirodhara for headache, migraine Ayurvedic treatment, Nasya therapy, Ayurvedic doctor Chennai, natural migraine relief",
    h1: "Ayurveda for Migraine: How Headaches Are Approached",
    excerpt:
      "Ayurveda links many migraines with Pitta–Vata imbalance, digestion, and stress. This guide covers Shirodhara, Nasya, diet, and trigger care to discuss with a physician.",
    publishedAt: "2026-11-04",
    author: BUSINESS.doctor,
    category: "Pain Management",
    heroImage: StressAndAnxietyRelief,
    sections: [
      {
        heading: "Migraine in Ayurveda",
        paragraphs: [
          "Migraines and recurring headaches are often linked in Ayurveda with aggravated Pitta (heat and inflammation) and Vata (nervous-system irregularity), sometimes with poor digestion and Ama. Triggers can include irregular sleep, skipped meals, screen strain, stress, hormonal shifts, and incompatible foods.",
          "Assessment looks at attack pattern, associated symptoms (nausea, light sensitivity, neck pain), current medicines, and Prakriti before any therapy is chosen. Response varies from person to person.",
        ],
      },
      {
        heading: "Therapies Commonly Discussed",
        bullets: [
          "Shirodhara — A continuous stream of warm medicated oil on the forehead, used to calm the nervous system in migraine-prone patterns",
          "Nasya — Medicated nasal drops to clear the head and sinus channels; often considered when headaches involve sinuses or neck",
          "Abhyanga and Shiro Abhyanga — Oil massage of the body and scalp to ease Vata and muscle tension",
          "Herbal support — Classical formulations for Pitta–Vata balance and digestion may be prescribed after assessment; do not self-dose strong herbs",
          "Panchakarma — Selected cleansing procedures are sometimes considered for long-standing cases once digestion is stable",
          "Trigger and diet review — Identifying heat-producing foods, caffeine excess, and irregular meal timing",
        ],
      },
      {
        heading: "Lifestyle Tips That Support Migraine Care",
        bullets: [
          "Keep sleep and meal times steady — fasting too long or sleeping late can provoke Vata–Pitta spikes",
          "Prefer warm, freshly cooked meals; reduce fried, fermented, and very spicy foods if they trigger attacks",
          "Limit excess coffee, alcohol, and cold drinks",
          "Take screen breaks and gentle neck stretches every 45–60 minutes",
          "Practice cooling Pranayama (such as Sheetali) and short meditation when stress is a trigger",
          "Apply a light sesame or medicated oil to the scalp before bath if your physician recommends it",
        ],
      },
      {
        heading: "Working With Existing Migraine Medicine",
        paragraphs: [
          "Ayurvedic care can often run alongside prescribed migraine medicine. Do not stop or reduce abortive or preventive drugs unless the prescribing doctor advises it. Share attack frequency, imaging reports, and all current medicines at the consultation so the plan stays coordinated.",
        ],
      },
    ],
    faq: [
      {
        question: "Does Shirodhara stop migraines?",
        answer:
          "Shirodhara is a calming therapy used in Ayurvedic migraine care. Some people report fewer or milder attacks when it is part of a fuller plan, but it is not a guaranteed cure and suitability is decided after assessment.",
      },
      {
        question: "How many sessions are usually discussed?",
        answer:
          "A short course is often reviewed after the first consultation, then adjusted based on response. The number is individual — not a fixed package that promises relief.",
      },
      {
        question: "Is migraine linked to cervical pain?",
        answer:
          "Neck strain can contribute to cervicogenic headaches. When neck pain and migraine overlap, therapies such as Nasya or local oil treatments may be considered together after examination.",
      },
    ],
    relatedSlugs: [
      "ayurveda-for-sinus",
      "ayurveda-for-cervical-pain",
      "is-panchakarma-painful",
      "benefits-of-panchakarma",
      "how-to-describe-symptoms-ayurveda",
    ],
    relatedServiceSlugs: [
      "migraine-treatment",
      "panchakarma",
      "back-pain-treatment",
      "wellness-programs",
    ],
  },
  {
    slug: "ayurveda-for-sinus",
    title: `Ayurveda for Sinus: Nasya & Natural Care | ${SITE_NAME}`,
    metaDescription:
      "Ayurvedic notes on sinus congestion and chronic sinusitis: Kapha imbalance, Nasya, steam, diet, and lifestyle. General information — not a cure promise.",
    keywords:
      "Ayurveda for sinus, sinusitis Ayurvedic treatment, Nasya for sinus, Ayurvedic nasal drops, chronic sinus Chennai, Peenasa Ayurveda, Ayurvedic doctor Medavakkam",
    h1: "Ayurveda for Sinus: How Congestion Is Approached",
    excerpt:
      "Ayurveda links many sinus complaints with Kapha congestion in the head channels. This guide covers Nasya, steam, diet, and when to see a physician.",
    publishedAt: "2026-12-09",
    author: BUSINESS.doctor,
    category: "Chronic Conditions",
    heroImage: NasyaAyurvedaTreatment,
    sections: [
      {
        heading: "Sinus Complaints in Ayurveda",
        paragraphs: [
          "Recurring nasal block, facial pressure, post-nasal drip, and thick mucus are often described in Ayurveda as Kapha-dominant disorders of the head channels (Urdhwajatrugata), overlapping with classical ideas such as Peenasa and Pratishyaya. Cold exposure, damp weather, dairy-heavy or cold foods, irregular sleep, and unresolved Ama can worsen the pattern.",
          "Assessment looks at whether symptoms are seasonal or year-round, associated headaches or neck stiffness, allergy history, current medicines, and Prakriti before any therapy is chosen. Response varies from person to person.",
        ],
      },
      {
        heading: "Therapies Commonly Discussed",
        bullets: [
          "Nasya — Medicated herbal oils or powders administered through the nostrils to clear sinus pathways; a classical therapy for head and neck Kapha congestion",
          "Steam / Swedana — Herbal steam to the face and upper body to loosen mucus before or alongside Nasya, when the physician recommends it",
          "Abhyanga and Shiro Abhyanga — Oil massage of the body and scalp to ease related Vata tension when headaches or neck stiffness accompany sinus issues",
          "Herbal support — Classical formulations for Kapha clearance and digestion may be prescribed after assessment; do not self-dose strong herbs or nasal oils",
          "Panchakarma — Selected cleansing procedures, including supervised Nasya courses, are sometimes considered for long-standing sinus patterns once digestion is stable",
          "Diet and trigger review — Identifying cold drinks, curd at night, fried foods, and damp-weather habits that feed Kapha congestion",
        ],
      },
      {
        heading: "Lifestyle Tips That Support Sinus Care",
        bullets: [
          "Prefer warm, freshly cooked meals; reduce iced drinks, leftover cold food, and heavy dairy if they worsen congestion",
          "Keep the head and neck warm in air-conditioning and during seasonal transitions",
          "Sleep with the head slightly elevated when night-time drip or block is severe",
          "Practice gentle Jala Neti only if a physician has taught the method and timing; stop if pain or bleeding occurs",
          "Avoid smoking, strong chemical fumes, and dusty exposure when sinuses are flared",
          "Maintain regular meal and sleep times — Kapha tends to settle when Agni and routine are steady",
        ],
      },
      {
        heading: "Working With Existing ENT or Allergy Care",
        paragraphs: [
          "Ayurvedic sinus care can often run alongside ENT, allergy, or general medical treatment. Do not stop prescribed antibiotics, steroid sprays, or antihistamines unless the prescribing doctor advises it. Share imaging reports, allergy tests, and all current medicines at the consultation so the plan stays coordinated.",
          "Seek urgent medical care for high fever, severe facial swelling, vision changes, stiff neck, confusion, or breathing difficulty — these need emergency evaluation, not only Ayurvedic support.",
        ],
      },
    ],
    faq: [
      {
        question: "Does Nasya clear sinusitis?",
        answer:
          "Nasya is a classical Ayurvedic therapy used for Kapha congestion in the head and sinus channels. Some people notice easier breathing or fewer flares when it is part of a fuller plan, but it is not a guaranteed cure and suitability is decided after assessment.",
      },
      {
        question: "How many Nasya sessions are usually discussed?",
        answer:
          "A short supervised course is often reviewed after the first consultation, then adjusted based on response. The number is individual — not a fixed package that promises clearance.",
      },
      {
        question: "Is sinus congestion linked to migraine or neck pain?",
        answer:
          "Sinus pressure can overlap with headaches, and neck tension can worsen the sense of facial fullness. When patterns overlap, therapies such as Nasya or local oil treatments may be considered together after examination.",
      },
      {
        question: "Can I use over-the-counter nasal oils at home?",
        answer:
          "Home steam and simple warm fluids may help mild congestion for some people. Strong medicated Nasya oils should be used only under physician guidance, especially if you have polyps, recent surgery, frequent nosebleeds, or pregnancy.",
      },
    ],
    relatedSlugs: [
      "ayurveda-for-migraine",
      "ayurveda-for-cervical-pain",
      "benefits-of-panchakarma",
      "is-panchakarma-painful",
      "how-to-describe-symptoms-ayurveda",
    ],
    relatedServiceSlugs: [
      "migraine-treatment",
      "panchakarma",
      "back-pain-treatment",
      "wellness-programs",
    ],
  },
  {
    slug: "how-to-describe-symptoms-ayurveda",
    title: `How to Describe Symptoms to an Ayurveda Doctor | ${SITE_NAME}`,
    metaDescription:
      "Prepare for an Ayurvedic consultation: what to share about symptoms, digestion, sleep, and lifestyle. Use our free Medavakkam symptom tracker first.",
    keywords:
      "how to describe symptoms Ayurveda, prepare Ayurvedic consultation, Ayurveda symptom tracker, online Ayurveda symptom checker, Ayurvedic consultation Medavakkam, what to tell Ayurveda doctor, Harsha Vedic",
    h1: "How to Describe Symptoms to an Ayurveda Doctor",
    excerpt:
      "A clear symptom history helps your Ayurveda physician understand imbalance faster. Use this checklist — and our free online symptom tracker — before your consultation at Harsha Vedic in Medavakkam, Chennai.",
    publishedAt: "2026-11-23",
    author: BUSINESS.doctor,
    category: "Consultation Guide",
    heroImage: ChronicDiseaseManagement,
    sections: [
      {
        heading: "Why a Clear Symptom History Matters in Ayurveda",
        paragraphs: [
          "Ayurveda looks beyond a single complaint. Digestion (Agni), sleep, energy, appetite, mood, menstrual patterns, and daily routine all help map Vata, Pitta, and Kapha imbalance. When patients arrive with only a short note such as “knee pain” or “acidity,” the physician still needs time to rebuild that fuller picture.",
          `At ${SITE_NAME} in Medavakkam, Chennai, Dr. Harsita Devi J.K. uses this history to decide whether care should focus on diet, herbal support, Abhyanga, Shirodhara, or a structured Panchakarma plan. Preparing your symptoms beforehand makes the consultation more focused — whether you visit in person or book online.`,
        ],
      },
      {
        heading: "What to Share About Your Main Concern",
        bullets: [
          "Onset — When did it start, and did it begin suddenly or gradually?",
          "Duration and pattern — Is it constant, episodic, worse at night, after meals, or during stress?",
          "Severity — How much it affects walking, work, sleep, or daily tasks (a 1–10 scale helps)",
          "Location and quality — For pain: sharp, dull, burning, radiating, stiff, or throbbing",
          "Associated symptoms — Nausea, bloating, fatigue, mood changes, skin flares, or hormonal shifts",
          "Triggers and relief — Foods, weather, posture, screens, missed meals, or rest that change the picture",
          "Current care — Medicines, supplements, physiotherapy, or previous Ayurvedic treatment",
        ],
      },
      {
        heading: "Details Ayurveda Physicians Often Ask",
        paragraphs: [
          "Expect questions about appetite, bowel habits, thirst, body temperature preference, sweat, and sleep quality. Women’s health consultations often include cycle length, PCOS or PCOD history, and related skin or weight changes. Metabolic concerns may involve thirst, energy dips, family history of diabetes, and recent lab reports.",
          "Bring recent blood tests, imaging summaries, and a list of all medicines if you have them. You do not need a perfect medical file — honest day-to-day observations are often more useful than guessing Sanskrit terms.",
        ],
      },
      {
        heading: "Use the Free Ayurveda Symptom Tracker First",
        paragraphs: [
          `If you are unsure where to start, use the free online Ayurveda symptom tracker on our website. It asks guided follow-up questions about duration, impact, related symptoms, and current care, then collects your contact details so our Medavakkam clinic can review the summary and contact you.`,
          `Open the tracker at ${SITE_URL}/symptom-tracker. It is not a diagnosis or emergency service. It is a structured intake for patients from Medavakkam, Tambaram, Pallikaranai, Velachery, Perumbakkam, and across Chennai — and for anyone booking an online Ayurvedic consultation.`,
        ],
      },
      {
        heading: "After You Submit: What Happens Next",
        paragraphs: [
          "Once you confirm your answers, the clinic receives a written summary. Our team reviews it during clinic hours and typically follows up by phone, WhatsApp, or email. You can still book a consultation directly if you already know you need an appointment.",
          "For severe pain, chest discomfort, breathing difficulty, neurological red flags, or other emergencies, seek emergency care immediately instead of waiting for a callback.",
        ],
      },
      {
        heading: "Simple Checklist the Night Before Your Visit",
        bullets: [
          "Write your top 1–3 concerns in plain language",
          "Note how long each has lasted and what makes it better or worse",
          "List current medicines and allergies",
          "Mention digestion, sleep, stress, and energy in one or two lines each",
          "Decide whether you prefer in-person care in Medavakkam or an online consultation",
          "Or complete the symptom tracker so the clinic already has your outline",
        ],
      },
    ],
    faq: [
      {
        question: "Is the Ayurveda symptom tracker a medical diagnosis?",
        answer:
          "No. It collects information for clinic review only. Personalised advice comes after a consultation with an Ayurvedic physician such as Dr. Harsita Devi J.K.",
      },
      {
        question: "Can I use the symptom tracker before an online consultation?",
        answer:
          "Yes. Many patients complete the tracker first so the doctor already has a structured history. You can also book a consultation directly without using the tracker.",
      },
      {
        question: "What if I forget medical terms?",
        answer:
          "Use everyday words. Describe when symptoms started, how they feel, and how they affect daily life. Your physician will map that language to Ayurvedic assessment.",
      },
      {
        question: "Where is Harsha Vedic located?",
        answer:
          "Harsha Vedic is at Plot no 4, shop no 7, 1st floor, Velachery Main Road, Medavakkam, Chennai – 600100. Call or WhatsApp +91-7904094949 to book.",
      },
    ],
    relatedSlugs: [
      "ayurveda-for-sinus",
      "ayurveda-for-migraine",
      "ayurveda-for-pcos",
      "home-remedies-for-acidity",
      "benefits-of-panchakarma",
    ],
    relatedServiceSlugs: [
      "migraine-treatment",
      "pcos-treatment",
      "knee-pain-treatment",
      "wellness-programs",
    ],
    secondaryCta: {
      label: "Open Symptom Tracker",
      href: "/symptom-tracker",
    },
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getBlogPostUrl(slug: string): string {
  return `${SITE_URL}/blog/${slug}`;
}

export function getAllBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getBlogWordCount(post: BlogPost): number {
  return post.sections.reduce((count, section) => {
    const paragraphWords = (section.paragraphs ?? []).join(" ").split(/\s+/).length;
    const bulletWords = (section.bullets ?? []).join(" ").split(/\s+/).length;
    return count + paragraphWords + bulletWords;
  }, 0);
}

export function getReadingTimeMinutes(post: BlogPost): number {
  return Math.max(1, Math.ceil(getBlogWordCount(post) / 200));
}
