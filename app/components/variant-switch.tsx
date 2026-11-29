import Link from "next/link";

import styles from "./variant-switch.module.css";

type Props = {
  slug: string;
  current: string;
  variants: { id: string; name: string }[];
};

/**
 * Fixed control to jump between a client's design variants. It sits opposite
 * the preview badge and, like it, belongs to the proposal, not the design.
 */
export default function VariantSwitch({ slug, current, variants }: Props) {
  return (
    <nav className={styles.switch} aria-label="Propuestas de diseño">
      <span className={styles.label}>Propuesta</span>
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
