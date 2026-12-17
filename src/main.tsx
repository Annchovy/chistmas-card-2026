import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
// Self-hosted open-source fonts (bundled by Vite, no external requests):
// Inter for text (OFL-1.1), Mountains of Christmas for the heading (Apache-2.0)
import "@fontsource-variable/inter/wght.css";
import "@fontsource/mountains-of-christmas/700.css";
import "./index.css";

const root = document.getElementById("root");
if (root)
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
