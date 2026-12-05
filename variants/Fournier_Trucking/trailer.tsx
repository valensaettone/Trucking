"use client";

import Image from "next/image";
import { useState } from "react";

import LaneMap from "../shared/lane-map";
import PreviewForm from "../shared/preview-form";
import { DELIVERY, LOGO, MAP, OFFICE, PHONE, PHONE_HREF, PICKUP, SERVICES, WAREHOUSE, WHY, client, photo } from "./data";
import s from "./trailer.module.css";

/*
 * Fournier 2 — Trailer.
 *
 * "Because we combine freight shipments, we are able to reduce your cost."
 * LTL is a shared trailer, so the page is one: a 53-foot reefer seen from
 * above, its floor in pallet positions, some already taken by other
 * shippers heading west. You add yours and they take the next free spots;
 * the quote slip beside it says what you are sending and where. "Full
 * truckload" fills the floor.
 *
 * Cold steel blue, like the inside of a reefer; ribs on the trailer walls.
 * Their blue for your pallets and the actions, nothing else. Archivo,
 * widened for headings. One motion: your pallets slide in when added.
 *
 *   ┌ logo ─────────────────────────────── 1-800-621-8066 ┐
 *   │ Share a reefer heading west.                         │
 *   │ ┌ trailer (top view) ─────────────────────────┬────┐ │
 *   │ │ ▓▓ ▓▓ ░░ ░░ ░░ ...                          │33°F│ │
 *   │ │ ▓▓ ▓▓ ░░ ░░ ░░ ...                          │unit│ │
 *   │ └─────────────────────────────────────────────┴────┘ │
 *   │ [− 4 pallets +] [full truckload]   │ quote slip      │
 *   ├ photo: a reefer on a snowy western highway ───────────┤
 *   ├ routes: map │ pickups / delivery zones ───────────────┤
 *   ├ services rows ── why (four) ── contact ── footer ─────┘
 */

// Positions run in pairs from the nose (by the reefer unit) to the doors,
// the order a trailer is loaded: slot i sits in column i / 2, row i % 2.
const SLOTS = 26;
/** Positions already loaded by other shippers on this run (illustrative). */
const TAKEN = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
const FREE = Array.from({ length: SLOTS }, (_, i) => i).filter((i) => !TAKEN.has(i));
const MAX_LTL = 12;

