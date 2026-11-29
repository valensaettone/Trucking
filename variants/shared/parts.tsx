import Image from "next/image";
import type { CSSProperties } from "react";

import type { Detail, Palette, Spec } from "./spec";

/** The palette and type of one design as CSS variables on its page root. */
export function vars(spec: Spec, p: Palette): CSSProperties {
  return {
    "--bg": p.bg,
    "--surface": p.surface,
    "--ink": p.ink,
    "--muted": p.muted,
    "--line": p.line,
    "--accent": p.accent,
    "--on-accent": p.onAccent,
    "--accent-text": p.accentText,
    "--display": spec.font.display,
    "--body": spec.font.body,
    "--font-display": spec.font.display,
    "--display-stretch": spec.font.stretch ?? "normal",
    "--display-weight": String(spec.font.weight ?? 700),
    "--display-tracking": spec.font.tracking ?? "-0.03em",
  } as CSSProperties;
}

/** The company logo; `onDark` picks the version that reads on dark grounds. */
export function Logo({
  spec,
  onDark,
  className,
  priority,
}: {
  spec: Spec;
  onDark: boolean;
  className?: string;
  priority?: boolean;
}) {
  const file = onDark && spec.logoOnDark === "light" ? "logo-light.png" : "logo.png";
  return (
    <Image
      className={className}
      src={`/clients/${spec.slug}/${file}`}
      alt={spec.name}
      width={spec.logo.width}
      height={spec.logo.height}
      priority={priority}
    />
  );
}

/** Contact details as a definition list, links where they have one. */
export function Details({ items, className }: { items: Detail[]; className?: string }) {
  return (
    <dl className={className}>
      {items.map((d) => (
        <div key={d.label}>
          <dt>{d.label}</dt>
          <dd>{d.href ? <a href={d.href}>{d.value}</a> : d.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Fills "{id}" placeholders from field values. */
export function fill(template: string, values: Record<string, string>, empty = "…") {
  return template.replace(/\{(\w+)\}/g, (_, id: string) => values[id]?.trim() || empty);
}

/** Fixed interface words of the shared designs, per language. */
const UI = {
  es: {
    skip: "Saltar al contenido",
    nav: "Principal",
    services: "Servicios",
    about: "Nosotros",
    contact: "Contacto",
    name: "Nombre",
    company: "Empresa",
    phone: "Teléfono",
    reach: "Teléfono o correo",
    message: "¿Qué necesitas mover?",
    messageHint: "Origen, destino y tipo de carga",
    request: "Tu solicitud",
    quoteThis: "Cotizar esta ruta",
    quoteService: "Cotizar este servicio",
    inQuote: "En tu solicitud",
    send: "Enviar solicitud",
    lanes: "Rutas",
    lanesLede: "Elige una ruta y la pasamos a tu solicitud.",
    servicesLede: "Elige un servicio y lo pasamos a tu solicitud.",
    route: "La ruta de tu carga",
    pending: "por definir",
    done: (n: string) => `Listo. En la web real, ${n} recibiría tu solicitud y te contactaría.`,
    applied: (n: string) => `Listo. En la web real, ${n} recibiría tu postulación.`,
  },
  en: {
    skip: "Skip to content",
    nav: "Main",
    services: "Services",
    about: "About",
    contact: "Contact",
    name: "Name",
    company: "Company",
    phone: "Phone",
    reach: "Phone or email",
    message: "What do you need to move?",
    messageHint: "Origin, destination and freight type",
    request: "Your request",
    quoteThis: "Quote this lane",
    quoteService: "Quote this service",
    inQuote: "In your request",
    send: "Send request",
    lanes: "Lanes",
    lanesLede: "Pick a lane and we add it to your request.",
    servicesLede: "Pick a service and we add it to your request.",
    route: "Your freight's route",
    pending: "to be confirmed",
    done: (n: string) => `Done. On the live site, ${n} would receive your request and get back to you.`,
    applied: (n: string) => `Done. On the live site, ${n} would receive your application.`,
  },
};

export type Ui = (typeof UI)["es"];

export const uiFor = (spec: Spec): Ui => UI[spec.lang.startsWith("en") ? "en" : "es"];
