"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";

import {
  DEPARTURES,
  EMAIL,
  OFFICE,
  PHONE,
  PHONE_HREF,
  RATING,
  VENUES,
  type Departure,
} from "./data";
import s from "./boleto.module.css";

/*
 * Variante 2 — Boleto.
 *
 * The object every one of their customers already holds is a ticket. Here
 * the ticket is the interface: in the hero you pick where you leave from,
 * which venue and how many seats, and the stub's button carries that choice
 * into the booking form. The venue list below can also fill the ticket. The
 * page is a night stage (deep violet, one amber light), Bricolage Grotesque
 * throughout; perforations are the only structural device, used where
 * things tear apart.
 *
 *   ┌──────────────────── night stage ────────────────────┐
 *   │ logo                                  [Apartar]     │
 *   │ Tú pones el concierto.    ┌──────────────┬──────┐   │
 *   │ Nosotros, el camino.      │ Sales de  ○○ │ stub │   │
 *   │ 4.5 ★ 744 reseñas         │ Vas a  [▼]   │ [CTA]│   │
 *   │                           │ Lugares - 2 +│ |||| │   │
 *   │                           └──────────────┴──────┘   │
 *   ├─────────────────── en cartelera ────────────────────┤
 *   │ ┌─────────┐ ┌───┐ ┌───┐   spread of ticket stubs:   │
 *   │ │ Palacio │ └───┘ └───┘   featured red, festivals   │
 *   │ └─────────┘ ┌───┐ ┌───┐   amber, last one "pide tu  │
 *   │             └───┘ └───┘   evento"                   │
 *   ├────────── perforated band: 3 reasons ───────────────┤
 *   ├────────── amber: ¿no está tu evento? ───────────────┤
 *   │ Reserva: tu selección + nombre/teléfono [Apartar]   │
 *   └─────────────────────────────────────────────────────┘
 */

const OTHER = "Otro evento";

