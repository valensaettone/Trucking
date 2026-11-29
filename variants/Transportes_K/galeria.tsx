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
import s from "./galeria.module.css";

/*
 * Variante 1 — Galería.
 *
 * The other two variants are night pages; this one is daylight and
 * editorial, the way a serious travel agency presents its destinations. The
 * venues themselves sell the trip, so the memorable thing is a strip of tall
 * venue photos in the hero that opens up the one you point at. Everything
 * else is quiet: white and light grey, Archivo set semi-condensed for
 * headings, the brand red used for actions and one full-width band with the
 * Google rating.
 *
 *   ┌──────────────────────── white ─────────────────────────┐
 *   │ logo                 Destinos  Cómo funciona  [Apartar]│
 *   │ Tu próximo concierto, desde Querétaro y San Juan…      │
 *   │ lede                                 [Apartar] 4.5 ★   │
 *   │ ┌──────────────┬───┬───┬───┬───┐  ← photo strip, the   │
 *   │ │  Palacio     │Aud│Are│Pep│Cor│    hovered one opens  │
 *   │ └──────────────┴───┴───┴───┴───┘                       │
 *   ├──────────────── grey: cómo funciona (4 steps) ─────────┤
 *   │ [photo CDMX]  Ciudad de México  venue list             │
 *   │ Cholula, Puebla  venue list  [photo pyramid]           │
 *   ├──────────────── red band: 4.5 ★, 744 reseñas ──────────┤
 *   │ Aparta tu lugar / ¿no está tu evento?   [form card]    │
 *   └────────────────────────────────────────────────────────┘
 */

const STRIP = VENUES.filter((v) =>
  ["palacio", "auditorio", "arena", "pepsi", "corona"].includes(v.photo),
);
const CDMX = VENUES.filter((v) => v.place === "Ciudad de México");
const CHOLULA = VENUES.filter((v) => v.place === "Cholula, Puebla");
const photo = (name: string) => `/clients/Transportes_K/venues/${name}.webp`;

const STEPS = [
  { title: "Elige tu evento", body: "Revisa la cartelera del mes: conciertos y festivales durante todo el año." },
  { title: "Aparta tu lugar", body: "Llámanos o escríbenos con el evento y tu punto de salida." },
  { title: "Sube a bordo", body: "Sales desde Querétaro o San Juan del Río, sin manejar." },
  { title: "Disfruta el show", body: "Llegas al recinto con tu grupo, sin buscar estacionamiento." },
];

export default function Galeria() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#destinos">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image
          className={s.logo}
          src="/clients/Transportes_K/logo.png"
          alt="Transportes K"
          width={272}
          height={34}
          priority
        />
        <nav className={s.nav} aria-label="Principal">
          <a href="#destinos">Destinos</a>
          <a href="#como">Cómo funciona</a>
          <a href="#reserva">Contacto</a>
        </nav>
        <a className={s.headerCta} href="#reserva">
          Apartar mi lugar
        </a>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroHead}>
            <h1 id="hero-title" className={s.title}>
              Tu próximo concierto, desde Querétaro y San Juan del Río.
            </h1>
            <div className={s.heroSide}>
              <p className={s.lede}>
                {SLOGAN}: te llevamos a los conciertos y festivales más
                esperados, sin manejar ni buscar estacionamiento.
              </p>
              <div className={s.actions}>
                <a className={s.btn} href="#reserva">
                  Apartar mi lugar
                </a>
                <p className={s.rating}>
                  <strong>{RATING.stars} ★</strong> {RATING.reviews} reseñas en Google
                </p>
              </div>
            </div>
          </div>

          <ul className={s.strip} aria-label="Algunos recintos de la cartelera">
            {STRIP.map((v, i) => (
              <li key={v.name} className={s.panel} tabIndex={0}>
                <Image
                  className={s.panelPhoto}
                  src={photo(v.photo)}
                  alt={v.alt}
                  fill
                  priority={i < 2}
                  sizes="(max-width: 48rem) 80vw, 50vw"
                />
                <span className={s.panelText}>
                  <span className={s.panelName}>{v.name}</span>
                  <span className={s.panelPlace}>
                    {v.kind === "festival" ? "Festival, " : ""}
                    {v.place}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="como" className={s.steps} aria-labelledby="como-title">
          <div className={s.inner}>
            <h2 id="como-title" className={s.h2}>
              Cómo funciona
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
          </div>
        </section>

        <section id="destinos" className={s.destinations} aria-labelledby="destinos-title">
          <div className={s.inner}>
            <h2 id="destinos-title" className={s.h2}>
              Destinos en cartelera
            </h2>

            <article className={s.dest}>
              <div className={s.destPhoto}>
                <Image
                  src={photo("auditorio")}
                  alt="Fachada del Auditorio Nacional"
                  fill
                  sizes="(max-width: 52rem) 100vw, 55vw"
                />
              </div>
              <div className={s.destCopy}>
                <h3 className={s.destTitle}>Ciudad de México</h3>
                <p>Los grandes escenarios de la capital, en la cartelera de todo el año.</p>
                <ul className={s.venueList}>
                  {CDMX.map((v) => (
                    <li key={v.name}>
                      <span>{v.name}</span>
                      {v.kind === "festival" && <span className={s.kind}>Festival</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className={s.dest} data-flip="">
              <div className={s.destPhoto}>
                <Image
                  src={photo("foro-cholula")}
                  alt="La Gran Pirámide de Cholula"
                  fill
                  sizes="(max-width: 52rem) 100vw, 55vw"
                />
              </div>
              <div className={s.destCopy}>
                <h3 className={s.destTitle}>Cholula, Puebla</h3>
                <p>Fuera de la capital, festivales como Tecate Comuna.</p>
                <ul className={s.venueList}>
                  {CHOLULA.map((v) => (
                    <li key={v.name}>
                      <span>{v.name}</span>
                      {v.kind === "festival" && <span className={s.kind}>Festival</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section className={s.band} aria-label="Calificación en Google">
          <div className={s.bandInner}>
            <p className={s.bandScore}>{RATING.stars}</p>
            <p className={s.bandText}>
              de 5 en Google, con {RATING.reviews} reseñas. Lo cuentan
              quienes ya viajaron con nosotros.
            </p>
          </div>
        </section>

        <section id="reserva" className={s.contact} aria-labelledby="reserva-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="reserva-title" className={s.h2}>
                Aparta tu lugar
              </h2>
              <p className={s.contactLede}>
                Cuéntanos a qué evento vas y desde dónde sales. Te confirmamos
                lugares y detalles del viaje. ¿No está tu evento en cartelera?
                Escríbelo igual: haremos lo posible por tenerlo.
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
              <div className={s.row}>
                <label className={s.field}>
                  <span>Nombre</span>
                  <input type="text" name="name" autoComplete="name" required />
                </label>
                <label className={s.field}>
                  <span>Teléfono</span>
                  <input type="tel" name="phone" autoComplete="tel" required />
                </label>
              </div>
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
              <button className={s.btn} type="submit">
                Apartar mi lugar
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.footInner}>
          <Image
            className={s.footLogo}
            src="/clients/Transportes_K/logo-light.png"
            alt="Transportes K"
            width={272}
            height={34}
          />
          <p>Querétaro, México.</p>
        </div>
        <p className={s.credits}>
          Fotos de Wikimedia Commons:{" "}
          {[...STRIP, ...VENUES.filter((v) => v.photo === "foro-cholula")]
            .map((v) => v.credit)
            .join("; ")}
          .
        </p>
      </footer>
    </div>
  );
}
