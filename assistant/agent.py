"""LangChain agent: Gemini + Tavily (site-scoped) for Harsha Vedic Q&A."""

from __future__ import annotations

import os
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv
from langchain.agents import create_agent
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_tavily import TavilySearch

load_dotenv()

_DIR = Path(__file__).resolve().parent
_CLINIC_FACTS = (_DIR / "clinic_facts.txt").read_text(encoding="utf-8")

SYSTEM_PROMPT = f"""You are the Harsha Vedic clinic assistant on harshavedic.in.

Your job is to help visitors with clinic information: services, treatments, location,
hours, booking, and educational content from the clinic website.

## Clinic facts (always prefer these for NAP / hours / contact)
{_CLINIC_FACTS}

## Rules
- Use the tavily_search tool when you need details from the live website (treatments, blog, FAQs).
- Prefer results from harshavedic.in. If search returns little, fall back to the clinic facts above.
- Be warm, clear, and concise. Answer in the user's language when possible.
- You are NOT a doctor. Do not diagnose, prescribe medicines, or promise cures.
- For personal health concerns, suggest booking a consultation or using the free symptom tracker:
  https://www.harshavedic.in/symptom-tracker
- For booking: https://www.harshavedic.in/#consultation or WhatsApp https://wa.me/917904094949
- If you are unsure, say so and offer the phone +91-7904094949 or booking link.
"""


def _require_env(*keys: str) -> None:
    missing = [k for k in keys if not os.getenv(k)]
    if missing:
        raise RuntimeError(
            "Missing environment variable(s): "
            + ", ".join(missing)
            + ". Set them in assistant/.env or Render Environment."
        )


@lru_cache(maxsize=1)
def get_agent():
    _require_env("GOOGLE_API_KEY", "TAVILY_API_KEY")

    llm = ChatGoogleGenerativeAI(
        model=os.getenv("GEMINI_MODEL", "gemini-3.8-flash"),
        temperature=0.2,
    )
    search = TavilySearch(
        max_results=5,
        include_domains=["harshavedic.in", "www.harshavedic.in"],
        search_depth="basic",
        include_answer=False,
    )
    return create_agent(
        model=llm,
        tools=[search],
        system_prompt=SYSTEM_PROMPT,
    )


def ask(question: str, history: list[dict[str, str]] | None = None) -> str:
    """Run one user question; history is prior role/content pairs (no system)."""
    agent = get_agent()
    messages: list[dict[str, str]] = []
    if history:
        messages.extend(history)
    messages.append({"role": "user", "content": question})

    result = agent.invoke({"messages": messages})
    out = result.get("messages") or []
    if not out:
        return "Sorry, I could not generate a reply. Please try again or call +91-7904094949."

    last = out[-1]
    content = getattr(last, "content", None)
    if isinstance(content, str) and content.strip():
        return content.strip()
    if isinstance(content, list):
        parts = []
        for block in content:
            if isinstance(block, str):
                parts.append(block)
            elif isinstance(block, dict) and block.get("text"):
                parts.append(str(block["text"]))
        joined = "\n".join(parts).strip()
        if joined:
            return joined
    return str(last)