export default function Boleto() {
  const [from, setFrom] = useState<Departure>(DEPARTURES[0]);
  const [venue, setVenue] = useState(VENUES[0].name);
  const [seats, setSeats] = useState(2);
  const [sent, setSent] = useState(false);
  const ticketRef = useRef<HTMLDivElement>(null);
  const eventRef = useRef<HTMLInputElement>(null);

  const place = VENUES.find((v) => v.name === venue)?.place;

  const pick = (name: string) => {
    setVenue(name);
    ticketRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const askOther = () => {
    setVenue(OTHER);
    document.getElementById("reserva")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => eventRef.current?.focus({ preventScroll: true }), 500);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className={s.page}>
      <a className="skip-link" href="#cartelera">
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
          <a href="#cartelera">Cartelera</a>
          <a href="#reserva">Reservar</a>
          <a href={PHONE_HREF}>{PHONE}</a>
        </nav>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroCopy}>
            <h1 id="hero-title" className={s.title}>
              Tú pones el concierto. Nosotros, el camino.
            </h1>
            <p className={s.lede}>
              Viajes a los conciertos y festivales más esperados, con salida
              desde Querétaro y San Juan del Río. La experiencia comienza a
              bordo.
            </p>
            <p className={s.rating}>
              <strong>{RATING.stars} ★</strong> en Google, con {RATING.reviews} reseñas
            </p>
          </div>

          <div className={s.ticketWrap}>
            <div
              ref={ticketRef}
              className={s.ticket}
              role="group"
              aria-labelledby="ticket-title"
            >
              <div className={s.ticketMain}>
                <p id="ticket-title" className={s.ticketHead}>
                  Arma tu viaje
                </p>

                <fieldset className={s.toggle}>
                  <legend>Sales de</legend>
                  <div className={s.toggleOptions}>
                    {DEPARTURES.map((d) => (
                      <label key={d} className={s.toggleOption}>
                        <input
                          type="radio"
                          name="from"
                          value={d}
                          checked={from === d}
                          onChange={() => setFrom(d)}
                        />
                        <span>{d}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label className={s.ticketField}>
                  <span>Vas a</span>
                  <select value={venue} onChange={(e) => setVenue(e.target.value)}>
                    {VENUES.map((v) => (
                      <option key={v.name} value={v.name}>
                        {v.name}
                      </option>
                    ))}
                    <option value={OTHER}>{OTHER}</option>
                  </select>
                </label>

                <p className={s.destination} aria-live="polite" key={venue}>
                  <span className={s.destName}>{venue}</span>
                  <span className={s.destPlace}>
                    {place ? `${place}, desde ${from}` : `Dinos cuál, desde ${from}`}
                  </span>
                </p>

                <div className={s.seats}>
                  <span id="seats-label">Lugares</span>
                  <div className={s.stepper}>
                    <button
                      type="button"
                      onClick={() => setSeats((n) => Math.max(1, n - 1))}
                      aria-label="Un lugar menos"
                      disabled={seats <= 1}
                    >
                      −
                    </button>
                    <output aria-labelledby="seats-label">{seats}</output>
                    <button
                      type="button"
                      onClick={() => setSeats((n) => Math.min(20, n + 1))}
                      aria-label="Un lugar más"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className={s.stub}>
                <Image
                  className={s.stubLogo}
                  src="/clients/Transportes_K/logo-light.png"
                  alt=""
                  width={272}
                  height={34}
                />
                <a className={s.stubCta} href="#reserva">
                  Apartar {seats === 1 ? "mi lugar" : `${seats} lugares`}
                </a>
                <span className={s.barcode} aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <section id="cartelera" className={s.listing} aria-labelledby="cartelera-title">
          <div className={s.listingHead}>
            <h2 id="cartelera-title" className={s.h2}>
              En cartelera esta temporada
            </h2>
            <p>
              Los eventos se organizan por mes en la cartelera. Elige un
              recinto y lo pasamos a tu boleto.
            </p>
          </div>
          {/* A spread of ticket stubs: the first venue is the big one, the
              festivals are printed on amber, and the last stub asks for an
              event that is not listed. Each stub fills the hero ticket. */}
          <ul className={s.stubs}>
            {VENUES.map((v, i) => {
              const active = v.name === venue;
              return (
                <li
                  key={v.name}
                  className={s.stubItem}
                  data-kind={v.kind}
                  data-featured={i === 0 || undefined}
                  data-active={active || undefined}
                >
                  <button
                    type="button"
                    className={s.stubCard}
                    onClick={() => pick(v.name)}
                    aria-pressed={active}
                  >
                    <Image
                      className={s.stubPhoto}
                      src={`/clients/Transportes_K/venues/${v.photo}.webp`}
                      alt={v.alt}
                      fill
                      sizes={i === 0 ? "(max-width: 60rem) 100vw, 50vw" : "(max-width: 60rem) 50vw, 25vw"}
                    />
                    <span className={s.stubTop}>
                      {v.kind === "festival" && <span className={s.tag}>Festival</span>}
                    </span>
                    <span className={s.stubText}>
                      <span className={s.stubName}>{v.name}</span>
                      <span className={s.stubPlace}>{v.place}</span>
                    </span>
                    <span className={s.stubFoot}>
                      {active ? "En tu boleto ✓" : "Elegir este viaje"}
                    </span>
                  </button>
                </li>
              );
            })}
            <li className={s.stubItem} data-kind="other">
              <button type="button" className={s.stubCard} onClick={askOther}>
                <span className={s.stubTop} />
                <span className={s.stubText}>
                  <span className={s.stubPlace}>¿No lo ves aquí?</span>
                  <span className={s.stubName}>Pide tu evento</span>
                </span>
                <span className={s.stubFoot}>Escríbenos cuál</span>
              </button>
            </li>
          </ul>
          <p className={s.credits}>
            Fotos de Wikimedia Commons: {VENUES.map((v) => v.credit).join("; ")}.
          </p>
        </section>

        <section className={s.band} aria-label="Por qué viajar con Transportes K">
          <div className={s.bandItem}>
            <h3>Sin manejar</h3>
            <p>Llegas descansado, sin preocuparte por el volante ni por la carretera.</p>
          </div>
          <div className={s.bandItem}>
            <h3>Sin estacionamiento</h3>
            <p>Te dejamos en el recinto: nada de vueltas ni cobros por estacionar.</p>
          </div>
          <div className={s.bandItem}>
            <h3>Con tu grupo</h3>
            <p>Viajas con tus amigos y con la emoción desde que sales de casa.</p>
          </div>
        </section>

        <section className={s.request} aria-labelledby="pide-title">
          <h2 id="pide-title" className={s.h2}>
            ¿No está tu evento en cartelera?
          </h2>
          <p>Solicítalo y haremos lo posible por tenerlo en cartelera.</p>
          <button type="button" className={s.requestBtn} onClick={askOther}>
            Pedir mi evento
          </button>
        </section>

        <section id="reserva" className={s.booking} aria-labelledby="reserva-title">
          <div className={s.bookingCopy}>
            <h2 id="reserva-title" className={s.h2}>
              Aparta tu lugar
            </h2>
            <p>Déjanos tus datos y te llamamos para confirmar lugares y detalles del viaje.</p>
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

          <form className={s.form} onSubmit={onSubmit} aria-labelledby="reserva-title">
            <div className={s.summary}>
              <p className={s.summaryLabel}>Tu boleto</p>
              <p className={s.summaryValue}>
                {venue === OTHER ? "Otro evento" : venue}
              </p>
              <p className={s.summaryMeta}>
                Desde {from}, {seats === 1 ? "1 lugar" : `${seats} lugares`}
              </p>
            </div>
            {venue === OTHER && (
              <label className={s.field}>
                <span>¿Qué evento?</span>
                <input ref={eventRef} type="text" name="event" placeholder="Artista, recinto y fecha" />
              </label>
            )}
            <label className={s.field}>
              <span>Nombre</span>
              <input type="text" name="name" autoComplete="name" required />
            </label>
            <label className={s.field}>
              <span>Teléfono</span>
              <input type="tel" name="phone" autoComplete="tel" required />
            </label>
            <button type="submit" className={s.submit}>
              Apartar {seats === 1 ? "mi lugar" : `${seats} lugares`}
            </button>
            <p className={s.done} role="status" hidden={!sent}>
              {sent
                ? "Listo. En la web real, Transportes K recibiría tu solicitud y te llamaría para confirmar."
                : ""}
            </p>
          </form>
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
