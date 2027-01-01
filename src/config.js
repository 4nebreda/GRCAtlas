// Valores públicos inyectados en el build (ver .env.example).
// Si falta alguno, la función que depende de él queda desactivada.
const env = import.meta.env;

export const goatcounterCode = (env.VITE_GOATCOUNTER_CODE || "").trim();
export const analyticsEnabled = /^[a-z0-9-]+$/i.test(goatcounterCode);