export default function Trailer() {
  const [pallets, setPallets] = useState(4);
  const [full, setFull] = useState(false);
  const mine = new Set(full ? [] : FREE.slice(0, pallets));

  const summary = full ? "Full truckload, 53-foot reefer" : `${pallets} ${pallets === 1 ? "pallet" : "pallets"} on a shared reefer`;

  return (
    <div className={s.page}>
      <a className="skip-link" href="#load">
        Skip to content
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="Fournier Trucking" width={LOGO.width} height={LOGO.height} priority />
        <a className={s.phone} href={PHONE_HREF}>
          {PHONE}
        </a>
      </header>

      <main>
        <section id="load" className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroHead}>
            <h1 id="hero-title" className={s.title}>
              Share a reefer heading west. Pay for your pallets.
            </h1>
            <p className={s.lede}>
              Fournier combines refrigerated shipments from New York, New Jersey and Pennsylvania on established
              routes to the Midwest and the West, so you are not paying for a trailer you do not fill.
            </p>
          </div>

          <figure className={s.trailerWrap}>
            <div
              className={s.trailer}
              role="img"
              aria-label={full ? "A 53-foot trailer loaded with your freight" : `A shared 53-foot trailer with ${pallets} of your pallets added`}
            >
              <div className={s.unit} aria-hidden="true">
                <span>Reefer</span>
                <strong>33 °F</strong>
              </div>
              <div className={s.floor}>
                {Array.from({ length: SLOTS }, (_, i) => {
                  const state = full ? "mine" : mine.has(i) ? "mine" : TAKEN.has(i) ? "taken" : "free";
                  return <span key={i} className={`${s.slot} ${s[state]}`} />;
                })}
              </div>
              <div className={s.doors} aria-hidden="true" />
            </div>
            <figcaption className={s.legend}>
              <span>
                <i className={`${s.key} ${s.mine}`} /> Your pallets
              </span>
              {!full && (
                <span>
                  <i className={`${s.key} ${s.taken}`} /> Other shippers going west
                </span>
              )}
              <span>53-foot trailer, air-ride suspension, temperature controlled</span>
            </figcaption>
          </figure>

          <div className={s.controls}>
            <div className={s.picker}>
              <p className={s.pickerLabel} id="pallets-label">
                How much are you shipping?
              </p>
              <div className={s.stepper} role="group" aria-labelledby="pallets-label">
                <button
                  type="button"
                  aria-label="One pallet less"
                  disabled={full || pallets <= 1}
                  onClick={() => setPallets((p) => Math.max(1, p - 1))}
                >
                  −
                </button>
                <output aria-live="polite">{full ? "Full" : pallets}</output>
                <button
                  type="button"
                  aria-label="One pallet more"
                  disabled={full || pallets >= MAX_LTL}
                  onClick={() => setPallets((p) => Math.min(MAX_LTL, p + 1))}
                >
                  +
                </button>
              </div>
              <button type="button" className={s.fullBtn} aria-pressed={full} onClick={() => setFull((f) => !f)}>
                {full ? "Back to shared LTL" : "Full truckload"}
              </button>
              <p className={s.hint}>We ship large and small, last-minute and unusual orders.</p>
            </div>

            <PreviewForm
              className={s.slip}
              doneClassName={s.done}
              labelledBy="slip-title"
              done="Sent. On the live site, Fournier dispatch would call back with a rate, confirmed once your pallets are re-weighed on their certified scales."
            >
              <p id="slip-title" className={s.slipTitle}>
                Quote request
              </p>
              <p className={s.slipLoad} aria-live="polite">
                {summary}
              </p>
              <label className={s.field}>
                <span>Pickup</span>
                <select name="pickup" defaultValue="New Jersey">
                  {PICKUP.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label className={s.field}>
                <span>Delivery</span>
                <select name="delivery" defaultValue="Colorado">
                  {DELIVERY.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </label>
              <label className={s.field}>
                <span>Your email</span>
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <button type="submit" className={s.btn}>
                {client.labels?.quote ?? "Get a quote"}
              </button>
            </PreviewForm>
          </div>
        </section>

        <section className={s.band} aria-labelledby="band-title">
          <Image src={photo("snow-run")} alt="A truck with a white trailer on a wet highway through snowy mountains" fill sizes="100vw" />
          <div className={s.bandCopy}>
            <h2 id="band-title" className={s.bandTitle}>
              33 °F inside, whatever the weather outside.
            </h2>
            <p>Every trailer is temperature controlled, so your product arrives as it was loaded.</p>
          </div>
        </section>

        <section className={s.routes} aria-labelledby="routes-title">
          <div className={s.routesInner}>
            <div className={s.routesCopy}>
              <h2 id="routes-title" className={s.h2}>
                Established East to West delivery zones
              </h2>
              <p className={s.muted}>
                Our dispatch team has superior geographical knowledge to get your order to its destination as quickly
                as possible. 2-day team service is available.
              </p>
              <div className={s.states}>
                <div>
                  <h3>We pick up in</h3>
                  <p>{PICKUP.join(", ")}</p>
                </div>
                <div>
                  <h3>We deliver to</h3>
                  <p>{DELIVERY.join(", ")}</p>
                </div>
              </div>
            </div>
            {MAP && (
              <LaneMap
                className={s.map}
                map={MAP}
                width={760}
                height={520}
                label="Fournier lanes from New York, New Jersey and Pennsylvania to the Midwest and the West"
              />
            )}
          </div>
        </section>

        <section className={s.services} aria-labelledby="services-title">
          <div className={s.inner}>
            <h2 id="services-title" className={s.h2}>
              {client.services.titleMark} {client.services.titleRest}
            </h2>
            <ul className={s.serviceList}>
              {SERVICES.map((sv) => (
                <li key={sv.title}>
                  <h3>{sv.title}</h3>
                  <p>{sv.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.why} aria-labelledby="why-title">
          <div className={s.inner}>
            <h2 id="why-title" className={s.h2}>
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

        <section className={s.contact} aria-labelledby="contact-title">
          <div className={s.inner}>
            <h2 id="contact-title" className={s.h2}>
              {client.contact.title}
            </h2>
            <a className={s.btn} href={PHONE_HREF}>
              Call dispatch: {PHONE}
            </a>
            <dl className={s.details}>
              <div>
                <dt>Warehouse and dispatch</dt>
                <dd>{WAREHOUSE}</dd>
              </div>
              <div>
                <dt>Business office</dt>
                <dd>{OFFICE}</dd>
              </div>
              <div>
                <dt>Since</dt>
                <dd>The 1950s, family owned</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>{client.legalName} East Rutherford, New Jersey.</p>
        <p>Photo: Unsplash.</p>
      </footer>
    </div>
  );
}
