import Image from "next/image";

import PreviewForm from "../shared/preview-form";
import { EMAIL, FEATURE, LOGO, OFFICE, POSTER, SERVICES, WHY, client, photo } from "./data";
import s from "./toronto.module.css";

/*
 * Reliance 3 — Toronto.
 *
 * Their home base is their argument: "A Greater Toronto Area home base puts
 * our fleet inside Canada's busiest freight corridor." This one is
 * daylight and editorial: the city in a tall photograph beside the
 * headline, their own trailer (the frame from their clip, logo and all) as
 * the proof of the fleet, the night skyline as the band for long-haul, and
 * the services as a clean index. White, ink, gold for rules and actions;
 * Manrope.
 *
 *   ┌──────────────────────── white ───────────────────────────┐
 *   │ logo                                     [Get a Quote]   │
 *   │ Based in Toronto.            ┌ tall photo: Toronto day ┐ │
 *   │ Moving freight across        │                         │ │
 *   │ Canada and the US.           │                         │ │
 *   ├── their trailer (clip frame) | the fleet ────────────────┤
 *   ├── services index ─────────────────────────────────────────┤
 *   ├── night skyline band: safety ─────────────────────────────┤
 *   ├── why ────────────────────────────────────────────────────┤
 *   │ contact                                                   │
 *   └───────────────────────────────────────────────────────────┘
 */

export default function Toronto() {
  return (
    <div className={s.page}>
      <a className="skip-link" href="#services">
        Skip to content
      </a>

      <header className={s.header}>
        <Image className={s.logo} src={LOGO.src} alt="Reliance Express" width={LOGO.width} height={LOGO.height} priority />
        <nav className={s.nav} aria-label="Main">
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </nav>
        <a className={s.headerCta} href="#contact">
          Get a Quote
        </a>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroCopy}>
            <p className={s.kicker}>Toronto, Ontario</p>
            <h1 id="hero-title" className={s.title}>
              Based in Toronto. Moving freight across Canada and the United States.
            </h1>
            <p className={s.lede}>{client.hero.lede}</p>
            <a className={s.btn} href="#contact">
              Get a Quote
            </a>
          </div>
          <div className={s.heroPhoto}>
            <Image src={photo("toronto-dia")} alt="The Toronto skyline and the CN Tower over Lake Ontario" fill priority sizes="(max-width: 56rem) 100vw, 45vw" />
          </div>
        </section>

        <section className={s.fleet} aria-labelledby="fleet-title">
          <div className={s.fleetPhoto}>
            <Image src={POSTER} alt="A Reliance Express truck and trailer, with the company logo on its side" fill sizes="(max-width: 56rem) 100vw, 60vw" />
          </div>
          <div className={s.fleetCopy}>
            <h2 id="fleet-title" className={s.h2}>
              The same fleet, the same dispatch desk, the same safety standard.
            </h2>
            <p>{client.services.lede}</p>
          </div>
        </section>

        <section id="services" className={s.services} aria-labelledby="services-title">
          <div className={s.inner}>
            <h2 id="services-title" className={s.h2}>
              {client.services.titleMark} {client.services.titleRest}
            </h2>
            <ul className={s.index}>
              {SERVICES.map((sv) => (
                <li key={sv.title}>
                  <h3>{sv.title}</h3>
                  <p>{sv.body}</p>
                  <ul className={s.tags}>
                    {sv.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.night} aria-labelledby="night-title">
          <Image src={photo("toronto-noche")} alt="The Toronto skyline lit up at night" fill sizes="100vw" />
          <div className={s.nightCopy}>
            <h2 id="night-title" className={s.nightTitle}>
              {FEATURE.title}
            </h2>
            <p>{FEATURE.body}</p>
          </div>
        </section>

        <section id="about" className={s.why} aria-labelledby="why-title">
          <div className={s.inner}>
            <h2 id="why-title" className={s.h2}>
              {WHY.title}
            </h2>
            <p className={s.whyLede}>{WHY.lede}</p>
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

        <section id="contact" className={s.contact} aria-labelledby="contact-title">
          <div className={s.contactInner}>
            <div>
              <h2 id="contact-title" className={s.h2}>
                {client.contact.title}
              </h2>
              <p className={s.contactLede}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </dd>
                </div>
                <div>
                  <dt>Head office</dt>
                  <dd>{OFFICE}</dd>
                </div>
              </dl>
            </div>
            <PreviewForm
              className={s.form}
              doneClassName={s.done}
              labelledBy="contact-title"
              done="Done. On the live site, Reliance Express would receive your request and get back to you with a plan and a rate."
            >
              <label className={s.field}>
                <span>Name and company</span>
                <input type="text" name="name" autoComplete="organization" required />
              </label>
              <label className={s.field}>
                <span>Phone or email</span>
                <input type="text" name="contact" required />
              </label>
              <label className={s.field}>
                <span>Lane, freight and deadline</span>
                <input type="text" name="message" />
              </label>
              <button className={s.btn} type="submit">
                Get a Quote
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>Reliance Express Ltd. Toronto, Ontario.</p>
        <p>Photos: Unsplash and the Reliance Express clip.</p>
      </footer>
    </div>
  );
}
