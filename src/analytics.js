import { analyticsEnabled, goatcounterCode } from "./config.js";

// GoatCounter: sin cookies y sin guardar la IP. https://www.goatcounter.com/help/privacy
export function initAnalytics() {
  if (!analyticsEnabled) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.dataset.goatcounter = `https://${goatcounterCode}.goatcounter.com/count`;
  document.head.appendChild(script);
}

// No hace nada si la analítica está desactivada, bloqueada o aún no ha cargado.
// El nombre no puede empezar por "/": GoatCounter lo tomaría por una página.
export function track(name) {
  window.goatcounter?.count?.({ path: name, title: name, event: true });
}
