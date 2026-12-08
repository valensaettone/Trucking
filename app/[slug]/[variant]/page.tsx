import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getClient } from "@/clients";
import { stringsFor } from "@/lib/i18n";
import { VARIANTS, getVariant } from "@/variants";
import { VARIANT_LIST } from "@/variants/list";

import PreviewBadge from "../../components/preview-badge";
import VariantSwitch from "../../components/variant-switch";

/** Only registered variants exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.entries(VARIANTS).flatMap(([slug, list]) =>
    list.map((v) => ({ slug, variant: v.id })),
  );
}

export async function generateMetadata(
  props: PageProps<"/[slug]/[variant]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const client = getClient(slug);
  if (!client) return {};
  const icons = `/clients/${client.slug}`;

  return {
    title: client.seo.title,
    description: client.seo.description,
    robots: { index: false, follow: false },
    icons: { icon: `${icons}/icon.png`, apple: `${icons}/apple-icon.png` },
  };
}

export default async function VariantPage(props: PageProps<"/[slug]/[variant]">) {
  const { slug, variant } = await props.params;
  const client = getClient(slug);
  const v = getVariant(slug, variant);
  if (!client || !v) notFound();

  const t = stringsFor(client);

  return (
    <div lang={client.lang}>
      <v.Page />
      <PreviewBadge t={t} />
      <VariantSwitch slug={slug} current={v.id} variants={VARIANT_LIST[slug]} t={t} />
    </div>
  );
}
