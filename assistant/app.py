"""Streamlit chat UI for Harsha Vedic assistant (embeddable in site iframe)."""

from __future__ import annotations

import streamlit as st

from agent import ask

st.set_page_config(
    page_title="Harsha Vedic Assistant",
    page_icon="🌿",
    layout="centered",
    initial_sidebar_state="collapsed",
)

# Chat-only chrome — branding lives in the site widget header when iframed.
st.markdown(
    """
    <style>
      html, body, [class*="css"] {
        font-size: 14px !important;
        font-family: "Segoe UI", system-ui, -apple-system, sans-serif !important;
      }
      header[data-testid="stHeader"],
      [data-testid="stToolbar"],
      [data-testid="stDecoration"],
      [data-testid="stStatusWidget"],
      #MainMenu,
      footer {
        display: none !important;
        height: 0 !important;
        visibility: hidden !important;
      }
      .stApp { background: #f7faf5; }
      .stAppDeployButton { display: none !important; }
      .block-container {
        padding: 0.5rem 0.75rem 5.5rem !important;
        max-width: 100% !important;
      }
      [data-testid="stChatMessage"] {
        background: transparent;
        padding: 0.35rem 0 !important;
      }
      [data-testid="stChatMessage"] p,
      [data-testid="stChatMessage"] li {
        font-size: 0.92rem !important;
        line-height: 1.45 !important;
      }
      [data-testid="stChatMessage"] h1,
      [data-testid="stChatMessage"] h2,
      [data-testid="stChatMessage"] h3 {
        font-size: 1rem !important;
        margin: 0.4rem 0 0.25rem !important;
      }
      [data-testid="stBottomBlockContainer"] {
        background: #f7faf5 !important;
        padding-bottom: 0.5rem !important;
      }
    </style>
    """,
    unsafe_allow_html=True,
)

if "messages" not in st.session_state:
    st.session_state.messages = [
        {
            "role": "assistant",
            "content": (
                "Vanakkam! I can help with Harsha Vedic services, location, hours, "
                "and how to book. What would you like to know?"
            ),
        }
    ]

for msg in st.session_state.messages:
    with st.chat_message(msg["role"]):
        st.markdown(msg["content"])

prompt = st.chat_input("Ask about treatments, booking, hours…")
if prompt:
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)

    history = [
        {"role": m["role"], "content": m["content"]}
        for m in st.session_state.messages[:-1]
        if m["role"] in ("user", "assistant")
    ]
    history = history[-8:]

    with st.chat_message("assistant"):
        with st.spinner("Looking that up…"):
            try:
                reply = ask(prompt, history=history)
            except Exception as exc:  # noqa: BLE001 — show friendly error in UI
                reply = (
                    "Something went wrong answering that. "
                    "Please try again, or call / WhatsApp +91-7904094949.\n\n"
                    f"Details: {exc}"
                )
        st.markdown(reply)
    st.session_state.messages.append({"role": "assistant", "content": reply})
