import Image from "next/image";

import PreviewForm from "../shared/preview-form";
import { EMAIL, LOGO, OFFICE, PHONE, PHONE_2, PHONE_HREF, PILLARS, client, photo } from "./data";
import s from "./red.module.css";

/*
 * REF 2 — Red.
 *
 * "Conectamos a tu empresa con transportistas confiables": REF is the node
 * in the middle. The hero draws that network, your load on the left, REF in
 * the centre, a fan of carriers on the right for road, border and sea, with
 * freight pulsing along the lines. Below, the two worlds it connects, road
 * and sea, as photo spreads. A deep petrol ground with their sage as the
 * only light; Schibsted Grotesk.
 *
 *   ┌──────────────────────── petrol ─────────────────────────┐
 *   │ logo                                       [Cotiza]     │
 *   │ Conectamos tu carga con el transportista correcto.      │
 *   │  [Tu carga] ───── (REF) ─┬─ Transportista · terrestre    │
 *   │                          ├─ Transportista · cruce        │
 *   │                          └─ Naviera · marítimo           │
 *   ├── photo: two trailers | terrestre y cruce ──────────────┤
 *   ├── marítimo | photo: ship at the quay ───────────────────┤
 *   ├── pillars ───────────────────────────────────────────────┤
 *   │ contact                                                  │
 *   └──────────────────────────────────────────────────────────┘
 */

const CARRIERS = [
  { label: "Transportista", kind: "Terrestre nacional", y: 70 },
  { label: "Transportista", kind: "Cruce internacional", y: 170 },
  { label: "Transportista", kind: "Terrestre nacional", y: 270 },
  { label: "Naviera", kind: "Marítimo", y: 370 },
];

export default function Red() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#red">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="REF Logistics" width={LOGO.width} height={LOGO.height} priority />
        <a className={s.headerCta} href="#contacto">
          Cotiza ahora
        </a>
      </header>

      <main>
        <section id="red" className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroHead}>
            <h1 id="hero-title" className={s.title}>
              Conectamos tu carga con el transportista correcto.
            </h1>
            <p className={s.lede}>
              No somos dueños de camiones: elegimos de nuestra red al transportista confiable para cada carga y
              la controlamos hasta su destino.
            </p>
          </div>

          <figure className={s.network}>
            <svg
              viewBox="0 0 1000 440"
              role="img"
              aria-label="Tu carga se conecta, a través de REF, con transportistas terrestres, de cruce internacional y navieras"
            >
              {CARRIERS.map((c, i) => (
                <g key={i}>
                  <path className={s.link} d={`M520 220 C 640 220, 640 ${c.y}, 760 ${c.y}`} />
                  <path
                    className={s.pulse}
                    d={`M520 220 C 640 220, 640 ${c.y}, 760 ${c.y}`}
                    pathLength={1}
                    style={{ animationDelay: `${i * 0.6}s` }}
                  />
                </g>
              ))}
              <path className={s.link} d="M220 220 H 410" />
              <path className={s.pulse} d="M220 220 H 410" pathLength={1} />

              <g className={s.node}>
                <rect x="0" y="176" width="220" height="88" rx="14" />
                <text x="110" y="212" textAnchor="middle" className={s.nodeTitle}>
                  Tu carga
                </text>
                <text x="110" y="240" textAnchor="middle" className={s.nodeSub}>
                  qué, de dónde, a dónde
                </text>
              </g>

              <g className={s.hub}>
                <circle cx="480" cy="220" r="74" />
                <text x="480" y="214" textAnchor="middle" className={s.hubTitle}>
                  REF
                </text>
                <text x="480" y="242" textAnchor="middle" className={s.hubSub}>
                  elige y controla
                </text>
              </g>

              {CARRIERS.map((c, i) => (
                <g key={i} className={s.node}>
                  <rect x="760" y={c.y - 34} width="220" height="68" rx="12" />
                  <text x="780" y={c.y - 6} className={s.nodeTitle}>
                    {c.label}
                  </text>
                  <text x="780" y={c.y + 18} className={s.nodeSub}>
                    {c.kind}
                  </text>
                </g>
              ))}
            </svg>
          </figure>
        </section>

        <section className={s.spread} aria-labelledby="tierra-title">
          <div className={s.spreadPhoto}>
            <Image src={photo("traileres")} alt="Dos tráileres circulando por una autopista" fill sizes="(max-width: 56rem) 100vw, 55vw" />
          </div>
          <div className={s.spreadCopy}>
            <p className={s.mode}>Por tierra</p>
            <h2 id="tierra-title" className={s.h2}>
              Transporte terrestre nacional y cruce internacional
            </h2>
            <p>Carga por todo México y coordinación del cruce fronterizo con transportistas confiables.</p>
          </div>
        </section>

        <section className={s.spread} data-flip="" aria-labelledby="mar-title">
          <div className={s.spreadPhoto}>
            <Image src={photo("muelle")} alt="Un buque portacontenedores en el muelle, bajo las grúas" fill sizes="(max-width: 56rem) 100vw, 55vw" />
          </div>
          <div className={s.spreadCopy}>
            <p className={s.mode}>Por mar</p>
            <h2 id="mar-title" className={s.h2}>
              Transporte marítimo
            </h2>
            <p>Coordinamos tus embarques por mar y su conexión con el transporte terrestre.</p>
          </div>
        </section>

        <section className={s.why} aria-labelledby="enfoque-title">
          <div className={s.inner}>
            <h2 id="enfoque-title" className={s.h2}>
              {client.why.title}
            </h2>
            <ul className={s.pillars}>
              {PILLARS.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
                Optimiza tu flete hoy.
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Teléfonos</dt>
                  <dd>
                    <a href={PHONE_HREF}>{PHONE}</a> y {PHONE_2}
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
              done="Listo. En la web real, REF recibiría tu solicitud y te propondría transportista, ruta y costo."
            >
              <label className={s.field}>
                <span>Nombre y empresa</span>
                <input type="text" name="name" autoComplete="organization" required />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" required />
              </label>
              <label className={s.field}>
                <span>Tu operación</span>
                <input type="text" name="message" placeholder="Qué mueves, desde dónde y hacia dónde" />
              </label>
              <button className={s.btn} type="submit">
                Cotiza ahora
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>REF Logistics S.A. de C.V. Monterrey, Nuevo León.</p>
        <p>Fotos: Unsplash.</p>
      </footer>
    </div>
  );
}
