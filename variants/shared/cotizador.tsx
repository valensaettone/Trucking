"use client";

import { useState, type FormEvent, type ReactNode } from "react";

import { Details, Logo, fill, uiFor, vars } from "./parts";
import type { QuoteField, Spec } from "./spec";
import s from "./cotizador.module.css";

/*
 * Cotizador — the dark, hands-on design (variant 2).
 *
 * What a shipper wants first is a price, so the hero is the quote request
 * itself: the company's real options (services, lanes, equipment) as chips
 * and selects, with a live one-line summary. The lane list below fills the
 * same request, and the contact form at the end carries it. A deep ground
 * with the brand colour as the only light.
 *
 *   ┌──────────────────────── deep ───────────────────────┐
 *   │ logo                                 [call]         │
 *   │ Title             ┌───────────────────────────────┐ │
 *   │ lede              │ Servicio  (chip)(chip)(chip)  │ │
 *   │ facts             │ Origen [▼]   Destino [▼]      │ │
 *   │                   │ summary line        [Enviar]  │ │
 *   │                   └───────────────────────────────┘ │
 *   ├── lanes: map | rows with "Cotizar esta ruta" ───────┤
 *   ├── services strip · why · join ──────────────────────┤
 *   │ contact: details | form with the summary            │
 *   └─────────────────────────────────────────────────────┘
 */

type Props = { spec: Spec; map?: ReactNode };

