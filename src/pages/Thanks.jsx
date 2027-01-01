import { track } from "../analytics.js";

const TEXT = {
  es: {
    title: "Gracias. Aquí tienes tu checklist",
    body: "Dos páginas con las fechas vigentes, las obligaciones clave y los primeros pasos del AI Act y el CRA.",
    note: "Es un resumen informativo, no asesoramiento legal. Incluye enlaces a los textos oficiales.",
    map: "Ver las normas en el mapa",
  },
  en: {
    title: "Thank you. Here is your checklist",
    body: "Two pages with the current dates, key obligations and first steps for the AI Act and the CRA.",
    note: "This is an informational summary, not legal advice. It links to the official texts.",
    map: "See the regulations on the map",
  },
};

const FILES = { es: "Español (PDF)", en: "English (PDF)" };

export default function Thanks({ lang }) {
  const t = TEXT[lang];
  return (
    <>
      <h1>{t.title}</h1>
      <p>{t.body}</p>
      <div className="downloads">
        {[lang, lang === "es" ? "en" : "es"].map((file) => (
          <a
            key={file}
            href={`${import.meta.env.BASE_URL}checklist/checklist-ai-act-cra.${file}.pdf`}
            download
            onClick={() => track(`checklist-download-${file}`)}
          >
            {FILES[file]}
          </a>
        ))}
      </div>
      <p className="small">{t.note}</p>
      <p>
        <a href={import.meta.env.BASE_URL}>{t.map}</a>
      </p>
    </>
  );
}
