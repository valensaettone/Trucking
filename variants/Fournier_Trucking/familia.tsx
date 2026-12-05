import Image from "next/image";

import LaneMap from "../shared/lane-map";
import PreviewForm from "../shared/preview-form";
import { DELIVERY, FEATURE, LOGO, MAP, OFFICE, PHONE, PHONE_HREF, PICKUP, SERVICES, TESTIMONIALS, WAREHOUSE, client, photo } from "./data";
import s from "./familia.module.css";

/*
 * Fournier 3 — Since the 1950s.
 *
 * What their customers say is the strongest thing on their site: Italfoods
 * ships East to West with them exclusively, Classic Provisions has been with
 * them since 2002. So this one is told in photos and in their customers'
 * words. It opens on a trailer with their logo on a western highway, walks
 * through their own yard and cooler in their own (small) photos, set as a
 * contact sheet, gives the four testimonials the room of an editorial, and
 * ends on the open road west with the lane map.
 *
 * White and deep navy, photos with one shared grade, their blue only on
 * actions. Schibsted Grotesk throughout. No load motion: the photos carry it.
 *
 *   ┌ full-bleed photo: trailer with their logo ───────────┐
 *   │ logo                                   1-800-621-8066 │
 *   │ Family owned since the 1950s.                         │
 *   │ [Get a quote] [Call dispatch]                         │
 *   ├ contact sheet: yard · tractor · cooler · forklift ────┤
 *   ├ testimonials: one large, three in a row ──────────────┤
 *   ├ west photo + lane map │ pickups / deliveries ─────────┤
 *   ├ services list │ warehouse ────────────────────────────┤
 *   ├ quote form │ contact ── footer ─────────────────────────┘
 */

const SHEET = [
  { src: "fleet-yard", alt: "Fournier tractors and reefer trailers lined up at the warehouse", cap: "The yard at Murray Hill Parkway" },
  { src: "tractor", alt: "A blue Fournier tractor with Fournier lettering on the door, hitched to a reefer trailer", cap: "Our tractors" },
  { src: "cooler", alt: "Wrapped pallets of boxed product inside a Fournier cooler", cap: "The coolers, held at 33 °F" },
  { src: "forklift", alt: "A forklift operator moving pallets in the cooler", cap: "Crossdock and storage" },
  { src: "fleet-row", alt: "Fournier trucks parked at the loading docks", cap: "Ten loading docks" },
];

