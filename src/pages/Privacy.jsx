import { analyticsEnabled, subscribeEnabled } from "../config.js";

// Solo esta página importa los datos del responsable.
const NAME = import.meta.env.VITE_PRIVACY_NAME;
const EMAIL = import.meta.env.VITE_PRIVACY_EMAIL;

const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
const Link = ({ href, children }) => <a href={href}>{children}</a>;

const DPA = "https://buttondown.com/legal/data-processing-agreement";
const SUBPROCESSORS = "https://buttondown.com/legal/subprocessors";
const GOATCOUNTER = "https://www.goatcounter.com/help/privacy";
const GITHUB = "https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement";

function Es() {
  return (
    <>
      <h1>Privacidad</h1>
      <p className="small">Última actualización: 1 de enero de 2027</p>
      {subscribeEnabled && (
        <>
          <h2>Responsable</h2>
          <p>
            {NAME} (GRC Atlas). Contacto: <Mail />
          </p>
          <h2>Si te suscribes</h2>
          <ul>
            <li>
              <strong>Qué datos:</strong> tu email y los que se registran al suscribirte: dirección IP, fecha y web de
              procedencia.
            </li>
            <li>
              <strong>Para qué:</strong> enviarte el checklist AI Act / CRA y novedades de GRC Atlas, que pueden incluir
              productos de pago propios.
            </li>
            <li>
              <strong>Con qué base:</strong> tu consentimiento, que confirmas desde un enlace en tu email. Puedes
              retirarlo cuando quieras con el enlace de baja de cada envío.
            </li>
            <li>
              <strong>Cuánto tiempo:</strong> hasta que te des de baja o pidas que los borremos.
            </li>
            <li>
              <strong>Quién los trata:</strong> Buttondown, LLC, el servicio que envía los emails, y sus{" "}
              <Link href={SUBPROCESSORS}>proveedores</Link>. Guarda los datos en Estados Unidos, con las cláusulas
              contractuales tipo de la Comisión Europea incluidas en su <Link href={DPA}>contrato</Link>. No los
              cedemos a nadie más.
            </li>
            <li>No medimos quién abre los emails ni quién pulsa los enlaces.</li>
          </ul>
          <h2>Tus derechos</h2>
          <p>
            Puedes pedir el acceso, la rectificación, la supresión, la limitación o la portabilidad de tus datos
            escribiendo a <Mail />. También puedes reclamar ante la{" "}
            <Link href="https://www.aepd.es">Agencia Española de Protección de Datos</Link>.
          </p>
        </>
      )}
      <h2>Si solo visitas la web</h2>
      <p>No usamos cookies ni publicidad.</p>
      {analyticsEnabled && (
        <p>
          Contamos las visitas con <Link href={GOATCOUNTER}>GoatCounter</Link>, que guarda totales por página, país,
          navegador, idioma y tamaño de pantalla. No guarda tu dirección IP: la usa en memoria un máximo de 8 horas para
          no contar dos veces la misma visita.
        </p>
      )}
      <p>
        La web se aloja en GitHub Pages, que puede registrar tu dirección IP por seguridad, según su{" "}
        <Link href={GITHUB}>política de privacidad</Link>.
      </p>
    </>
  );
}

function En() {
  return (
    <>
      <h1>Privacy</h1>
      <p className="small">Last updated: 1 January 2027</p>
      {subscribeEnabled && (
        <>
          <h2>Data controller</h2>
          <p>
            {NAME} (GRC Atlas). Contact: <Mail />
          </p>
          <h2>If you subscribe</h2>
          <ul>
            <li>
              <strong>What data:</strong> your email and the data logged when you subscribe: IP address, date and
              referring site.
            </li>
            <li>
              <strong>What for:</strong> sending you the AI Act / CRA checklist and GRC Atlas updates, which may include
              our own paid products.
            </li>
            <li>
              <strong>Legal basis:</strong> your consent, which you confirm through a link in your email. You can
              withdraw it at any time with the unsubscribe link in every message.
            </li>
            <li>
              <strong>How long:</strong> until you unsubscribe or ask us to delete it.
            </li>
            <li>
              <strong>Who processes it:</strong> Buttondown, LLC, the service that sends the emails, and its{" "}
              <Link href={SUBPROCESSORS}>subprocessors</Link>. It stores the data in the United States, under the
              European Commission's standard contractual clauses included in its <Link href={DPA}>agreement</Link>. We
              do not share it with anyone else.
            </li>
            <li>We do not measure who opens the emails or clicks the links.</li>
          </ul>
          <h2>Your rights</h2>
          <p>
            You can request access, rectification, erasure, restriction or portability of your data by writing to{" "}
            <Mail />. You can also lodge a complaint with the{" "}
            <Link href="https://www.aepd.es/en">Spanish Data Protection Agency</Link>.
          </p>
        </>
      )}
      <h2>If you only visit the site</h2>
      <p>We use no cookies and no advertising.</p>
      {analyticsEnabled && (
        <p>
          We count visits with <Link href={GOATCOUNTER}>GoatCounter</Link>, which stores totals per page, country,
          browser, language and screen size. It does not store your IP address: it keeps it in memory for up to 8 hours
          so the same visit is not counted twice.
        </p>
      )}
      <p>
        The site is hosted on GitHub Pages, which may log your IP address for security purposes, according to its{" "}
        <Link href={GITHUB}>privacy statement</Link>.
      </p>
    </>
  );
}

export default function Privacy({ lang }) {
  return lang === "es" ? <Es /> : <En />;
}
