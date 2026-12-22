/**
 * Post-build SEO shells: inject 200+ words of unique crawlable HTML into each
 * public route. Audit tools that skip JavaScript otherwise see an empty #root
 * on this SPA and flag "less than 200 words".
 *
 * React replaces #root on mount for real users. Run after `vite build`.
 * #seo-fallback is visually hidden via critical CSS in index.html so users
 * do not see a flash of unstyled SEO text before the SPA mounts.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");

const SITE_NAME = "Harsha Vedic";
const SITE_URL = "https://www.harshavedic.in";
const DOCTOR = "Dr. Harsita Devi J.K.";
const LOCAL_AREAS =
  "Medavakkam, Tambaram, Pallikaranai, Velachery, and Perumbakkam";
const ADDRESS =
  "Plot no 4, shop no 7, 1st floor, Velachery main road, Medavakkam, Chennai - 600100";
const PHONE = "+91-7904094949";
const STREET = "Plot no 4, shop no 7, 1st floor, Velachery main road, Medavakkam";
// Loaded from src/app/config/seo.ts in main() so the visible disclaimer matches the React page.
let DISCLAIMER = "";
// Values for ${DOCTOR_CREDENTIALS.x} in config strings, parsed from seo.ts in main().
let DOCTOR_CRED = {};

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function resolveTemplate(str) {
  return str
    .replace(/\$\{DOCTOR_CREDENTIALS\.(\w+)\}/g, (m, k) => DOCTOR_CRED[k] ?? m)
    .replace(/\$\{SITE_NAME\}/g, SITE_NAME)
    .replace(/\$\{LOCAL_AREAS\}/g, LOCAL_AREAS)
    .replace(/\$\{FORMATTED_ADDRESS\}/g, ADDRESS)
    .replace(/\$\{BUSINESS\.doctor\}/g, DOCTOR)
    .replace(/\$\{SITE_URL\}/g, SITE_URL);
}

function extractStringField(block, key) {
  const re = new RegExp(`${key}:\\s*([\\\`'"'])`);
  const m = block.match(re);
  if (!m) return "";
  const quote = m[1];
  const start = m.index + m[0].length;
  let i = start;
  let out = "";
  while (i < block.length) {
    const ch = block[i];
    if (ch === "\\" && quote !== "`") {
      out += block[i + 1] ?? "";
      i += 2;
      continue;
    }
    if (quote === "`" && ch === "\\" && block[i + 1] === "`") {
      out += "`";
      i += 2;
      continue;
    }
    if (ch === quote) break;
    out += ch;
    i += 1;
  }
  return resolveTemplate(out);
}

function extractStringArray(block, key) {
  const re = new RegExp(`${key}:\\s*\\[([\\s\\S]*?)\\n\\s*\\]`);
  const m = block.match(re);
  if (!m) return [];
  const items = [];
  const itemRe = /([`"'])([\s\S]*?)\1/g;
  let match;
  while ((match = itemRe.exec(m[1])) !== null) {
    items.push(resolveTemplate(match[2]));
  }
  return items;
}

function extractQuotedPairs(slice, keyA, keyB) {
  const items = [];
  const startRe = new RegExp(
    `${keyA}:\\s*([\`"'])([\\s\\S]*?)\\1\\s*,\\s*${keyB}:\\s*([\`"'])`,
    "g",
  );
  let m;
  while ((m = startRe.exec(slice)) !== null) {
    const answerQuote = m[3];
    let i = m.index + m[0].length;
    let answer = "";
    while (i < slice.length) {
      const ch = slice[i];
      if (ch === "\\" && answerQuote !== "`") {
        answer += slice[i + 1] ?? "";
        i += 2;
        continue;
      }
      if (answerQuote === "`" && ch === "\\" && slice[i + 1] === "`") {
        answer += "`";
        i += 2;
        continue;
      }
      if (ch === answerQuote) break;
      answer += ch;
      i += 1;
    }
    items.push({
      question: resolveTemplate(m[2]),
      answer: resolveTemplate(answer),
    });
  }
  return items;
}

function extractFaq(block) {
  const faqStart = block.indexOf("faq:");
  if (faqStart < 0) return [];
  return extractQuotedPairs(block.slice(faqStart), "question", "answer");
}

// Question/answer pairs from one exported array, bounded by the next export.
function parseFaqExport(content, exportName) {
  const start = content.indexOf(exportName);
  if (start < 0) return [];
  const next = content.indexOf("\nexport const", start + exportName.length);
  const slice = next < 0 ? content.slice(start) : content.slice(start, next);
  return extractQuotedPairs(slice, "question", "answer");
}

function parseHomeFaq(seoContent) {
  return parseFaqExport(seoContent, "export const FAQ_ITEMS");
}

function parseTestimonials(content) {
  const items = [];
  const re = /author:\s*"([^"]+)"[\s\S]*?quote:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(content)) !== null) {
    items.push({ author: m[1], quote: m[2] });
  }
  return items;
}

function parseDoctorCredentials(seoContent) {
  const block = seoContent.slice(seoContent.indexOf("export const DOCTOR_CREDENTIALS"));
  const out = {};
  for (const key of ["college", "years", "registrationBody", "registrationNumber"]) {
    const m = block.match(new RegExp(`${key}:\\s*"([^"]+)"`));
    if (m) out[key] = m[1];
  }
  return out;
}

function splitObjects(content) {
  return content
    .split(/\n  \{\n    slug:/)
    .slice(1)
    .map((p) => "slug:" + p);
}

function parseServicePages(content) {
  return splitObjects(content).map((block) => {
    const treatmentsBlock = block.match(
      /treatments:\s*\[([\s\S]*?)\n\s*\],\s*\n\s*whyChooseUs:/,
    );
    const treatments = [];
    if (treatmentsBlock) {
      const tRe =
        /name:\s*[`"']([\s\S]*?)[`"']\s*,\s*description:\s*[`"']([\s\S]*?)[`"']/g;
      let tm;
      while ((tm = tRe.exec(treatmentsBlock[1])) !== null) {
        treatments.push({
          name: resolveTemplate(tm[1]),
          description: resolveTemplate(tm[2]),
        });
      }
    }
    return {
      slug: extractStringField(block, "slug"),
      title: extractStringField(block, "title"),
      metaDescription: extractStringField(block, "metaDescription"),
      h1: extractStringField(block, "h1"),
      subtitle: extractStringField(block, "subtitle"),
      overview: extractStringField(block, "overview"),
      benefits: extractStringArray(block, "benefits"),
      treatments,
      whyChooseUs: extractStringArray(block, "whyChooseUs"),
      faq: extractFaq(block),
    };
  });
}

function parseBlogPosts(content) {
  return splitObjects(content).map((block) => {
    const sections = [];
    const sectionsMatch = block.match(
      /sections:\s*\[([\s\S]*?)\n\s*\],\s*\n\s*faq:/,
    );
    if (sectionsMatch) {
      const sectionBlocks = sectionsMatch[1].split(/\n\s*\{\n\s*heading:/);
      for (const sb of sectionBlocks.slice(1)) {
        const heading = resolveTemplate(
          (sb.match(/^[`"']([\s\S]*?)[`"']/) || [])[1] || "",
        );
        const paragraphs = [];
        const pMatch = sb.match(/paragraphs:\s*\[([\s\S]*?)\]/);
        if (pMatch) {
          const pRe = /([`"'])([\s\S]*?)\1/g;
          let pm;
          while ((pm = pRe.exec(pMatch[1])) !== null) {
            paragraphs.push(resolveTemplate(pm[2]));
          }
        }
        const bullets = [];
        const bMatch = sb.match(/bullets:\s*\[([\s\S]*?)\]/);
        if (bMatch) {
          const bRe = /([`"'])([\s\S]*?)\1/g;
          let bm;
          while ((bm = bRe.exec(bMatch[1])) !== null) {
            bullets.push(resolveTemplate(bm[2]));
          }
        }
        sections.push({ heading, paragraphs, bullets });
      }
    }
    return {
      slug: extractStringField(block, "slug"),
      title: extractStringField(block, "title"),
      metaDescription: extractStringField(block, "metaDescription"),
      h1: extractStringField(block, "h1"),
      excerpt: extractStringField(block, "excerpt"),
      publishedAt: (block.match(/publishedAt:\s*"(\d{4}-\d{2}-\d{2})"/) || [])[1] || "",
      updatedAt: (block.match(/updatedAt:\s*"(\d{4}-\d{2}-\d{2})"/) || [])[1] || "",
      category: extractStringField(block, "category"),
      author: DOCTOR,
      sections,
      faq: extractFaq(block),
    };
  });
}

function mediaAndLinksHtml() {
  return `
  <p>
    <img src="/logo.png" width="120" height="120" alt="Harsha Vedic Ayurveda Clinic logo in Medavakkam, Chennai" />
    <img src="/og-image.jpg" width="600" height="315" alt="Harsha Vedic – Ayurveda Clinic and Wellness Center in Medavakkam, Chennai with Dr. Harsita Devi J.K." />
  </p>
  <p>
    <a href="https://www.instagram.com/harsha_vedic" rel="noopener noreferrer">Follow Harsha Vedic on Instagram</a> ·
    <a href="https://www.youtube.com/@HarshaVedic" rel="noopener noreferrer">Harsha Vedic on YouTube</a> ·
    <a href="https://www.facebook.com/profile.php?id=61592083238127" rel="noopener noreferrer">Harsha Vedic on Facebook</a> ·
    <a href="https://www.linkedin.com/in/dr-harsita-kamlesh-335a4b238/" rel="noopener noreferrer">Dr. Harsita Devi J.K. on LinkedIn</a> ·
    <a href="https://maps.google.com/?q=Harsha+Vedic+Ayurveda+Clinic+Medavakkam" rel="noopener noreferrer">Find us on Google Maps</a> ·
    <a href="https://wa.me/917904094949" rel="noopener noreferrer">WhatsApp consultation</a>
  </p>`;
}

function countWords(html) {
  const text = html
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text ? text.split(" ").length : 0;
}

function listHtml(items) {
  if (!items.length) return "";
  return `<ul>${items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;
}

function faqHtml(faqs) {
  if (!faqs.length) return "";
  return `<section><h2>Frequently Asked Questions</h2>${faqs
    .map(
      (f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`,
    )
    .join("")}</section>`;
}

function homeBody(faqs, services) {
  const serviceLinks = services
    .map(
      (s) =>
        `<li><a href="/${escapeHtml(s.slug)}">${escapeHtml(s.h1)}</a> — ${escapeHtml(s.subtitle)}</li>`,
    )
    .join("");
  return `
<main id="seo-fallback">
  <h1>Natural Healing at Harsha Vedic — Ayurvedic Clinic in Medavakkam, Chennai</h1>
  <p>Harsha Vedic is a trusted Ayurvedic clinic in Medavakkam, Chennai, easily accessible from Tambaram, Pallikaranai, Velachery, and Perumbakkam. Led by ${escapeHtml(DOCTOR)}, an experienced Ayurveda doctor in Medavakkam, we offer authentic Kerala Ayurveda treatment in Chennai — Panchakarma, detox therapy, Ayurvedic treatment for joint pain, women's health care, Ayurvedic massage, Shirodhara, and personalized natural healing — in-person or through online Ayurvedic consultation.</p>
  <p>At our clinic we combine classical Ayurvedic wisdom with careful modern assessment. Every patient receives a Prakriti-based plan that addresses the root cause of imbalance rather than masking symptoms. Whether you need joint pain care, PCOS Ayurveda treatment in Chennai, metabolic and liver health, skin and hair rejuvenation, or a full programme at our Panchakarma centre in Medavakkam, our wellness centre is equipped for authentic therapies including Abhyanga, Shirodhara treatment in Medavakkam, and herbal steam.</p>
  <h2>About ${escapeHtml(DOCTOR)}</h2>
  <p>${escapeHtml(DOCTOR)} (BAMS, DNHE) is a registered Ayurvedic physician (Tamil Nadu Board of Indian Medicine, Reg. No. 2531/A) providing patient-centric care for families across South Chennai. She trained at Government Ayurveda Medical College and Hospital, Kottar, Nagercoil (2016–2021). Meet your <a href="/doctor">Ayurveda doctor in Medavakkam</a> for constitution-focused consultations covering digestion (Agni), lifestyle, and herbal protocols tailored to your goals. Online consultations are available for patients who cannot visit the clinic in person, with the same thoroughness as an in-clinic visit.</p>
  <p><a href="https://www.google.com/maps?cid=1998399371317239064">View Harsha Vedic on Google Maps</a> · <a href="https://g.page/r/CRhduuajvbsbEBE/review">Write a Google review</a></p>
  <h2>Ayurvedic Treatments We Offer</h2>
  <ul>${serviceLinks}</ul>
  <h2>Visit Our Wellness Centre</h2>
  <p>Our clinic at ${escapeHtml(ADDRESS)} features dedicated Panchakarma and Shirodhara treatment rooms, herbal steam therapy, and a calm space designed for authentic care. We welcome patients from ${escapeHtml(LOCAL_AREAS)} and across Chennai. Open Monday–Saturday 10:00 AM – 8:30 PM; Sunday based on prior appointments. Call +91-7904094949 or book a consultation online.</p>
  ${faqHtml(faqs)}
  ${mediaAndLinksHtml()}
  <p><a href="/treatments">Explore all Ayurvedic treatments</a> · <a href="/doctor">Ayurveda doctor</a> · <a href="/blog">Read Ayurveda health articles</a> · <a href="/symptom-tracker">Symptom tracker</a> · <a href="/#consultation">Book a consultation</a> · <a href="/panchakarma">Panchakarma centre</a> · <a href="/shirodhara">Shirodhara</a> · <a href="/ayurvedic-massage">Ayurvedic massage</a> · <a href="/pcos-treatment">PCOS Ayurveda</a></p>
</main>`;
}

function doctorBody() {
  return `
<main id="seo-fallback">
  <h1>Ayurveda Doctor in Medavakkam, Chennai</h1>
  <p>${escapeHtml(DOCTOR)} is the Ayurveda doctor in Medavakkam leading care at ${escapeHtml(SITE_NAME)}. She holds a BAMS degree from Government Ayurveda Medical College and Hospital, Kottar, Nagercoil (2016–2021), along with a DNHE, and is registered with the Tamil Nadu Board of Indian Medicine (Reg. No. 2531/A). Consultations focus on Prakriti (body constitution), digestion (Agni), lifestyle, and therapies suited to your goals — from Kerala Panchakarma and Ayurvedic massage to joint pain, women's wellness, and stress-related care. The clinic at ${escapeHtml(ADDRESS)} serves patients from ${escapeHtml(LOCAL_AREAS)}, and across Chennai. Online consultations are available when you cannot visit in person.</p>
  <h2>Qualifications &amp; Registration</h2>
  <ul>
    <li>BAMS — Bachelor of Ayurvedic Medicine and Surgery (CCIM-recognised)</li>
    <li>DNHE — Diploma in Nutrition and Health Education</li>
    <li>College — Government Ayurveda Medical College and Hospital, Kottar, Nagercoil (2016–2021)</li>
    <li>Registration — Tamil Nadu Board of Indian Medicine, Reg. No. 2531/A</li>
  </ul>
  <h2>Consultation Approach</h2>
  <ul>
    <li>Detailed history and Prakriti assessment before recommending therapies</li>
    <li>Plans that may include herbs, diet, Abhyanga, Shirodhara, or Panchakarma</li>
    <li>Clear guidance on what to expect — no one-size-fits-all protocols</li>
    <li>Follow-up in clinic or online as your case requires</li>
    <li>Coordination with existing medicines when you share your prescriptions</li>
  </ul>
  <h2>Areas of Care</h2>
  <ul>
    <li><a href="/panchakarma">Panchakarma centre in Medavakkam</a> — Kerala Ayurveda treatment in Chennai</li>
    <li><a href="/knee-pain-treatment">Ayurvedic treatment for joint pain</a></li>
    <li><a href="/pcos-treatment">PCOS Ayurveda treatment Chennai</a></li>
    <li><a href="/shirodhara">Shirodhara treatment Medavakkam</a></li>
    <li><a href="/ayurvedic-massage">Ayurvedic massage Medavakkam</a></li>
    <li><a href="/treatments">All Ayurvedic treatments</a></li>
  </ul>
  <h2>Why Consult at ${escapeHtml(SITE_NAME)}</h2>
  <ul>
    <li>Care led by ${escapeHtml(DOCTOR)} at a dedicated Ayurvedic clinic in Medavakkam</li>
    <li>In-person visits on Velachery Main Road plus online consultation options</li>
    <li>Therapies selected after assessment — not a generic spa package</li>
    <li>Convenient for patients from ${escapeHtml(LOCAL_AREAS)}</li>
  </ul>
  <h2>Frequently Asked Questions</h2>
  <h3>Who is the Ayurveda doctor at Harsha Vedic?</h3>
  <p>${escapeHtml(DOCTOR)} (BAMS, DNHE) is the Ayurveda physician at Harsha Vedic in Medavakkam, Chennai. She trained at Government Ayurveda Medical College and Hospital, Kottar, Nagercoil (2016–2021) and is registered with the Tamil Nadu Board of Indian Medicine (Reg. No. 2531/A). She plans consultations and therapies such as Panchakarma, Abhyanga, and Shirodhara after assessing your constitution and current concerns.</p>
  <h3>How do I book a consultation with an Ayurveda doctor in Medavakkam?</h3>
  <p>Request a consultation on this website, call +91-7904094949, or message on WhatsApp. Video consultations and in-person visits at the Medavakkam clinic are both available.</p>
  <h3>What should I bring to my first visit?</h3>
  <p>Bring recent reports if you have them, a list of current medicines, and notes on your main symptoms, diet, and sleep. The free symptom tracker on this site can help you prepare.</p>
  <h3>Where is the clinic located?</h3>
  <p>${escapeHtml(SITE_NAME)} is at ${escapeHtml(ADDRESS)}. We serve patients from ${escapeHtml(LOCAL_AREAS)}, and across Chennai.</p>
  ${mediaAndLinksHtml()}
  <p><a href="/">Home</a> · <a href="/treatments">Treatments</a> · <a href="/symptom-tracker">Symptom tracker</a> · <a href="/#consultation">Book a consultation</a></p>
</main>`;
}

function treatmentsIndexBody(services) {
  return `
<main id="seo-fallback">
  <h1>Ayurvedic Treatments in Medavakkam, Chennai</h1>
  <p>Harsha Vedic offers specialized Ayurveda treatment in Medavakkam for joint pain, women's wellness, metabolic conditions, skin and hair care, and authentic Kerala Panchakarma therapy. ${escapeHtml(DOCTOR)} provides personalized natural healing for patients from ${escapeHtml(LOCAL_AREAS)}, and across Chennai — in-person at our Velachery Main Road clinic or through online consultation.</p>
  <p>Each treatment plan begins with a detailed assessment of your Prakriti (body constitution) and current dosha imbalances. From there we may recommend herbal medicine, therapeutic massage such as Abhyanga and Shirodhara, dietary guidance, lifestyle changes, or a structured Panchakarma detox program. Our goal is sustainable relief and long-term wellness, not quick temporary fixes.</p>
  <p>Explore the treatments below to learn how Ayurveda addresses common conditions at the root cause. If you are unsure where to start, book a consultation and we will guide you to the right therapy for your health goals.</p>
  <h2>Our Treatment Pages</h2>
  <ul>${services
    .map(
      (s) =>
        `<li><a href="/${escapeHtml(s.slug)}"><strong>${escapeHtml(s.h1)}</strong></a> — ${escapeHtml(s.subtitle)}. ${escapeHtml(s.overview.slice(0, 180))}…</li>`,
    )
    .join("")}</ul>
  <p>Clinic address: ${escapeHtml(ADDRESS)}. Phone: +91-7904094949.</p>
  ${mediaAndLinksHtml()}
  <p><a href="/">Home</a> · <a href="/blog">Ayurveda articles</a> · <a href="/#consultation">Book a consultation</a></p>
</main>`;
}

function symptomTrackerBody() {
  return `
<main id="seo-fallback">
  <h1>Online Ayurveda Symptom Tracker in Medavakkam, Chennai</h1>
  <p>Use the free Harsha Vedic Ayurveda symptom tracker — an online Ayurveda symptom checker — to describe what you are experiencing in a guided chat. Our assistant asks follow-up questions about duration, severity, related symptoms, and current care, then collects your contact details so ${escapeHtml(DOCTOR)} can review your case at our Ayurveda clinic in Medavakkam, Chennai.</p>
  <p>This intake is designed for patients from ${escapeHtml(LOCAL_AREAS)} and across Chennai who want a convenient first step before an in-person or online Ayurvedic consultation. Share concerns such as knee and joint pain, migraine, PCOS, digestion, fatty liver, skin and hair issues, diabetes-related symptoms, back pain, weight concerns, or stress and sleep. The chat is not a medical diagnosis — a physician reviews the summary and contacts you by phone, WhatsApp, or email.</p>
  <p>After you confirm your answers, the clinic receives a structured summary of your symptoms. You will see a confirmation that a doctor will contact you soon. For urgent or emergency symptoms, seek emergency care immediately rather than waiting for a callback.</p>
  <h2>How the Ayurveda Symptom Tracker Works</h2>
  <ol>
    <li>Describe your main health concern in plain language</li>
    <li>Answer a few short follow-up questions tailored to your symptoms</li>
    <li>Share your name, phone number, and optional email</li>
    <li>Confirm the summary so Dr. Harsita Devi J.K. and our team can review it</li>
  </ol>
  <h2>Common Concerns You Can Report</h2>
  <ul>
    <li><a href="/knee-pain-treatment">Knee and joint pain</a> — stiffness, arthritis discomfort, mobility concerns</li>
    <li><a href="/migraine-treatment">Migraine and headaches</a> — recurring headaches and stress-related pain</li>
    <li><a href="/pcos-treatment">PCOS and women's health</a> — irregular cycles and hormonal symptoms</li>
    <li><a href="/fatty-liver-treatment">Digestive and liver concerns</a> — acidity, bloating, fatty liver support</li>
    <li><a href="/skin-care">Skin and hair issues</a> — acne, eczema, pigmentation, hair fall</li>
    <li><a href="/diabetes-treatment">Diabetes and metabolic health</a> — blood sugar and lifestyle imbalance</li>
    <li><a href="/back-pain-treatment">Back and spine discomfort</a> — lumbar pain and stiffness</li>
    <li><a href="/weight-loss">Weight management</a> — weight gain and energy concerns</li>
  </ul>
  <h2>Why Start With a Guided Intake</h2>
  <p>A clear symptom history helps ${escapeHtml(DOCTOR)} prepare for your consultation and recommend suitable Ayurvedic care — whether that involves diet guidance, herbal support, Abhyanga, Shirodhara, or a structured Kerala Panchakarma plan. Visit us at ${escapeHtml(ADDRESS)} or continue with an online consultation if you cannot travel to Medavakkam.</p>
  <h2>Symptom Tracker FAQ</h2>
  <h3>What is the Ayurveda symptom tracker at Harsha Vedic?</h3>
  <p>It is a free guided chat where you describe symptoms and answer follow-up questions. Your summary is sent to our Ayurveda clinic in Medavakkam so ${escapeHtml(DOCTOR)} can review it and contact you about next steps.</p>
  <h3>Is the symptom tracker a medical diagnosis?</h3>
  <p>No. The chat collects information for clinic review only. A physician consultation — in person or online — is required for personalised Ayurvedic advice.</p>
  <h3>Who should use the online symptom checker?</h3>
  <p>Anyone in ${escapeHtml(LOCAL_AREAS)}, or across Chennai and India, who wants a convenient first step before booking an Ayurvedic consultation.</p>
  <h3>How soon will a doctor contact me?</h3>
  <p>Our team typically follows up by phone, WhatsApp, or email during clinic hours after reviewing your summary. For emergencies, call emergency services immediately.</p>
  ${mediaAndLinksHtml()}
  <p><a href="/">Home</a> · <a href="/treatments">Ayurvedic treatments</a> · <a href="/blog">Health articles</a> · <a href="/blog/how-to-describe-symptoms-ayurveda">How to describe symptoms</a> · <a href="/#consultation">Book a consultation</a> · <a href="/panchakarma">Kerala Panchakarma</a></p>
</main>`;
}

function blogIndexBody(posts) {
  return `
<main id="seo-fallback">
  <h1>Ayurveda Articles &amp; Wellness Guides</h1>
  <p>Evidence-informed Ayurvedic insights on Panchakarma, chronic conditions, diet, and natural remedies — written by ${escapeHtml(SITE_NAME)}'s certified physician ${escapeHtml(DOCTOR)} to help you make informed health decisions. These guides complement in-person and online care at our Medavakkam clinic serving ${escapeHtml(LOCAL_AREAS)}.</p>
  <p>Use these articles to understand how classical therapies work, what to expect during treatment, and which lifestyle habits support lasting results. For personalized advice, always follow up with a consultation rather than self-prescribing strong detox procedures.</p>
  <h2>Latest Articles</h2>
  <ul>${posts
    .map(
      (p) =>
        `<li><a href="/blog/${escapeHtml(p.slug)}"><strong>${escapeHtml(p.h1)}</strong></a> — ${escapeHtml(p.excerpt)}</li>`,
    )
    .join("")}</ul>
  ${mediaAndLinksHtml()}
  <p><a href="/">Home</a> · <a href="/treatments">View Ayurvedic treatments</a> · <a href="/#consultation">Book a consultation</a></p>
</main>`;
}

function serviceBody(page) {
  const treatmentItems = page.treatments.map(
    (t) =>
      `<li><strong>${escapeHtml(t.name)}</strong> — ${escapeHtml(t.description)}</li>`,
  );
  return `
<main id="seo-fallback">
  <h1>${escapeHtml(page.h1)}</h1>
  <p>${escapeHtml(page.subtitle)}</p>
  <p>${escapeHtml(page.overview)}</p>
  <h2>Key Benefits</h2>
  ${listHtml(page.benefits)}
  <h2>Therapies &amp; Approaches</h2>
  <ul>${treatmentItems.join("")}</ul>
  <h2>Why Choose ${escapeHtml(SITE_NAME)}</h2>
  ${listHtml(page.whyChooseUs)}
  ${disclaimerHtml()}
  ${faqHtml(page.faq)}
  <p>Visit us at ${escapeHtml(ADDRESS)} or book an Ayurvedic consultation with ${escapeHtml(DOCTOR)}. Serving patients from ${escapeHtml(LOCAL_AREAS)}.</p>
  ${mediaAndLinksHtml()}
  <p><a href="/">Home</a> · <a href="/treatments">All treatments</a> · <a href="/blog">Health articles</a> · <a href="/#consultation">Book consultation</a></p>
</main>`;
}

function formatLongDate(iso) {
  // Same output as BlogPostPage.formatDate (en-IN, long month).
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function disclaimerHtml() {
  return `<aside aria-label="Medical disclaimer"><p><strong>Medical disclaimer:</strong> ${escapeHtml(DISCLAIMER)}</p></aside>`;
}

function clinicRef() {
  return {
    "@type": "MedicalBusiness",
    "@id": `${SITE_URL}/#clinic`,
    name: SITE_NAME,
    url: SITE_URL,
    telephone: PHONE,
    address: {
      "@type": "PostalAddress",
      streetAddress: STREET,
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600100",
      addressCountry: "IN",
    },
  };
}

function breadcrumbs(id, items) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${id}/#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function faqGraphItem(id, faqs) {
  if (!faqs.length) return null;
  return {
    "@type": "FAQPage",
    "@id": `${id}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

// Mirrors src/app/components/BlogStructuredData.tsx so static shells carry the same markup.
function blogJsonLd(post) {
  const pageUrl = `${SITE_URL}/blog/${post.slug}`;
  const graph = [
    {
      "@type": "BlogPosting",
      "@id": `${pageUrl}/#article`,
      headline: post.h1,
      name: post.title,
      description: post.metaDescription,
      url: pageUrl,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      author: {
        "@type": "Person",
        name: post.author,
        jobTitle: "Certified Ayurvedic Physician",
        worksFor: { "@type": "MedicalBusiness", name: SITE_NAME, url: SITE_URL },
      },
      publisher: {
        "@type": "MedicalBusiness",
        name: SITE_NAME,
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/og-image.jpg` },
      },
      image: `${SITE_URL}/og-image.jpg`,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      inLanguage: "en-IN",
      articleSection: post.category,
      keywords: post.keywords,
    },
    breadcrumbs(pageUrl, [
      { name: "Home", url: SITE_URL },
      { name: "Articles", url: `${SITE_URL}/blog` },
      { name: post.h1, url: pageUrl },
    ]),
    faqGraphItem(pageUrl, post.faq),
    clinicRef(),
  ].filter(Boolean);
  return { "@context": "https://schema.org", "@graph": graph };
}

// Mirrors src/app/components/ServiceStructuredData.tsx.
function serviceJsonLd(page) {
  const pageUrl = `${SITE_URL}/${page.slug}`;
  const graph = [
    {
      "@type": "MedicalWebPage",
      "@id": `${pageUrl}/#webpage`,
      url: pageUrl,
      name: page.title,
      description: page.metaDescription,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@type": "MedicalTherapy", name: page.h1, description: page.overview },
      inLanguage: "en-IN",
    },
    {
      "@type": "MedicalTherapy",
      "@id": `${pageUrl}/#therapy`,
      name: page.h1,
      description: page.overview,
      url: pageUrl,
      provider: { ...clinicRef(), "@type": ["MedicalBusiness", "MedicalClinic", "LocalBusiness"] },
    },
    breadcrumbs(pageUrl, [
      { name: "Home", url: SITE_URL },
      { name: "Treatments", url: `${SITE_URL}/treatments` },
      { name: page.h1, url: pageUrl },
    ]),
    faqGraphItem(pageUrl, page.faq),
  ].filter(Boolean);
  return { "@context": "https://schema.org", "@graph": graph };
}

function jsonLdScript(obj) {
  // Escape "<" so no string in the data can close the script tag.
  return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
}

function breadcrumbPageJsonLd(id, items) {
  return { "@context": "https://schema.org", ...breadcrumbs(id, items) };
}

function faqPageJsonLd(path, faqs) {
  if (!faqs.length) return null;
  const pageUrl = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

function questionsHtml(items) {
  return items
    .map(
      (q) =>
        `<section><h2>${escapeHtml(q.question)}</h2><p>${escapeHtml(q.answer)}</p></section>`,
    )
    .join("\n");
}

function testimonialsHtml(items) {
  if (!items.length) return "";
  return `<section><h2>What patients say</h2>${items
    .map(
      (t) =>
        `<blockquote><p>${escapeHtml(t.quote)}</p><footer>${escapeHtml(t.author)}, Google review</footer></blockquote>`,
    )
    .join("")}</section>`;
}

// Insert extra visible HTML just before </main>, failing loudly if the shell has none.
function appendInMain(html, extra) {
  if (!html.includes("</main>")) {
    throw new Error("prerender-seo: body has no </main> to append into");
  }
  return html.replace("</main>", () => `${extra}\n</main>`);
}

function blogBody(post) {
  const sectionsHtml = post.sections
    .map((s) => {
      const paras = (s.paragraphs || [])
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
      const bullets = listHtml(s.bullets || []);
      return `<h2>${escapeHtml(s.heading)}</h2>${paras}${bullets}`;
    })
    .join("");
  return `
<main id="seo-fallback">
  <h1>${escapeHtml(post.h1)}</h1>
  <p>By ${escapeHtml(post.author)} · Published ${escapeHtml(formatLongDate(post.publishedAt))}${post.updatedAt ? ` · Updated ${escapeHtml(formatLongDate(post.updatedAt))}` : ""} · ${escapeHtml(post.category)}</p>
  <p>${escapeHtml(post.excerpt)}</p>
  ${sectionsHtml}
  ${disclaimerHtml()}
  ${faqHtml(post.faq)}
  ${mediaAndLinksHtml()}
  <p>Written for patients of ${escapeHtml(SITE_NAME)} in Medavakkam, Chennai. <a href="/">Home</a> · <a href="/blog">More articles</a> · <a href="/treatments">Treatments</a> · <a href="/#consultation">Book a consultation</a></p>
</main>`;
}

function assertMetaLength(label, text, max) {
  if (text.length > max) {
    console.warn(
      `prerender-seo: ${label} is ${text.length} chars (recommended ≤${max}): ${text.slice(0, 80)}…`,
    );
  }
}

function patchHtml(template, { title, description, path: pagePath, body, jsonLd }) {
  let html = template;
  const canonical = `${SITE_URL}${pagePath === "/" ? "/" : pagePath}`;
  assertMetaLength(`title ${pagePath}`, title, 70);
  assertMetaLength(`description ${pagePath}`, description, 160);

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(title)}</title>`,
  );
  html = html.replace(
    /(<meta\s+name="description"\s+content=")[^"]*(")/i,
    `$1${escapeHtml(description)}$2`,
  );
  html = html.replace(
    /(<link\s+rel="canonical"\s+href=")[^"]*(")/i,
    `$1${canonical}$2`,
  );
  html = html.replace(
    /(<meta\s+property="og:url"\s+content=")[^"]*(")/i,
    `$1${canonical}$2`,
  );
  html = html.replace(
    /(<meta\s+property="og:title"\s+content=")[^"]*(")/i,
    `$1${escapeHtml(title)}$2`,
  );
  html = html.replace(
    /(<meta\s+property="og:description"\s+content=")[^"]*(")/i,
    `$1${escapeHtml(description)}$2`,
  );
  html = html.replace(
    /(<meta\s+name="twitter:url"\s+content=")[^"]*(")/i,
    `$1${canonical}$2`,
  );
  html = html.replace(
    /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/i,
    `$1${escapeHtml(title)}$2`,
  );
  html = html.replace(
    /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i,
    `$1${escapeHtml(description)}$2`,
  );

  if (!/<div id="root">[\s\S]*?<\/div>/i.test(html)) {
    throw new Error("Could not find #root container in dist/index.html");
  }
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/i,
    `<div id="root">${body}</div>`,
  );
  const blocks = [].concat(jsonLd ?? []).filter(Boolean);
  if (blocks.length) {
    const scripts = blocks.map(jsonLdScript).join("\n");
    html = html.replace(/<\/head>/i, () => `${scripts}\n</head>`);
  }
  return html;
}

function writeRoute(relPath, html) {
  if (relPath === "/") {
    fs.writeFileSync(path.join(distDir, "index.html"), html);
    return path.join(distDir, "index.html");
  }
  const dir = path.join(distDir, relPath.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  const outFile = path.join(dir, "index.html");
  fs.writeFileSync(outFile, html);
  return outFile;
}

function main() {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    console.error(
      "prerender-seo: dist/index.html not found. Run vite build first.",
    );
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, "utf8");
  const services = parseServicePages(read("src/app/config/servicePages.ts"));
  const posts = parseBlogPosts(read("src/app/config/blogPosts.ts"));
  const homeFaqs = parseHomeFaq(read("src/app/config/seo.ts"));
  DOCTOR_CRED = parseDoctorCredentials(read("src/app/config/seo.ts"));
  const doctorFaqs = extractFaq(read("src/app/config/doctorPage.ts"));
  const symptomFaqs = parseFaqExport(read("src/app/config/symptomTracker.ts"), "export const SYMPTOM_TRACKER_FAQS");
  const blogQuestions = parseFaqExport(read("src/app/config/indexQuestions.ts"), "export const BLOG_INDEX_QUESTIONS");
  const treatmentQuestions = parseFaqExport(read("src/app/config/indexQuestions.ts"), "export const TREATMENTS_INDEX_QUESTIONS");
  const testimonials = parseTestimonials(read("src/app/config/testimonials.ts"));
  DISCLAIMER =
    read("src/app/config/seo.ts").match(
      /MEDICAL_DISCLAIMER\s*=\s*\n?\s*"([^"]+)"/,
    )?.[1] ?? "";
  if (!DISCLAIMER) {
    console.error("prerender-seo: MEDICAL_DISCLAIMER not found in seo.ts");
    process.exit(1);
  }

  const homeTitle =
    read("src/app/config/seo.ts").match(
      /DEFAULT_TITLE\s*=\s*\n?\s*"([^"]+)"/,
    )?.[1] ?? `${SITE_NAME} | Ayurveda Clinic in Medavakkam, Chennai`;

  const homeDescription =
    read("src/app/config/seo.ts").match(
      /DEFAULT_DESCRIPTION\s*=\s*\n?\s*"([^"]+)"/,
    )?.[1] ??
    `${SITE_NAME} is your trusted Ayurvedic clinic in Medavakkam, Chennai.`;

  const routes = [];

  const homeHtmlBody = appendInMain(homeBody(homeFaqs, services), testimonialsHtml(testimonials));
  writeRoute(
    "/",
    patchHtml(template, {
      title: homeTitle,
      description: homeDescription,
      path: "/",
      body: homeHtmlBody,
      jsonLd: faqPageJsonLd("/", homeFaqs),
    }),
  );
  routes.push({ path: "/", words: countWords(homeHtmlBody) });

  const doctorHtmlBody = appendInMain(doctorBody(), testimonialsHtml(testimonials) + faqHtml(doctorFaqs));
  writeRoute(
    "/doctor",
    patchHtml(template, {
      title: `Ayurveda Doctor in Medavakkam | ${SITE_NAME}`,
      description:
        "Ayurveda doctor in Medavakkam — Dr. Harsita Devi J.K. at Harsha Vedic. Kerala Panchakarma, joint pain, PCOS & online consultation. Book today.",
      path: "/doctor",
      body: doctorHtmlBody,
      jsonLd: [
        faqPageJsonLd("/doctor", doctorFaqs),
        breadcrumbPageJsonLd(`${SITE_URL}/doctor`, [
          { name: "Home", url: SITE_URL },
          { name: "Ayurveda Doctor in Medavakkam, Chennai", url: `${SITE_URL}/doctor` },
        ]),
      ],
    }),
  );
  routes.push({ path: "/doctor", words: countWords(doctorHtmlBody) });

  const treatmentsBody = appendInMain(treatmentsIndexBody(services), questionsHtml(treatmentQuestions));
  writeRoute(
    "/treatments",
    patchHtml(template, {
      title: `Ayurvedic Treatments in Medavakkam, Chennai | ${SITE_NAME}`,
      description:
        "Ayurveda treatments in Medavakkam at Harsha Vedic — Panchakarma, joint pain, Shirodhara, PCOS care, weight management & skin therapy.",
      path: "/treatments",
      body: treatmentsBody,
      jsonLd: [
        faqPageJsonLd("/treatments", treatmentQuestions),
        breadcrumbPageJsonLd(`${SITE_URL}/treatments`, [
          { name: "Home", url: SITE_URL },
          { name: "Treatments", url: `${SITE_URL}/treatments` },
        ]),
      ],
    }),
  );
  routes.push({ path: "/treatments", words: countWords(treatmentsBody) });

  const blogIdx = appendInMain(blogIndexBody(posts), questionsHtml(blogQuestions));
  writeRoute(
    "/blog",
    patchHtml(template, {
      title: `Ayurveda Articles & Health Guides | ${SITE_NAME}`,
      description:
        "Expert Ayurveda articles on Panchakarma, chronic conditions, diet, and natural remedies. Written by Dr. Harsita Devi J.K.",
      path: "/blog",
      body: blogIdx,
      jsonLd: [
        faqPageJsonLd("/blog", blogQuestions),
        breadcrumbPageJsonLd(`${SITE_URL}/blog`, [
          { name: "Home", url: SITE_URL },
          { name: "Articles", url: `${SITE_URL}/blog` },
        ]),
      ],
    }),
  );
  routes.push({ path: "/blog", words: countWords(blogIdx) });

  const symptomBody = symptomTrackerBody();
  writeRoute(
    "/symptom-tracker",
    patchHtml(template, {
      title: `Ayurveda Symptom Tracker Chennai | ${SITE_NAME}`,
      description:
        "Free online Ayurveda symptom tracker in Medavakkam, Chennai. Chat your symptoms — Dr. Harsita Devi J.K. reviews and contacts you for consultation.",
      path: "/symptom-tracker",
      body: symptomBody,
      jsonLd: [
        faqPageJsonLd("/symptom-tracker", symptomFaqs),
        breadcrumbPageJsonLd(`${SITE_URL}/symptom-tracker`, [
          { name: "Home", url: SITE_URL },
          { name: "Symptom Tracker", url: `${SITE_URL}/symptom-tracker` },
        ]),
      ],
    }),
  );
  routes.push({ path: "/symptom-tracker", words: countWords(symptomBody) });

  for (const page of services) {
    const body = serviceBody(page);
    writeRoute(
      `/${page.slug}`,
      patchHtml(template, {
        title: page.title,
        description: page.metaDescription,
        path: `/${page.slug}`,
        body,
        jsonLd: serviceJsonLd(page),
      }),
    );
    routes.push({ path: `/${page.slug}`, words: countWords(body) });
  }

  for (const post of posts) {
    const body = blogBody(post);
    writeRoute(
      `/blog/${post.slug}`,
      patchHtml(template, {
        title: post.title,
        description: post.metaDescription,
        path: `/blog/${post.slug}`,
        body,
        jsonLd: blogJsonLd(post),
      }),
    );
    routes.push({ path: `/blog/${post.slug}`, words: countWords(body) });
  }

  console.log(`prerender-seo: wrote ${routes.length} HTML shells:`);
  for (const r of routes) {
    console.log(`  ${r.path.padEnd(42)} ${r.words} words`);
  }

  const thin = routes.filter((r) => r.words < 200);
  if (thin.length) {
    console.error(
      `\nERROR: ${thin.length} route(s) under 200 words:`,
      thin.map((t) => `${t.path} (${t.words})`).join(", "),
    );
    process.exit(1);
  }
  console.log("\nAll routes have 200+ crawlable words.");
}

main();
