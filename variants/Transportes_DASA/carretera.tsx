"use client";

import Image from "next/image";
import { useState } from "react";

import PreviewForm from "../shared/preview-form";
import { EMAIL, JOIN, LANES, LOGO_LIGHT, OFFICE, PHONE, PHONE_HREF, SERVICES, client, photo } from "./data";
import s from "./carretera.module.css";

/*
 * DASA 2 — Carretera.
 *
 * Their routes leave Monterrey every day, so the page is the highway: dark
 * asphalt with lane markings, and the hero is the big green overhead sign
 * every driver reads, listing their six destinations with the distance and
 * the direction. Each line of the sign is a button that loads that lane
 * into the quote. Customs gets the blue service sign. Barlow Condensed,
 * the face drawn from highway lettering, on the signs; Archivo elsewhere.
 *
 *   ┌──────────────────────── asphalt ────────────────────────┐
 *   │ logo                                    81 3583 5069    │
 *   │ Fletes directos desde Monterrey                         │
 *   │ ┌ green sign ─────────────────────────────┐ ┌ blue ───┐ │
 *   │ │ ↖ Cd. Juárez        ≈ 1,150 km          │ │ Aduana  │ │
 *   │ │ ↑ Torreón           ≈ 330 km   …        │ │ de MTY  │ │
 *   │ └─────────────────────────────────────────┘ └─────────┘ │
 *   │ ─ ─ ─ ─ ─ ─ ─ (lane line)                               │
 *   │ your lane → [Cotizar]                                    │
 *   ├── photo: the highway | services ────────────────────────┤
 *   ├── operators ────────────────────────────────────────────┤
 *   │ contact                                                  │
 *   └──────────────────────────────────────────────────────────┘
 */

/** Rough direction from Monterrey, for the arrow on the sign. */
const ARROW: Record<string, string> = {
  "Cd. Juárez": "↖",
  Chihuahua: "↖",
  Torreón: "←",
  Durango: "←",
  "San Luis Potosí": "↙",
  Querétaro: "↓",
};

export default function Carretera() {
  const [lane, setLane] = useState(LANES[3]);

  return (
    <div className={s.page}>
      <a className="skip-link" href="#rutas">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image
          className={s.logo}
          src={LOGO_LIGHT.src}
          alt="Transportes DASA"
          width={LOGO_LIGHT.width}
          height={LOGO_LIGHT.height}
          priority
        />
        <a className={s.phone} href={PHONE_HREF}>
          {PHONE}
        </a>
      </header>

      <main>
        <section id="rutas" className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroHead}>
            <p className={s.kicker}>Salida directa desde Monterrey</p>
            <h1 id="hero-title" className={s.title}>
              Tu carga, directo y sin escalas.
            </h1>
          </div>

          <div className={s.signs}>
            <div className={s.sign} role="group" aria-label="Destinos desde Monterrey">
              {LANES.map((l) => (
                <button
                  key={l.city}
                  type="button"
                  className={s.signRow}
                  aria-pressed={lane === l}
                  onClick={() => setLane(l)}
                >
                  <span className={s.signArrow} aria-hidden="true">
                    {ARROW[l.city]}
                  </span>
                  <span className={s.signCity}>{l.city}</span>
                  <span className={s.signKm}>≈ {l.km.toLocaleString("es-MX")} km</span>
                </button>
              ))}
            </div>

            <div className={s.service}>
              <span className={s.serviceIcon} aria-hidden="true">
                Servicio
              </span>
              <p className={s.serviceTitle}>Aduana de Monterrey</p>
              <p>Acceso para tus importaciones y exportaciones.</p>
            </div>
          </div>

          <div className={s.laneLine} aria-hidden="true" />

          <div className={s.pick} aria-live="polite">
            <p>
              <span className={s.pickLabel}>Tu ruta</span>
              <strong>
                Monterrey a {lane.city}
                <span className={s.pickRegion}>, {lane.region}</span>
              </strong>
            </p>
            <a className={s.btn} href="#contacto">
              Cotizar esta ruta
            </a>
          </div>
          <p className={s.note}>Distancias aproximadas por carretera desde Monterrey.</p>
        </section>

        <section className={s.road} aria-labelledby="servicios-title">
          <div className={s.roadPhoto}>
            <Image src={photo("autopista")} alt="Un camión de carga en una autopista" fill sizes="(max-width: 56rem) 100vw, 40vw" />
          </div>
          <div className={s.roadCopy}>
            <h2 id="servicios-title" className={s.h2}>
              Con nuestra propia flota
            </h2>
            <p className={s.roadLede}>{client.services.lede}</p>
            <ul className={s.services}>
              {SERVICES.map((sv) => (
                <li key={sv.title}>
                  <h3>{sv.title}</h3>
                  <p>{sv.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.join} aria-labelledby="operadores-title">
          <div className={s.joinPhoto}>
            <Image src={photo("tractocamion")} alt="Un tractocamión en carretera" fill sizes="(max-width: 56rem) 100vw, 50vw" />
          </div>
          <div className={s.joinCopy}>
            <h2 id="operadores-title" className={s.h2}>
              {JOIN.title}
            </h2>
            <p>{JOIN.lede}</p>
            <ul className={s.reqs}>
              {JOIN.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <a className={s.ghost} href={PHONE_HREF}>
              {JOIN.cta}
            </a>
          </div>
        </section>

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
                Cotiza tu flete hoy.
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Teléfono y WhatsApp</dt>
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
              done="Listo. En la web real, DASA recibiría tu solicitud y te respondería con la unidad y la tarifa."
            >
              <p className={s.chosen}>
                Ruta: <strong>Monterrey a {lane.city}</strong>
              </p>
              <label className={s.field}>
                <span>Tipo de carga</span>
                <select name="carga" defaultValue="Automotriz">
                  <option>Automotriz</option>
                  <option>Industrial</option>
                  <option>Otra</option>
                </select>
              </label>
              <label className={s.field}>
                <span>Nombre</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" required />
              </label>
              <button className={s.btn} type="submit">
                Cotizar flete
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>Transportes DASA. Monterrey, Nuevo León.</p>
        <p>Fotos: Unsplash.</p>
      </footer>
    </div>
  );
}