export default function Cotizador({ spec, map }: Props) {
  const t = uiFor(spec);
  const initial = Object.fromEntries(
    spec.quote.fields.map((f) => [
      f.id,
      f.initial ?? (f.kind === "text" ? "" : (f.options?.[0] ?? "")),
    ]),
  );
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [sent, setSent] = useState(false);
  const [applied, setApplied] = useState(false);

  const set = (id: string, v: string) => setValues((old) => ({ ...old, [id]: v }));
  const summary = fill(spec.quote.summary, values, t.pending);

  const lanes = spec.lanes;
  const serviceField = spec.quote.fields.find((f) => f.id === "servicio");

  const pickLane = (from: string, to: string) => {
    setValues((old) => ({ ...old, origen: from, destino: to }));
    document.getElementById("cotiza")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const pickService = (name: string) => {
    set("servicio", name);
    document.getElementById("cotiza")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className={s.page} style={vars(spec, spec.palettes.cotizador)}>
      <a className="skip-link" href="#cotiza">
        {t.skip}
      </a>

      <header className={s.header}>
        <Logo spec={spec} onDark className={s.logo} priority />
        <nav className={s.nav} aria-label={t.nav}>
          <a href={lanes ? "#rutas" : "#servicios"}>{lanes ? t.lanes : t.services}</a>
          {spec.join && <a href="#operadores">{spec.join.nav}</a>}
          <a href="#contacto">{t.contact}</a>
        </nav>
        <a className={s.headerCta} href={spec.call.href}>
          {spec.call.value}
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
            <ul className={s.facts}>
              {spec.hero.facts.map((f) => (
                <li key={f.term}>
                  <strong>{f.term}</strong> {f.detail}
                </li>
              ))}
            </ul>
          </div>

          <div id="cotiza" className={s.builder} role="group" aria-labelledby="cotiza-title">
            <p id="cotiza-title" className={s.builderTitle}>
              {spec.quote.title}
            </p>
            {spec.quote.fields.map((f) => (
              <Field key={f.id} field={f} value={values[f.id] ?? ""} onChange={(v) => set(f.id, v)} />
            ))}
            <div className={s.summary}>
              <span className={s.summaryLabel}>{t.request}</span>
              <span className={s.summaryText} aria-live="polite">
                {summary}
              </span>
            </div>
            <a className={s.btn} href="#contacto">
              {spec.cta}
            </a>
          </div>
        </section>

        {lanes ? (
          <section id="rutas" className={s.lanes} aria-labelledby="rutas-title">
            <div className={s.lanesInner}>
              <div className={s.lanesHead}>
                <h2 id="rutas-title" className={s.h2}>
                  {t.lanes}
                </h2>
                <p>{t.lanesLede}</p>
                {map && <div className={s.map}>{map}</div>}
              </div>
              <ul className={s.rows}>
                {lanes.map((l) => {
                  const active = values.origen === l.from && values.destino === l.to;
                  return (
                    <li key={`${l.from}-${l.to}`} className={s.rowItem} data-active={active || undefined}>
                      <div>
                        <p className={s.rowTitle}>
                          {l.from} <span aria-hidden="true">→</span>
                          <span className={s.srOnly}> a </span> {l.to}
                        </p>
                        <p className={s.rowDetail}>{l.detail}</p>
                      </div>
                      <button type="button" className={s.rowBtn} onClick={() => pickLane(l.from, l.to)}>
                        {active ? t.inQuote : t.quoteThis}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        ) : null}

        <section id="servicios" className={s.services} aria-labelledby="servicios-title">
          <div className={s.inner}>
            <h2 id="servicios-title" className={s.h2}>
              {t.services}
            </h2>
            {serviceField && <p className={s.servicesLede}>{t.servicesLede}</p>}
            <ul className={s.serviceGrid}>
              {[...spec.services, spec.feature].map((sv) => {
                const pickable = serviceField?.options?.includes(sv.title);
                const active = pickable && values.servicio === sv.title;
                return (
                  <li key={sv.title} className={s.service} data-active={active || undefined}>
                    <h3>{sv.title}</h3>
                    <p>{sv.body}</p>
                    {pickable && (
                      <button type="button" className={s.rowBtn} onClick={() => pickService(sv.title)}>
                        {active ? t.inQuote : t.quoteService}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className={s.why} aria-labelledby="nosotros-title">
          <div className={s.inner}>
            <h2 id="nosotros-title" className={s.h2}>
              {spec.why.title}
            </h2>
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
                <ul className={s.perks}>
                  {spec.join.perks.map((p) => (
                    <li key={p.term}>
                      <strong>{p.term}</strong> {p.detail}
                    </li>
                  ))}
                </ul>
              </div>
              <form
                className={s.form}
                aria-labelledby="operadores-title"
                onSubmit={(e) => {
                  e.preventDefault();
                  setApplied(true);
                }}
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
                <button type="submit" className={s.btnGhost}>
                  {spec.join.form.submit}
                </button>
                <p className={s.done} role="status" hidden={!applied}>
                  {applied ? t.applied(spec.name) : ""}
                </p>
              </form>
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
            <form className={s.form} onSubmit={onSubmit} aria-labelledby="contacto-title">
              <div className={s.summaryBox}>
                <span className={s.summaryLabel}>{t.request}</span>
                <span className={s.summaryText}>{summary}</span>
                <a href="#cotiza" className={s.edit}>
                  {spec.quote.title}
                </a>
              </div>
              <label className={s.field}>
                <span>{t.name}</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label className={s.field}>
                <span>{t.reach}</span>
                <input type="text" name="contact" required />
              </label>
              <button type="submit" className={s.btn}>
                {t.send}
              </button>
              <p className={s.done} role="status" hidden={!sent}>
                {sent ? t.done(spec.name) : ""}
              </p>
            </form>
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

function Field({
  field,
  value,
  onChange,
}: {
  field: QuoteField;
  value: string;
  onChange: (v: string) => void;
}) {
  if (field.kind === "chips") {
    return (
      <fieldset className={s.chips}>
        <legend>{field.label}</legend>
        <div className={s.chipRow}>
          {field.options?.map((o) => (
            <label key={o} className={s.chip}>
              <input
                type="radio"
                name={field.id}
                value={o}
                checked={value === o}
                onChange={() => onChange(o)}
              />
              <span>{o}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }
  if (field.kind === "select") {
    return (
      <label className={s.field}>
        <span>{field.label}</span>
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {field.options?.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <label className={s.field}>
      <span>{field.label}</span>
      <input
        type="text"
        value={value}
        placeholder={field.placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
