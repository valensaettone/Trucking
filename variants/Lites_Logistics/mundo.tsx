import Image from "next/image";

import LaneMap from "../shared/lane-map";
import PreviewForm from "../shared/preview-form";
import { EMAIL, LOGO, LOGO_LIGHT, MAP, OFFICE, WHATSAPP, WHATSAPP_TEXT, WHY, client, photo } from "./data";
import s from "./mundo.module.css";

/*
 * Lites 3 — Mundo.
 *
 * The editorial one, led by photographs: it opens on Monterrey itself (the
 * Cerro de la Silla over the Fundidora ladle) because that is where every
 * shipment starts, then gives each mode its own spread, air, sea and land,
 * with the mode set huge across the photo's edge. Their green appears once,
 * as the On-Board Courier band. Manrope, heavy and tight, for the headlines.
 *
 *   ┌ full-bleed Monterrey ─────────────────────────────────┐
 *   │ logo                                         [WhatsApp]│
 *   │ De Monterrey al mundo.                                 │
 *   ├── AIRE  photo | copy ──────────────────────────────────┤
 *   ├── copy | photo  MAR ───────────────────────────────────┤
 *   ├── TIERRA  map of the lanes | copy ─────────────────────┤
 *   ├── green band: On-Board Courier, 24 h ──────────────────┤
 *   ├── sin call centers ─────────────────────────────────────┤
 *   │ contact                                                 │
 *   └─────────────────────────────────────────────────────────┘
 */

const MODES = [
  {
    word: "Aire",
    photo: "avion",
    alt: "Un avión en plataforma mientras cargan contenedores de carga aérea",
    title: "Importación y exportación por aire",
    body: "Cada paso coordinado de origen a destino, para la carga que tiene que llegar pronto.",
    tags: ["Importación", "Exportación"],
  },
  {
    word: "Mar",
    photo: "buque",
    alt: "Un buque portacontenedores en mar abierto",
    title: "Embarques por mar a tres continentes",
    body: "Desde y hacia Norteamérica, Europa y Asia, con seguimiento en cada etapa.",
    tags: ["Norteamérica", "Europa", "Asia"],
  },
];

export default function Mundo() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#aire">
        Saltar al contenido
      </a>

      <section className={s.hero} aria-labelledby="hero-title">
        <Image
          className={s.heroPhoto}
          src={photo("monterrey")}
          alt="El Cerro de la Silla visto desde el Parque Fundidora, en Monterrey"
          fill
          priority
          sizes="100vw"
        />
        <header className={s.header}>
          <Image
            className={s.logo}
            src={LOGO_LIGHT.src}
            alt="Lites Logistics"
            width={LOGO_LIGHT.width}
            height={LOGO_LIGHT.height}
            priority
          />
          <a className={s.wa} href={WHATSAPP}>
            WhatsApp <span className={s.waNum}>{WHATSAPP_TEXT}</span>
          </a>
        </header>
        <div className={s.heroCopy}>
          <p className={s.kicker}>Monterrey, Nuevo León</p>
          <h1 id="hero-title" className={s.title}>
            De Monterrey al mundo.
          </h1>
          <p className={s.lede}>
            Freight forwarding aéreo, marítimo y terrestre con una persona real del otro lado del teléfono.
          </p>
        </div>
      </section>

      <main>
        {MODES.map((m, i) => (
          <section
            key={m.word}
            id={i === 0 ? "aire" : undefined}
            className={s.spread}
            data-flip={i % 2 === 1 || undefined}
            aria-labelledby={`modo-${i}`}
          >
            <div className={s.spreadPhoto}>
              <Image src={photo(m.photo)} alt={m.alt} fill sizes="(max-width: 56rem) 100vw, 60vw" />
              <span className={s.word} aria-hidden="true">
                {m.word}
              </span>
            </div>
            <div className={s.spreadCopy}>
              <p className={s.mode}>{m.word}</p>
              <h2 id={`modo-${i}`} className={s.h2}>
                {m.title}
              </h2>
              <p>{m.body}</p>
              <ul className={s.tags}>
                {m.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section className={s.spread} aria-labelledby="modo-tierra">
          <div className={`${s.spreadPhoto} ${s.mapPlate}`}>
            <LaneMap map={MAP} width={760} height={560} label="Rutas desde Monterrey a Nueva York, Madrid y Shanghái" />
            <span className={s.word} aria-hidden="true">
              Tierra
            </span>
          </div>
          <div className={s.spreadCopy}>
            <p className={s.mode}>Tierra</p>
            <h2 id="modo-tierra" className={s.h2}>
              México y la frontera, por tierra
            </h2>
            <p>
              Carga por tierra en México y a través de la frontera, con experiencia especial en el cruce MX–US,
              agencia aduanal y última milla con rastreo en tiempo real.
            </p>
            <ul className={s.tags}>
              <li>Frontera MX–US</li>
              <li>Agencia aduanal</li>
              <li>Última milla</li>
            </ul>
          </div>
        </section>

        <section className={s.obc} aria-labelledby="obc-title">
          <div className={s.obcInner}>
            <p className={s.obcBig} aria-hidden="true">
              24 h
            </p>
            <div>
              <h2 id="obc-title" className={s.obcTitle}>
                On-Board Courier: para lo que no puede esperar.
              </h2>
              <p>Un mensajero dedicado viaja con tu envío crítico y lo entrega en persona.</p>
            </div>
          </div>
        </section>

        <section className={s.why} aria-labelledby="nosotros-title">
          <div className={s.inner}>
            <h2 id="nosotros-title" className={s.h2}>
              {WHY.title}
            </h2>
            <p className={s.whyLede}>{WHY.lede}</p>
            <ul className={s.pillars}>
              {WHY.pillars.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
                Movamos tu carga.
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={WHATSAPP}>{WHATSAPP_TEXT}</a>
                  </dd>
                </div>
                <div>
                  <dt>Correo</dt>
                  <dd>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </dd>
                </div>
                <div>
                  <dt>Oficina</dt>
                  <dd>{OFFICE}</dd>
                </div>
              </dl>
            </div>
            <PreviewForm
              className={s.form}
              doneClassName={s.done}
              labelledBy="contacto-title"
              done="Listo. En la web real, Lites recibiría tu solicitud y te respondería en horas."
            >
              <label className={s.field}>
                <span>Nombre</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" required />
              </label>
              <label className={s.field}>
                <span>Tu envío</span>
                <input type="text" name="message" placeholder="Ruta, carga y urgencia" />
              </label>
              <button className={s.btn} type="submit">
                Pedir cotización
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <Image className={s.footLogo} src={LOGO.src} alt="Lites Logistics" width={LOGO.width} height={LOGO.height} />
        <p>Monterrey, Nuevo León. Fotos: Unsplash.</p>
      </footer>
    </div>
  );
}
