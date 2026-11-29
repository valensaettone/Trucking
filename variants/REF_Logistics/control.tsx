"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import PreviewForm from "../shared/preview-form";
import { EMAIL, LOGO, OFFICE, PHONE, PHONE_2, PHONE_HREF, PILLARS, SERVICES, STAGES, client, photo } from "./data";
import s from "./control.module.css";

/*
 * REF 1 — Control.
 *
 * REF has no trucks; what it sells is control over every load. So the hero
 * is the control panel a client would watch: an aerial view of a truck
 * carrying REF's logo, and the five stages of the load beneath it. The
 * stages advance on their own until you pick one, and each says what REF
 * does at that point. Light, their sage and petrol, Schibsted Grotesk.
 *
 *   ┌─────────────────────────── light ─────────────────────────┐
 *   │ logo                                         [Cotiza]     │
 *   │ El transportista correcto    ┌ panel ───────────────────┐ │
 *   │ para cada carga              │ aerial photo (REF truck) │ │
 *   │ lede, facts                  │ ● ● ● ○ ○  stages        │ │
 *   │                              │ stage title / what we do │ │
 *   │                              └──────────────────────────┘ │
 *   ├── services in a 2×2 with petrol rules ────────────────────┤
 *   ├── petrol band: four pillars ──────────────────────────────┤
 *   │ contact                                                   │
 *   └───────────────────────────────────────────────────────────┘
 */

export default function Control() {
  const [stage, setStage] = useState(1);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStage((n) => (n + 1) % STAGES.length), 3200);
    return () => window.clearInterval(id);
  }, [auto]);

  const pick = (i: number) => {
    setAuto(false);
    setStage(i);
  };

  const current = STAGES[stage];

  return (
    <div className={s.page}>
      <a className="skip-link" href="#servicios">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="REF Logistics" width={LOGO.width} height={LOGO.height} priority />
        <nav className={s.nav} aria-label="Principal">
          <a href="#servicios">Servicios</a>
          <a href="#enfoque">Enfoque</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className={s.headerCta} href="#contacto">
          Cotiza ahora
        </a>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroCopy}>
            <p className={s.kicker}>Reliable Efficient Freight</p>
            <h1 id="hero-title" className={s.title}>
              El transportista correcto para cada carga.
            </h1>
            <p className={s.lede}>{client.hero.lede}</p>
            <ul className={s.facts}>
              <li>Red de transportistas confiables</li>
              <li>Terrestre, cruce y marítimo</li>
              <li>Control de principio a fin</li>
            </ul>
          </div>

          <div className={s.panel} role="group" aria-labelledby="panel-title">
            <div className={s.view}>
              <Image
                src={photo("campos-ref")}
                alt="Vista aérea de un tráiler con el logo de REF en una carretera entre campos"
                fill
                priority
                sizes="(max-width: 60rem) 100vw, 50vw"
              />
              <span className={s.live}>
                <span className={s.dot} aria-hidden="true" />
                Carga en seguimiento
              </span>
            </div>
            <div className={s.panelBody}>
              <p id="panel-title" className={s.panelTitle}>
                Así controlamos tu carga
              </p>
              <ol className={s.stages}>
                {STAGES.map((st, i) => (
                  <li key={st.name}>
                    <button
                      type="button"
                      className={s.stage}
                      data-state={i < stage ? "done" : i === stage ? "now" : "next"}
                      aria-current={i === stage ? "step" : undefined}
                      onClick={() => pick(i)}
                    >
                      <span className={s.stageDot} aria-hidden="true" />
                      <span className={s.stageName}>{st.name}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <div className={s.detail} aria-live="polite" key={stage}>
                <p className={s.detailTitle}>{current.title}</p>
                <p>{current.body}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className={s.services} aria-labelledby="servicios-title">
          <div className={s.inner}>
            <div className={s.servicesHead}>
              <h2 id="servicios-title" className={s.h2}>
                No vendemos camiones: diseñamos la operación.
              </h2>
              <p>{client.services.lede}</p>
            </div>
            <ul className={s.serviceGrid}>
              {SERVICES.map((sv) => (
                <li key={sv.title}>
                  <h3>{sv.title}</h3>
                  <p>{sv.body}</p>
                  <ul className={s.tags}>
                    {sv.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="enfoque" className={s.band} aria-labelledby="enfoque-title">
          <div className={s.inner}>
            <h2 id="enfoque-title" className={s.h2}>
              {client.why.title}
            </h2>
            <p className={s.bandLede}>{client.why.lede}</p>
            <ul className={s.pillars}>
              {PILLARS.map((p) => (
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
                Cotiza hoy mismo.
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Teléfonos</dt>
                  <dd>
                    <a href={PHONE_HREF}>{PHONE}</a> y {PHONE_2}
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
              done="Listo. En la web real, REF recibiría tu solicitud y te propondría transportista, ruta y costo."
            >
              <label className={s.field}>
                <span>Nombre y empresa</span>
                <input type="text" name="name" autoComplete="organization" required />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" required />
              </label>
              <label className={s.field}>
                <span>Tu operación</span>
                <textarea name="message" rows={3} placeholder="Qué mueves, desde dónde y hacia dónde" />
              </label>
              <button className={s.btn} type="submit">
                Cotiza ahora
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>REF Logistics S.A. de C.V. Monterrey, Nuevo León.</p>
        <p>Fotos: Unsplash.</p>
      </footer>
    </div>
  );
}
