import Image from "next/image";

import type { Client } from "@/lib/client";
import type { Strings } from "@/lib/i18n";

import styles from "./sections.module.css";

/**
 * Services are laid out as a bento grid on a 12-column track. Rows of three
 * alternate 5-4-3 / 3-4-5 so consecutive rows mirror each other; a leftover
 * pair splits 6-6 and a lone card takes the row. The feature panel (safety,
 * for most fleets: the one that underwrites the rest) closes the grid at full
 * width on dark.
 */
type Span = 3 | 4 | 5 | 6 | 12;

function spans(count: number): Span[] {
  const out: Span[] = [];
  let row = 0;
  for (let left = count; left > 0; row++) {
    if (left >= 3) {
      out.push(...((row % 2 ? [3, 4, 5] : [5, 4, 3]) as Span[]));
      left -= 3;
    } else if (left === 2) {
      out.push(6, 6);
      left = 0;
    } else {
      out.push(12);
      left = 0;
    }
  }
  return out;
}

const num = (i: number) => String(i + 1).padStart(2, "0");

type Props = { client: Client; t: Strings };

export function Services({ client, t }: Props) {
  const { services } = client;
  const layout = spans(services.items.length);
  const cards = services.items.map((service, i) => ({
    ...service,
    n: num(i),
    span: layout[i],
  }));
  const feature = { ...services.feature, n: num(cards.length) };

  return (
    <section className={styles.services} id="services">
      <div className={styles.glow} aria-hidden="true" />

      <div className="shell">
        <header className={styles.servicesHead}>
          <div className={styles.headMain} data-reveal="">
            <span className="eyebrow">{t.servicesEyebrow}</span>
            <h2 className={styles.servicesTitle}>
              {/* The highlight behind the mark is painted by the reveal, so it
                  is what the eye lands on first. */}
              <span className={styles.mark}>{services.titleMark}</span>{" "}
              {services.titleRest}
            </h2>
          </div>

          <div className={styles.headAside} data-reveal="">
            <p className={styles.sectionLede}>{services.lede}</p>
            <p className={styles.count} aria-hidden="true">
              <span>01</span>
              <span className={styles.countRule} />
              <span>{feature.n}</span>
            </p>
          </div>
        </header>

        <ul className={styles.grid}>
          {cards.map((service) => (
            <li
              key={service.n}
              className={styles.card}
              data-span={service.span}
              data-reveal=""
            >
              <span className={styles.rule} aria-hidden="true" />
              <span className={styles.cardNum}>{service.n}</span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardBody}>{service.body}</p>
              <ul className={styles.tags}>
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <span className={styles.ghost} aria-hidden="true">
                {service.n}
              </span>
            </li>
          ))}

          <li className={styles.feature} data-reveal="">
            <div className={styles.featureBody}>
              <span className={styles.cardNum}>{feature.n}</span>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureText}>{feature.body}</p>
            </div>
            <ul className={styles.pills}>
              {feature.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            {/* Road centre-line: dashes that run the width of the panel. */}
            <span className={styles.lane} aria-hidden="true" />
          </li>
        </ul>
      </div>
    </section>
  );
}

/**
 * The driver door. A truck without a driver still pays its note and its
 * insurance, so fleets that hire get a section of their own: what a driver
 * actually looks for, and a three-field application right next to it.
 */
export function Drivers({ client, t }: Props) {
  const { drivers } = client;
  if (!drivers) return null;

  return (
    <section className={styles.drivers} id="drivers">
      <div className="shell">
        <div className={styles.driversGrid}>
          <div className={styles.driversMain}>
            <header className={styles.driversHead} data-reveal="">
              <span className="eyebrow">{t.driversEyebrow}</span>
              <h2 className={styles.sectionTitle}>{drivers.title}</h2>
              <p className={styles.driversLede}>{drivers.lede}</p>
            </header>

            <ul className={styles.perks}>
              {drivers.perks.map((perk) => (
                <li key={perk.term} className={styles.perk} data-reveal="">
                  <h3>{perk.term}</h3>
                  <p>{perk.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Preview build: the form is inert on purpose, like the contact
              buttons. With three fields and no submit button the browser
              never submits it implicitly. */}
          <form
            className={styles.apply}
            aria-labelledby="apply-title"
            data-reveal=""
          >
            <h3 id="apply-title" className={styles.applyTitle}>
              {t.driversFormTitle}
            </h3>
            <ul className={styles.reqs}>
              {drivers.requirements.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
            <label className={styles.field}>
              <span>{t.driversFormName}</span>
              <input type="text" name="name" autoComplete="off" />
            </label>
            <label className={styles.field}>
              <span>{t.driversFormPhone}</span>
              <input type="tel" name="phone" autoComplete="off" />
            </label>
            <label className={styles.field}>
              <span>{t.driversFormExperience}</span>
              <input type="number" name="years" min={0} inputMode="numeric" />
            </label>
            <button className={styles.applyButton} type="button">
              {t.driversFormSubmit}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 12h13M12 5l7 7-7 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function WhyUs({ client, t }: Props) {
  const { why } = client;
  return (
    <section className={styles.why} id="why">
      <div className="shell">
        <div className={styles.whyGrid}>
          <header className={styles.whyHead} data-reveal="">
            <span className="eyebrow">
              {t.why} {client.name}
            </span>
            <h2 className={styles.sectionTitle}>{why.title}</h2>
            <p className={styles.sectionLede}>{why.lede}</p>
          </header>

          <ul className={styles.pillars}>
            {why.pillars.map((pillar) => (
              <li key={pillar.title} className={styles.pillar} data-reveal="">
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Contact({ client, t }: Props) {
  const { contact } = client;
  return (
    <section className={styles.contact} id="contact">
      <div className="shell">
        <div className={styles.contactInner} data-reveal="">
          <span className="eyebrow">{t.contactEyebrow}</span>
          <h2 className={styles.contactTitle}>{contact.title}</h2>
          <p className={styles.contactLede}>{contact.lede}</p>

          {/* Preview build: both buttons are inert on purpose. They keep the
              real styling and focus behaviour, but no `mailto:` or `tel:`
              is wired up, so a client walkthrough cannot open a mail client
              or dial a placeholder number. */}
          <div className={styles.actions}>
            <button className={styles.primary} type="button">
              {t.quote}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 12h13M12 5l7 7-7 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className={styles.secondary} type="button">
              {t.call}
            </button>
          </div>

          <dl className={styles.details}>
            {contact.details.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ client, t }: Props) {
  return (
    <footer className={styles.footer}>
      <div className="shell">
        <div className={styles.footerInner}>
          <Image
            className={styles.footerLogo}
            src={`/clients/${client.slug}/${
              client.logo.onDark === "original" ? "logo.png" : "logo-light.png"
            }`}
            alt={client.legalName}
            width={client.logo.width}
            height={client.logo.height}
          />
          <nav aria-label={t.footerNav}>
            <ul className={styles.footerNav}>
              <li>
                <a href="#services">{t.navServices}</a>
              </li>
              {client.drivers ? (
                <li>
                  <a href="#drivers">{t.navDrivers}</a>
                </li>
              ) : null}
              <li>
                <a href="#why">
                  {t.why} {client.name}
                </a>
              </li>
              <li>
                <a href="#contact">{t.navContact}</a>
              </li>
            </ul>
          </nav>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {client.legalName}{" "}
            {client.footerLocation}
          </p>
        </div>
      </div>
    </footer>
  );
}
