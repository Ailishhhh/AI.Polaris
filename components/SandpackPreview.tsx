"use client";

import {
  SandpackProvider,
  SandpackLayout,
  SandpackPreview as SandpackPreviewPane,
  SandpackCodeEditor,
} from "@codesandbox/sandpack-react";
import { useState } from "react";

/**
 * Renders the LLM-generated React component live, in-browser, for free.
 * No cloud sandbox needed for v1 — Sandpack runs the React app client-side.
 * Tailwind is injected via the Play CDN inside the preview's index.html.
 */

const TAILWIND_HTML = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      body { margin: 0; background: #05060a; }
      ::-webkit-scrollbar { width: 8px; height: 8px; }
      ::-webkit-scrollbar-thumb { background: #2a3047; border-radius: 999px; }
    </style>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;

const INDEX_JS = `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);

// Safety net: a page must NEVER render blank. If entrance animations don't fire
// (common with weaker models that misuse whileInView), reveal anything left
// stuck at opacity 0 so the content is always visible.
function revealStuck() {
  document.querySelectorAll("#root *").forEach(function (el) {
    var s = window.getComputedStyle(el);
    if (parseFloat(s.opacity) === 0) {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.filter = "none";
      el.style.visibility = "visible";
    }
  });
}
setTimeout(revealStuck, 2200);
setTimeout(revealStuck, 4000);`;

export function SandpackPreview({ code }: { code: string }) {
  const [view, setView] = useState<"preview" | "code">("preview");

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-polaris-border px-4 py-2">
        <span className="text-xs font-medium text-zinc-400">Live preview</span>
        <div className="flex gap-1 rounded-lg bg-polaris-surface p-1">
          <button
            onClick={() => setView("preview")}
            className={`rounded-md px-3 py-1 text-xs transition ${
              view === "preview"
                ? "bg-polaris-accent text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Preview
          </button>
          <button
            onClick={() => setView("code")}
            className={`rounded-md px-3 py-1 text-xs transition ${
              view === "code"
                ? "bg-polaris-accent text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Code
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1">
        <SandpackProvider
          key={code}
          template="react"
          theme="dark"
          files={{
            "/App.js": { code, active: true },
            "/index.js": { code: INDEX_JS, hidden: true },
            "/public/index.html": { code: TAILWIND_HTML, hidden: true },
          }}
          customSetup={{
            dependencies: {
              "framer-motion": "^11.18.0",
            },
          }}
          options={{
            externalResources: ["https://cdn.tailwindcss.com"],
            recompileMode: "delayed",
            recompileDelay: 400,
          }}
        >
          <SandpackLayout style={{ height: "100%", border: "none" }}>
            {view === "preview" ? (
              <SandpackPreviewPane
                showOpenInCodeSandbox={false}
                showRefreshButton
                style={{ height: "100%" }}
              />
            ) : (
              <SandpackCodeEditor
                showLineNumbers
                style={{ height: "100%" }}
              />
            )}
          </SandpackLayout>
        </SandpackProvider>
      </div>
    </div>
  );
}