export default function Familia() {
  const [lead, ...rest] = [TESTIMONIALS[3], TESTIMONIALS[2], TESTIMONIALS[0], TESTIMONIALS[1]];

  return (
    <div className={s.page}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className={s.hero}>
        <div className={s.heroPhoto}>
          <Image
            className={s.heroImg}
            src={photo("trailers-fournier")}
            alt="A trailer with the Fournier logo on its rear doors, on a highway through the hills"
            fill
            sizes="(max-width: 60rem) 100vw, 55vw"
            priority
          />
        </div>
        <div className={s.heroBar}>
          <Image className={s.logo} src={LOGO.src} alt="Fournier Trucking" width={LOGO.width} height={LOGO.height} priority />
          <a className={s.phone} href={PHONE_HREF}>
            {PHONE}
          </a>
        </div>
        <div className={s.heroCopy}>
          <h1 className={s.title}>Family owned since the 1950s. Still running east to west.</h1>
          <p className={s.lede}>
            Refrigerated LTL and truckload freight from New York, New Jersey and Pennsylvania to the Midwest and the
            West, from our own coolers in East Rutherford.
          </p>
          <div className={s.actions}>
            <a className={s.btn} href="#quote">
              {client.labels?.quote ?? "Get a quote"}
            </a>
            <a className={s.btnGhost} href={PHONE_HREF}>
              Call dispatch
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className={s.sheet} aria-labelledby="sheet-title">
          <div className={s.inner}>
            <h2 id="sheet-title" className={s.h2}>
              Our yard, our coolers, our trucks.
            </h2>
            <p className={s.muted}>450 Murray Hill Parkway, East Rutherford, New Jersey.</p>
          </div>
          <ul className={s.frames}>
            {SHEET.map((f) => (
              <li key={f.src} className={s.frame}>
                <Image src={photo(f.src)} alt={f.alt} width={941} height={182} sizes="(max-width: 48rem) 85vw, 40rem" />
                <span>{f.cap}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.voices} aria-labelledby="voices-title">
          <div className={s.inner}>
            <h2 id="voices-title" className={s.h2}>
              In our customers&apos; words
            </h2>
            <figure className={s.leadQuote}>
              <blockquote>
                <p>{lead.quote}</p>
              </blockquote>
              <figcaption>
                <strong>{lead.name}</strong> {lead.role}
              </figcaption>
            </figure>
            <div className={s.quotes}>
              {rest.map((t) => (
                <figure key={t.name} className={s.quote}>
                  <blockquote>
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption>
                    <strong>{t.name}</strong> {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className={s.west} aria-labelledby="west-title">
          <div className={s.westPhoto}>
            <Image src={photo("west-plains")} alt="An open two-lane highway across western grassland toward distant hills" fill sizes="(max-width: 60rem) 100vw, 50vw" />
          </div>
          <div className={s.westCopy}>
            <h2 id="west-title" className={s.h2}>
              Eighteen states west, on established routes.
            </h2>
            {MAP && (
              <LaneMap
                className={s.map}
                map={MAP}
                width={720}
                height={460}
                label="Fournier lanes from New York, New Jersey and Pennsylvania to the Midwest and the West"
              />
            )}
            <dl className={s.states}>
              <div>
                <dt>Pickups</dt>
                <dd>{PICKUP.join(", ")}</dd>
              </div>
              <div>
                <dt>Deliveries</dt>
                <dd>{DELIVERY.join(", ")}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={s.services} aria-labelledby="services-title">
          <div className={`${s.inner} ${s.servicesGrid}`}>
            <div>
              <h2 id="services-title" className={s.h2}>
                {client.services.titleMark} {client.services.titleRest}
              </h2>
              <ul className={s.serviceList}>
                {SERVICES.map((sv) => (
                  <li key={sv.title}>
                    <h3>{sv.title}</h3>
                    <p>{sv.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <aside className={s.warehouse} aria-labelledby="wh-title">
              <Image src={photo("warehouse")} alt="The Fournier warehouse building at 450 Murray Hill Parkway" width={327} height={300} />
              <h3 id="wh-title">{FEATURE.title}</h3>
              <p>{FEATURE.body}</p>
            </aside>
          </div>
        </section>

        <section id="quote" className={s.contact} aria-labelledby="contact-title">
          <div className={`${s.inner} ${s.contactGrid}`}>
            <div className={s.contactCopy}>
              <h2 id="contact-title" className={s.h2}>
                {client.contact.title}
              </h2>
              <p className={s.mutedLight}>{client.contact.lede}</p>
              <dl className={s.details}>
                <div>
                  <dt>Dispatch, toll free</dt>
                  <dd>
                    <a href={PHONE_HREF}>{PHONE}</a>
                  </dd>
                </div>
                <div>
                  <dt>Warehouse</dt>
                  <dd>{WAREHOUSE}</dd>
                </div>
                <div>
                  <dt>Business office</dt>
                  <dd>{OFFICE}</dd>
                </div>
              </dl>
            </div>

            <PreviewForm
              className={s.form}
              doneClassName={s.done}
              labelledBy="form-title"
              done="Sent. On the live site, Fournier dispatch would call back with a rate for this lane."
            >
              <p id="form-title" className={s.formTitle}>
                Request a quote
              </p>
              <label className={s.field}>
                <span>Company</span>
                <input type="text" name="company" autoComplete="organization" />
              </label>
              <div className={s.row2}>
                <label className={s.field}>
                  <span>Pickup</span>
                  <select name="pickup" defaultValue="New Jersey">
                    {PICKUP.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </label>
                <label className={s.field}>
                  <span>Delivery</span>
                  <select name="delivery" defaultValue="California">
                    {DELIVERY.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className={s.field}>
                <span>What you ship</span>
                <input type="text" name="freight" placeholder="Cheese, produce, 4 pallets…" />
              </label>
              <label className={s.field}>
                <span>Your email</span>
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <button type="submit" className={s.btn}>
                Send to dispatch
              </button>
            </PreviewForm>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>{client.legalName} East Rutherford, New Jersey.</p>
        <p>Photos: Fournier Trucking and Unsplash.</p>
      </footer>
    </div>
  );
}
