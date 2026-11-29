"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import PreviewForm from "../shared/preview-form";
import { EMAIL, LOGO_LIGHT, OFFICE, WHATSAPP, WHATSAPP_TEXT, client, photo } from "./data";
import s from "./salidas.module.css";

/*
 * Lites 2 — Salidas.
 *
 * Night at the airport: the departures board. Their real lanes and services
 * are the rows (Nueva York, Madrid, Shanghái, the MX–US border, all of
 * Mexico, the courier that leaves today), the letters flap into place once
 * when the page opens, and picking a row prepares the request. Deep slate,
 * the board in near-black panels with their green as the board's light;
 * Barlow Condensed on the board, Geist everywhere else.
 *
 *   ┌──────────────────────── night ─────────────────────────┐
 *   │ logo                                   [WhatsApp]      │
 *   │ Salidas desde Monterrey                                │
 *   │ ┌ board ─────────────────────────────────────────────┐ │
 *   │ │ DESTINO     REGIÓN       VÍA        SERVICIO  ESTADO│ │
 *   │ │ NUEVA YORK  NORTEAMÉRICA AIRE/MAR   …        COTIZA │ │
 *   │ └────────────────────────────────────────────────────┘ │
 *   │ selected row → request + [WhatsApp]                     │
 *   ├── photo: the ship · "puerta marítima" ─────────────────┤
 *   ├── four steps from message to delivery ──────────────────┤
 *   │ contact                                                 │
 *   └─────────────────────────────────────────────────────────┘
 */

type Row = { dest: string; region: string; via: string; service: string };

const ROWS: Row[] = [
  { dest: "Nueva York", region: "Norteamérica", via: "Aire / Mar", service: "Freight forwarding" },
  { dest: "Madrid", region: "Europa", via: "Aire / Mar", service: "Freight forwarding" },
  { dest: "Shanghái", region: "Asia", via: "Aire / Mar", service: "Freight forwarding" },
  { dest: "Frontera MX–US", region: "Transfronterizo", via: "Tierra", service: "Cruce y aduana" },
  { dest: "Todo México", region: "Nacional", via: "Tierra", service: "Última milla" },
  { dest: "Urgente", region: "Cualquier destino", via: "Aire", service: "On-Board Courier 24 h" },
];

const GLYPHS = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ0123456789";

/** Text that flips through letters before settling, like a split-flap board. */
function Flap({ text, delay }: { text: string; delay: number }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const total = 14;
    const start = window.setTimeout(() => {
      const id = window.setInterval(() => {
        frame++;
        setShown(
          text
            .split("")
            .map((ch, i) =>
              ch === " " || frame > total - (text.length - i) * 0.4
                ? ch
                : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
            )
            .join(""),
        );
        if (frame >= total) {
          window.clearInterval(id);
          setShown(text);
        }
      }, 55);
    }, delay);
    return () => window.clearTimeout(start);
  }, [text, delay]);

  return <span aria-hidden="true">{shown}</span>;
}

