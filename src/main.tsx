import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Keep links shared under the former HashRouter (e.g. /my-portfolio/#/cv) working.
if (window.location.hash.startsWith("#/")) {
  window.history.replaceState(null, "", import.meta.env.BASE_URL + window.location.hash.slice(2));
}

// createRoot (not hydrateRoot) on purpose: the prerendered HTML exists for crawlers,
// and a fresh client render avoids hydration mismatches from animation initial states.
createRoot(document.getElementById("root")!).render(<App />);
