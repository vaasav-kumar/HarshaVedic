import { askAssistant, type ChatTurn } from "./lib/askAssistant";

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

/** Vercel serverless: clinic chat via Gemini. */
export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GOOGLE_API_KEY?.trim();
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
    ? req.body!.history!.filter(
        (t) =>
          t &&
          (t.role === "user" || t.role === "assistant") &&
          typeof t.content === "string" &&
          t.content.length < 4000,
      ).slice(-6)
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