export default function Salidas() {
  const [pick, setPick] = useState<Row>(ROWS[1]);
  const message = `Hola, quiero cotizar: ${pick.service} (${pick.via}) hacia ${pick.dest}.`;

  return (
    <div className={s.page}>
      <a className="skip-link" href="#tablero">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image
          className={s.logo}
          src={LOGO_LIGHT.src}
          alt="Lites Logistics"
          width={LOGO_LIGHT.width}
          height={LOGO_LIGHT.height}
          priority
        />
        <nav className={s.nav} aria-label="Principal">
          <a href="#tablero">Salidas</a>
          <a href="#pasos">Cómo funciona</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className={s.wa} href={WHATSAPP}>
          WhatsApp
        </a>
      </header>

      <main>
        <section id="tablero" className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroHead}>
            <h1 id="hero-title" className={s.title}>
              Salidas desde Monterrey
            </h1>
            <p className={s.lede}>
              Freight forwarding aéreo, marítimo y terrestre, On-Board Courier y agencia aduanal. Elige
              una salida y te cotizamos en horas.
            </p>
          </div>

          <div className={s.board} role="group" aria-label="Salidas desde Monterrey">
            <div className={`${s.row} ${s.headRow}`} aria-hidden="true">
              <span>Destino</span>
              <span className={s.hideSm}>
                Región
              </span>
              <span>Vía</span>
              <span className={s.hideSm}>
                Servicio
              </span>
              <span className={s.statusCol}>
                Estado
              </span>
            </div>
            {ROWS.map((r, i) => {
              const active = pick === r;
              return (
                <button
                  key={r.dest}
                  type="button"
                  className={s.row}
                  data-active={active || undefined}
                  aria-pressed={active}
                  aria-label={`${r.dest}, ${r.region}, vía ${r.via}, ${r.service}`}
                  onClick={() => setPick(r)}
                >
                  <span className={s.dest}>
                    <Flap text={r.dest.toUpperCase()} delay={150 + i * 120} />
                  </span>
                  <span className={s.hideSm}>
                    <Flap text={r.region.toUpperCase()} delay={250 + i * 120} />
                  </span>
                  <span>{r.via.toUpperCase()}</span>
                  <span className={s.hideSm}>
                    {r.service}
                  </span>
                  <span className={s.status}>
                    {active ? "Seleccionada" : "Cotiza hoy"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className={s.request} aria-live="polite">
            <p>
              <span className={s.requestLabel}>Tu salida</span>
              <strong>
                {pick.dest}: {pick.service}, vía {pick.via.toLowerCase()}
              </strong>
            </p>
            <a className={s.send} href={`${WHATSAPP}?text=${encodeURIComponent(message)}`}>
              Cotizar por WhatsApp
            </a>
          </div>
        </section>

        <section className={s.gate} aria-labelledby="gate-title">
          <div className={s.gatePhoto}>
            <Image src={photo("buque")} alt="Un buque portacontenedores en mar abierto" fill sizes="(max-width: 56rem) 100vw, 50vw" />
          </div>
          <div className={s.gateCopy}>
            <h2 id="gate-title" className={s.h2}>
              Por aire, por mar o por tierra.
            </h2>
            <p>
              Importación y exportación por aire y por mar desde y hacia Norteamérica, Europa y Asia, y carga
              por tierra en México y a través de la frontera, coordinadas por el mismo equipo en Monterrey.
            </p>
            <ul className={s.modes}>
              <li>Carga aérea</li>
              <li>Carga marítima</li>
              <li>Transporte terrestre</li>
              <li>Agencia aduanal</li>
              <li>Última milla</li>
            </ul>
          </div>
        </section>

        <section id="pasos" className={s.steps} aria-labelledby="pasos-title">
          <div className={s.inner}>
            <h2 id="pasos-title" className={s.h2}>
              Del mensaje a la entrega
            </h2>
            <ol className={s.stepList}>
              <li>
                <h3>Nos escribes</h3>
                <p>Ruta, tipo de carga y urgencia, por WhatsApp o correo. Sin tickets ni call centers.</p>
              </li>
              <li>
                <h3>Cotizamos en horas</h3>
                <p>Analizamos tu envío antes de cotizar para darte una opción competitiva.</p>
              </li>
              <li>
                <h3>Despacho en regla</h3>
                <p>Documentación y cumplimiento completos, sin cargos inesperados ni demoras.</p>
              </li>
              <li>
                <h3>Rastreo y entrega</h3>
                <p>Actualizaciones constantes y confirmación de entrega en cada etapa.</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
                Movamos tu carga.
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={WHATSAPP}>{WHATSAPP_TEXT}</a>
                  </dd>
                </div>
                <div>
                  <dt>Correo</dt>
                  <dd>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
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
              done="Listo. En la web real, Lites recibiría tu solicitud y te respondería en horas."
            >
              <label className={s.field}>
                <span>Nombre</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" required />
              </label>
              <label className={s.field}>
                <span>Tu envío</span>
                <input type="text" name="message" defaultValue="" placeholder="Ruta, carga y urgencia" />
              </label>
              <button className={s.btn} type="submit">
                Pedir cotización
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>Lites Logistics LLC. Monterrey, Nuevo León.</p>
        <p>Foto: Unsplash.</p>
      </footer>
    </div>
  );
}
