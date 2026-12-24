"use client";

import { useEffect, useRef, useState } from "react";
import { CAMPAIGN, isCampaignActive, remainingTime } from "./campaign";
import styles from "./campaign.module.css";

const SESSION_KEY = "waldematica-virada2027-abordagem";
const LAUNCHER = "#waldematica-ai-widget-root .wm-ai-launcher";
const greetings = [
  "Olá! Já começou a planejar sua preparação para o ENEM e os vestibulares de 2027?",
  "Na Virada Waldemática, você pode estudar Matemática por 12 meses com 20% de desconto usando VIRADA2027.",
  "Quer saber como funciona o Extensivo? Posso ajudar você a escolher com segurança!",
];

export function CampaignClock({ serverNow }: { serverNow: number }) {
  const [now, setNow] = useState(serverNow);
  useEffect(() => {
    // Usa o horário do servidor como referência e o relógio monotônico para o intervalo.
    const start = performance.now();
    const tick = () => {
      const current = serverNow + performance.now() - start;
      setNow(current);
      if (!isCampaignActive(current)) window.location.replace("/extensivo");
    };
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [serverNow]);
  const values = remainingTime(now);
  return (
    <div className={styles.clock} role="timer" aria-label="Tempo restante da promoção">
      {values.map((value, index) => <div key={index} className={styles.timeCell}><strong>{String(value).padStart(2, "0")}</strong><span>{["dias", "horas", "min", "seg"][index]}</span></div>)}
    </div>
  );
}

export function CopyCoupon() {
  const [feedback, setFeedback] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(CAMPAIGN.coupon);
      setFeedback("Cupom copiado!");
    } catch {
      setFeedback("Selecione e copie VIRADA2027 manualmente.");
    }
  }
  return <div className={styles.couponArea}>
    <div className={styles.coupon}><span><small>SEU CUPOM</small><code>{CAMPAIGN.coupon}</code></span><button type="button" onClick={copy}>Copiar</button></div>
    <p className={styles.copyFeedback} role="status">{feedback || "Informe seu e-mail e aplique o cupom no checkout."}</p>
  </div>;
}

function openExistingAgent() {
  const launcher = document.querySelector<HTMLButtonElement>(LAUNCHER);
  if (!launcher) return false;
  if (launcher.getAttribute("aria-expanded") !== "true") launcher.click();
  return true;
}

export function CampaignAgent() {
  const [visible, setVisible] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [messageCount, setMessageCount] = useState(0);
  const [failure, setFailure] = useState(false);
  const dismissed = useRef(false);
  const timers = useRef<number[]>([]);
  function hide() {
    dismissed.current = true;
    setVisible(false);
    try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* opcional */ }
  }
  useEffect(() => {
    function seen() {
      try { return sessionStorage.getItem(SESSION_KEY) === "1"; } catch { return false; }
    }
    const observer = new MutationObserver(() => {
      if (!dismissed.current && document.querySelector(LAUNCHER)?.getAttribute("aria-expanded") === "true") {
        dismissed.current = true;
        setVisible(false);
        try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* opcional */ }
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-expanded"] });
    timers.current.push(window.setTimeout(() => {
      if (dismissed.current || seen() || document.querySelector(LAUNCHER)?.getAttribute("aria-expanded") === "true") return;
      const compact = window.matchMedia("(max-width: 640px)").matches;
      setMobile(compact);
      setVisible(true);
      setMessageCount(1);
      if (!compact) {
        timers.current.push(window.setTimeout(() => setMessageCount(2), 1400));
        timers.current.push(window.setTimeout(() => setMessageCount(3), 3000));
      }
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* opcional */ }
    }, 5000));
    return () => { observer.disconnect(); timers.current.forEach(window.clearTimeout); timers.current = []; };
  }, []);
  if (!visible) return null;
  return <aside className={`${styles.agent} ${mobile ? styles.agentCompact : ""}`} aria-label="Convite do Agente IA Waldemática">
    <div className={styles.agentHeader}><span className={styles.agentAvatar} aria-hidden="true">W</span><div><strong>Agente IA Waldemática</strong><small>Assistente virtual</small></div><button type="button" onClick={hide} aria-label="Fechar convite">×</button></div>
    <div className={styles.agentMessages} aria-live="polite">
      {(mobile ? ["Posso ajudar você a aproveitar os 20% de desconto do Extensivo 2027!"] : greetings.slice(0, messageCount)).map(message => <p key={message}>{message}</p>)}
    </div>
    <div className={styles.agentActions}>
      <button type="button" onClick={() => { if (openExistingAgent()) hide(); else setFailure(true); }}>Conversar com a IA</button>
      <a href="#oferta" onClick={hide}>Ver minha oferta</a>
      {failure && <small role="status">O chat ainda não está disponível. Tente novamente ou veja a oferta.</small>}
    </div>
  </aside>;
}
