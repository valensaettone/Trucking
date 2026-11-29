import Image from "next/image";

import PreviewForm from "../shared/preview-form";
import { EMAIL, FEATURE, JOIN, LANES, LOGO, LOGO_LIGHT, OFFICE, PHONE, PHONE_HREF, WHY, client, photo } from "./data";
import s from "./planta.module.css";

/*
 * DASA 3 — Planta.
 *
 * DASA's specialty is the manufacturing floor: automotive and industrial
 * components that a plant is waiting for. This one is editorial and led by
 * photographs: it opens on an assembly line, shows their own unit with
 * their logo, and gives their motto ("Individualmente somos gota. Juntos,
 * somos océanos.") the space a company motto deserves. Cool white, ink,
 * their red as a thin rule and the actions; Archivo at normal width, so it
 * reads calmer than the other two.
 *
 *   ┌ full-bleed assembly line ──────────────────────────────┐
 *   │ logo                                       [Cotizar]   │
 *   │ Carga automotriz e industrial, directo desde Monterrey │
 *   ├── their own unit (photo) | flota propia, 1 t a 53′ ───┤
 *   ├── motto, set large ───────────────────────────────────┤
 *   ├── photo band: tractocamión | the six corridors ───────┤
 *   ├── operators ───────────────────────────────────────────┤
 *   │ contact                                                │
 *   └────────────────────────────────────────────────────────┘
 */

export default function Planta() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#flota">
        Saltar al contenido
      </a>

      <section className={s.hero} aria-labelledby="hero-title">
        <Image
          className={s.heroPhoto}
          src={photo("ensamble")}
          alt="Una línea de ensamble automotriz con brazos robóticos"
          fill
          priority
          sizes="100vw"
        />
        <header className={s.header}>
          <Image
            className={s.logo}
            src={LOGO_LIGHT.src}
            alt="Transportes DASA"
            width={LOGO_LIGHT.width}
            height={LOGO_LIGHT.height}
            priority
          />
          <a className={s.headerCta} href="#contacto">
            Cotizar envío
          </a>
        </header>
        <div className={s.heroCopy}>
          <p className={s.kicker}>Monterrey, Nuevo León</p>
          <h1 id="hero-title" className={s.title}>
            Carga automotriz e industrial, directo desde Monterrey.
          </h1>
          <p className={s.lede}>{FEATURE.body}</p>
        </div>
      </section>

      <main>
        <section id="flota" className={s.own} aria-labelledby="flota-title">
          <figure className={s.ownPhoto}>
            <Image
              src={photo("propio")}
              alt="Una camioneta de 1 tonelada de Transportes DASA, con su logo en la puerta"
              fill
              sizes="(max-width: 56rem) 100vw, 55vw"
            />
            <figcaption>Una de nuestras unidades</figcaption>
          </figure>
          <div className={s.ownCopy}>
            <h2 id="flota-title" className={s.h2}>
              Flota propia: la capacidad no depende de terceros.
            </h2>
            <dl className={s.facts}>
              <div>
                <dt>De 1 t a 53′</dt>
                <dd>Unidades ligeras y cajas de 48′ y 53′.</dd>
              </div>
              <div>
                <dt>Sin transbordos</dt>
                <dd>Salidas directas desde Monterrey a cualquier punto de México.</dd>
              </div>
              <div>
                <dt>Aduana de Monterrey</dt>
                <dd>Acceso para tus importaciones y exportaciones.</dd>
              </div>
              <div>
                <dt>Servicio aéreo</dt>
                <dd>Cuando el tiempo manda, coordinamos tu envío por aire.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={s.motto} aria-label="Nuestro lema">
          <blockquote>
            <p>{WHY.title}</p>
          </blockquote>
          <p className={s.mottoLede}>{WHY.lede}</p>
        </section>

        <section className={s.corridors} aria-labelledby="rutas-title">
          <div className={s.corridorsPhoto}>
            <Image src={photo("tractocamion")} alt="Un tractocamión con su caja en carretera" fill sizes="(max-width: 56rem) 100vw, 55vw" />
          </div>
          <div className={s.corridorsCopy}>
            <h2 id="rutas-title" className={s.h2}>
              Rutas constantes donde se mueve la industria
            </h2>
            <ul className={s.laneList}>
              {LANES.map((l) => (
                <li key={l.city}>
                  <span>{l.city}</span>
                  <span className={s.laneRegion}>{l.region}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.join} aria-labelledby="operadores-title">
          <div className={s.inner}>
            <h2 id="operadores-title" className={s.h2}>
              {JOIN.title}
            </h2>
            <ul className={s.perks}>
              {JOIN.perks.map((p) => (
                <li key={p.term}>
                  <h3>{p.term}</h3>
                  <p>{p.detail}</p>
                </li>
              ))}
            </ul>
            <a className={s.ghost} href={PHONE_HREF}>
              {JOIN.cta}: {PHONE}
            </a>
          </div>
        </section>

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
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
              labelledBy="contacto-title"
              done="Listo. En la web real, DASA recibiría tu solicitud y te respondería con la unidad y la tarifa."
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
                <span>Origen, destino y carga</span>
                <input type="text" name="message" placeholder="Monterrey a Querétaro, componentes" />
              </label>
              <button className={s.btn} type="submit">
                Cotizar envío
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <Image className={s.footLogo} src={LOGO.src} alt="Transportes DASA" width={LOGO.width} height={LOGO.height} />
        <p>Monterrey, Nuevo León. Fotos: Transportes DASA y Unsplash.</p>
      </footer>
    </div>
  );
}
