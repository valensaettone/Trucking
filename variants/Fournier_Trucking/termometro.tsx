"use client";

import Image from "next/image";
import { useState } from "react";

import PreviewForm from "../shared/preview-form";
import { DELIVERY, FEATURE, LOGO, OFFICE, PHONE, PHONE_HREF, PICKUP, SERVICES, TESTIMONIALS, WAREHOUSE, client, photo } from "./data";
import s from "./termometro.module.css";

/*
 * Fournier 1 — 33 °F.
 *
 * Their whole promise fits in one number: freight is held at 33 °F in their
 * coolers and during transport. So the page is the temperature record that
 * travels with a refrigerated load: a strip chart with a flat trace at 33 °F
 * from the cooler in East Rutherford to the delivery dock. Then a tool asks
 * what you ship; frozen freight gets their real policy (packed to withstand
 * 33 °F, at the shipper's risk) instead of a promise they do not make.
 *
 * Cool chart-paper white, ink navy, their blue only on the trace and the
 * actions. IBM Plex Sans with tabular figures. One motion: the trace draws
 * once on load.
 *
 *   ┌ logo ───────────────────────────────── 1-800-621-8066 ┐
 *   │ 33 °F from our coolers to your dock.        setpoint  │
 *   │ ┌ chart ─────────────────────────────────┐  33 °F     │
 *   │ │ 41 ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄  │            │
 *   │ │ 33 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │            │
 *   │ │ 25  cooler | dock | road | delivery     │            │
 *   │ └─────────────────────────────────────────┘           │
 *   ├ what do you ship? [perishable|dry|frozen] → slip ──────┤
 *   ├ three cooler photos as chart strips ───────────────────┤
 *   ├ services as a spec sheet │ the warehouse facts ─────────┤
 *   ├ one testimonial ── contact ── footer ──────────────────┘
 */

const W = 1200;
const H = 300;
const MIN_F = 25;
const MAX_F = 41;
const y = (f: number) => H - ((f - MIN_F) / (MAX_F - MIN_F)) * H;

/** The four places a load passes through, all held at 33 °F. */
const PHASES = [
  { at: 0, label: "Cooler", where: "East Rutherford, NJ" },
  { at: 0.24, label: "Loading dock", where: "10 docks, certified scales" },
  { at: 0.42, label: "On the road", where: "53-foot reefer, air-ride" },
  { at: 0.86, label: "Delivery dock", where: "Midwest and West" },
];

