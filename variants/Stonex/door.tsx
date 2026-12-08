import Image from "next/image";

import PreviewForm from "../shared/preview-form";
import { BASE, EMAIL, LOGO, MC, PACKET, PHONE, PHONE_HREF, SERVICES, USDOT, WHY, client, photo } from "./data";
import s from "./door.module.css";

/*
 * Stonex 2 — Door.
 *
 * Every for-hire truck in the US carries the same lettering on the cab
 * door: the company name, the home city, the USDOT and the MC. It is the
 * one place a carrier's identity is official and public, and it is what a
 * broker checks. This page is built on that: after a dusk hero with their
 * badge, the cab door is set in large gold-on-black lettering, and the
 * carrier packet hangs off it. Then the services over a warehouse dock at
 * night and a dark rate request.
 *
 * Black and charcoal like their badge, gold for the lettering and actions.
 * Archivo (wide, heavy) for display, Geist for reading. One motion: a gold
 * sheen passes once over the door lettering.
 *
 *   ┌ (SX) ──────────────────────────────────── 1-888-928-7499 ┐
 *   │ [dusk truck photo]  STONEX INC.                          │
 *   │                     Truckload out of Fontana. [Get rate] │
 *   ├ ┌ cab door ────────────────┐  Carrier packet            ┤
 *   │ │ STONEX INC               │  ☐ authority ☐ COI ☐ W-9   │
 *   │ │ FONTANA, CA              │                             │
 *   │ │ USDOT 4520665 MC 1791108 │                             │
 *   │ └──────────────────────────┘                             │
 *   ├ [dock at night] services 01–04 ───────────────────────────┤
 *   ├ why │ rate request form ──────────────────────────────────┤
 *   └ footer ──────────────────────────────────────────────────┘
 */

export default function Door() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <section className={s.hero} aria-labelledby="hero-title">
        <Image className={s.heroImg} src={photo("dusk")} alt="" fill sizes="100vw" priority />
        <div className={s.heroBar}>
          <Image className={s.logo} src={LOGO.src} alt="Stonex Inc" width={LOGO.width} height={LOGO.height} priority />
          <a className={s.phone} href={PHONE_HREF}>
            {PHONE}
          </a>
        </div>
        <div className={s.heroCopy}>
          <p className={s.eyebrow}>{client.hero.eyebrow}</p>
          <h1 id="hero-title" className={s.title}>
            Truckload out of Fontana.
          </h1>
          <p className={s.lede}>{client.hero.lede}</p>
          <div className={s.actions}>
            <a className={s.btn} href="#rate">
              {client.labels?.quote ?? "Get a rate"}
            </a>
            <a className={s.btnGhost} href={PHONE_HREF}>
              {client.labels?.call ?? "Call dispatch"}
            </a>
          </div>
        </div>
      </section>

      <main id="main">
        <section className={s.doorSection} aria-labelledby="door-title">
          <div className={`${s.inner} ${s.doorGrid}`}>
            <div className={s.door} aria-label="Cab door lettering">
              <span className={s.handle} aria-hidden="true" />
              <p className={s.doorName}>Stonex Inc</p>
              <p className={s.doorCity}>Fontana, CA</p>
              <p className={s.doorIds}>
                <span>USDOT {USDOT}</span>
                <span>MC {MC}</span>
              </p>
            </div>
            <div>
              <h2 id="door-title" className={s.h2}>
                The numbers on our door are the ones you check.
              </h2>
              <p className={s.muted}>
                Active interstate authority with the FMCSA. When you set us up as a carrier, this is what we send.
              </p>
              <ul className={s.packet}>
                {PACKET.map((p) => (
                  <li key={p.term}>
                    <strong>{p.term}</strong>
                    <span>{p.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={s.services} aria-labelledby="services-title">
          <Image className={s.servicesImg} src={photo("dock-night")} alt="" fill sizes="100vw" />
          <div className={`${s.inner} ${s.servicesBody}`}>
            <p className={s.eyebrow}>{client.services.eyebrow}</p>
            <h2 id="services-title" className={s.h2}>
              {client.services.titleMark} {client.services.titleRest}
            </h2>
            <ol className={s.serviceList}>
              {SERVICES.map((sv, i) => (
                <li key={sv.title}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{sv.title}</h3>
                    <p>{sv.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="rate" className={s.contact} aria-labelledby="contact-title">
          <div className={`${s.inner} ${s.contactGrid}`}>
            <div>
              <h2 id="contact-title" className={s.h2}>
                {client.contact.title}
              </h2>
              <p className={s.muted}>{client.contact.lede}</p>
              <dl className={s.why}>
                {WHY.pillars.map((p) => (
                  <div key={p.title}>
                    <dt>{p.title}</dt>
                    <dd>{p.body}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <PreviewForm
              className={s.form}
              doneClassName={s.done}
              labelledBy="form-title"
              done="Sent. On the live site, Stonex dispatch would call you back with a rate for this load."
            >
              <p id="form-title" className={s.formTitle}>
                Rate request
              </p>
              <div className={s.row2}>
                <label className={s.field}>
                  <span>Pickup</span>
                  <input name="pickup" placeholder="City, State" required />
                </label>
                <label className={s.field}>
                  <span>Delivery</span>
                  <input name="delivery" placeholder="City, State" required />
                </label>
              </div>
              <div className={s.row2}>
                <label className={s.field}>
                  <span>Pickup date</span>
                  <input type="date" name="date" />
                </label>
                <label className={s.field}>
                  <span>Weight (lbs)</span>
                  <input type="number" name="weight" min={1} inputMode="numeric" />
                </label>
              </div>
              <label className={s.field}>
                <span>Phone or email</span>
                <input name="contact" autoComplete="tel" required />
              </label>
              <button type="submit" className={s.btn}>
                Request rate
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>
          {client.legalName} · {BASE} · {PHONE} · {EMAIL}
        </p>
        <p>Photos: Unsplash.</p>
      </footer>
    </div>
  );
}
