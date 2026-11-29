"use client";

import Image from "next/image";
import { useState } from "react";

import PreviewForm from "../shared/preview-form";
import { EMAIL, FEATURE, LANES, LOGO, OFFICE, PHONE, PHONE_HREF, SERVICES, UNITS, WHY, client, photo } from "./data";
import s from "./flota.module.css";

/*
 * DASA 1 — Flota.
 *
 * DASA's pitch is its own fleet, "de 1 tonelada a cajas de 53′". So the
 * hero is the fleet: pick a unit and see it drawn to scale on a ruler in
 * metres, next to a photo (their own 1-tonne truck, with their logo, for
 * the light unit). The selection carries into the quote. Concrete grey and
 * white like a yard, their red for the drawing and the actions, Archivo set
 * wide and heavy like the lettering on a trailer.
 *
 *   ┌──────────────────────── concrete ───────────────────────┐
 *   │ logo                                       [Cotizar]    │
 *   │ Fletes directos desde Monterrey a todo México           │
 *   │ [1 t] [48′] [53′]                ┌ photo of the unit ┐  │
 *   │ ▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭ (to scale)       │                   │  │
 *   │ 0 m ─── 5 ─── 10 ─── 15            └───────────────────┘  │
 *   ├── corridors: six lanes with km ─────────────────────────┤
 *   ├── services ─────────────────────────────────────────────┤
 *   ├── red band: automotive and industrial ─────────────────┤
 *   │ quote (carries the unit) · contact                      │
 *   └──────────────────────────────────────────────────────────┘
 */

const RULER = 17; // metres shown on the ruler

type Unit = (typeof UNITS)[number];

