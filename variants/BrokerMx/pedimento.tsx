"use client";

import Image from "next/image";
import { useState } from "react";

import PreviewForm from "../shared/preview-form";
import { EMAIL, ENTRIES, FEATURE, LOGO, OFFICE, PHONE, PHONE_HREF, SERVICES, client, photo } from "./data";
import s from "./pedimento.module.css";

/*
 * BrokerMx 1 — Pedimento.
 *
 * A customs broker's work ends in paper that has to be right. The hero is
 * that document, set like an official form on guilloché paper: you fill in
 * where your goods enter and what they are, press "Revisar", and BrokerMx's
 * stamps land on it one by one (clasificado, en regla, despachado). Ink
 * blue on white paper, their blue for actions, IBM Plex Sans with Plex-like
 * form labels; one photo of a port beneath.
 *
 *   ┌──────────────────────── paper ──────────────────────────┐
 *   │ logo                                       [Consulta]   │
 *   │ Nos encargamos de la            ┌ form ─────────────┐   │
 *   │ complejidad de tu importación   │ Entrada  Mercancía│   │
 *   │ lede                            │ Destino  Servicio │   │
 *   │                                 │ [Revisar] (stamps)│   │
 *   ├── photo: container port, full width ────────────────────┤
 *   ├── services as numbered form sections ───────────────────┤
 *   │ contact                                                  │
 *   └──────────────────────────────────────────────────────────┘
 */

const STAMPS = ["Clasificado", "En regla", "Despachado"];

export default function Pedimento() {
  const [entry, setEntry] = useState(ENTRIES[0].name);
  const [goods, setGoods] = useState("");
  const [stamped, setStamped] = useState(0);

  const review = () => {
    setStamped(0);
    STAMPS.forEach((_, i) => window.setTimeout(() => setStamped(i + 1), 350 + i * 450));
  };

  return (
    <div className={s.page}>
      <a className="skip-link" href="#tramite">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="Forwarder BrokerMx" width={LOGO.width} height={LOGO.height} priority />
        <a className={s.headerCta} href="#contacto">
          Consulta gratuita
        </a>
      </header>

      <main>
        <section id="tramite" className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroCopy}>
            <p className={s.kicker}>Aduanas y comercio exterior, Querétaro</p>
            <h1 id="hero-title" className={s.title}>
              Nos encargamos de la complejidad de tu importación.
            </h1>
            <p className={s.lede}>{client.hero.lede}</p>
          </div>

          <form
            className={s.doc}
            aria-labelledby="doc-title"
            onSubmit={(e) => {
              e.preventDefault();
              review();
            }}
          >
            <div className={s.docHead}>
              <span id="doc-title">Solicitud de despacho</span>
              <span>BrokerMx</span>
            </div>

            <div className={s.docGrid}>
              <fieldset className={s.cell}>
                <legend>1. Entrada a México</legend>
                <div className={s.opts}>
                  {ENTRIES.map((e) => (
                    <button key={e.id} type="button" aria-pressed={entry === e.name} onClick={() => setEntry(e.name)}>
                      {e.name}
                    </button>
                  ))}
                  <button type="button" aria-pressed={entry === "Aeropuerto"} onClick={() => setEntry("Aeropuerto")}>
                    Aeropuerto
                  </button>
                </div>
              </fieldset>
              <label className={s.cell}>
                <span>2. Mercancía</span>
                <input value={goods} onChange={(e) => setGoods(e.target.value)} placeholder="Qué importas" />
              </label>
              <div className={s.cell}>
                <span>3. Destino</span>
                <strong>Tu almacén en México</strong>
              </div>
              <div className={s.cell}>
                <span>4. Trámite</span>
                <strong>Clasificación, padrón y despacho</strong>
              </div>
            </div>

            <div className={s.docFoot}>
              <button type="submit" className={s.review}>
                Revisar trámite
              </button>
              <p className={s.docNote} aria-live="polite">
                {stamped === STAMPS.length
                  ? `Listo: entrada por ${entry}${goods ? `, ${goods}` : ""}. Un asesor te contacta.`
                  : "Los sellos son ilustrativos."}
              </p>
            </div>

            <div className={s.stamps} aria-hidden="true">
              {STAMPS.map((st, i) => (
                <span key={st} className={s.stamp} data-on={i < stamped || undefined} style={{ ["--i" as string]: i }}>
                  {st}
                </span>
              ))}
            </div>
          </form>
        </section>

        <section className={s.port} aria-labelledby="port-title">
          <Image src={photo("contenedores")} alt="Vista aérea de una terminal de contenedores con grúas y buques" fill sizes="100vw" />
          <div className={s.portCopy}>
            <h2 id="port-title" className={s.portTitle}>
              {FEATURE.title}
            </h2>
            <p>{FEATURE.body}</p>
          </div>
        </section>

        <section className={s.services} aria-labelledby="servicios-title">
          <div className={s.inner}>
            <h2 id="servicios-title" className={s.h2}>
              {client.services.titleMark} {client.services.titleRest}
            </h2>
            <ol className={s.serviceList}>
              {SERVICES.map((sv) => (
                <li key={sv.title}>
                  <h3>{sv.title}</h3>
                  <p>{sv.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
                Tu importación empieza con una consulta.
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Querétaro y CDMX</dt>
                  <dd>
                    <a href={PHONE_HREF}>{PHONE}</a>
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
              done="Listo. En la web real, un asesor de BrokerMx te contactaría para tu consulta gratuita."
            >
              <p className={s.summary}>
                Entrada por <strong>{entry}</strong>
                {goods ? `, ${goods}` : ""}
              </p>
              <label className={s.field}>
                <span>Nombre y empresa</span>
                <input type="text" name="name" autoComplete="organization" required />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" required />
              </label>
              <button className={s.btn} type="submit">
                Agendar consulta gratuita
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>Forwarder Internacional BrokerMx. Querétaro, México.</p>
        <p>Foto: Unsplash.</p>
      </footer>
    </div>
  );
}
