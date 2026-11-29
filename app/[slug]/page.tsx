import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

import { CLIENTS, getClient } from "@/clients";
import { stringsFor } from "@/lib/i18n";
import { themeVars } from "@/lib/theme";
import { hasVariants } from "@/variants/list";

import PreviewBadge from "../components/preview-badge";
import Reveal from "../components/reveal";
import RouteMap from "../components/route-map";
import ScrollStage from "../components/scroll-stage";
import {
  Contact,
  Join,
  Services,
  SiteFooter,
  WhyUs,
} from "../components/sections";
import SiteHeader from "../components/site-header";
import WordField from "../components/word-field";

/**
 * Only registered clients exist; anything else is a 404. Clients with design
 * variants have no root page: `proxy.ts` sends them to `/<slug>/1`.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return CLIENTS.filter((c) => !hasVariants(c.slug)).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/[slug]">,
): Promise<Metadata> {
  const client = getClient((await props.params).slug);
  if (!client) return {};
  const icons = `/clients/${client.slug}`;

  return {
    title: client.seo.title,
    description: client.seo.description,
    // These are proposals built on real companies' names: never let them
    // compete with the company's own site in search.
    robots: { index: false, follow: false },
    icons: {
      icon: `${icons}/icon.png`,
      apple: `${icons}/apple-icon.png`,
    },
    openGraph: {
      title: client.seo.title,
      description: client.seo.description,
      locale: client.lang.replace("-", "_"),
      type: "website",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#070c13",
  colorScheme: "light",
};

export default async function ClientPage(props: PageProps<"/[slug]">) {
  const client = getClient((await props.params).slug);
  if (!client) notFound();
  const t = stringsFor(client);

  return (
    // The root layout is shared, so the language and the brand colours are
    // set here: `lang` for assistive tech, the accent scale as CSS variables.
    <div lang={client.lang} style={themeVars(client.theme) as CSSProperties}>
      <a className="skip-link" href="#services">
        {t.skip}
      </a>

      <SiteHeader client={client} t={t} />

      <main id="main">
        <ScrollStage
          client={client}
          t={t}
          backdrop={
            client.hero.media.kind === "map" ? (
              <RouteMap map={client.hero.media} />
            ) : client.hero.media.kind === "words" ? (
              <WordField media={client.hero.media} />
            ) : null
          }
        />
        <Services client={client} t={t} />
        <Join client={client} t={t} />
        <WhyUs client={client} t={t} />
        <Contact client={client} t={t} />
      </main>

      <SiteFooter client={client} t={t} />
      <PreviewBadge t={t} />
      <Reveal />
    </div>
  );
}
