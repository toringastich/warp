import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { initTelemetry } from "./analytics";
import "./styles.css";

// Before React, so the pageview lands even if the app itself throws — and
// outside the tree, so StrictMode's double render can't set it up twice.
initTelemetry();

// Opening a scene link in a tab that already shows Warp changes only the hash,
// so the browser keeps this page running, and with it the old scene. Start over
// on the new one. (Our own saves use replaceState, which never fires this.)
window.addEventListener("hashchange", () => {
  if (location.hash.startsWith("#s=")) location.reload();
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
