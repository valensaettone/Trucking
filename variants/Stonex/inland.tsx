import Image from "next/image";
import type { CSSProperties } from "react";

import PreviewForm from "../shared/preview-form";
import { BASE, EMAIL, FROM_FONTANA, LOGO, MC, PHONE, PHONE_HREF, SERVICES, USDOT, WHY, client, photo } from "./data";
import s from "./inland.module.css";

/*
 * Stonex 3 — Inland Empire.
 *
 * Where a carrier sits decides what it hauls, and Fontana sits well: on the
 * I-10, next to the I-15, an hour from the docks of Long Beach, in the
 * warehouse district that receives what Southern California imports. This
 * one tells that as a photo editorial: the freeway under the snowed San
 * Gabriels, a strip of road distances from Fontana (geography, not lanes
 * they claim), the port where the region's freight lands, and their own
 * badge on a trailer next to the services.
 *
 * White and warm sand, charcoal type, badge gold only on actions and the
 * distance bars. Bricolage Grotesque for display, Manrope for reading. One
 * motion: the distance bars draw out once.
 *
 *   ┌ (SX) Stonex Inc ───────────── Services  Rate ── 1-888-928-7499 ┐
 *   │ Between the ports and the interstates: Fontana, California.    │
 *   │ [freeway + San Gabriels, wide] ─────────────────────────────────┤
 *   ├ From Fontana: Long Beach ▬ 60 · Las Vegas ▬▬▬ 220 · … ──────────┤
 *   ├ [port photo] │ where the region's freight lands ────────────────┤
 *   ├ services │ [trailer with their badge] ──────────────────────────┤
 *   ├ why: four lines ────────────────────────────────────────────────┤
 *   └ rate request │ contact ── footer ───────────────────────────────┘
 */

const MAX = Math.max(...FROM_FONTANA.map((d) => d.miles));

export default function Inland() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className={s.header}>
        <span className={s.brand}>
          <Image className={s.logo} src={LOGO.src} alt="" width={LOGO.width} height={LOGO.height} priority />
          <span>{client.legalName}</span>
        </span>
        <nav className={s.nav} aria-label="Sections">
          <a href="#services">Services</a>
          <a href="#rate">Get a rate</a>
        </nav>
        <a className={s.phone} href={PHONE_HREF}>
          {PHONE}
        </a>
      </header>

      <section className={s.hero} aria-labelledby="hero-title">
        <div className={s.heroCopy}>
          <h1 id="hero-title" className={s.title}>
            Between the ports and the interstates: Fontana, California.
          </h1>
          <p className={s.lede}>
            {client.legalName} is a truckload carrier in the Inland Empire, with active interstate authority (MC {MC},
            USDOT {USDOT}).
          </p>
        </div>
        <div className={s.heroPhoto}>
          <Image
            src={photo("freeway")}
            alt="A Southern California freeway with the snow-capped San Gabriel Mountains behind it"
            fill
            sizes="100vw"
            priority
          />
        </div>
      </section>

      <main id="main">
        <section className={s.distances} aria-labelledby="dist-title">
          <div className={s.inner}>
            <h2 id="dist-title" className={s.kicker}>
              From Fontana, by road
            </h2>
            <ul className={s.distList}>
              {FROM_FONTANA.map((d, i) => (
                <li key={d.to} style={{ "--w": d.miles / MAX, "--i": i } as CSSProperties}>
                  <span className={s.distTo}>{d.to}</span>
                  <span className={s.bar} aria-hidden="true" />
                  <span className={s.distMiles}>
                    ~{d.miles} mi <em>{d.road}</em>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.chapter} aria-labelledby="port-title">
          <div className={s.chapterPhoto}>
            <Image
              src={photo("port")}
              alt="Container terminals and a cargo ship at the Port of Long Beach, from the air"
              fill
              sizes="(max-width: 60rem) 100vw, 55vw"
            />
          </div>
          <div className={s.chapterCopy}>
            <p className={s.kicker}>The Inland Empire</p>
            <h2 id="port-title" className={s.h2}>
              Where Southern California&rsquo;s freight goes after the docks.
            </h2>
            <p className={s.muted}>
              Containers land at the ports of Long Beach and Los Angeles and head inland to the warehouses and
              distribution centers around Fontana. From there it moves across California and out of state.
            </p>
            <p className={s.caption}>Port of Long Beach.</p>
          </div>
        </section>

        <section id="services" className={`${s.chapter} ${s.flip}`} aria-labelledby="services-title">
          <div className={s.chapterPhoto}>
            <Image
              src={photo("trailer-stonex")}
              alt="A black trailer with the Stonex Inc badge on its side"
              fill
              style={{ objectPosition: "50% 20%" }}
              sizes="(max-width: 60rem) 100vw, 55vw"
            />
          </div>
          <div className={s.chapterCopy}>
            <p className={s.kicker}>{client.services.eyebrow}</p>
            <h2 id="services-title" className={s.h2}>
              {client.services.titleMark} {client.services.titleRest}
            </h2>
            <dl className={s.serviceList}>
              {SERVICES.map((sv) => (
                <div key={sv.title}>
                  <dt>{sv.title}</dt>
                  <dd>{sv.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={s.why} aria-labelledby="why-title">
          <div className={s.inner}>
            <h2 id="why-title" className={s.h2}>
              {WHY.title}
            </h2>
            <p className={s.muted}>{WHY.lede}</p>
            <dl className={s.whyGrid}>
              {WHY.pillars.map((p) => (
                <div key={p.title}>
                  <dt>{p.title}</dt>
                  <dd>{p.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="rate" className={s.contact} aria-labelledby="contact-title">
          <div className={`${s.inner} ${s.contactGrid}`}>
            <div>
              <h2 id="contact-title" className={s.h2}>
                {client.contact.title}
              </h2>
              <p className={s.muted}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Dispatch</dt>
                  <dd>
                    <a href={PHONE_HREF}>{PHONE}</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{EMAIL}</dd>
                </div>
                <div>
                  <dt>Based in</dt>
                  <dd>{BASE}</dd>
                </div>
              </dl>
            </div>

            <PreviewForm
              className={s.form}
              doneClassName={s.done}
              labelledBy="form-title"
              done="Sent. On the live site, Stonex dispatch would reply with a rate for this load."
            >
              <p id="form-title" className={s.formTitle}>
                Request a rate
              </p>
              <div className={s.row2}>
                <label className={s.field}>
                  <span>Pickup</span>
                  <input name="pickup" defaultValue="Fontana, CA" required />
                </label>
                <label className={s.field}>
                  <span>Delivery</span>
                  <input name="delivery" placeholder="Las Vegas, NV" required />
                </label>
              </div>
              <div className={s.row2}>
                <label className={s.field}>
                  <span>Pickup date</span>
                  <input type="date" name="date" />
                </label>
                <label className={s.field}>
                  <span>Commodity</span>
                  <input name="commodity" />
                </label>
              </div>
              <label className={s.field}>
                <span>Phone or email</span>
                <input name="contact" autoComplete="tel" required />
              </label>
              <button type="submit" className={s.btn}>
                Send request
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>
          {client.legalName} · MC {MC} · USDOT {USDOT} · {client.footerLocation}
        </p>
        <p>Photos: Unsplash. Distances are approximate driving miles.</p>
      </footer>
    </div>
  );
}
