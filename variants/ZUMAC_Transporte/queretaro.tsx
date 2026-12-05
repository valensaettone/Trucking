import Image from "next/image";

import PreviewForm from "../shared/preview-form";
import {
  ADDRESS,
  DRIVER_CHECKS,
  EMAIL,
  FLEET,
  HOURS,
  LOGO,
  PHONE,
  PHONE_HREF,
  SERVICE_NAMES,
  SERVICE_POINTS,
  UNIT_SAFETY,
  client,
  photo,
  unitPhoto,
  type ServiceId,
} from "./data";
import s from "./queretaro.module.css";

/*
 * ZUMAC 3 — Querétaro.
 *
 * Their three services are three different trips: the shift bus to a
 * corporate park, the group heading out to Peña de Bernal, the sedan waiting
 * for an executive at dusk. This one tells them as three photo chapters, each
 * with the units that run it, between a hero of their own fleet together and
 * the mission statement over the aqueduct of Querétaro. It answers their
 * reply ("¿Qué vendes?") the plainest way: this is what your site could look
 * like with your own photos.
 *
 * White and stone grey, deep navy type, their navy on actions. Fraunces for
 * display (the city's stone and arches), Schibsted Grotesk for reading. No
 * load motion: the photos carry it.
 *
 *   ┌ logo ─────────────────────────────── 442 592 0681 ┐
 *   │ Personal, turismo y ejecutivo. Desde Querétaro.    │
 *   │ [their fleet photo, wide] ─────────────────────────┤
 *   ├ chapter: photo │ Transporte de personal + units ──┤
 *   ├ chapter: Bernal + van │ Transporte turístico ──────┤
 *   ├ chapter: photo │ Transporte ejecutivo ─────────────┤
 *   ├ aqueduct band: their mission ──────────────────────┤
 *   ├ safety, briefly │ values ─────────────────────────┤
 *   ├ quote form │ contact ── footer ────────────────────┘
 */

const CHAPTERS: { id: ServiceId; img: string; alt: string; extra?: { img: string; alt: string; cap: string } }[] = [
  { id: "personal", img: "bus-staff", alt: "Autobús ZUMAC frente a un edificio corporativo" },
  {
    id: "turismo",
    img: "bernal",
    alt: "La Peña de Bernal sobre el pueblo de Bernal, Querétaro",
    extra: { img: "van-beach", alt: "Van ZUMAC en una carretera junto a la playa", cap: "Rutas flexibles, a donde vaya tu grupo." },
  },
  { id: "ejecutivo", img: "sedan", alt: "Sedán ejecutivo blanco al atardecer" },
];

const HEADS: Record<ServiceId, string> = {
  personal: "Tu personal, protegido en cada traslado.",
  turismo: "Tu grupo, de viaje con máximo confort.",
  ejecutivo: "Tus ejecutivos, con atención personalizada.",
};

