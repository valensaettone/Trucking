"use client";

import Image from "next/image";
import { useState } from "react";

import PreviewForm from "../shared/preview-form";
import {
  ADDRESS,
  DRIVER_CHECKS,
  EMAIL,
  FLEET,
  HOURS,
  LOGO,
  PHONE,
  PHONE_HREF,
  SERVICE_NAMES,
  SERVICE_POINTS,
  UNIT_SAFETY,
  client,
  photo,
  pickUnit,
  unitPhoto,
  type ServiceId,
} from "./data";
import s from "./asientos.module.css";

/*
 * ZUMAC 1 — Asientos.
 *
 * What a company or a group asks a passenger carrier first is "we are this
 * many, what do you send?". ZUMAC publishes the answer: seven units, from a
 * 3-seat Vento to a 41-seat bus, each tied to its services. So the hero is
 * that question as a tool: pick the service, set how many travel, and the
 * page shows their own unit (the cut-out photo with their logo) and its seat
 * map filling up. The choice goes to the quote request.
 *
 * Clean white and cloud grey, their navy on actions and filled seats; the
 * red of the logo stays in the logo. Manrope throughout. The only motion is
 * the seats filling when the number changes.
 *
 *   ┌ logo ────────────────────────────── 442 592 0681 [Cotizar] ┐
 *   │ ¿Cuántos viajan?              ┌ unit ──────────────────────┐ │
 *   │ lede                          │   [cut-out photo]          │ │
 *   │ [Personal|Turismo|Ejecutivo]  │   Nissan Urvan, hasta 14   │ │
 *   │ [−]  12  [+]  ───slider───    │   ▣▣ ▣▣ / ▣▣ ▣▣ / ▢▢ ▢▢    │ │
 *   │ [Cotizar este traslado]       └────────────────────────────┘ │
 *   ├ three services, one photo each ─────────────────────────────┤
 *   ├ the fleet: seven cut-outs, click one to try it ─────────────┤
 *   ├ safety: units │ drivers ── ISO 39001 ───────────────────────┤
 *   ├ quote slip with the choice │ contact ───────────────────────┤
 *   ├ drivers: the second door ── footer ─────────────────────────┘
 */

const SERVICES: ServiceId[] = ["personal", "turismo", "ejecutivo"];
const MAX = 120;
/** As their menu names them. */
const SHORT: Record<ServiceId, string> = { personal: "Personal", turismo: "Turismo", ejecutivo: "Ejecutivo" };

const SERVICE_PHOTOS: Record<ServiceId, { src: string; alt: string }> = {
  personal: { src: "bus-staff", alt: "Autobús ZUMAC frente a un edificio corporativo" },
  turismo: { src: "van-beach", alt: "Van ZUMAC en una carretera junto a la playa" },
  ejecutivo: { src: "sedan", alt: "Sedán ejecutivo blanco al atardecer" },
};

function Seats({ seats, filled }: { seats: number; filled: number }) {
  // Cars and the SUV in rows of three; vans and buses two, aisle, two.
  return (
    <div className={seats > 7 ? `${s.cabin} ${s.wide}` : s.cabin} aria-hidden="true">
      {Array.from({ length: seats }, (_, i) => (
        <span key={i} className={i < filled ? `${s.seat} ${s.taken}` : s.seat} />
      ))}
    </div>
  );
}

