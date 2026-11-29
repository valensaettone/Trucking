import Image from "next/image";

import LaneMap from "./lane-map";
import { Details, Logo, uiFor, vars } from "./parts";
import PreviewForm from "./preview-form";
import type { Spec } from "./spec";
import s from "./panorama.module.css";

/*
 * Panorama — the daylight, editorial design (variant 1).
 *
 * The page reads like a serious company profile: white and one light
 * surface, the brand colour only on actions and one band, the company's own
 * type. The memorable thing is the plate on the right of the hero: the
 * company's lanes on a real map, a frame of its own footage, or its services as a
 * typographic index. Services are an editorial list, not cards.
 *
 *   ┌──────────────────────── bg ─────────────────────────┐
 *   │ logo                      Servicios  …  [Cotizar]   │
 *   │ place                     ┌──────────────────────┐  │
 *   │ Title, large              │  map / video / index │  │
 *   │ lede  [CTA] [call]        └──────────────────────┘  │
 *   │ fact │ fact │ fact        caption                   │
 *   ├────────── services: title | body + tags rows ───────┤
 *   ├────────── accent band: the feature service ─────────┤
 *   ├────────── why: title + 2×2 pillars ─────────────────┤
 *   │ (join: operators, when the company hires)           │
 *   │ contact details           [form]                    │
 *   └─────────────────────────────────────────────────────┘
 */
export default function Panorama({ spec }: { spec: Spec }) {
  const c = spec.centerpiece;
  const t = uiFor(spec);

  return (
    <div className={s.page} style={vars(spec, spec.palettes.panorama)}>
      <a className="skip-link" href="#servicios">
        {t.skip}
      </a>

      <header className={s.header}>
        <Logo spec={spec} onDark={false} className={s.logo} priority />
        <nav className={s.nav} aria-label={t.nav}>
          <a href="#servicios">{t.services}</a>
          <a href="#nosotros">{t.about}</a>
          {spec.join && <a href="#operadores">{spec.join.nav}</a>}
          <a href="#contacto">{t.contact}</a>
        </nav>
        <a className={s.headerCta} href="#contacto">
          {spec.cta}
        </a>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroCopy}>
            <p className={s.place}>{spec.hero.place}</p>
            <h1 id="hero-title" className={s.title}>
              {spec.hero.title}
            </h1>
            <p className={s.lede}>{spec.hero.lede}</p>
            <div className={s.actions}>
              <a className={s.btn} href="#contacto">
                {spec.cta}
              </a>
              <a className={s.link} href={spec.call.href}>
                {spec.call.value}
              </a>
            </div>
            <dl className={s.facts}>
              {spec.hero.facts.map((f) => (
                <div key={f.term}>
                  <dt>{f.term}</dt>
                  <dd>{f.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className={s.plate} data-kind={c.kind}>
            {c.kind === "map" && <LaneMap map={c.map} width={760} height={620} label={c.caption} />}
            {c.kind === "image" && (
              <Image
                className={s.video}
                src={c.src}
                alt={c.alt}
                width={c.width}
                height={c.height}
                priority
                sizes="(max-width: 56rem) 100vw, 50vw"
              />
            )}
            {c.kind === "index" && (
              <ul className={s.index}>
                {c.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <figcaption className={s.caption}>{c.caption}</figcaption>
          </figure>
        </section>

        <section id="servicios" className={s.services} aria-labelledby="servicios-title">
          <div className={s.inner}>
            <h2 id="servicios-title" className={s.h2}>
              {t.services}
            </h2>
            <ul className={s.serviceList}>
              {spec.services.map((sv) => (
                <li key={sv.title} className={s.service}>
                  <h3>{sv.title}</h3>
                  <div>
                    <p>{sv.body}</p>
                    <ul className={s.tags}>
                      {sv.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.feature} aria-labelledby="destacado-title">
          <div className={s.featureInner}>
            <h2 id="destacado-title" className={s.featureTitle}>
              {spec.feature.title}
            </h2>
            <div>
              <p>{spec.feature.body}</p>
              <ul className={s.featureTags}>
                {spec.feature.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="nosotros" className={s.why} aria-labelledby="nosotros-title">
          <div className={s.inner}>
            <div className={s.whyHead}>
              <h2 id="nosotros-title" className={s.h2}>
                {spec.why.title}
              </h2>
              <p>{spec.why.lede}</p>
            </div>
            <ul className={s.pillars}>
              {spec.why.pillars.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {spec.join && (
          <section id="operadores" className={s.join} aria-labelledby="operadores-title">
            <div className={s.joinInner}>
              <div>
                <h2 id="operadores-title" className={s.h2}>
                  {spec.join.title}
                </h2>
                <p className={s.joinLede}>{spec.join.lede}</p>
                <ul className={s.reqs}>
                  {spec.join.requirements.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
              <PreviewForm
                className={s.form}
                doneClassName={s.done}
                labelledBy="operadores-title"
                done={t.applied(spec.name)}
              >
                <label className={s.field}>
                  <span>{t.name}</span>
                  <input type="text" name="name" autoComplete="name" required />
                </label>
                <label className={s.field}>
                  <span>{t.phone}</span>
                  <input type="tel" name="phone" autoComplete="tel" required />
                </label>
                <label className={s.field}>
                  <span>{spec.join.form.field}</span>
                  <input type="text" name="detail" />
                </label>
                <button className={s.btnGhost} type="submit">
                  {spec.join.form.submit}
                </button>
              </PreviewForm>
            </div>
          </section>
        )}

        <section id="contacto" className={s.contact} aria-labelledby="contacto-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contacto-title" className={s.h2}>
                {spec.contact.title}
              </h2>
              <p className={s.contactLede}>{spec.contact.lede}</p>
              <Details items={spec.contact.details} className={s.details} />
            </div>
            <PreviewForm
              className={s.form}
              doneClassName={s.done}
              labelledBy="contacto-title"
              done={t.done(spec.name)}
            >
              <div className={s.row}>
                <label className={s.field}>
                  <span>{t.name}</span>
                  <input type="text" name="name" autoComplete="name" required />
                </label>
                <label className={s.field}>
                  <span>{t.company}</span>
                  <input type="text" name="company" autoComplete="organization" />
                </label>
              </div>
              <label className={s.field}>
                <span>{t.reach}</span>
                <input type="text" name="contact" required />
              </label>
              <label className={s.field}>
                <span>{t.message}</span>
                <textarea name="message" rows={4} placeholder={t.messageHint} />
              </label>
              <button className={s.btn} type="submit">
                {spec.cta}
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.footInner}>
          <Logo spec={spec} onDark className={s.footLogo} />
          <p>
            {spec.legalName}. {spec.footerLocation}
          </p>
        </div>
      </footer>
    </div>
  );
}
