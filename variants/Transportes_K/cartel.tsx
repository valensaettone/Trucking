import Image from "next/image";

import PreviewForm from "../shared/preview-form";
import {
  DEPARTURES,
  EMAIL,
  OFFICE,
  PHONE,
  PHONE_HREF,
  RATING,
  SLOGAN,
  VENUES,
} from "./data";
import s from "./cartel.module.css";

/*
 * Variante 1 — Cartel.
 *
 * Transportes K sells nights out, and the most recognisable object of that
 * world is the gig poster: a screen print on coloured stock with the line-up
 * stacked by size. The whole page is printed on their red, in black and white
 * ink only, with Anton for the display type and a slight misregistration on
 * the headline. The memorable thing is the line-up of their real venues;
 * everything else stays plain and square.
 *
 *   ┌──────────────── red stock ────────────────┐
 *   │ logo                         [Apartar]    │
 *   │        Transportes K presenta             │
 *   │     LA EXPERIENCIA COMIENZA A BORDO       │
 *   │   PALACIO DE LOS DEPORTES ★ AUDITORIO …   │  ← line-up, 3 tiers
 *   │        Arena CDMX ★ Pepsi Center …        │
 *   │   Salidas desde Querétaro y SJR  [CTA]  (4.5★)
 *   ├──────────────── black stock ──────────────┤
 *   │  1 Elige   2 Aparta   3 Sube   4 Disfruta │  ← a real sequence
 *   ├──────────────── red stock ────────────────┤
 *   │  QUERÉTARO          │  SAN JUAN DEL RÍO   │  ← double bill
 *   ├──────────────── white stock ──────────────┤
 *   │  ¿NO ESTÁ TU EVENTO?                      │
 *   ├──────────────── black stock ──────────────┤
 *   │  APARTA TU LUGAR        [form]            │
 *   └───────────────────────────────────────────┘
 */

const TIERS = [VENUES.slice(0, 2), VENUES.slice(2, 5), VENUES.slice(5)];

const STEPS = [
  { title: "Elige tu evento", body: "Revisa la cartelera del mes: conciertos y festivales durante todo el año." },
  { title: "Aparta tu lugar", body: "Llámanos o escríbenos con el evento y tu punto de salida." },
  { title: "Sube a bordo", body: "Sales desde Querétaro o San Juan del Río, sin manejar." },
  { title: "Vive el show", body: "Llegas al recinto con tu grupo, sin buscar estacionamiento." },
];

export default function Cartel() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#como">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image
          className={s.logo}
          src="/clients/Transportes_K/logo-light.png"
          alt="Transportes K"
          width={272}
          height={34}
          priority
        />
        <nav className={s.nav} aria-label="Principal">
          <a href="#como">Cómo funciona</a>
          <a href="#salidas">Salidas</a>
          <a href="#reserva">Contacto</a>
        </nav>
        <a className={s.headerCta} href="#reserva">
          Apartar mi lugar
        </a>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <p className={s.presents}>Transportes K presenta</p>
          <h1 id="hero-title" className={s.title}>
            {SLOGAN}
          </h1>

          <ul className={s.lineup} aria-label="Recintos y festivales de la cartelera">
            {TIERS.map((tier, i) => (
              <li key={i} className={s.tier} data-tier={i + 1}>
                {tier.map((v, j) => (
                  <span key={v.name} className={s.act}>
                    {j > 0 && (
                      <span className={s.star} aria-hidden="true">
                        ★
                      </span>
                    )}
                    {v.name}
                  </span>
                ))}
              </li>
            ))}
          </ul>

          <div className={s.heroFoot}>
            <p className={s.departs}>
              Salidas desde <strong>Querétaro</strong> y <strong>San Juan del Río</strong>
            </p>
            <div className={s.actions}>
              <a className={s.btnInk} href="#reserva">
                Apartar mi lugar
              </a>
              <a className={s.btnLine} href={PHONE_HREF}>
                Llamar al {PHONE}
              </a>
            </div>
          </div>

          <p className={s.sticker}>
            <span className={s.stickerBig}>{RATING.stars} ★</span>
            <span>{RATING.reviews} reseñas en Google</span>
          </p>
        </section>

        <section id="como" className={s.steps} aria-labelledby="como-title">
          <h2 id="como-title" className={s.h2}>
            Así de fácil
          </h2>
          <ol className={s.stepList}>
            {STEPS.map((step, i) => (
              <li key={step.title} className={s.step}>
                <span className={s.stepNum} aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="salidas" className={s.bill} aria-labelledby="salidas-title">
          <h2 id="salidas-title" className={s.billTitle}>
            Dos puntos de salida
          </h2>
          <div className={s.billGrid}>
            <div className={s.billCity}>
              <p className={s.city}>Querétaro</p>
              <p>Abordas cerca de nuestra oficina en Plaza Centro Sur.</p>
            </div>
            <div className={s.billCity}>
              <p className={s.city}>San Juan del Río</p>
              <p>Un segundo punto de salida, más cerca de ti.</p>
            </div>
          </div>
        </section>

        <section className={s.request} aria-labelledby="pide-title">
          <h2 id="pide-title" className={s.requestTitle}>
            ¿No está tu evento en cartelera?
          </h2>
          <div className={s.requestBody}>
            <p>
              Dinos a qué concierto quieres ir y haremos lo posible por
              tenerlo en la cartelera.
            </p>
            <a className={s.btnRed} href="#reserva">
              Pedir mi evento
            </a>
          </div>
        </section>

        <section id="reserva" className={s.contact} aria-labelledby="reserva-title">
          <div className={s.contactCopy}>
            <h2 id="reserva-title" className={s.h2}>
              Aparta tu lugar
            </h2>
            <p className={s.lede}>
              Cuéntanos a qué evento vas y desde dónde sales. Te confirmamos
              lugares y detalles del viaje.
            </p>
            <dl className={s.details}>
              <div>
                <dt>Teléfono</dt>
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
            labelledBy="reserva-title"
            done="Listo. En la web real, Transportes K recibiría tu solicitud y te llamaría para confirmar."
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
              <span>Evento</span>
              <input type="text" name="event" placeholder="Artista, recinto o fecha" />
            </label>
            <label className={s.field}>
              <span>Sales de</span>
              <select name="from" defaultValue={DEPARTURES[0]}>
                {DEPARTURES.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>
            <button className={s.submit} type="submit">
              Apartar mi lugar
            </button>
          </PreviewForm>
        </section>
      </main>

      <footer className={s.footer}>
        <Image
          className={s.footLogo}
          src="/clients/Transportes_K/logo-light.png"
          alt="Transportes K"
          width={272}
          height={34}
        />
        <p>Querétaro, México.</p>
      </footer>
    </div>
  );
}
