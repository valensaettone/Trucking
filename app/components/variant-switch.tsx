"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { Strings } from "@/lib/i18n";

import styles from "./variant-switch.module.css";

type Props = {
  slug: string;
  current: string;
  variants: { id: string; name: string }[];
  /** Interface text in the client's language (see lib/i18n.ts). */
  t: Pick<Strings, "variantLabel" | "variantAria" | "variantHintTitle" | "variantHintNext">;
};

/** Fills "{n}", "{id}" and "{name}" in an i18n template. */
const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

/** When the hint first shows, how often it comes back, and for how long. */
const FIRST_MS = 6_000;
const EVERY_MS = 40_000;
const SHOW_MS = 6_000;

/**
 * Fixed control to jump between a client's design variants. It sits opposite
 * the preview badge and, like it, belongs to the proposal, not the design.
 *
 * Prospects don't always notice it, so a short hint rises out of it soon
 * after the page opens and again every 40 seconds, pointing at the next
 * variant. It stops once the visitor has used the switch, and skips while
 * the tab is in the background.
 */
export default function VariantSwitch({ slug, current, variants, t }: Props) {
  const [hint, setHint] = useState(false);
  const used = useRef(false);

  const index = variants.findIndex((v) => v.id === current);
  const next = variants[(index + 1) % variants.length];

  useEffect(() => {
    let hide: number | undefined;
    const show = () => {
      if (used.current || document.hidden) return;
      setHint(true);
      hide = window.setTimeout(() => setHint(false), SHOW_MS);
    };
    const first = window.setTimeout(show, FIRST_MS);
    const every = window.setInterval(show, EVERY_MS);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(every);
      window.clearTimeout(hide);
    };
  }, []);

  const stop = () => {
    used.current = true;
    setHint(false);
  };

  return (
    <nav
      className={styles.switch}
      aria-label={fill(t.variantAria, { n: variants.length })}
      data-hint={hint || undefined}
      onPointerEnter={stop}
      onFocus={stop}
    >
      {next && next.id !== current && (
        <Link
          href={`/${slug}/${next.id}`}
          className={styles.hint}
          aria-hidden={!hint}
          tabIndex={hint ? 0 : -1}
        >
          <span className={styles.hintTitle}>
            {fill(t.variantHintTitle, { n: variants.length })}
          </span>
          <span className={styles.hintText}>
            {fill(t.variantHintNext, { id: next.id, name: next.name })}
          </span>
        </Link>
      )}
      <span className={styles.label}>{t.variantLabel}</span>
      {variants.map((v) => (
        <Link
          key={v.id}
          href={`/${slug}/${v.id}`}
          className={styles.item}
          aria-current={v.id === current ? "page" : undefined}
          title={v.name}
        >
          <span className={styles.num}>{v.id}</span>
          <span className={styles.name}>{v.name}</span>
        </Link>
      ))}
    </nav>
  );
}
