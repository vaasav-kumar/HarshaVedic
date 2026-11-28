# Harsha Vedic Assistant

Streamlit + LangChain chatbot (Gemini + Tavily) for clinic Q&A. Free host on **Render**, then embed on the website via iframe.

## Setup (local)

1. API keys:
   - Gemini: https://aistudio.google.com/apikey → `GOOGLE_API_KEY`
   - Tavily: https://tavily.com → `TAVILY_API_KEY`
2. Env:

```bash
cd assistant
cp .env.example .env
# edit .env
```

3. Run:

```bash
uv sync --locked
uv run streamlit run app.py --server.port 8502
```

## Deploy free on Render

Render Free web services are $0. They **sleep after ~15 min idle** and take ~1 min to wake on first open (expected on free tier).

### 1. Push this folder to GitHub

`assistant/` must be on `main` in `vaasav-kumar/HarshaVedic` (or your fork).

### 2. Create the service

1. Sign up / log in: https://dashboard.render.com  
2. **New → Web Service** → connect `HarshaVedic`  
3. Settings:

| Field | Value |
|-------|--------|
| **Root Directory** | `assistant` |
| **Runtime** | Python |
| **Build Command** | `uv sync --locked` |
| **Start Command** | `uv run streamlit run app.py --server.port $PORT --server.address 0.0.0.0 --server.headless true` |
| **Instance type** | **Free** |

4. Environment variables:

| Key | Value |
|-----|--------|
| `PYTHON_VERSION` | `3.11.9` |
| `GOOGLE_API_KEY` | your Gemini key |
| `TAVILY_API_KEY` | your Tavily key |
| `GEMINI_MODEL` | `gemini-3.8-flash` (optional) |

5. Deploy → copy URL, e.g. `https://harsha-vedic-assistant.onrender.com`

### 3. Point the website at it

**Vercel** → Project → Settings → Environment Variables:

```bash
VITE_ASSISTANT_URL=https://YOUR-SERVICE.onrender.com
```

Redeploy the site. Locally you can keep `.env.local` for testing.

## Free alternatives

| Host | Notes |
|------|--------|
| **Render Free** | Recommended; sleeps when idle |
| [Streamlit Community Cloud](https://share.streamlit.io) | Free for public apps; set secrets in their UI; Root = `assistant` |
| Hugging Face Spaces | Free Streamlit Spaces; similar secrets setup |

LLM/search keys (Gemini, Tavily) stay free-tier on their own sides; hosting above is the free server.

## Website embed

Floating **Chat with us** opens the iframe when `VITE_ASSISTANT_URL` is set. Keys never go in the Vite app.
