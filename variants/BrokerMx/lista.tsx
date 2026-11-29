"use client";

import Image from "next/image";
import { useState } from "react";

import PreviewForm from "../shared/preview-form";
import { EMAIL, FEATURE, LOGO, OFFICE, PHONE, PHONE_HREF, STEPS, WHY, client, photo } from "./data";
import s from "./lista.module.css";

/*
 * BrokerMx 3 — Lista.
 *
 * Most importers arrive with half the steps done and the other half
 * unknown. The hero asks "¿Listo para importar?" and hands you the real
 * checklist (padrón, clasificación, transporte, despacho, almacén,
 * distribución): tick what you already have and the page tells you which
 * steps BrokerMx would take off your hands, carried into the consultation.
 * Calm daylight, a cool blue-grey, their blue for what is pending; a port
 * photo in the hero, a ship further down. IBM Plex Sans.
 *
 *   ┌──────────────────────── light ───────────────────────────┐
 *   │ logo                                        [Consulta]   │
 *   │ ¿Listo para importar?      ┌ checklist ───────────────┐  │
 *   │ lede                       │ ☑ Padrón de importadores │  │
 *   │ [photo: cranes]            │ ☐ Clasificación …        │  │
 *   │                            │ → Te ayudamos con 4 de 6 │  │
 *   ├── feature: 25 años, puerta a puerta | photo ship ───────┤
 *   ├── why: 4 pillars ────────────────────────────────────────┤
 *   │ contact (carries the pending steps)                      │
 *   └──────────────────────────────────────────────────────────┘
 */

export default function Lista() {
  const [have, setHave] = useState<Set<string>>(new Set(["padron"]));

  const toggle = (id: string) =>
    setHave((old) => {
      const next = new Set(old);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const pending = STEPS.filter((st) => !have.has(st.id));

  return (
    <div className={s.page}>
      <a className="skip-link" href="#lista">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="Forwarder BrokerMx" width={LOGO.width} height={LOGO.height} priority />
        <a className={s.headerCta} href="#contacto">
          Consulta gratuita
        </a>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroCopy}>
            <h1 id="hero-title" className={s.title}>
              ¿Listo para importar?
            </h1>
            <p className={s.lede}>
              Marca lo que ya tienes resuelto. Del resto nos encargamos nosotros: procesos aduanales
              eficientes, legales y en regla, con la logística completa.
            </p>
            <div className={s.heroPhoto}>
              <Image src={photo("puerto")} alt="Un puerto con grandes grúas de contenedores" fill priority sizes="(max-width: 60rem) 100vw, 40vw" />
            </div>
          </div>

          <div id="lista" className={s.list} role="group" aria-labelledby="lista-title">
            <p id="lista-title" className={s.listTitle}>
              Tu importación, paso por paso
            </p>
            <ul className={s.items}>
              {STEPS.map((st) => {
                const done = have.has(st.id);
                return (
                  <li key={st.id}>
                    <label className={s.item} data-done={done || undefined}>
                      <input type="checkbox" checked={done} onChange={() => toggle(st.id)} />
                      <span className={s.box} aria-hidden="true" />
                      <span className={s.itemText}>
                        <span className={s.itemName}>{st.name}</span>
                        <span className={s.itemBody}>{st.body}</span>
                      </span>
                      <span className={s.itemState}>{done ? "Ya lo tengo" : "Te ayudamos"}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <div className={s.result} aria-live="polite">
              <p>
                {pending.length === 0 ? (
                  <>Tienes todo resuelto. Aun así, revisamos tu operación sin costo.</>
                ) : (
                  <>
                    Te ayudamos con <strong>{pending.length} de {STEPS.length}</strong> pasos.
                  </>
                )}
              </p>
              <a className={s.btn} href="#contacto">
                Agendar consulta gratuita
              </a>
            </div>
          </div>
        </section>

        <section className={s.feature} aria-labelledby="feature-title">
          <div className={s.featureCopy}>
            <h2 id="feature-title" className={s.h2}>
              {FEATURE.title}
            </h2>
            <p>{FEATURE.body}</p>
            <ul className={s.tags}>
              {FEATURE.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className={s.featurePhoto}>
            <Image src={photo("buque")} alt="Vista aérea de un buque portacontenedores en el mar" fill sizes="(max-width: 56rem) 100vw, 50vw" />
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
              <div className={s.summary}>
                <p>Te ayudamos con:</p>
                <ul>
                  {(pending.length ? pending : STEPS).map((st) => (
                    <li key={st.id}>{st.name}</li>
                  ))}
                </ul>
              </div>
              <label className={s.field}>
                <span>Nombre y empresa</span>
                <input type="text" name="name" autoComplete="organization" required />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" required />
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
