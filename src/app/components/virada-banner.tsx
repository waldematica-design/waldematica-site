"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CAMPAIGN, isCampaignActive, money, saleCents } from "../extensivo-2027/campaign";
import styles from "./virada-banner.module.css";

function getActive() {
  return isCampaignActive(Date.now());
}

function subscribe(notify: () => void) {
  // O site continua estático, mas o aviso não fica preso ao HTML de um deploy.
  const deadline = Math.max(0, CAMPAIGN.endsAt - Date.now());
  const timer = window.setTimeout(notify, Math.min(deadline, 2_147_483_647));
  const interval = window.setInterval(notify, 1000);
  window.addEventListener("pageshow", notify);
  document.addEventListener("visibilitychange", notify);
  return () => {
    window.clearTimeout(timer);
    window.clearInterval(interval);
    window.removeEventListener("pageshow", notify);
    document.removeEventListener("visibilitychange", notify);
  };
}

// Nunca incluir a oferta em HTML estático que possa ser servido após o prazo.
const getServerSnapshot = () => false;

export default function ViradaBanner({ variant = "strip" }: { variant?: "strip" | "inline" }) {
  const active = useSyncExternalStore(subscribe, getActive, getServerSnapshot);
  if (!active) return null;
  if (variant === "inline") {
    return <Link href="/extensivo-2027" prefetch={false} className={styles.inline}>
      <span className={styles.inlineBadge}>20% OFF</span>
      <span><strong>Extensivo 2027</strong> de <s className={styles.originalPrice}>{money(CAMPAIGN.originalCents)}</s> por <strong className={styles.salePrice}>{money(saleCents)}</strong> à vista até 31/12.</span>
      <span className={styles.arrow} aria-hidden="true">→</span>
    </Link>;
  }
  return <aside className={styles.strip} aria-label="Promoção Virada Waldemática 2027">
    <Link href="/extensivo-2027" prefetch={false} className={styles.stripLink}>
      <span className={styles.badge}>20% OFF</span>
      <span className={styles.copy}><strong>Virada Waldemática 2027</strong><span>Extensivo de <s className={styles.originalPrice}>{money(CAMPAIGN.originalCents)}</s> por <strong className={styles.salePrice}>{money(saleCents)}</strong> à vista · até 31/12 às 23h59</span></span>
      <span className={styles.cta}>Aproveitar oferta <span aria-hidden="true">→</span></span>
    </Link>
  </aside>;
}
