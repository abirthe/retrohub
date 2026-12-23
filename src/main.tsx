import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { STORE } from "@/config/store";

// Auto-recover seamlessly if a new deployment replaces hashed chunks
window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  const lastReload = parseInt(
    window.sessionStorage.getItem("chunk_reload_timestamp") || "0",
    10,
  );
  const now = Date.now();
  if (now - lastReload > 15000) {
    window.sessionStorage.setItem("chunk_reload_timestamp", String(now));
    const url = new URL(window.location.href);
    url.searchParams.set("v", String(now));
    window.location.replace(url.toString());
  }
});

createRoot(document.getElementById("root")!).render(<App />);

// The page title follows the store name set in the environment.
document.title = `${STORE.name} - Game Keys & Top-ups`;
