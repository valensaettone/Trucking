"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

import { BASE, EMAIL, LOGO, MC, PACKET, PHONE, PHONE_HREF, SERVICES, USDOT, WHY, client, photo } from "./data";
import s from "./tender.module.css";

/*
 * Stonex 1 — Tender.
 *
 * A small carrier's work starts with a load tender: a shipper or a broker
 * sends pickup, delivery, date, commodity and weight, and the carrier says
 * yes. So the hero is that sheet, addressed to Stonex with their MC and
 * USDOT printed in the header. Filling it in is the quote request; sending
 * it stamps it "Received" (the only motion on the page), and the page says
 * what would happen next. Below: their badge on a trailer, the four
 * services, and the carrier packet brokers ask for.
 *
 * Paper and white, near-black ink, the gold of their badge only on actions
 * and the stamp. IBM Plex Sans for reading, Geist Mono for the document
 * fields and numbers.
 *
 *   ┌ (SX) Stonex Inc ─────────── Services  Brokers  1-888-928-7499 ┐
 *   │ Fontana, CA            │ ┌ LOAD TENDER ── To: Stonex Inc ──┐ │
 *   │ Tender a load.         │ │ MC 1791108 · USDOT 4520665      │ │
 *   │ We'll take it from     │ │ Pickup ____  Delivery ____      │ │
 *   │ Fontana.               │ │ Date __  Commodity __  Lbs __   │ │
 *   │ [MC] [USDOT]           │ │ Reply to ____     [Send tender] │ │
 *   │                        │ └──────────────── (RECEIVED) ─────┘ │
 *   ├ [trailer with their badge, wide] ─────────────────────────────┤
 *   ├ What we do: four services ────────────────────────────────────┤
 *   ├ For brokers: carrier packet │ why us ─────────────────────────┤
 *   └ contact line ── footer ───────────────────────────────────────┘
 */


export default function Tender() {
  const [sent, setSent] = useState(false);
  const [pickup, setPickup] = useState("Fontana, CA");
  const [delivery, setDelivery] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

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
          <a href="#brokers">Brokers</a>
        </nav>
        <a className={s.phone} href={PHONE_HREF}>
          {PHONE}
        </a>
      </header>

      <main id="main">
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroCopy}>
            <p className={s.eyebrow}>{client.hero.eyebrow}</p>
            <h1 id="hero-title" className={s.title}>
              Tender a load. We&rsquo;ll take it from Fontana.
            </h1>
            <p className={s.lede}>{client.hero.lede}</p>
            <dl className={s.ids}>
              <div>
                <dt>MC</dt>
                <dd>{MC}</dd>
              </div>
              <div>
                <dt>USDOT</dt>
                <dd>{USDOT}</dd>
              </div>
            </dl>
          </div>

          <form className={s.sheet} aria-labelledby="tender-title" onSubmit={onSubmit}>
            <div className={s.sheetHead}>
              <p id="tender-title" className={s.sheetTitle}>
                Load tender
              </p>
              <p className={s.to}>
                <span className={s.toName}>
                  To: <strong>{client.legalName}</strong>
                </span>
                <span>
                  MC {MC} · USDOT {USDOT}
                </span>
              </p>
            </div>

            <div className={s.grid}>
              <label className={s.field}>
                <span>Pickup</span>
                <input name="pickup" value={pickup} onChange={(e) => setPickup(e.target.value)} required />
              </label>
              <label className={s.field}>
                <span>Delivery</span>
                <input
                  name="delivery"
                  value={delivery}
                  onChange={(e) => setDelivery(e.target.value)}
                  placeholder="City, State"
                  required
                />
              </label>
              <label className={s.field}>
                <span>Pickup date</span>
                <input type="date" name="date" />
              </label>
              <label className={s.field}>
                <span>Commodity</span>
                <input name="commodity" placeholder="Dry goods, pallets" />
              </label>
              <label className={s.field}>
                <span>Weight (lbs)</span>
                <input type="number" name="weight" min={1} inputMode="numeric" placeholder="42,000" />
              </label>
              <label className={s.field}>
                <span>Reply to</span>
                <input name="contact" autoComplete="email" placeholder="Phone or email" required />
              </label>
            </div>

            <div className={s.sheetFoot}>
              <p className={s.lane} aria-live="polite">
                {pickup || "—"} <span aria-hidden="true">→</span> {delivery || "—"}
              </p>
              <button type="submit" className={s.btn}>
                Send tender
              </button>
            </div>

            {sent && (
              <>
                <span className={s.stamp} aria-hidden="true">
                  Received
                </span>
                <p className={s.done} role="status">
                  Sent. On the live site, Stonex dispatch would get this tender and reply with a rate for{" "}
                  {pickup} to {delivery}.
                </p>
              </>
            )}
          </form>
        </section>

        <figure className={s.trailer}>
          <Image
            src={photo("trailer-stonex")}
            alt="A black trailer with the Stonex Inc badge on its side"
            width={1600}
            height={1500}
            sizes="(max-width: 76rem) 100vw, 76rem"
          />
        </figure>

        <section id="services" className={s.section} aria-labelledby="services-title">
          <div className={s.inner}>
            <p className={s.eyebrow}>{client.services.eyebrow}</p>
            <h2 id="services-title" className={s.h2}>
              {client.services.titleMark} {client.services.titleRest}
            </h2>
            <p className={s.muted}>{client.services.lede}</p>
            <ol className={s.services}>
              {SERVICES.map((sv, i) => (
                <li key={sv.title}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{sv.title}</h3>
                  <p>{sv.body}</p>
                  <p className={s.tags}>{sv.tags.join(" · ")}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="brokers" className={`${s.section} ${s.brokers}`} aria-labelledby="brokers-title">
          <div className={`${s.inner} ${s.split}`}>
            <div>
              <p className={s.eyebrow}>For brokers</p>
              <h2 id="brokers-title" className={s.h2}>
                Set us up once. Book us any time.
              </h2>
              <p className={s.muted}>Everything your carrier onboarding asks for, sent when you request it.</p>
              <ul className={s.packet}>
                {PACKET.map((p) => (
                  <li key={p.term}>
                    <strong>{p.term}</strong>
                    <span>{p.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={s.why}>
              <h3>{WHY.title}</h3>
              <dl>
                {WHY.pillars.map((p) => (
                  <div key={p.title}>
                    <dt>{p.title}</dt>
                    <dd>{p.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className={s.contact} aria-labelledby="contact-title">
          <div className={`${s.inner} ${s.contactRow}`}>
            <h2 id="contact-title" className={s.h2}>
              {client.contact.title}
            </h2>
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
        </section>
      </main>

      <footer className={s.footer}>
        <p>
          {client.legalName} · MC {MC} · USDOT {USDOT} · {client.footerLocation}
        </p>
        <p>Photo: Unsplash.</p>
      </footer>
    </div>
  );
}
