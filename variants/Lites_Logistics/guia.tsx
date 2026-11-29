"use client";

import Image from "next/image";
import { useState } from "react";

import PreviewForm from "../shared/preview-form";
import {
  EMAIL,
  FEATURE,
  LOGO,
  MODES,
  OFFICE,
  ROUTES,
  SERVICES,
  WHATSAPP,
  WHATSAPP_TEXT,
  WHY,
  client,
  photo,
} from "./data";
import s from "./guia.module.css";

/*
 * Lites 1 — Guía.
 *
 * A forwarder's world runs on the shipping label: origin, destination,
 * service, barcode. The hero is that label, printed in black on white and
 * laid over the apron where air freight is loaded; you fill it in (service,
 * destination, urgency) and its button opens WhatsApp with the request
 * written out, because Lites sells a real person on the other end.
 * Daylight page, Geist, their green only where you act.
 *
 *   ┌───────────────────────────── light ───────────────────────────┐
 *   │ logo                                  [WhatsApp]              │
 *   │ Movemos tu carga al mundo.     ┌ photo: apron ───────────────┐│
 *   │ lede  [Cotizar] [WhatsApp]     │   ┌── label ──────────────┐ ││
 *   │                                │   │ MTY  →  MAD           │ ││
 *   │                                │   │ servicio / urgencia   │ ││
 *   │                                │   │ |||||||| [WhatsApp]   │ ││
 *   ├──── manifest: services as printed table rows ─────────────────┤
 *   ├──── photo band: the ship, "aire, mar y tierra" ───────────────┤
 *   ├──── sin call centers: 4 pillars ──────────────────────────────┤
 *   │ contact: WhatsApp first, form                                 │
 *   └───────────────────────────────────────────────────────────────┘
 */

const OTHER = { city: "Otro destino", region: "Dinos cuál", code: "???" };

export default function Guia() {
  const [mode, setMode] = useState<string>(MODES[0]);
  const [dest, setDest] = useState(ROUTES[1]);
  const [urgent, setUrgent] = useState(false);

  const message = `Hola, quiero cotizar: ${mode}, de Monterrey a ${
    dest === OTHER ? "(destino por definir)" : dest.city
  }${urgent ? ", urgente" : ""}.`;
  const wa = `${WHATSAPP}?text=${encodeURIComponent(message)}`;

  return (
    <div className={s.page}>
      <a className="skip-link" href="#servicios">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="Lites Logistics" width={LOGO.width} height={LOGO.height} priority />
        <nav className={s.nav} aria-label="Principal">
          <a href="#servicios">Servicios</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className={s.wa} href={WHATSAPP}>
          WhatsApp
        </a>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroCopy}>
            <p className={s.kicker}>Freight forwarding desde Monterrey</p>
            <h1 id="hero-title" className={s.title}>
              Movemos tu carga al mundo.
            </h1>
            <p className={s.lede}>{client.hero.lede}</p>
            <p className={s.hint}>Llena la guía y mándala por WhatsApp: te respondemos en horas.</p>
          </div>

          <div className={s.stage}>
            <Image
              className={s.stagePhoto}
              src={photo("avion")}
              alt="Un avión en plataforma mientras cargan contenedores de carga aérea"
              fill
              priority
              sizes="(max-width: 60rem) 100vw, 55vw"
            />

            <div className={s.label} role="group" aria-labelledby="label-title">
              <div className={s.labelHead}>
                <Image src={LOGO.src} alt="" width={LOGO.width} height={LOGO.height} className={s.labelLogo} />
                <span id="label-title">Guía de envío</span>
              </div>

              <div className={s.codes} aria-live="polite">
                <div>
                  <span className={s.codeLabel}>Origen</span>
                  <span className={s.code}>MTY</span>
                  <span className={s.city}>Monterrey</span>
                </div>
                <span className={s.arrow} aria-hidden="true">
                  →
                </span>
                <div>
                  <span className={s.codeLabel}>Destino</span>
                  <span className={s.code} key={dest.code}>
                    {dest.code}
                  </span>
                  <span className={s.city}>{dest.city}</span>
                </div>
              </div>

              <fieldset className={s.cell}>
                <legend>Servicio</legend>
                <div className={s.opts}>
                  {MODES.map((m) => (
                    <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
                      {m}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className={s.cell}>
                <legend>Destino</legend>
                <div className={s.opts}>
                  {[...ROUTES, OTHER].map((r) => (
                    <button key={r.city} type="button" aria-pressed={dest === r} onClick={() => setDest(r)}>
                      {r.city}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className={s.labelFoot}>
                <label className={s.urgent}>
                  <input type="checkbox" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} />
                  <span>Urgente</span>
                </label>
                <span className={s.barcode} aria-hidden="true" />
              </div>

              <a className={s.send} href={wa}>
                Enviar guía por WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section id="servicios" className={s.manifest} aria-labelledby="servicios-title">
          <div className={s.inner}>
            <div className={s.manifestHead}>
              <h2 id="servicios-title" className={s.h2}>
                Manifiesto de servicios
              </h2>
              <p>{client.services.lede}</p>
            </div>
            <table className={s.table}>
              <thead>
                <tr>
                  <th scope="col">Servicio</th>
                  <th scope="col">Qué incluye</th>
                  <th scope="col">Cobertura</th>
                </tr>
              </thead>
              <tbody>
                {[...SERVICES, FEATURE].map((sv) => (
                  <tr key={sv.title}>
                    <th scope="row">{sv.title}</th>
                    <td>{sv.body}</td>
                    <td>
                      <ul className={s.tags}>
                        {sv.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={s.band} aria-labelledby="band-title">
          <Image
            className={s.bandPhoto}
            src={photo("buque")}
            alt="Un buque portacontenedores en mar abierto"
            fill
            sizes="100vw"
          />
          <div className={s.bandCopy}>
            <h2 id="band-title" className={s.bandTitle}>
              Aire, mar y tierra con un solo equipo.
            </h2>
            <p>Rutas en Norteamérica, Europa y Asia, y experiencia especial en el cruce MX–US.</p>
          </div>
        </section>

        <section id="nosotros" className={s.why} aria-labelledby="nosotros-title">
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
              <a className={s.waBig} href={WHATSAPP}>
                <span>WhatsApp</span>
                <strong>{WHATSAPP_TEXT}</strong>
              </a>
              <dl className={s.details}>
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
                <textarea name="message" rows={3} placeholder="Ruta, tipo de carga y urgencia" />
              </label>
              <button className={s.btn} type="submit">
                Pedir cotización
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>Lites Logistics LLC. Monterrey, Nuevo León.</p>
        <p className={s.credit}>Fotos: Unsplash.</p>
      </footer>
    </div>
  );
}
