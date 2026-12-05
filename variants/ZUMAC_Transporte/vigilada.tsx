"use client";

import Image from "next/image";
import { useState } from "react";

import PreviewForm from "../shared/preview-form";
import {
  ADDRESS,
  DRIVER_CHECKS,
  FLEET,
  HOURS,
  LOGO_LIGHT,
  PHONE,
  PHONE_HREF,
  SERVICE_NAMES,
  SERVICE_POINTS,
  UNIT_SAFETY,
  client,
  photo,
  unitPhoto,
  type ServiceId,
} from "./data";
import s from "./vigilada.module.css";

/*
 * ZUMAC 2 — Vigilada.
 *
 * The richest page on their site is Seguridad: GPS tracking 24/7, speed
 * control, an extinguisher and first-aid kit renewed before they expire,
 * their own workshop, full cover, and a seven-part screening for every
 * driver. For a company that puts its staff on a bus every shift, that is
 * the sale. So this page reads like the control room at night: the aqueduct
 * of Querétaro with the traffic running under it, then the unit sheet (pick
 * any of the seven units; every one carries the same six things, which tick
 * on once when the page loads), then the driver's file, which is also the
 * door for drivers who want to join.
 *
 * Night navy, white type, one cool signal blue for what is "on". Barlow
 * Condensed for display, Geist for reading. One motion: the checks.
 *
 *   ┌ night photo: aqueduct + light trails ──────────────────┐
 *   │ logo                                      442 592 0681  │
 *   │ Cada unidad, vigilada.                                  │
 *   │ [Cotizar traslado] [Postúlate como conductor]           │
 *   ├ unit tabs: Vento … Camión ──────────────────────────────┤
 *   │ [cut-out on a dark floor] │ ✓ GPS 24/7 ✓ velocidad …    │
 *   ├ driver file: seven checks │ join form ─────────────────┤
 *   ├ three services ── quote form │ contact ── footer ──────┘
 */

