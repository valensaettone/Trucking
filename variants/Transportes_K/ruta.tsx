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
import s from "./ruta.module.css";

/*
 * Variante 3 — Ruta.
 *
 * Their slogan says the experience starts on board, so this page is the
 * trip: you leave Querétaro as the sun goes down and scroll your way into
 * the night until you reach the venue. The hero is a dark sky with the last
 * glow on the horizon; below it the road runs down the page and a light
 * travels along it as you scroll (sticky, no script). Type is Geist only,
 * set tight and large, so the mood comes from the sky and the road, not
 * from decoration. Distances are road distances
 * from Querétaro, rounded and marked as approximate.
 *
 *   dusk ── La experiencia comienza a bordo.        (sun)
 *    │
 *    ●  km 0     Querétaro            primer punto de salida
 *    ●  ≈ km 50  San Juan del Río     segundo punto de salida
 *    ┊           En el camino         sin manejar, con tu grupo
 *    ●  ≈ km 210 Ciudad de México     Palacio, Auditorio, Arena…
 *    ●  ≈ km 340 Cholula, Puebla      Tecate Comuna, Foro Cholula
 *   night ── 4.5 ★ · ¿No está tu evento? · Aparta tu lugar
 */

const CDMX = VENUES.filter((v) => v.place === "Ciudad de México");
const CHOLULA = VENUES.filter((v) => v.place === "Cholula, Puebla");

/** The two departure towns: Wikimedia Commons photos, like the venues. */
const TOWNS: Record<string, { alt: string; credit: string }> = {
  queretaro: {
    alt: "Los arcos del acueducto de Querétaro iluminados de noche",
    credit: "Acueducto de Querétaro, César Iván Mercado Aguirre, CC BY-SA 4.0",
  },
  "san-juan-del-rio": {
    alt: "La Plaza de la Independencia de San Juan del Río",
    credit: "Plaza de la Independencia, Michael Russell, CC BY-SA 3.0",
  },
};

const info = (n: string) => TOWNS[n] ?? VENUES.find((v) => v.photo === n)!;

/** Photos by file name in `public/clients/Transportes_K/venues/`. */
const pics = (...names: string[]) =>
  names.map((n) => ({ src: `/clients/Transportes_K/venues/${n}.webp`, alt: info(n).alt }));

/** Licence credits for every photo on the page, as Commons requires. */
const CREDITS = ["queretaro", "san-juan-del-rio", "palacio", "auditorio", "arena", "foro-cholula"].map(
  (n) => info(n).credit,
);

type Stop = {
  km: string;
  place: string;
  title: string;
  body: string;
  venues?: string[];
  /** Photos of the stop, from `public/clients/Transportes_K/venues/`. */
  photos?: { src: string; alt: string }[];
  /** A stretch of road rather than a town: no marker. */
  road?: boolean;
};

const STOPS: Stop[] = [
  {
    km: "km 0",
    place: "Querétaro",
    title: "Subes a bordo",
    body: "Primer punto de salida. Nuestra oficina está en Plaza Centro Sur, por si quieres apartar en persona.",
    photos: pics("queretaro"),
  },
  {
    km: "≈ km 50",
    place: "San Juan del Río",
    title: "Segundo punto de salida",
    body: "Si te queda más cerca, abordas aquí y te unes al viaje.",
    photos: pics("san-juan-del-rio"),
  },
  {
    km: "",
    place: "En el camino",
    title: "El concierto empieza aquí",
    body: "Sin manejar, sin buscar estacionamiento y con tu grupo. Para cuando llegas, la emoción ya va a bordo.",
    road: true,
  },
  {
    km: "≈ km 210",
    place: "Ciudad de México",
    title: "Llegas al recinto",
    body: "Los grandes escenarios de la capital, en la cartelera de todo el año.",
    venues: CDMX.map((v) => v.name),
    photos: pics("palacio", "auditorio", "arena"),
  },
  {
    km: "≈ km 340",
    place: "Cholula, Puebla",
    title: "Y fuera de la capital",
    body: "Festivales como Tecate Comuna, en Foro Cholula.",
    venues: CHOLULA.map((v) => v.name),
    photos: pics("foro-cholula"),
  },
];

export default function Ruta() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#ruta">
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
          <a href="#ruta">La ruta</a>
          <a href="#reserva">Reservar</a>
        </nav>
        <a className={s.headerCta} href={PHONE_HREF}>
          {PHONE}
        </a>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <span className={s.sun} aria-hidden="true" />
          <div className={s.heroCopy}>
            <h1 id="hero-title" className={s.title}>
              {SLOGAN}.
            </h1>
            <p className={s.lede}>
              Viajes a los conciertos y festivales más esperados, con salida
              desde Querétaro y San Juan del Río.
            </p>
            <div className={s.actions}>
              <a className={s.btn} href="#reserva">
                Aparta tu lugar
              </a>
              <a className={s.link} href="#ruta">
                Ver la ruta
              </a>
            </div>
          </div>
        </section>

        <section id="ruta" className={s.route} aria-labelledby="ruta-title">
          <h2 id="ruta-title" className={s.srOnly}>
            La ruta, de Querétaro al concierto
          </h2>
          <div className={s.routeInner}>
          <div className={s.track} aria-hidden="true">
            <span className={s.light} />
          </div>
          <ol className={s.stops}>
            {STOPS.map((stop) => (
              <li key={stop.place} className={s.stop} data-road={stop.road || undefined}>
                <p className={s.km}>{stop.km}</p>
                <div className={s.stopBody}>
                  <p className={s.place}>{stop.place}</p>
                  <h3 className={s.stopTitle}>{stop.title}</h3>
                  <p className={s.stopText}>{stop.body}</p>
                  {stop.photos && (
                    <div className={s.photos} data-count={stop.photos.length}>
                      {stop.photos.map((p) => (
                        <div key={p.src} className={s.photo}>
                          <Image
                            src={p.src}
                            alt={p.alt}
                            fill
                            sizes={
                              stop.photos!.length > 1
                                ? "(max-width: 40rem) 80vw, 18rem"
                                : "(max-width: 40rem) 90vw, 46rem"
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}
                  {stop.venues && (
                    <ul className={s.venues}>
                      {stop.venues.map((v) => (
                        <li key={v}>{v}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
          </div>
        </section>

        <section className={s.night} aria-labelledby="noche-title">
          <div className={s.nightInner}>
          <h2 id="noche-title" className={s.nightTitle}>
            Lo cuentan quienes ya viajaron.
          </h2>
          <p className={s.score}>
            <span className={s.scoreBig}>{RATING.stars}</span>
            <span>
              de 5 en Google
              <br />
              con {RATING.reviews} reseñas
            </span>
          </p>
          <div className={s.ask}>
            <p className={s.askTitle}>¿No está tu evento en cartelera?</p>
            <p>Solicítalo y haremos lo posible por tenerlo. La cartelera se organiza por mes, durante todo el año.</p>
          </div>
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
            <fieldset className={s.choice}>
              <legend>Sales de</legend>
              {DEPARTURES.map((d, i) => (
                <label key={d}>
                  <input type="radio" name="from" value={d} defaultChecked={i === 0} />
                  <span>{d}</span>
                </label>
              ))}
            </fieldset>
            <button className={s.submit} type="submit">
              Apartar mi lugar
            </button>
          </PreviewForm>
          </div>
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
        <p className={s.credits}>Fotos de Wikimedia Commons: {CREDITS.join("; ")}.</p>
      </footer>
    </div>
  );
}
