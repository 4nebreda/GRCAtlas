import { createRoot } from "react-dom/client";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "./pages.css";
import { initAnalytics } from "../analytics.js";

// Páginas de texto en ES y EN. El idioma va en el hash (#es, #en) y, si no
// está, se usa el del navegador.
export function mount(Page) {
  const root = createRoot(document.getElementById("root"));

  const render = () => {
    const hash = window.location.hash.slice(1);
    const fallback = navigator.language.startsWith("es") ? "es" : "en";
    const lang = ["es", "en"].includes(hash) ? hash : fallback;
    document.documentElement.lang = lang;
    root.render(
      <main>
        <nav>
          <a href={import.meta.env.BASE_URL}>← GRC Atlas</a>
          <a href={lang === "es" ? "#en" : "#es"}>{lang === "es" ? "EN" : "ES"}</a>
        </nav>
        <Page lang={lang} />
      </main>
    );
  };

  initAnalytics();
  window.addEventListener("hashchange", render);
  render();
}
