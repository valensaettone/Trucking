import type { Strings } from "@/lib/i18n";

import styles from "./preview-badge.module.css";

/**
 * Small fixed tag saying who made the page. It keeps the proposal from being
 * mistaken for the company's real site, and it is the way back to us.
 */
export default function PreviewBadge({ t }: { t: Strings }) {
  return (
    <a
      className={styles.badge}
      href="https://www.visual-magnet.com"
      target="_blank"
      rel="noopener"
    >
      <span className={styles.dot} aria-hidden="true" />
      {t.preview} <strong>Visual Magnet</strong>
    </a>
  );
}
