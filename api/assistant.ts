/**
 * Vercel serverless clinic chat via Gemini.
 * Single file (no relative imports) — required because package.json has "type": "module".
 */

const CLINIC_FACTS = `# Harsha Vedic

> Ayurveda clinic and wellness center in Medavakkam, Chennai, led by Dr. Harsita Devi J.K. Offers Kerala Panchakarma, pain management, women's health care, stress relief, and personalized Ayurvedic consultation — in-person or online.

Harsha Vedic serves Medavakkam, Tambaram, Pallikaranai, Velachery, Perumbakkam, and surrounding areas in Chennai, plus online consultations across India.

- Doctor: Dr. Harsita Devi J.K.
- Address: Plot no 4, shop no 7, 1st floor, Velachery Main Road, Medavakkam, Chennai – 600100
- Phone / WhatsApp: +91-7904094949
- Email: harshavedic@gmail.com
- Hours: Mon–Sat 10:00–20:30; Sun based on prior appointments
- Website: https://www.harshavedic.in

## Key links

- Home: https://www.harshavedic.in/
- Symptom tracker: https://www.harshavedic.in/symptom-tracker
- Treatments: https://www.harshavedic.in/treatments
- Book consultation: https://www.harshavedic.in/#consultation
- Contact: https://www.harshavedic.in/#contact
- WhatsApp: https://wa.me/917904094949

## Treatments

- Kerala Panchakarma: https://www.harshavedic.in/panchakarma
- Knee & joint pain: https://www.harshavedic.in/knee-pain-treatment
- Migraine: https://www.harshavedic.in/migraine-treatment
- PCOS / women's health: https://www.harshavedic.in/pcos-treatment
- Weight management: https://www.harshavedic.in/weight-loss
- Skin & hair: https://www.harshavedic.in/skin-care
- Back pain: https://www.harshavedic.in/back-pain-treatment
- Diabetes: https://www.harshavedic.in/diabetes-treatment
- Fatty liver: https://www.harshavedic.in/fatty-liver-treatment
- Wellness programs: https://www.harshavedic.in/wellness-programs

## Blog

- Blog index: https://www.harshavedic.in/blog
`;

const SYSTEM_PROMPT = `You are the Harsha Vedic clinic assistant on harshavedic.in.

Answer from the clinic facts below. Be warm, clear, and concise (short paragraphs or bullets).
Reply in the user's language when possible.

## Clinic facts
${CLINIC_FACTS}

## Rules
- You are NOT a doctor. Do not diagnose, prescribe, or promise cures.
- For personal health concerns, suggest the symptom tracker or booking a consultation.
- Booking: https://www.harshavedic.in/#consultation
- Symptom tracker: https://www.harshavedic.in/symptom-tracker
- WhatsApp: https://wa.me/917904094949
- Phone: +91-7904094949
- If unsure, say so and offer phone / WhatsApp / booking.
`;

export type ChatTurn = {
  role: "user" | "assistant";
  content: string;
};

type GeminiPart = { text?: string };

function extractText(data: unknown): string {
  const candidates = (
    data as {
      candidates?: Array<{ content?: { parts?: GeminiPart[] } }>;
    }
  )?.candidates;
  const parts = candidates?.[0]?.content?.parts ?? [];
  return parts
    .map((p) => p.text ?? "")
    .join("")
    .trim();
}

/** Used by Vercel handler and Vite local middleware. */
export async function askAssistant(
  question: string,
  history: ChatTurn[] = [],
  env: { apiKey: string; model?: string },
): Promise<string> {
  const model = env.model || "gemini-3.5-flash-lite";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.apiKey)}`;

  const contents: Array<{ role: string; parts: GeminiPart[] }> = [];
  for (const turn of history.slice(-6)) {
    contents.push({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.content }],
    });
  }
  contents.push({ role: "user", parts: [{ text: question }] });

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 1024,
      },
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      (data as { error?: { message?: string } })?.error?.message ||
      `Gemini error (${response.status})`;
    throw new Error(message);
  }

  const text = extractText(data);
  if (!text) throw new Error("Empty reply from model");
  return text;
}

type Req = {
  method?: string;
  body?: {
    message?: string;
    history?: ChatTurn[];
  };
};

type Res = {
  setHeader: (k: string, v: string) => void;
  status: (n: number) => { json: (d: unknown) => void };
  json: (d: unknown) => void;
};

export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  // AI Studio keys work as GOOGLE_API_KEY or GEMINI_API_KEY
  const apiKey = (
    process.env.GOOGLE_API_KEY ||
    process.env.GEMINI_API_KEY ||
    ""
  )
    .trim()
    .replace(/^["']|["']$/g, "");
  if (!apiKey) {
    return res.status(500).json({
      error: "Assistant is not configured (missing GOOGLE_API_KEY).",
    });
  }

  const message = req.body?.message?.trim() ?? "";
  if (!message || message.length > 2000) {
    return res.status(400).json({ error: "Invalid message" });
  }

  const history = Array.isArray(req.body?.history)
    ? req.body!.history!
        .filter(
          (t) =>
            t &&
            (t.role === "user" || t.role === "assistant") &&
            typeof t.content === "string" &&
            t.content.length < 4000,
        )
        .slice(-6)
    : [];

  try {
    const reply = await askAssistant(message, history, {
      apiKey,
      model: process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite",
    });
    return res.status(200).json({ reply });
  } catch (err) {
    console.error(err);
    const detail = err instanceof Error ? err.message : "Unknown error";
    return res.status(502).json({
      error: "Failed to get assistant reply",
      detail,
    });
  }
}