export default function Vigilada() {
  const [unitId, setUnitId] = useState("sprinter");
  const unit = FLEET.find((u) => u.id === unitId)!;

  return (
    <div className={s.page}>
      <a className="skip-link" href="#main">
        Saltar al contenido
      </a>

      <header className={s.hero}>
        <Image
          className={s.heroImg}
          src={photo("acueducto-noche")}
          alt="El acueducto de Querétaro de noche, con las luces de los autos pasando debajo"
          fill
          sizes="100vw"
          priority
        />
        <div className={s.heroBar}>
          <Image className={s.logo} src={LOGO_LIGHT.src} alt="ZUMAC Transporte" width={LOGO_LIGHT.width} height={LOGO_LIGHT.height} priority />
          <a className={s.phone} href={PHONE_HREF}>
            {PHONE}
          </a>
        </div>
        <div className={s.heroCopy}>
          <h1 className={s.title}>Cada unidad, vigilada. Cada conductor, evaluado.</h1>
          <p className={s.lede}>
            Transporte de personal, turístico y ejecutivo en Querétaro, con rastreo GPS 24/7 y certificación ISO
            39001:2012 en seguridad vial.
          </p>
          <div className={s.actions}>
            <a className={s.btn} href="#cotizar">
              {client.labels?.quote ?? "Cotizar traslado"}
            </a>
            {client.join && (
              <a className={s.btnGhost} href="#conductores">
                {client.join.cta}
              </a>
            )}
          </div>
        </div>
      </header>

      <main id="main">
        <section className={s.units} aria-labelledby="units-title">
          <div className={s.inner}>
            <h2 id="units-title" className={s.h2}>
              Lo que lleva cada unidad
            </h2>
            <p className={s.muted}>Siete modelos, de 3 a 41 pasajeros. Todos con lo mismo a bordo.</p>

            <div className={s.tabs} role="tablist" aria-label="Unidades">
              {FLEET.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  role="tab"
                  id={`tab-${u.id}`}
                  aria-selected={u.id === unitId}
                  aria-controls="unit-panel"
                  className={s.tab}
                  onClick={() => setUnitId(u.id)}
                >
                  {u.name.replace("Volkswagen ", "VW ").replace("Mercedes-Benz ", "")}
                </button>
              ))}
            </div>

            <div id="unit-panel" role="tabpanel" aria-labelledby={`tab-${unit.id}`} className={s.sheet}>
              <figure className={s.floor}>
                <Image key={unit.id} src={unitPhoto(unit)} alt={`${unit.name} con el logo de ZUMAC`} width={567} height={340} sizes="(max-width: 56rem) 90vw, 36rem" />
                <figcaption>
                  <strong>{unit.name}</strong>
                  <span>
                    Hasta {unit.seats} pasajeros, para {unit.services.map((id) => SERVICE_NAMES[id].toLowerCase()).join(" y ")}.
                  </span>
                </figcaption>
              </figure>
              <ul className={s.checks}>
                {UNIT_SAFETY.map((c, i) => (
                  <li key={c.term} style={{ ["--i" as string]: i }}>
                    <span className={s.tick} aria-hidden="true" />
                    <div>
                      <strong>{c.term}</strong>
                      <span>{c.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="conductores" className={s.drivers} aria-labelledby="drivers-title">
          <div className={`${s.inner} ${s.driversGrid}`}>
            <div>
              <h2 id="drivers-title" className={s.h2}>
                El expediente de cada conductor
              </h2>
              <p className={s.muted}>
                Antes de llevar a tu personal, cada conductor pasa por nuestro proceso de selección.
              </p>
              <ul className={s.file}>
                {DRIVER_CHECKS.map((c) => (
                  <li key={c.term}>
                    <span className={s.stamp} aria-hidden="true" />
                    <div>
                      <strong>{c.term}</strong>
                      <span>{c.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {client.join && (
              <PreviewForm
                className={s.form}
                doneClassName={s.done}
                labelledBy="join-title"
                done="Enviada. En el sitio real, el equipo de reclutamiento de ZUMAC te llamaría para agendar la entrevista."
              >
                <p id="join-title" className={s.formTitle}>
                  {client.join.title}
                </p>
                <p className={s.formLede}>Si quieres manejar con nosotros y cumples el perfil, déjanos tus datos.</p>
                <label className={s.field}>
                  <span>Nombre</span>
                  <input type="text" name="driver" autoComplete="name" required />
                </label>
                <div className={s.row2}>
                  <label className={s.field}>
                    <span>Teléfono</span>
                    <input type="tel" name="phone" autoComplete="tel" required />
                  </label>
                  <label className={s.field}>
                    <span>{client.join.form.field}</span>
                    <input type="number" name="years" min={0} inputMode="numeric" />
                  </label>
                </div>
                <button type="submit" className={s.btn}>
                  {client.join.form.submit}
                </button>
              </PreviewForm>
            )}
          </div>
        </section>

        <section className={s.services} aria-labelledby="services-title">
          <div className={s.inner}>
            <h2 id="services-title" className={s.h2}>
              Tres servicios
            </h2>
            <div className={s.serviceGrid}>
              {(Object.keys(SERVICE_NAMES) as ServiceId[]).map((id) => {
                const units = FLEET.filter((u) => u.services.includes(id));
                return (
                  <article key={id} className={s.service}>
                    <h3>{SERVICE_NAMES[id]}</h3>
                    <ul>
                      {SERVICE_POINTS[id].map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <p className={s.serviceUnits}>
                      De {units[0].seats} a {units[units.length - 1].seats} pasajeros
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="cotizar" className={s.contact} aria-labelledby="contact-title">
          <div className={`${s.inner} ${s.contactGrid}`}>
            <div className={s.contactCopy}>
              <h2 id="contact-title" className={s.h2}>
                {client.contact.title}
              </h2>
              <p className={s.muted}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Teléfono y WhatsApp</dt>
                  <dd>
                    <a href={PHONE_HREF}>{PHONE}</a>
                  </dd>
                </div>
                <div>
                  <dt>Oficina</dt>
                  <dd>{ADDRESS}</dd>
                </div>
                <div>
                  <dt>Horario</dt>
                  <dd>{HOURS}</dd>
                </div>
              </dl>
            </div>

            <PreviewForm
              className={s.form}
              doneClassName={s.done}
              labelledBy="quote-title"
              done="Enviada. En el sitio real, ZUMAC te respondería con la cotización para este traslado."
            >
              <p id="quote-title" className={s.formTitle}>
                Solicitud de cotización
              </p>
              <div className={s.row2}>
                <label className={s.field}>
                  <span>Servicio</span>
                  <select name="service" defaultValue="personal">
                    {(Object.keys(SERVICE_NAMES) as ServiceId[]).map((id) => (
                      <option key={id} value={id}>
                        {SERVICE_NAMES[id]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={s.field}>
                  <span>Pasajeros</span>
                  <input type="number" name="people" min={1} defaultValue={20} inputMode="numeric" />
                </label>
              </div>
              <label className={s.field}>
                <span>Empresa o nombre</span>
                <input type="text" name="name" autoComplete="organization" />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" autoComplete="tel" required />
              </label>
              <button type="submit" className={s.btn}>
                {client.labels?.quote ?? "Cotizar traslado"}
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>{client.legalName} Santiago de Querétaro, Querétaro.</p>
        <p>Fotos: ZUMAC Transporte y Unsplash.</p>
      </footer>
    </div>
  );
}
