import { SYSTEM_PROMPT } from "./clinicFacts";

export type ChatTurn = {
  role: "user" | "assistant";
  content: string;
};

type GeminiPart = { text?: string };
type GeminiContent = { role: string; parts: GeminiPart[] };

function extractText(data: unknown): string {
  const candidates = (data as { candidates?: Array<{ content?: { parts?: GeminiPart[] } }> })
    ?.candidates;
  const parts = candidates?.[0]?.content?.parts ?? [];
  const text = parts
    .map((p) => p.text ?? "")
    .join("")
    .trim();
  return text;
}

/** Single Gemini call using clinic facts. */
export async function askAssistant(
  question: string,
  history: ChatTurn[] = [],
  env: {
    apiKey: string;
    model?: string;
  },
): Promise<string> {
  const model = env.model || "gemini-3.5-flash-lite";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.apiKey)}`;

  const contents: GeminiContent[] = [];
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
  if (!text) {
    throw new Error("Empty reply from model");
  }
  return text;
}
