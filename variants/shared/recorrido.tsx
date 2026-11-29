import { Details, Logo, uiFor, vars } from "./parts";
import PreviewForm from "./preview-form";
import type { Spec } from "./spec";
import s from "./recorrido.module.css";

/*
 * Recorrido — the journey design (variant 3).
 *
 * A shipment's trip with the company, told as you scroll: the road runs down
 * the page, a light travels along it (sticky, no script) and each stop is a
 * real part of what the company does, from pickup to delivery. A deep ground
 * in the brand's darkest tone, a horizon glow in the brand colour at the top,
 * one sans set tight and large.
 *
 *   deep ── Title, place, [CTA]                  (horizon glow)
 *    │
 *    ●  marker   Stop place / title / body / tags
 *    ●  marker   …
 *    ●  marker   Delivery
 *   ── why: title + pillars in a row
 *   ── contact: details | form
 */
export default function Recorrido({ spec }: { spec: Spec }) {
  const t = uiFor(spec);

  return (
    <div className={s.page} style={vars(spec, spec.palettes.recorrido)}>
      <a className="skip-link" href="#ruta">
        {t.skip}
      </a>

      <header className={s.header}>
        <Logo spec={spec} onDark className={s.logo} priority />
        <nav className={s.nav} aria-label={t.nav}>
          <a href="#ruta">{t.route}</a>
          {spec.join && <a href="#operadores">{spec.join.nav}</a>}
          <a href="#contacto">{t.contact}</a>
        </nav>
        <a className={s.headerCta} href={spec.call.href}>
          {spec.call.value}
        </a>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <span className={s.glow} aria-hidden="true" />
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
              <a className={s.link} href="#ruta">
                {t.route}
              </a>
            </div>
          </div>
        </section>

        <section id="ruta" className={s.route} aria-labelledby="ruta-title">
          <div className={s.routeInner}>
            <div className={s.routeHead}>
              <h2 id="ruta-title" className={s.h2}>
                {spec.journey.title}
              </h2>
              <p>{spec.journey.lede}</p>
            </div>
            <div className={s.road}>
              <div className={s.track} aria-hidden="true">
                <span className={s.light} />
              </div>
              <ol className={s.stops}>
                {spec.journey.stops.map((stop) => (
                  <li key={stop.title} className={s.stop}>
                    <p className={s.marker}>{stop.marker}</p>
                    <div className={s.stopBody}>
                      <p className={s.stopPlace}>{stop.place}</p>
                      <h3 className={s.stopTitle}>{stop.title}</h3>
                      <p className={s.stopText}>{stop.body}</p>
                      {stop.tags && (
                        <ul className={s.tags}>
                          {stop.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={s.why} aria-labelledby="nosotros-title">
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
            <div className={s.contactInner}>
              <div>
                <h2 id="operadores-title" className={s.h2}>
                  {spec.join.title}
                </h2>
                <p className={s.contactLede}>{spec.join.lede}</p>
                <ul className={s.tags}>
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
              <label className={s.field}>
                <span>{t.name}</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label className={s.field}>
                <span>{t.reach}</span>
                <input type="text" name="contact" required />
              </label>
              <label className={s.field}>
                <span>{t.message}</span>
                <input type="text" name="message" placeholder={t.messageHint} />
              </label>
              <button className={s.btn} type="submit">
                {spec.cta}
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <Logo spec={spec} onDark className={s.footLogo} />
        <p>
          {spec.legalName}. {spec.footerLocation}
        </p>
      </footer>
    </div>
  );
}
