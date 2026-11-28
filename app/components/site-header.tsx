"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import type { Client } from "@/lib/client";
import type { Strings } from "@/lib/i18n";

import styles from "./site-header.module.css";

export default function SiteHeader({
  client,
  t,
}: {
  client: Client;
  t: Strings;
}) {
  const NAV = [
    { label: t.navServices, href: "#services" },
    ...(client.drivers ? [{ label: t.navDrivers, href: "#drivers" }] : []),
    { label: `${t.why} ${client.name}`, href: "#why" },
    { label: t.navContact, href: "#contact" },
  ];
  const logo = `/clients/${client.slug}`;
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // The header inverts once it leaves the video stage.
    const onScroll = () => {
      const stage = document.getElementById("hero");
      const threshold = stage
        ? stage.offsetTop + stage.offsetHeight - window.innerHeight * 0.35
        : window.innerHeight;
      setSolid(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={styles.header}
      data-solid={solid}
      data-open={open}
    >
      <div className={styles.inner}>
        {/* The supplied lockup has a black wordmark, so the white silhouette
            is used while the header sits over the video and the full-colour
            one takes over when the header turns solid. */}
        <a
          className={styles.brand}
          href="#hero"
          aria-label={`${client.legalName} — ${t.home}`}
          style={
            {
              "--logo-ratio": client.logo.width / client.logo.height,
            } as CSSProperties
          }
        >
          <Image
            className={`${styles.logo} ${styles.logoLight}`}
            src={
              client.logo.onDark === "original"
                ? `${logo}/logo.png`
                : `${logo}/logo-light.png`
            }
            alt=""
            width={client.logo.width}
            height={client.logo.height}
            priority
            aria-hidden="true"
          />
          <Image
            className={`${styles.logo} ${styles.logoDark}`}
            src={`${logo}/logo.png`}
            alt={client.legalName}
            width={client.logo.width}
            height={client.logo.height}
            priority
          />
        </a>

        <nav className={styles.nav} aria-label={t.primaryNav}>
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className={styles.quote} href="#contact" onClick={() => setOpen(false)}>
            {t.quote}
          </a>
        </nav>

        <button
          className={styles.toggle}
          type="button"
          aria-expanded={open}
          aria-label={open ? t.closeMenu : t.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
