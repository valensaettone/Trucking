"use client";

import Image from "next/image";
import { useState } from "react";

import PreviewForm from "../shared/preview-form";
import { LOGO, OFFICE, PHONE, PHONE_HREF, SERVICES, client, photo } from "./data";
import s from "./bodega.module.css";

/*
 * MN 2 — Bodega.
 *
 * MN rents warehouse space "por meses o años", and that is the most
 * concrete thing a maquiladora can buy from them. The hero is their
 * warehouse, their name painted on the wall, the headline written in the
 * sky above it. Below it you build the storage request (by months or
 * years, how long, what, pickup), carried into the form. Daylight, sky
 * blue, their red; Barlow Condensed headlines like warehouse signage.
 *
 *   ┌ full-bleed: warehouse with MN on the wall ─────────────┐
 *   │ logo                                    [664 …]        │
 *   │ Tu mercancía, bajo nuestro resguardo. (on the sky)     │
 *   ├── request: [meses|años]  − 6 +  mercancía  recolección ┤
 *   ├── racks photo | resguardo: CTPAT, CCTV, aseguranza ────┤
 *   ├── transport services row ───────────────────────────────┤
 *   │ contact (carries the request)                           │
 *   └─────────────────────────────────────────────────────────┘
 */

type Term = "meses" | "años";

export default function Bodega() {
  const [term, setTerm] = useState<Term>("meses");
  const [count, setCount] = useState(6);
  const [pickup, setPickup] = useState(true);

  const max = term === "meses" ? 11 : 5;
  const n = Math.min(count, max);
  const label = `${n} ${n === 1 ? (term === "meses" ? "mes" : "año") : term}`;
  const transport = SERVICES.filter((sv) => sv.title !== "Almacenes y bodegas");

  return (
    <div className={s.page}>
      <a className="skip-link" href="#renta">
        Saltar al contenido
      </a>

      <section className={s.hero} aria-labelledby="hero-title">
        <Image
          className={s.heroPhoto}
          src={photo("bodega-mn")}
          alt="Una bodega blanca con el logo de MN Trucking en la pared y un camión de carga al frente"
          fill
          priority
          sizes="100vw"
        />
        <header className={s.header}>
          <span className={s.logoPlate}>
            <Image className={s.logo} src={LOGO.src} alt="MN Trucking" width={LOGO.width} height={LOGO.height} priority />
          </span>
          <a className={s.phone} href={PHONE_HREF}>
            {PHONE}
          </a>
        </header>
        <div className={s.heroCopy}>
          <h1 id="hero-title" className={s.title}>
            Tu mercancía, bajo nuestro resguardo.
          </h1>
        </div>
      </section>

      <main>
        <section id="renta" className={s.request} aria-labelledby="renta-title">
          <div className={s.requestInner}>
            <h2 id="renta-title" className={s.h2}>
              Arma tu renta de almacén
            </h2>
            <p className={s.requestLede}>Renta de almacenes y bodegas en Tijuana, por meses o por años.</p>
            <div className={s.builder}>
              <fieldset className={s.group}>
                <legend>Plazo</legend>
                <div className={s.toggle}>
                  {(["meses", "años"] as Term[]).map((t) => (
                    <button key={t} type="button" aria-pressed={term === t} onClick={() => setTerm(t)}>
                      Por {t}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className={s.group}>
                <span className={s.groupLabel} id="cuanto">
                  Cuánto tiempo
                </span>
                <div className={s.stepper}>
                  <button type="button" aria-label="Menos" onClick={() => setCount(Math.max(1, n - 1))} disabled={n <= 1}>
                    −
                  </button>
                  <output aria-labelledby="cuanto">{label}</output>
                  <button type="button" aria-label="Más" onClick={() => setCount(Math.min(max, n + 1))} disabled={n >= max}>
                    +
                  </button>
                </div>
              </div>

              <label className={s.pickup}>
                <input type="checkbox" checked={pickup} onChange={(e) => setPickup(e.target.checked)} />
                <span>Recolectar la mercancía en mi planta</span>
              </label>

              <a className={s.btn} href="#contacto">
                Pedir disponibilidad
              </a>
            </div>
          </div>
        </section>

        <section className={s.safe} aria-labelledby="resguardo-title">
          <div className={s.safePhoto}>
            <Image src={photo("racks")} alt="Un almacén con estanterías de piso a techo" fill sizes="(max-width: 56rem) 100vw, 55vw" />
          </div>
          <div className={s.safeCopy}>
            <h2 id="resguardo-title" className={s.h2}>
              Siempre vigilada
            </h2>
            <ul className={s.safeList}>
              <li>
                <h3>Certificación CTPAT FAST</h3>
                <p>Los permisos y la certificación para mover tu mercancía hacia el extranjero.</p>
              </li>
              <li>
                <h3>Rastreo satelital y CCTV</h3>
                <p>Monitoreo de nuestras unidades hasta el destino final.</p>
              </li>
              <li>
                <h3>Aseguranza</h3>
                <p>La cobertura adecuada para cualquier tipo de maniobra.</p>
              </li>
            </ul>
          </div>
        </section>

        <section className={s.transport} aria-labelledby="transporte-title">
          <div className={s.inner}>
            <h2 id="transporte-title" className={s.h2}>
              Y cuando sale del almacén, la movemos
            </h2>
            <ul className={s.transportList}>
              {transport.map((sv) => (
                <li key={sv.title}>
                  <h3>{sv.title}</h3>
                  <p>{sv.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
                Pide disponibilidad hoy.
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Teléfono, las 24 horas</dt>
                  <dd>
                    <a href={PHONE_HREF}>{PHONE}</a>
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
              done="Listo. En la web real, MN Trucking recibiría tu solicitud de almacén y te llamaría."
            >
              <p className={s.summary}>
                Almacén por <strong>{label}</strong>
                {pickup ? ", con recolección en tu planta" : ""}
              </p>
              <label className={s.field}>
                <span>Qué vas a guardar</span>
                <input type="text" name="goods" placeholder="Tipo de mercancía y volumen aproximado" />
              </label>
              <label className={s.field}>
                <span>Nombre y empresa</span>
                <input type="text" name="name" autoComplete="organization" required />
              </label>
              <label className={s.field}>
                <span>Teléfono</span>
                <input type="tel" name="phone" autoComplete="tel" required />
              </label>
              <button className={s.btn} type="submit">
                Pedir disponibilidad
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>MN Trucking. Tijuana, Baja California.</p>
        <p>Fotos: Unsplash, con el logo de MN Trucking como propuesta.</p>
      </footer>
    </div>
  );
}
