import { useState } from "react";
import { track } from "./analytics.js";
import { buttondownUser, pageUrl } from "./config.js";
import "./SubscribeBox.css";

const TEXT = {
  es: {
    open: "Checklist AI Act / CRA",
    title: "Recibe el checklist AI Act / CRA",
    body: "Dos páginas con fechas, obligaciones y primeros pasos. Gratis, en español e inglés.",
    email: "Tu email",
    submit: "Enviar",
    consent:
      "Al enviarlo aceptas recibir el checklist y novedades de GRC Atlas, que pueden incluir productos de pago. Puedes darte de baja cuando quieras.",
    privacy: "Privacidad",
    sent: "Sigue los pasos de la pestaña que se ha abierto y confirma desde el email que te llegará.",
    close: "Cerrar",
  },
  en: {
    open: "AI Act / CRA checklist",
    title: "Get the AI Act / CRA checklist",
    body: "Two pages with dates, obligations and first steps. Free, in English and Spanish.",
    email: "Your email",
    submit: "Send",
    consent:
      "By sending it you agree to receive the checklist and GRC Atlas updates, which may include paid products. You can unsubscribe at any time.",
    privacy: "Privacy",
    sent: "Follow the steps in the tab that just opened, then confirm from the email you will receive.",
    close: "Close",
  },
};

export default function SubscribeBox({ lang }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const t = TEXT[lang];

  if (!open) {
    return (
      <button
        className="subscribe-open"
        onClick={() => {
          setOpen(true);
          track("subscribe-open");
        }}
      >
        {t.open}
      </button>
    );
  }

  return (
    <section className="subscribe-card" aria-label={t.title}>
      <button className="subscribe-close" onClick={() => setOpen(false)} aria-label={t.close}>
        ✕
      </button>
      <h2>{t.title}</h2>
      {sent ? (
        <p role="status">{t.sent}</p>
      ) : (
        // Buttondown exige un formulario normal, no fetch: puede mostrar un
        // captcha o un error. Se abre en otra pestaña para no perder el mapa.
        <form
          action={`https://buttondown.com/api/emails/embed-subscribe/${buttondownUser}`}
          method="post"
          target="_blank"
          onSubmit={() => {
            track(`subscribe-submit-${lang}`);
            // Espera a que el navegador envíe el formulario antes de quitarlo.
            setTimeout(() => setSent(true), 0);
          }}
        >
          <p>{t.body}</p>
          <div className="subscribe-row">
            <input type="email" name="email" required autoComplete="email" aria-label={t.email} placeholder={t.email} />
            <input type="hidden" name="embed" value="1" />
            <button type="submit">{t.submit}</button>
          </div>
          <p className="subscribe-consent">
            {t.consent}{" "}
            <a href={pageUrl("privacidad", lang)} target="_blank" rel="noreferrer">
              {t.privacy}
            </a>
          </p>
        </form>
      )}
    </section>
  );
}
