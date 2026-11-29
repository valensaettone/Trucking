import Image from "next/image";

import PreviewForm from "../shared/preview-form";
import { JOIN, LOGO, LOGO_LIGHT, OFFICE, PHONE, PHONE_HREF, UNITS, WHY, client, photo } from "./data";
import s from "./frontera.module.css";

/*
 * MN 3 — Frontera.
 *
 * MN is a Tijuana company that has served the city's maquiladoras for 20
 * years and moves freight across the border with CTPAT FAST. This one is
 * the city: it opens on the Arco de Tijuana at dusk, then tells the border
 * story in large condensed type, the fleet as a roll call of units, and a
 * night road for the 24-hour promise. Teal and dusk pink from the photo,
 * their red for actions; Barlow Condensed set very large.
 *
 *   ┌ full-bleed: Arco de Tijuana ───────────────────────────┐
 *   │ logo                                    [664 …]        │
 *   │ TIJUANA. 20 AÑOS.                                      │
 *   ├── cruce: CTPAT FAST explained | photo night road ──────┤
 *   ├── roll call: TRACTOCAMIÓN · TRÁILER · RABÓN … ─────────┤
 *   ├── why: 4 pillars ───────────────────────────────────────┤
 *   ├── operators ────────────────────────────────────────────┤
 *   │ contact                                                 │
 *   └─────────────────────────────────────────────────────────┘
 */

export default function Frontera() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#cruce">
        Saltar al contenido
      </a>

      <section className={s.hero} aria-labelledby="hero-title">
        <Image
          className={s.heroPhoto}
          src={photo("tijuana")}
          alt="El Arco de Tijuana al atardecer, sobre la Avenida Revolución"
          fill
          priority
          sizes="100vw"
        />
        <header className={s.header}>
          <Image className={s.logo} src={LOGO_LIGHT.src} alt="MN Trucking" width={LOGO_LIGHT.width} height={LOGO_LIGHT.height} priority />
          <a className={s.phone} href={PHONE_HREF}>
            {PHONE}
          </a>
        </header>
        <div className={s.heroCopy}>
          <h1 id="hero-title" className={s.title}>
            <span>Tijuana.</span> <span>20 años.</span>
          </h1>
          <p className={s.lede}>
            Almacenaje y transporte de carga para la industria maquiladora de la región, con certificación
            CTPAT FAST y las 24 horas del día.
          </p>
        </div>
      </section>

      <main>
        <section id="cruce" className={s.cross} aria-labelledby="cruce-title">
          <div className={s.crossCopy}>
            <p className={s.kicker}>Fletes internacionales</p>
            <h2 id="cruce-title" className={s.h2}>
              Del otro lado de la línea, con los permisos en regla.
            </h2>
            <p>
              Permisos y licencias para el traslado internacional de tu mercancía, con certificación CTPAT
              FAST, rastreo satelital y circuito cerrado de TV en nuestras unidades.
            </p>
            <ul className={s.marks}>
              <li>CTPAT FAST</li>
              <li>Rastreo satelital</li>
              <li>CCTV</li>
              <li>Aseguranza</li>
            </ul>
          </div>
          <div className={s.crossPhoto}>
            <Image src={photo("noche")} alt="Un camión de carga en carretera de noche, con los faros encendidos" fill sizes="(max-width: 56rem) 100vw, 45vw" />
          </div>
        </section>

        <section className={s.roll} aria-labelledby="flota-title">
          <h2 id="flota-title" className={s.rollTitle}>
            Nuestra flota
          </h2>
          <ul className={s.rollList}>
            {UNITS.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
          <p className={s.rollNote}>Para fletes nacionales, internacionales, mudanzas y servicio exprés.</p>
        </section>

        <section className={s.why} aria-labelledby="nosotros-title">
          <div className={s.inner}>
            <h2 id="nosotros-title" className={s.h2}>
              {WHY.title}
            </h2>
            <ul className={s.pillars}>
              {WHY.pillars.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.join} aria-labelledby="operadores-title">
          <div className={s.joinPhoto}>
            <Image src={photo("bodega-mn")} alt="La bodega de MN Trucking con su logo en la pared" fill sizes="(max-width: 56rem) 100vw, 45vw" />
          </div>
          <div className={s.joinCopy}>
            <h2 id="operadores-title" className={s.h2}>
              {JOIN.title}
            </h2>
            <p>{JOIN.lede}</p>
            <ul className={s.reqs}>
              {JOIN.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <a className={s.ghost} href={PHONE_HREF}>
              {JOIN.cta}
            </a>
          </div>
        </section>

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
                Deja de preocuparte por el traslado.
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
              done="Listo. En la web real, MN Trucking recibiría tu solicitud y te llamaría."
            >
              <label className={s.field}>
                <span>Nombre y empresa</span>
                <input type="text" name="name" autoComplete="organization" required />
              </label>
              <label className={s.field}>
                <span>Teléfono</span>
                <input type="tel" name="phone" autoComplete="tel" required />
              </label>
              <label className={s.field}>
                <span>Qué necesitas mover o guardar</span>
                <input type="text" name="message" placeholder="Origen, destino y tipo de carga" />
              </label>
              <button className={s.btn} type="submit">
                Cotizar flete
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <Image className={s.footLogo} src={LOGO.src} alt="MN Trucking" width={LOGO.width} height={LOGO.height} />
        <p>Tijuana, Baja California. Fotos: Unsplash.</p>
      </footer>
    </div>
  );
}
