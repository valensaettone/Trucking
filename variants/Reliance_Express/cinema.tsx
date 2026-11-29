"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import PreviewForm from "../shared/preview-form";
import { EMAIL, FEATURE, LOGO_LIGHT, OFFICE, POSTER, SERVICES, VIDEO, VIDEO_SM, WHY, client } from "./data";
import s from "./cinema.module.css";

/*
 * Reliance 1 — Cinema.
 *
 * Reliance has something no other prospect has: a clip made for them, with
 * their logo on the trailer. This one is that film, played by the scroll:
 * the video stays pinned full screen and the scroll position drives it
 * frame by frame, while four beats of their own copy fade in over it
 * (the promise, coverage, performance, the close). Then the page settles
 * into black and gold. Manrope, heavy.
 *
 *   ┌ pinned video, scrubbed by scroll (4 beats) ──────────────┐
 *   │ logo                                       [Get a Quote] │
 *   │ 1 Reliable Freight & Logistics Across North America      │
 *   │ 2 Coverage · 3 Performance · 4 End-to-end + CTA          │
 *   ├── services on black ──────────────────────────────────────┤
 *   ├── gold band: safety ──────────────────────────────────────┤
 *   ├── why ────────────────────────────────────────────────────┤
 *   │ contact                                                   │
 *   └───────────────────────────────────────────────────────────┘
 */

const BEATS = [
  { label: client.hero.eyebrow, title: client.hero.title, body: client.hero.lede },
  ...client.hero.panels.map((p) => ({
    label: p.label,
    title: p.title,
    body: p.points.map((pt) => `${pt.term}: ${pt.detail}`).join(" "),
  })),
  { label: client.hero.closing.label, title: client.hero.closing.title, body: client.hero.closing.lede },
];

export default function Cinema() {
  const stage = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [beat, setBeat] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const v = video.current;
    const st = stage.current;
    if (!v || !st) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Deferred so the first render matches the server's.
      const id = window.setTimeout(() => setStill(true), 0);
      return () => window.clearTimeout(id);
    }
    v.src = window.innerWidth < 768 ? VIDEO_SM : VIDEO;

    // Updated straight from the scroll event (no requestAnimationFrame), so
    // the film follows the scroll even where frames are throttled.
    const update = () => {
      const rect = st.getBoundingClientRect();
      const total = st.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      setBeat(Math.min(BEATS.length - 1, Math.floor(p * BEATS.length)));
      if (v.duration) v.currentTime = p * (v.duration - 0.05);
    };
    v.addEventListener("loadedmetadata", update);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      v.removeEventListener("loadedmetadata", update);
    };
  }, []);

  return (
    <div className={s.page}>
      <a className="skip-link" href="#services">
        Skip to content
      </a>

      <section ref={stage} className={s.stage} data-still={still || undefined} aria-label="Reliance Express">
        <div className={s.pin}>
          <video
            ref={video}
            className={s.video}
            poster={POSTER}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          />
          <div className={s.shade} aria-hidden="true" />
          <header className={s.header}>
            <Image className={s.logo} src={LOGO_LIGHT.src} alt="Reliance Express" width={LOGO_LIGHT.width} height={LOGO_LIGHT.height} priority />
            <a className={s.headerCta} href="#contact">
              Get a Quote
            </a>
          </header>
          <div className={s.beats}>
            {BEATS.map((b, i) => (
              <div key={b.title} className={s.beat} data-on={i === beat || still || undefined}>
                <p className={s.label}>{b.label}</p>
                {i === 0 ? (
                  <h1 className={s.title}>{b.title}</h1>
                ) : (
                  <h2 className={s.title}>{b.title}</h2>
                )}
                <p className={s.body}>{b.body}</p>
                {i === BEATS.length - 1 && (
                  <a className={s.btn} href="#contact">
                    Get a Quote
                  </a>
                )}
              </div>
            ))}
          </div>
          <ol className={s.progress} aria-hidden="true">
            {BEATS.map((b, i) => (
              <li key={b.title} data-on={i <= beat || undefined} />
            ))}
          </ol>
        </div>
      </section>

      <main>
        <section id="services" className={s.services} aria-labelledby="services-title">
          <div className={s.inner}>
            <h2 id="services-title" className={s.h2}>
              {client.services.titleMark} {client.services.titleRest}
            </h2>
            <ul className={s.serviceGrid}>
              {SERVICES.map((sv) => (
                <li key={sv.title}>
                  <h3>{sv.title}</h3>
                  <p>{sv.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.band} aria-labelledby="safety-title">
          <div className={s.bandInner}>
            <h2 id="safety-title" className={s.bandTitle}>
              {FEATURE.title}
            </h2>
            <p>{FEATURE.body}</p>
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

        <section id="contact" className={s.contact} aria-labelledby="contact-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contact-title" className={s.h2}>
                {client.contact.title}
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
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
              </dl>
            </div>
            <PreviewForm
              className={s.form}
              doneClassName={s.done}
              labelledBy="contact-title"
              done="Done. On the live site, Reliance Express would receive your request and get back to you with a plan and a rate."
            >
              <label className={s.field}>
                <span>Name and company</span>
                <input type="text" name="name" autoComplete="organization" required />
              </label>
              <label className={s.field}>
                <span>Phone or email</span>
                <input type="text" name="contact" required />
              </label>
              <label className={s.field}>
                <span>Lane, freight and deadline</span>
                <input type="text" name="message" />
              </label>
              <button className={s.btn} type="submit">
                Get a Quote
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>Reliance Express Ltd. Toronto, Ontario.</p>
      </footer>
    </div>
  );
}
