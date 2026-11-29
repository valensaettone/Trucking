import Image from "next/image";

import PreviewForm from "../shared/preview-form";
import { EMAIL, LOGO, OFFICE, PHONE, PHONE_2, PHONE_HREF, SERVICES, client, photo } from "./data";
import s from "./nombre.module.css";

/*
 * REF 3 — Nombre.
 *
 * Their name is their promise: Reliable, Efficient, Freight. This one is
 * editorial and typographic, three giant letters in a row, each opening a
 * spread that proves the word with a photograph (the REF trailer, a port
 * crane, two trailers on the highway). Warm white and their sage, petrol for
 * type, Schibsted Grotesk set very large.
 *
 *   ┌──────────────────────── light ───────────────────────────┐
 *   │ logo                                         [Cotiza]    │
 *   │   R          E          F                                │
 *   │ eliable   fficient   reight     (giant, the words small) │
 *   │ lede                                                     │
 *   ├── R | photo: REF trailer | confiable ────────────────────┤
 *   ├── E | eficiente | photo: crane ──────────────────────────┤
 *   ├── F | photo: trailers | carga ───────────────────────────┤
 *   ├── services list ─────────────────────────────────────────┤
 *   │ contact                                                  │
 *   └──────────────────────────────────────────────────────────┘
 */

const WORDS = [
  {
    letter: "R",
    word: "Reliable",
    es: "Confiable",
    photo: "campos-ref",
    alt: "Vista aérea de un tráiler con el logo de REF en una carretera entre campos",
    title: "Transportistas confiables para tu mercancía",
    body: "Una red de transportistas elegidos por la seguridad y el costo de tu operación.",
  },
  {
    letter: "E",
    word: "Efficient",
    es: "Eficiente",
    photo: "gruas",
    alt: "Grúas portuarias contra el cielo",
    title: "Costos y tiempos optimizados",
    body: "Nos enfocamos en optimizar costos logísticos y mejorar tiempos de entrega en cada carga.",
  },
  {
    letter: "F",
    word: "Freight",
    es: "Carga",
    photo: "traileres",
    alt: "Dos tráileres circulando por una autopista",
    title: "Por tierra y por mar, dentro y fuera de México",
    body: "Terrestre nacional, cruce internacional y marítimo, con control de la asignación a la entrega.",
  },
];

export default function Nombre() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#nombre">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="REF Logistics" width={LOGO.width} height={LOGO.height} priority />
        <a className={s.headerCta} href="#contacto">
          Cotiza ahora
        </a>
      </header>

      <main>
        <section id="nombre" className={s.hero} aria-labelledby="hero-title">
          <h1 id="hero-title" className={s.letters}>
            {WORDS.map((w) => (
              <span key={w.letter} className={s.letterBlock}>
                <span className={s.letter} aria-hidden="true">
                  {w.letter}
                </span>
                <span className={s.word}>{w.word}</span>
              </span>
            ))}
          </h1>
          <p className={s.lede}>
            Conectamos a tu empresa con transportistas confiables para mover tu mercancía de forma segura,
            eficiente y rentable, desde Monterrey.
          </p>
        </section>

        {WORDS.map((w, i) => (
          <section key={w.letter} className={s.spread} data-flip={i % 2 === 1 || undefined} aria-labelledby={`w-${w.letter}`}>
            <span className={s.bigLetter} aria-hidden="true">
              {w.letter}
            </span>
            <div className={s.spreadPhoto}>
              <Image src={photo(w.photo)} alt={w.alt} fill sizes="(max-width: 56rem) 100vw, 50vw" />
            </div>
            <div className={s.spreadCopy}>
              <p className={s.es}>
                {w.word}: {w.es.toLowerCase()}
              </p>
              <h2 id={`w-${w.letter}`} className={s.h2}>
                {w.title}
              </h2>
              <p>{w.body}</p>
            </div>
          </section>
        ))}

        <section className={s.services} aria-labelledby="servicios-title">
          <div className={s.inner}>
            <h2 id="servicios-title" className={s.h2}>
              Cuatro servicios, un objetivo: tu carga a tiempo y al mejor costo.
            </h2>
            <ol className={s.serviceList}>
              {SERVICES.map((sv) => (
                <li key={sv.title}>
                  <h3>{sv.title}</h3>
                  <p>{sv.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
                Cotiza hoy mismo.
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
