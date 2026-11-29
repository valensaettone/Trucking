"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import PreviewForm from "../shared/preview-form";
import { AIRPORTS, EMAIL, ENTRIES, LOGO_LIGHT, OFFICE, PHONE, PHONE_HREF, STEPS, WHY, client, photo } from "./data";
import s from "./puertos.module.css";

/*
 * BrokerMx 2 — Puertos.
 *
 * An import is decided by where it enters. The hero is a full-bleed
 * container terminal at night-blue, and the first thing you do is pick the
 * entry: Manzanillo, Veracruz, Altamira or Laredo. The map beside it draws
 * that lane to Querétaro and the path below lists what BrokerMx does from
 * the dock to your door. Deep navy, their blue, IBM Plex Sans.
 *
 *   ┌ full-bleed: container terminal ────────────────────────┐
 *   │ logo                                     [Consulta]    │
 *   │ ¿Por dónde entra tu mercancía?                         │
 *   │ [Manzanillo][Veracruz][Altamira][Laredo]               │
 *   ├── map: chosen lane | steps from dock to door ──────────┤
 *   ├── airports strip ───────────────────────────────────────┤
 *   ├── why ──────────────────────────────────────────────────┤
 *   │ contact (carries the entry)                             │
 *   └─────────────────────────────────────────────────────────┘
 */

type Props = { maps: Record<string, ReactNode>; all: ReactNode };

export default function PuertosView({ maps, all }: Props) {
  const [pick, setPick] = useState<string | null>(null);
  const entry = ENTRIES.find((e) => e.id === pick);

  return (
    <div className={s.page}>
      <a className="skip-link" href="#entrada">
        Saltar al contenido
      </a>

      <section className={s.hero} aria-labelledby="hero-title">
        <Image
          className={s.heroPhoto}
          src={photo("contenedores")}
          alt="Vista aérea de una terminal de contenedores con grúas y buques"
          fill
          priority
          sizes="100vw"
        />
        <header className={s.header}>
          <Image className={s.logo} src={LOGO_LIGHT.src} alt="Forwarder BrokerMx" width={LOGO_LIGHT.width} height={LOGO_LIGHT.height} priority />
          <a className={s.headerCta} href="#contacto">
            Consulta gratuita
          </a>
        </header>
        <div className={s.heroCopy}>
          <h1 id="hero-title" className={s.title}>
            ¿Por dónde entra tu mercancía?
          </h1>
          <p className={s.lede}>
            Conectamos los mercados globales con México: del puerto o la frontera hasta tu destino final, con
            el trámite aduanal en regla.
          </p>
          <div id="entrada" className={s.entries} role="group" aria-label="Entrada a México">
            {ENTRIES.map((e) => (
              <button key={e.id} type="button" aria-pressed={pick === e.id} onClick={() => setPick(e.id)}>
                <span className={s.entryName}>{e.name}</span>
                <span className={s.entryKind}>{e.kind}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <main>
        <section className={s.route} aria-labelledby="ruta-title">
          <div className={s.routeMap}>{pick ? maps[pick] : all}</div>
          <div className={s.routeCopy}>
            <h2 id="ruta-title" className={s.h2} aria-live="polite">
              {entry ? `De ${entry.name} a tu destino` : "Del puerto a tu destino"}
            </h2>
            <ol className={s.steps}>
              {STEPS.map((st) => (
                <li key={st.id}>
                  <h3>{st.name}</h3>
                  <p>{st.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.air} aria-labelledby="aire-title">
          <div className={s.inner}>
            <h2 id="aire-title" className={s.airTitle}>
              También por aire
            </h2>
            <ul className={s.airList}>
              {AIRPORTS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.why} aria-labelledby="nosotros-title">
          <div className={s.whyPhoto}>
            <Image src={photo("buque")} alt="Vista aérea de un buque portacontenedores en el mar" fill sizes="(max-width: 56rem) 100vw, 45vw" />
          </div>
          <div className={s.whyCopy}>
            <h2 id="nosotros-title" className={s.h2}>
              {WHY.title}
            </h2>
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
                Agenda tu consulta gratuita.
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
                Entrada: <strong>{entry ? entry.name : "por definir"}</strong>
              </p>
              <label className={s.field}>
                <span>Nombre y empresa</span>
                <input type="text" name="name" autoComplete="organization" required />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" required />
              </label>
              <label className={s.field}>
                <span>Qué importas</span>
                <input type="text" name="goods" />
              </label>
              <button className={s.btn} type="submit">
                Agendar consulta
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>Forwarder Internacional BrokerMx. Querétaro, México.</p>
        <p>Fotos: Unsplash.</p>
      </footer>
    </div>
  );
}
