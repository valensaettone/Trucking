"use client";

import Image from "next/image";
import { useState } from "react";

import PreviewForm from "../shared/preview-form";
import { EMAIL, LOGO_LIGHT, OFFICE, WHY, client, photo } from "./data";
import s from "./dispatch.module.css";

/*
 * Reliance 2 — Dispatch.
 *
 * "One point of contact: a single team handles quoting, dispatch and
 * updates." So the page is their dispatch desk: a board of what they run
 * (local GTA, regional, long-haul and cross-border, expedited, programmes)
 * that you book from directly; the selected line fills the quote slip
 * beside it. Night navy, the board in near-black, their gold as the
 * desk light. Manrope with tabular figures.
 *
 *   ┌──────────────────────── navy ────────────────────────────┐
 *   │ logo                                     info@…          │
 *   │ The dispatch desk                                        │
 *   │ ┌ board ───────────────────────────┐ ┌ quote slip ─────┐ │
 *   │ │ SERVICE   COVERAGE   TIMING  [▸] │ │ service, pickup │ │
 *   │ │ …                                │ │ delivery [Send] │ │
 *   │ └──────────────────────────────────┘ └─────────────────┘ │
 *   ├── photo band: truck on a night road ─────────────────────┤
 *   ├── why: four reasons ─────────────────────────────────────┤
 *   │ contact                                                  │
 *   └──────────────────────────────────────────────────────────┘
 */

const LINES = [
  { service: "Local Transportation", coverage: "Greater Toronto Area", timing: "Same & next day" },
  { service: "Regional Transportation", coverage: "Ontario & neighbours", timing: "Scheduled or on demand" },
  { service: "Long-Haul Transportation", coverage: "Canada & the US", timing: "Tracked to delivery" },
  { service: "Expedited Shipping", coverage: "Direct routing", timing: "Time-sensitive" },
  { service: "Supply Chain Management", coverage: "End to end", timing: "Programme design" },
];

export default function Dispatch() {
  const [line, setLine] = useState(LINES[2]);

  return (
    <div className={s.page}>
      <a className="skip-link" href="#desk">
        Skip to content
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO_LIGHT.src} alt="Reliance Express" width={LOGO_LIGHT.width} height={LOGO_LIGHT.height} priority />
        <a className={s.mail} href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </header>

      <main>
        <section id="desk" className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroHead}>
            <h1 id="hero-title" className={s.title}>
              One dispatch desk for all your freight.
            </h1>
            <p className={s.lede}>
              Quoting, dispatch and updates from a single team in the Greater Toronto Area. Pick what you need
              to move.
            </p>
          </div>

          <div className={s.desk}>
            <div className={s.board} role="group" aria-label="Services">
              <div className={`${s.row} ${s.headRow}`} aria-hidden="true">
                <span>Service</span>
                <span>Coverage</span>
                <span>Timing</span>
                <span />
              </div>
              {LINES.map((l) => (
                <button
                  key={l.service}
                  type="button"
                  className={s.row}
                  aria-pressed={line === l}
                  onClick={() => setLine(l)}
                >
                  <span className={s.service}>{l.service}</span>
                  <span>{l.coverage}</span>
                  <span>{l.timing}</span>
                  <span className={s.book}>{line === l ? "On your slip" : "Book"}</span>
                </button>
              ))}
            </div>

            <PreviewForm
              className={s.slip}
              doneClassName={s.done}
              labelledBy="slip-title"
              done="Done. On the live site, Reliance Express dispatch would come back with a plan and a rate."
            >
              <p id="slip-title" className={s.slipTitle}>
                Quote slip
              </p>
              <p className={s.slipService} aria-live="polite">
                {line.service}
                <span>{line.coverage}</span>
              </p>
              <label className={s.field}>
                <span>Pickup</span>
                <input type="text" name="pickup" defaultValue="Toronto, ON" />
              </label>
              <label className={s.field}>
                <span>Delivery</span>
                <input type="text" name="delivery" placeholder="City, province or state" />
              </label>
              <label className={s.field}>
                <span>Your email</span>
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <button type="submit" className={s.btn}>
                Send to dispatch
              </button>
            </PreviewForm>
          </div>
        </section>

        <section className={s.band} aria-labelledby="band-title">
          <Image src={photo("trailer")} alt="A truck on a mountain road at dusk, headlights on" fill sizes="100vw" />
          <div className={s.bandCopy}>
            <h2 id="band-title" className={s.bandTitle}>
              Expedited never means improvised.
            </h2>
            <p>Every urgent load still moves under the same safety and compliance standards.</p>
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
          <div className={s.contactInner}>
            <h2 id="contact-title" className={s.h2}>
              {client.contact.title}
            </h2>
            <dl className={s.details}>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </dd>
              </div>
              <div>
                <dt>Head office</dt>
                <dd>{OFFICE}</dd>
              </div>
              <div>
                <dt>Coverage</dt>
                <dd>Canada &amp; the United States</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>Reliance Express Ltd. Toronto, Ontario.</p>
        <p>Photo: Unsplash.</p>
      </footer>
    </div>
  );
}