export default function Asientos() {
  const [service, setService] = useState<ServiceId>("personal");
  const [people, setPeople] = useState(12);
  const { unit, count } = pickUnit(service, people);
  const max = service === "ejecutivo" ? 21 : MAX;
  const shown = Math.min(count, 3);
  const free = unit.seats * count - people;

  const choose = (id: ServiceId) => {
    setService(id);
    if (id === "ejecutivo" && people > 21) setPeople(7);
  };

  const summary =
    count === 1
      ? `${SERVICE_NAMES[service]}, ${people} ${people === 1 ? "pasajero" : "pasajeros"}, en ${unit.name}`
      : `${SERVICE_NAMES[service]}, ${people} pasajeros, en ${count} unidades ${unit.name}`;

  return (
    <div className={s.page}>
      <a className="skip-link" href="#tool">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="ZUMAC Transporte" width={LOGO.width} height={LOGO.height} priority />
        <div className={s.headerActions}>
          <a className={s.phone} href={PHONE_HREF}>
            {PHONE}
          </a>
          <a className={s.btnSmall} href="#cotizar">
            Cotizar
          </a>
        </div>
      </header>

      <main>
        <section id="tool" className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroCopy}>
            <h1 id="hero-title" className={s.title}>
              ¿Cuántos viajan?
            </h1>
            <p className={s.lede}>
              Transporte de personal, turístico y ejecutivo desde Querétaro. Dinos el servicio y el número de
              pasajeros, y te mostramos la unidad de nuestra flota que les toca.
            </p>

            <div className={s.services} role="radiogroup" aria-label="Servicio">
              {SERVICES.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={service === id}
                  className={s.serviceBtn}
                  onClick={() => choose(id)}
                >
                  {SHORT[id]}
                </button>
              ))}
            </div>

            <div className={s.count}>
              <span id="people-label" className={s.countLabel}>
                Pasajeros
              </span>
              <div className={s.stepper}>
                <button type="button" aria-label="Uno menos" onClick={() => setPeople((n) => Math.max(1, n - 1))} disabled={people <= 1}>
                  −
                </button>
                <output aria-live="polite" aria-labelledby="people-label">
                  {people}
                </output>
                <button type="button" aria-label="Uno más" onClick={() => setPeople((n) => Math.min(max, n + 1))} disabled={people >= max}>
                  +
                </button>
              </div>
              <input
                className={s.range}
                type="range"
                min={1}
                max={max}
                value={Math.min(people, max)}
                onChange={(e) => setPeople(Number(e.target.value))}
                aria-labelledby="people-label"
              />
            </div>

            <a className={s.btn} href="#cotizar">
              Cotizar este traslado
            </a>
          </div>

          <figure className={s.unitCard}>
            <div className={s.unitPhoto}>
              <Image src={unitPhoto(unit)} alt={`${unit.name} con el logo de ZUMAC`} width={567} height={340} sizes="(max-width: 60rem) 90vw, 34rem" priority />
            </div>
            <figcaption className={s.unitName}>
              <strong>{count > 1 ? `${count} × ${unit.name}` : unit.name}</strong>
              <span>
                Hasta {unit.seats} {unit.seats === 1 ? "pasajero" : "pasajeros"}
                {count > 1 ? " cada una" : ""}
              </span>
            </figcaption>
            <div className={s.cabins}>
              {Array.from({ length: shown }, (_, i) => (
                <Seats key={i} seats={unit.seats} filled={Math.max(0, Math.min(unit.seats, people - i * unit.seats))} />
              ))}
              {count > shown && <span className={s.more}>y {count - shown} más</span>}
            </div>
            <p className={s.unitNote}>
              {free > 0 ? `${free} ${free === 1 ? "lugar libre" : "lugares libres"}.` : count === 1 ? "Unidad completa." : "Unidades completas."}{" "}
              {SERVICE_POINTS[service][0]}
            </p>
          </figure>
        </section>

        <section className={s.offer} aria-labelledby="offer-title">
          <div className={s.inner}>
            <h2 id="offer-title" className={s.h2}>
              Tres servicios, una misma forma de viajar: segura.
            </h2>
            <div className={s.offerGrid}>
              {SERVICES.map((id) => (
                <article key={id} className={s.offerItem}>
                  <Image src={photo(SERVICE_PHOTOS[id].src)} alt={SERVICE_PHOTOS[id].alt} width={1600} height={899} sizes="(max-width: 56rem) 100vw, 33vw" />
                  <h3>{SERVICE_NAMES[id]}</h3>
                  <ul>
                    {SERVICE_POINTS[id].map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.fleet} aria-labelledby="fleet-title">
          <div className={s.inner}>
            <h2 id="fleet-title" className={s.h2}>
              Nuestras unidades
            </h2>
            <p className={s.muted}>Elige una para verla arriba con sus asientos.</p>
            <ul className={s.fleetList}>
              {FLEET.map((u) => (
                <li key={u.id}>
                  <a
                    href="#tool"
                    className={s.fleetItem}
                    aria-current={u.id === unit.id ? "true" : undefined}
                    onClick={() => {
                      setService(u.services[0] === "ejecutivo" ? "ejecutivo" : service === "ejecutivo" ? "personal" : service);
                      setPeople(u.seats);
                    }}
                  >
                    <Image src={unitPhoto(u)} alt="" width={567} height={340} sizes="12rem" />
                    <strong>{u.name}</strong>
                    <span>Hasta {u.seats} pasajeros</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.safety} aria-labelledby="safety-title">
          <div className={s.inner}>
            <h2 id="safety-title" className={s.h2}>
              Lo que cuidamos en cada viaje
            </h2>
            <p className={s.muted}>
              Certificados en ISO 39001:2012, la norma de gestión de seguridad vial.
            </p>
            <div className={s.safetyGrid}>
              <div>
                <h3 className={s.h3}>En la unidad</h3>
                <dl className={s.list}>
                  {UNIT_SAFETY.map((c) => (
                    <div key={c.term}>
                      <dt>{c.term}</dt>
                      <dd>{c.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className={s.h3}>En el conductor</h3>
                <dl className={s.list}>
                  {DRIVER_CHECKS.map((c) => (
                    <div key={c.term}>
                      <dt>{c.term}</dt>
                      <dd>{c.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section id="cotizar" className={s.quote} aria-labelledby="quote-title">
          <div className={`${s.inner} ${s.quoteGrid}`}>
            <div className={s.quoteCopy}>
              <h2 id="quote-title" className={s.h2}>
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
                  <dt>Correo</dt>
                  <dd>{EMAIL}</dd>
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
              className={s.slip}
              doneClassName={s.done}
              labelledBy="slip-title"
              done="Enviada. En el sitio real, ZUMAC recibiría tu solicitud con el servicio, los pasajeros y la unidad, y te respondería con la cotización."
            >
              <p id="slip-title" className={s.slipTitle}>
                Solicitud de cotización
              </p>
              <p className={s.slipChoice}>{summary}</p>
              <label className={s.field}>
                <span>Empresa o nombre</span>
                <input type="text" name="name" autoComplete="organization" />
              </label>
              <div className={s.row2}>
                <label className={s.field}>
                  <span>Fecha</span>
                  <input type="date" name="date" />
                </label>
                <label className={s.field}>
                  <span>Destino o ruta</span>
                  <input type="text" name="route" placeholder="Planta, aeropuerto…" />
                </label>
              </div>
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

        {client.join && (
          <section className={s.join} aria-labelledby="join-title">
            <div className={`${s.inner} ${s.joinGrid}`}>
              <div>
                <h2 id="join-title" className={s.h2}>
                  {client.join.title}
                </h2>
                <p className={s.muted}>{client.join.lede}</p>
                <ul className={s.chips} aria-label="Lo que evaluamos">
                  {client.join.requirements.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
              <PreviewForm
                className={s.joinForm}
                doneClassName={s.done}
                labelledBy="join-form-title"
                done="Enviada. En el sitio real, el equipo de reclutamiento de ZUMAC te llamaría para agendar la entrevista."
              >
                <p id="join-form-title" className={s.slipTitle}>
                  {client.join.form.title}
                </p>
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
                <button type="submit" className={s.btnGhost}>
                  {client.join.form.submit}
                </button>
              </PreviewForm>
            </div>
          </section>
        )}
      </main>

      <footer className={s.footer}>
        <p>{client.legalName} Santiago de Querétaro, Querétaro.</p>
        <p>Fotos: ZUMAC Transporte.</p>
      </footer>
    </div>
  );
}
