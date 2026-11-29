import type { Client } from "@/lib/client";

import type { Detail, Spec } from "./spec";

/** Font stacks for the specs. */
export const FONT = {
  geist: 'var(--font-geist-sans), "Helvetica Neue", Arial, sans-serif',
  archivo: 'var(--font-archivo), "Helvetica Neue", Arial, sans-serif',
  barlow: 'var(--font-barlow-condensed), "Arial Narrow", sans-serif',
  plex: 'var(--font-plex), "Helvetica Neue", Arial, sans-serif',
  manrope: 'var(--font-manrope), "Helvetica Neue", Arial, sans-serif',
  schibsted: 'var(--font-schibsted), "Helvetica Neue", Arial, sans-serif',
};

/**
 * The parts of a spec that come straight from the verified client file, so
 * a spec only writes what is new: palettes, type, the quote, the journey.
 */
export function fromClient(client: Client, details: Detail[]) {
  return {
    slug: client.slug,
    name: client.name,
    legalName: client.legalName,
    lang: client.lang,
    logo: { width: client.logo.width, height: client.logo.height },
    logoOnDark: (client.logo.onDark === "original" ? "original" : "light") as Spec["logoOnDark"],
    services: client.services.items,
    feature: client.services.feature,
    why: client.why,
    join: client.join,
    contact: { title: client.contact.title, lede: client.contact.lede, details },
    footerLocation: client.footerLocation,
  };
}