// A flat trace with the small wobble of a real recorder (deterministic, so
// the server and the browser draw the same line).
const TRACE = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = (i / 120) * W;
    // Three unrelated frequencies, small amplitude: reads as a recorder
    // holding steady, not as a wave.
    const wobble = Math.sin(i * 1.93) * 0.07 + Math.sin(i * 0.61 + 2) * 0.09 + Math.sin(i * 0.17 + 1) * 0.1;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y(33 + wobble).toFixed(1)}`);
  }
  return pts.join(" ");
})();

type Kind = "perishable" | "dry" | "frozen";

const KINDS: { id: Kind; label: string; note: string }[] = [
  {
    id: "perishable",
    label: "Perishables",
    note: "Held at 33 °F in our coolers and in the trailer, from pickup to delivery.",
  },
  {
    id: "dry",
    label: "Dry freight",
    note: "Travels on the same routes, with the same dispatch team as our refrigerated loads.",
  },
  {
    id: "frozen",
    label: "Frozen",
    note: "We keep freight at 33 °F, not below. Frozen product has to be packed to withstand 33 °F, and ships at your own risk.",
  },
];

const SIZES = ["1 to 5 pallets", "6 to 12 pallets", "Full truckload"];

export default function Termometro() {
  const [kind, setKind] = useState<Kind>("perishable");
  const [size, setSize] = useState(SIZES[0]);
  const current = KINDS.find((k) => k.id === kind)!;

  return (
    <div className={s.page}>
      <a className="skip-link" href="#record">
        Skip to content
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="Fournier Trucking" width={LOGO.width} height={LOGO.height} priority />
        <a className={s.phone} href={PHONE_HREF}>
          {PHONE}
        </a>
      </header>

      <main>
        <section id="record" className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroHead}>
            <h1 id="hero-title" className={s.title}>
              33 °F from our coolers to your dock.
            </h1>
            <p className={s.lede}>
              Refrigerated LTL from New York, New Jersey and Pennsylvania to eighteen states of the Midwest and the
              West. Family owned and operated since the 1950s.
            </p>
          </div>

          <figure className={s.chart}>
            <div className={s.readout} aria-hidden="true">
              <span className={s.readoutLabel}>Setpoint</span>
              <span className={s.readoutValue}>33</span>
              <span className={s.readoutUnit}>°F</span>
            </div>
            <svg className={s.svg} viewBox={`0 -14 ${W} ${H + 64}`} role="img" aria-labelledby="chart-cap">
              <rect className={s.band} x={0} width={W} y={y(34)} height={y(32) - y(34)} />
              {[25, 29, 33, 37, 41].map((f) => (
                <g key={f}>
                  <line className={f === 33 ? s.gridSet : s.grid} x1={0} x2={W} y1={y(f)} y2={y(f)} />
                  <text className={s.axis} x={6} y={y(f) - 6}>
                    {f} °F
                  </text>
                </g>
              ))}
              {PHASES.map((p) => (
                <g key={p.label}>
                  <line className={s.phaseLine} x1={p.at * W + 2} x2={p.at * W + 2} y1={0} y2={H} />
                  <text className={s.phase} x={p.at * W + 12} y={H + 26}>
                    {p.label}
                  </text>
                  <text className={s.phaseWhere} x={p.at * W + 12} y={H + 46}>
                    {p.where}
                  </text>
                </g>
              ))}
              <path className={s.trace} d={TRACE} pathLength={1} />
            </svg>
            <ol className={s.phaseList}>
              {PHASES.map((p) => (
                <li key={p.label}>
                  <strong>{p.label}</strong> {p.where}
                </li>
              ))}
            </ol>
            <figcaption id="chart-cap" className={s.caption}>
              Freight is maintained at 33 °F within the Fournier warehouse coolers and during transport.
            </figcaption>
          </figure>
        </section>

        <section className={s.tool} aria-labelledby="tool-title">
          <div className={s.toolHead}>
            <h2 id="tool-title" className={s.h2}>
              What do you ship?
            </h2>
            <p className={s.muted}>Pick one. Dispatch gets your answer with the quote request.</p>
          </div>

          <div className={s.toolBody}>
            <div className={s.kinds} role="radiogroup" aria-label="Type of freight">
              {KINDS.map((k) => (
                <button
                  key={k.id}
                  type="button"
                  role="radio"
                  aria-checked={kind === k.id}
                  className={s.kind}
                  onClick={() => setKind(k.id)}
                >
                  {k.label}
                </button>
              ))}
              <p className={kind === "frozen" ? `${s.note} ${s.noteWarn}` : s.note} aria-live="polite">
                {current.note}
              </p>
            </div>

            <PreviewForm
              className={s.slip}
              doneClassName={s.done}
              labelledBy="slip-title"
              done="Sent. On the live site, Fournier dispatch would call back with a rate, confirmed once your freight is re-weighed on their certified scales."
            >
              <p id="slip-title" className={s.slipTitle}>
                Quote request
              </p>
              <p className={s.slipKind}>
                {current.label}, {size.toLowerCase()}
              </p>
              <div className={s.row2}>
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
                  <select name="delivery" defaultValue="Minnesota">
                    {DELIVERY.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className={s.field}>
                <span>Size</span>
                <select name="size" value={size} onChange={(e) => setSize(e.target.value)}>
                  {SIZES.map((z) => (
                    <option key={z}>{z}</option>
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

        <section className={s.strips} aria-label="Inside the East Rutherford coolers">
          {[
            { src: "cooler", alt: "Wrapped pallets of boxed product in a Fournier cooler", cap: "Racked cooler space" },
            { src: "forklift", alt: "A forklift operator moving pallets inside the cooler", cap: "Crossdock between trailers" },
            { src: "cooler-aisle", alt: "Pallets staged in a cooler aisle by the strip-curtain door", cap: "Staged for the next trailer west" },
          ].map((p) => (
            <figure key={p.src} className={s.strip}>
              <Image src={photo(p.src)} alt={p.alt} width={941} height={182} sizes="(max-width: 60rem) 100vw, 80rem" />
              <figcaption>{p.cap}</figcaption>
            </figure>
          ))}
        </section>

        <section className={s.spec} aria-labelledby="spec-title">
          <div className={s.specList}>
            <h2 id="spec-title" className={s.h2}>
              What we haul
            </h2>
            <dl>
              {SERVICES.map((sv) => (
                <div key={sv.title} className={s.specRow}>
                  <dt>{sv.title}</dt>
                  <dd>{sv.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className={s.warehouse} aria-labelledby="wh-title">
            <Image className={s.whPhoto} src={photo("warehouse")} alt="The Fournier warehouse at 450 Murray Hill Parkway" width={327} height={300} />
            <h3 id="wh-title">{FEATURE.title}</h3>
            <dl className={s.facts}>
              <div>
                <dt>Cooler space</dt>
                <dd>350,000 cu ft</dd>
              </div>
              <div>
                <dt>Temperature-controlled coolers</dt>
                <dd>3</dd>
              </div>
              <div>
                <dt>Certified scales</dt>
                <dd>3</dd>
              </div>
              <div>
                <dt>Loading docks</dt>
                <dd>10 + 1 ground level</dd>
              </div>
            </dl>
          </aside>
        </section>

        <section className={s.quote} aria-label="What a shipper says">
          <blockquote>
            <p>{TESTIMONIALS[0].quote}</p>
            <footer>
              {TESTIMONIALS[0].name}, {TESTIMONIALS[0].role}
            </footer>
          </blockquote>
        </section>

        <section className={s.contact} aria-labelledby="contact-title">
          <h2 id="contact-title" className={s.h2}>
            {client.contact.title}
          </h2>
          <p className={s.muted}>{client.contact.lede}</p>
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
              <dt>Pickups</dt>
              <dd>{PICKUP.join(", ")}</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className={s.footer}>
        <p>{client.legalName} East Rutherford, New Jersey.</p>
        <p>Photos: Fournier Trucking.</p>
      </footer>
    </div>
  );
}