function Drawing({ unit }: { unit: Unit }) {
  const W = 1000;
  const px = (m: number) => (m / RULER) * (W - 40);
  const len = px(unit.meters);
  const light = unit.id === "ligera";
  const cab = light ? len * 0.42 : px(2.4);
  const body = len - cab;
  const y = 40;
  const h = light ? 70 : 120;

  return (
    <svg className={s.drawing} viewBox={`0 0 ${W} 230`} role="img" aria-label={`${unit.name}, unos ${unit.meters} m de largo`}>
      {/* body / box */}
      <rect className={s.box} x={20} y={y + (light ? 50 : 0)} width={body} height={light ? 40 : h} rx={4} />
      {/* cab */}
      <path
        className={s.cab}
        d={`M${20 + body + 6} ${y + (light ? 30 : 20)} h${cab * 0.55} l${cab * 0.38} ${light ? 40 : 45} v${light ? 40 : 55} h-${cab * 0.93} z`}
      />
      {/* wheels */}
      {(light ? [0.18, 0.82] : [0.08, 0.15, 0.78, 0.9]).map((f) => (
        <circle key={f} className={s.wheel} cx={20 + len * f} cy={y + h + 18} r={light ? 15 : 17} />
      ))}
      {/* ruler */}
      <line className={s.ground} x1={20} x2={W - 20} y1={200} y2={200} />
      {[0, 5, 10, 15].map((m) => (
        <g key={m}>
          <line className={s.tick} x1={20 + px(m)} x2={20 + px(m)} y1={194} y2={206} />
          <text className={s.tickLabel} x={20 + px(m)} y={226} textAnchor="middle">
            {m} m
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function Flota() {
  const [unit, setUnit] = useState<Unit>(UNITS[2]);

  return (
    <div className={s.page}>
      <a className="skip-link" href="#flota">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="Transportes DASA" width={LOGO.width} height={LOGO.height} priority />
        <nav className={s.nav} aria-label="Principal">
          <a href="#rutas">Rutas</a>
          <a href="#servicios">Servicios</a>
          <a href="#operadores">Operadores</a>
        </nav>
        <a className={s.headerCta} href="#cotiza">
          Cotizar flete
        </a>
      </header>

      <main>
        <section id="flota" className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroHead}>
            <h1 id="hero-title" className={s.title}>
              Fletes directos desde Monterrey a todo México
            </h1>
            <p className={s.lede}>
              Flota propia, de unidades de 1 tonelada a cajas de 53′. Elige la unidad para tu carga.
            </p>
          </div>

          <div className={s.config}>
            <div className={s.picker}>
              <div className={s.units} role="radiogroup" aria-label="Unidad">
                {UNITS.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    role="radio"
                    aria-checked={unit.id === u.id}
                    className={s.unitBtn}
                    onClick={() => setUnit(u)}
                  >
                    <span className={s.unitShort}>{u.short}</span>
                    <span className={s.unitName}>{u.name}</span>
                  </button>
                ))}
              </div>
              <Drawing unit={unit} />
              <p className={s.unitUse} aria-live="polite">
                <strong>{unit.name}.</strong> {unit.use} Unos {unit.meters.toString().replace(".", ",")} m de largo.
              </p>
            </div>

            <figure className={s.photo}>
              <Image
                key={unit.photo}
                src={photo(unit.photo)}
                alt={unit.alt}
                fill
                priority
                sizes="(max-width: 60rem) 100vw, 40vw"
              />
              <figcaption>{unit.own ? "Una unidad de nuestra flota" : "Equipo de 48′ y 53′"}</figcaption>
            </figure>
          </div>
        </section>

        <section id="rutas" className={s.lanes} aria-labelledby="rutas-title">
          <div className={s.inner}>
            <h2 id="rutas-title" className={s.h2}>
              Seis corredores, salida directa
            </h2>
            <ul className={s.laneList}>
              {LANES.map((l) => (
                <li key={l.city}>
                  <span className={s.laneRegion}>{l.region}</span>
                  <span className={s.laneCity}>{l.city}</span>
                  <span className={s.laneKm}>≈ {l.km.toLocaleString("es-MX")} km</span>
                </li>
              ))}
            </ul>
            <p className={s.note}>Distancias aproximadas por carretera desde Monterrey.</p>
          </div>
        </section>

        <section id="servicios" className={s.services} aria-labelledby="servicios-title">
          <div className={s.inner}>
            <h2 id="servicios-title" className={s.h2}>
              Lo que movemos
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

        <section className={s.band} aria-labelledby="band-title">
          <div className={s.bandPhoto}>
            <Image src={photo("ensamble")} alt="Una línea de ensamble con brazos robóticos" fill sizes="(max-width: 60rem) 100vw, 50vw" />
          </div>
          <div className={s.bandCopy}>
            <h2 id="band-title" className={s.bandTitle}>
              {FEATURE.title}
            </h2>
            <p>{FEATURE.body}</p>
          </div>
        </section>

        <section id="operadores" className={s.join} aria-labelledby="operadores-title">
          <div className={s.inner}>
            <h2 id="operadores-title" className={s.h2}>
              ¿Eres operador? Tu próximo viaje sale de Monterrey.
            </h2>
            <p className={s.joinLede}>{client.join?.lede}</p>
            <a className={s.ghost} href={PHONE_HREF}>
              Llámanos al {PHONE}
            </a>
          </div>
        </section>

        <section id="cotiza" className={s.contact} aria-labelledby="cotiza-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="cotiza-title" className={s.h2}>
                Cotiza tu flete hoy.
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Teléfono y WhatsApp</dt>
                  <dd>
                    <a href={PHONE_HREF}>{PHONE}</a>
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
              labelledBy="cotiza-title"
              done="Listo. En la web real, DASA recibiría tu solicitud y te respondería con la unidad y la tarifa."
            >
              <p className={s.chosen}>
                Unidad: <strong>{unit.name}</strong>
              </p>
              <label className={s.field}>
                <span>Destino</span>
                <select name="destino" defaultValue="Querétaro">
                  {LANES.map((l) => (
                    <option key={l.city}>{l.city}</option>
                  ))}
                  <option>Otro destino</option>
                </select>
              </label>
              <label className={s.field}>
                <span>Nombre</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" required />
              </label>
              <button className={s.btn} type="submit">
                Cotizar flete
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>Transportes DASA. Monterrey, Nuevo León.</p>
        <p>{WHY.title}</p>
      </footer>
    </div>
  );
}