const list = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}` : names[0]);

export default function Queretaro() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#main">
        Saltar al contenido
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="ZUMAC Transporte" width={LOGO.width} height={LOGO.height} priority />
        <nav className={s.nav} aria-label="Secciones">
          <a href="#personal">Personal</a>
          <a href="#turismo">Turismo</a>
          <a href="#ejecutivo">Ejecutivo</a>
        </nav>
        <a className={s.phone} href={PHONE_HREF}>
          {PHONE}
        </a>
      </header>

      <section className={s.hero} aria-labelledby="hero-title">
        <div className={s.heroCopy}>
          <h1 id="hero-title" className={s.title}>
            Personal, turismo y ejecutivo. Desde Querétaro, con 12 años en el camino.
          </h1>
          <div className={s.heroSide}>
            <p className={s.lede}>
              Unidades de 3 a 41 pasajeros, rastreo GPS 24/7 y conductores evaluados. Nuestro compromiso es viajar
              seguro.
            </p>
            <a className={s.btn} href="#cotizar">
              {client.labels?.quote ?? "Cotizar traslado"}
            </a>
          </div>
        </div>
        <div className={s.heroPhoto}>
          <Image
            src={photo("fleet")}
            alt="Un autobús, una van y un sedán de ZUMAC juntos"
            fill
            sizes="100vw"
            priority
          />
        </div>
      </section>

      <main id="main">
        {CHAPTERS.map((c, i) => {
          const units = FLEET.filter((u) => u.services.includes(c.id));
          return (
            <section key={c.id} id={c.id} className={i % 2 ? `${s.chapter} ${s.flip}` : s.chapter} aria-labelledby={`${c.id}-title`}>
              <div className={s.chapterPhoto}>
                <Image src={photo(c.img)} alt={c.alt} fill sizes="(max-width: 60rem) 100vw, 55vw" />
              </div>
              <div className={s.chapterCopy}>
                <p className={s.kicker}>{SERVICE_NAMES[c.id]}</p>
                <h2 id={`${c.id}-title`} className={s.h2}>
                  {HEADS[c.id]}
                </h2>
                <ul className={s.points}>
                  {SERVICE_POINTS[c.id].map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className={s.unitRow}>
                  {units.map((u) => (
                    <Image key={u.id} src={unitPhoto(u)} alt="" width={567} height={340} sizes="8rem" />
                  ))}
                </div>
                <p className={s.unitText}>
                  {list(units.map((u) => u.name))}: de {units[0].seats} a {units[units.length - 1].seats} pasajeros.
                </p>
                {c.extra && (
                  <figure className={s.extra}>
                    <Image src={photo(c.extra.img)} alt={c.extra.alt} width={1600} height={899} sizes="(max-width: 60rem) 100vw, 28rem" />
                    <figcaption>{c.extra.cap}</figcaption>
                  </figure>
                )}
              </div>
            </section>
          );
        })}

        <section className={s.mission} aria-label="Nuestra misión">
          <Image src={photo("acueducto")} alt="Los arcos del acueducto de Querétaro" fill sizes="100vw" />
          <blockquote className={s.missionText}>
            <p>
              Brindar un servicio de calidad en el ramo del autotransporte terrestre, con el enfoque adecuado hacia
              nuestros clientes y soluciones profesionales y personalizadas para cada uno de ellos.
            </p>
            <footer>Nuestra misión</footer>
          </blockquote>
        </section>

        <section className={s.trust} aria-labelledby="trust-title">
          <div className={`${s.inner} ${s.trustGrid}`}>
            <div>
              <h2 id="trust-title" className={s.h2}>
                Seguridad certificada
              </h2>
              <p className={s.muted}>
                ISO 39001:2012 en gestión de seguridad vial. Todas las unidades y todos los conductores, con el mismo
                estándar.
              </p>
              <div className={s.cols}>
                <ul>
                  {UNIT_SAFETY.map((c) => (
                    <li key={c.term}>
                      <strong>{c.term}.</strong> {c.detail}
                    </li>
                  ))}
                </ul>
                <ul>
                  {DRIVER_CHECKS.map((c) => (
                    <li key={c.term}>
                      <strong>{c.term}.</strong> {c.detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <dl className={s.values}>
              {client.why.pillars.map((p) => (
                <div key={p.title}>
                  <dt>{p.title}</dt>
                  <dd>{p.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="cotizar" className={s.contact} aria-labelledby="contact-title">
          <div className={`${s.inner} ${s.contactGrid}`}>
            <div className={s.contactCopy}>
              <h2 id="contact-title" className={s.h2}>
                {client.contact.title}
              </h2>
              <p className={s.muted}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Teléfono y WhatsApp</dt>
                  <dd>
                    <a href={PHONE_HREF}>{PHONE}</a>
                  </dd>
                </div>
                <div>
                  <dt>Correo</dt>
                  <dd>{EMAIL}</dd>
                </div>
                <div>
                  <dt>Oficina</dt>
                  <dd>{ADDRESS}</dd>
                </div>
                <div>
                  <dt>Horario</dt>
                  <dd>{HOURS}</dd>
                </div>
              </dl>
              {client.join && (
                <p className={s.joinNote}>
                  ¿Eres conductor? <a href={PHONE_HREF}>{client.join.cta}</a> por teléfono o WhatsApp.
                </p>
              )}
            </div>

            <PreviewForm
              className={s.form}
              doneClassName={s.done}
              labelledBy="form-title"
              done="Enviada. En el sitio real, ZUMAC te respondería con la cotización para este traslado."
            >
              <p id="form-title" className={s.formTitle}>
                Solicitud de cotización
              </p>
              <label className={s.field}>
                <span>Servicio</span>
                <select name="service" defaultValue="turismo">
                  {(Object.keys(SERVICE_NAMES) as ServiceId[]).map((id) => (
                    <option key={id} value={id}>
                      {SERVICE_NAMES[id]}
                    </option>
                  ))}
                </select>
              </label>
              <div className={s.row2}>
                <label className={s.field}>
                  <span>Pasajeros</span>
                  <input type="number" name="people" min={1} inputMode="numeric" />
                </label>
                <label className={s.field}>
                  <span>Fecha</span>
                  <input type="date" name="date" />
                </label>
              </div>
              <label className={s.field}>
                <span>Destino</span>
                <input type="text" name="route" placeholder="Peña de Bernal, aeropuerto, planta…" />
              </label>
              <label className={s.field}>
                <span>Teléfono o correo</span>
                <input type="text" name="contact" autoComplete="tel" required />
              </label>
              <button type="submit" className={s.btn}>
                Enviar solicitud
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>{client.legalName} Santiago de Querétaro, Querétaro.</p>
        <p>Fotos: ZUMAC Transporte y Unsplash.</p>
      </footer>
    </div>
  );
}
