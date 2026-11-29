import type { CSSProperties } from "react";

import type { HeroWords } from "@/lib/client";

import styles from "./word-field.module.css";

/**
 * The hero for any business without a map: three rows of giant type made of
 * the client's own vocabulary, sliding in opposite directions as `--p`
 * (scroll progress, set by the stage) runs from 0 to 1. Pure CSS, no JS.
 */
export default function WordField({ media }: { media: HeroWords }) {
  const { words } = media;
  // Each row starts at a different word so the rows never line up.
  const rows = [0, 1, 2].map((r) => {
    const shift = Math.round((r * words.length) / 3);
    const order = [...words.slice(shift), ...words.slice(0, shift)];
    // Repeated so a row is always wider than the screen, whatever it slides.
    return [...order, ...order, ...order];
  });

  return (
    <div className={styles.wrap} aria-hidden="true">
      {rows.map((row, r) => (
        <p
          key={r}
          className={`${styles.row} ${r === 1 ? styles.solid : styles.outline}`}
          style={{ "--dir": r % 2 ? 1 : -1 } as CSSProperties}
        >
          {row.map((word, i) => (
            <span key={i} className={styles.word}>
              {word}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
