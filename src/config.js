// Valores públicos inyectados en el build (ver .env.example).
// Si falta alguno, la función que depende de él queda desactivada.
// Hay que leerlos uno a uno: usar import.meta.env como objeto incluiría todas
// las variables en el código, también el nombre del responsable.

export const goatcounterCode = (import.meta.env.VITE_GOATCOUNTER_CODE || "").trim();
export const analyticsEnabled = /^[a-z0-9-]+$/i.test(goatcounterCode);

export const buttondownUser = (import.meta.env.VITE_BUTTONDOWN_USER || "").trim();
// Sin responsable identificado no se pueden recoger emails (RGPD, art. 13).
// PRIVACY_READY se calcula en vite.config.js para que el nombre del responsable
// solo llegue al código de la página de privacidad.
export const subscribeEnabled =
  /^[\w.-]+$/.test(buttondownUser) && import.meta.env.PRIVACY_READY === true;

export const pageUrl = (page, lang) => `${import.meta.env.BASE_URL}${page}.html#${lang}`;
