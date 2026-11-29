"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import PreviewForm from "../shared/preview-form";
import { FEATURE, JOIN, LOGO_LIGHT, OFFICE, PHONE, PHONE_HREF, SERVICES, client, photo } from "./data";
import s from "./horas.module.css";

/*
 * MN 1 — 24 horas.
 *
 * MN's sharpest promise is "las 24 horas". The hero proves it live: a
 * 24-hour dial with every hour lit and the current hour in Tijuana marked,
 * the time ticking in the middle and a sentence that changes with it ("Son
 * las 3:42 de la madrugada en Tijuana y estamos operando"). Beside it, a
 * truck's headlights at night. Night navy, their red as the marked hour and
 * the actions, Barlow Condensed for the numerals, Geist for text.
 *
 *   ┌──────────────────────── night ──────────────────────────┐
 *   │ logo                                      664 624 7191  │
 *   │  ╭ 24 ticks ╮   Son las 3:42 de la         ┌ photo ┐    │
 *   │  │  03:42   │   madrugada en Tijuana y     │ truck │    │
 *   │  ╰──────────╯   estamos operando. [Llamar] │ night │    │
 *   ├── services ─────────────────────────────────────────────┤
 *   ├── CTPAT FAST band ──────────────────────────────────────┤
 *   ├── operators ────────────────────────────────────────────┤
 *   │ contact                                                  │
 *   └──────────────────────────────────────────────────────────┘
 */

const ZONE = "America/Tijuana";

function partOfDay(h: number) {
  if (h < 6) return "de la madrugada";
  if (h < 12) return "de la mañana";
  if (h < 19) return "de la tarde";
  return "de la noche";
}

function useTijuanaTime() {
  const [now, setNow] = useState<{ h: number; m: number; s: number } | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: ZONE,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    const tick = () => {
      const [h, m, sec] = fmt.format(new Date()).split(":").map(Number);
      setNow({ h, m, s: sec });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

/** Rounded so server and browser print the same coordinates. */
const r2 = (n: number) => Math.round(n * 100) / 100;

function Dial({ hour }: { hour: number | null }) {
  const ticks = Array.from({ length: 24 }, (_, i) => i);
  return (
    <svg className={s.dial} viewBox="0 0 300 300" aria-hidden="true">
      {ticks.map((i) => {
        const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
        const r1 = 118;
        const len = i === hour ? 146 : 136;
        return (
          <line
            key={i}
            className={i === hour ? s.tickNow : s.tick}
            x1={r2(150 + Math.cos(a) * r1)}
            y1={r2(150 + Math.sin(a) * r1)}
            x2={r2(150 + Math.cos(a) * len)}
            y2={r2(150 + Math.sin(a) * len)}
          />
        );
      })}
      {[0, 6, 12, 18].map((i) => {
        const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
        return (
          <text key={i} className={s.dialLabel} x={r2(150 + Math.cos(a) * 100)} y={r2(150 + Math.sin(a) * 100 + 6)} textAnchor="middle">
            {i}
          </text>
        );
      })}
    </svg>
  );
}

export default function Horas() {
  const now = useTijuanaTime();
  const pad = (n: number) => String(n).padStart(2, "0");
  const h12 = now ? (now.h % 12 === 0 ? 12 : now.h % 12) : null;

  return (
    <div className={s.page}>
      <a className="skip-link" href="#servicios">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO_LIGHT.src} alt="MN Trucking" width={LOGO_LIGHT.width} height={LOGO_LIGHT.height} priority />
        <a className={s.phone} href={PHONE_HREF}>
          {PHONE}
        </a>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.clock}>
            <div className={s.dialWrap}>
              <Dial hour={now?.h ?? null} />
              <p className={s.time} aria-hidden="true">
                {now ? `${pad(now.h)}:${pad(now.m)}` : "24 h"}
                {now && <span className={s.sec}>{pad(now.s)}</span>}
              </p>
            </div>
            <p className={s.zone}>Hora de Tijuana</p>
          </div>

          <div className={s.heroCopy}>
            <h1 id="hero-title" className={s.title}>
              {now ? (
                <>
                  Son las {h12}:{pad(now.m)} {partOfDay(now.h)} en Tijuana, y estamos operando.
                </>
              ) : (
                <>Las 24 horas, en Tijuana, estamos operando.</>
              )}
            </h1>
            <p className={s.lede}>
              Almacenaje y transporte de carga certificado CTPAT FAST. Cuenta con nosotros a cualquier hora del
              día.
            </p>
            <div className={s.actions}>
              <a className={s.btn} href={PHONE_HREF}>
                Llamar ahora
              </a>
              <a className={s.link} href="#contacto">
                Cotizar flete
              </a>
            </div>
          </div>

          <div className={s.heroPhoto}>
            <Image src={photo("noche")} alt="Un camión de carga en carretera de noche, con los faros encendidos" fill priority sizes="(max-width: 60rem) 100vw, 25vw" />
          </div>
        </section>

        <section id="servicios" className={s.services} aria-labelledby="servicios-title">
          <div className={s.inner}>
            <h2 id="servicios-title" className={s.h2}>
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

        <section className={s.band} aria-labelledby="ctpat-title">
          <div className={s.bandInner}>
            <p className={s.bandBig} aria-hidden="true">
              CTPAT FAST
            </p>
            <div>
              <h2 id="ctpat-title" className={s.bandTitle}>
                {FEATURE.title}
              </h2>
              <p>{FEATURE.body}</p>
            </div>
          </div>
        </section>

        <section className={s.join} aria-labelledby="operadores-title">
          <div className={s.inner}>
            <h2 id="operadores-title" className={s.h2}>
              {JOIN.title}
            </h2>
            <p className={s.joinLede}>{JOIN.lede}</p>
            <ul className={s.perks}>
              {JOIN.perks.map((p) => (
                <li key={p.term}>
                  <h3>{p.term}</h3>
                  <p>{p.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
                Llámanos y cotiza tu flete.
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Teléfono, las 24 horas</dt>
                  <dd>
                    <a href={PHONE_HREF}>{PHONE}</a>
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
              done="Listo. En la web real, MN Trucking recibiría tu solicitud y te llamaría, a cualquier hora."
            >
              <label className={s.field}>
                <span>Nombre</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label className={s.field}>
                <span>Teléfono</span>
                <input type="tel" name="phone" autoComplete="tel" required />
              </label>
              <label className={s.field}>
                <span>Qué necesitas</span>
                <select name="service" defaultValue={SERVICES[0].title}>
                  {SERVICES.map((sv) => (
                    <option key={sv.title}>{sv.title}</option>
                  ))}
                </select>
              </label>
              <button className={s.btn} type="submit">
                Cotizar flete
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>MN Trucking. Tijuana, Baja California.</p>
        <p>Fotos: Unsplash.</p>
      </footer>
    </div>
  );
}
