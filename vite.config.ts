import { defineConfig, loadEnv, type Plugin } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

/** Local /api/assistant during `npm run dev` (mirrors Vercel serverless). */
function assistantApiPlugin(): Plugin {
  return {
    name: "harsha-assistant-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0];
        if (url !== "/api/assistant") return next();

        if (req.method === "OPTIONS") {
          res.statusCode = 204;
          res.end();
          return;
        }
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Method not allowed" }));
          return;
        }

        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const raw = Buffer.concat(chunks).toString("utf8");
          const body = raw ? JSON.parse(raw) : {};

          const env = loadEnv(server.config.mode, process.cwd(), "");
          const apiKey = (env.GOOGLE_API_KEY || env.GEMINI_API_KEY || "")
            .trim()
            .replace(/^["']|["']$/g, "");
          if (!apiKey) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                error: "Missing GOOGLE_API_KEY in .env for local assistant",
              }),
            );
            return;
          }

          const { askAssistant } = await server.ssrLoadModule(
            "/api/assistant.ts",
          );
          const reply = await askAssistant(
            String(body.message ?? ""),
            Array.isArray(body.history) ? body.history : [],
            {
              apiKey,
              model: env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite",
            },
          );
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ reply }));
        } catch (err) {
          console.error(err);
          res.statusCode = 502;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify({
              error: "Failed to get assistant reply",
              detail: err instanceof Error ? err.message : "Unknown error",
            }),
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    assistantApiPlugin(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      "@": path.resolve(__dirname, "./src"),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ["**/*.svg", "**/*.csv"],

  build: {
    target: "es2020",
    minify: "esbuild",
    cssMinify: true,
    cssCodeSplit: true,
    sourcemap: false,
    modulePreload: {
      // Avoid injecting dozens of modulepreload hints (inflates request count).
      resolveDependencies: (_filename, deps) => deps.slice(0, 4),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three")) return "three";
          if (
            id.includes("node_modules/react-dom") ||
            id.includes("node_modules/react/") ||
            id.includes("node_modules/scheduler")
          ) {
            return "react-vendor";
          }
          if (id.includes("node_modules/react-router")) return "router";
          if (id.includes("node_modules/motion")) return "motion";
        },
      },
    },
  },

  // Proxy Google Apps Script in dev to avoid CORS (browser → same origin → proxy → script.google.com)
  server: {
    proxy: {
      "/api/consultation": {
        target: "https://script.google.com",
        changeOrigin: true,
        rewrite: () =>
          "/macros/s/AKfycbyGHm1ONO8lMkyYC_z4l1QIt3ZWYx3Qx82vHjnuF9lXu275irxS6BT6_tYhLnCwGUF6/exec",
        // Don't forward cookies/authorization so Google treats this as anonymous (script must be deployed "Anyone, even anonymous")
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq) => {
            proxyReq.removeHeader("cookie");
            proxyReq.removeHeader("authorization");
          });
        },
      },
    },
  },
});
