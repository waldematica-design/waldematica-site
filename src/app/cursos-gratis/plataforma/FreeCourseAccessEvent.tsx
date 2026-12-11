"use client";

import { useEffect } from "react";

// Mantém a origem comercial no cadastro existente, sem impedir o acesso às aulas.
export default function FreeCourseAccessEvent({ userId }: { userId: string }) {
  useEffect(() => {
    const key = `waldematica-free-course-access:${userId}`;
    try {
      if (sessionStorage.getItem(key)) return;
      // Evita duplicar a requisição em montagens repetidas nesta sessão.
      sessionStorage.setItem(key, "pending");
    } catch { /* O registro não depende do armazenamento local. */ }
    const params = new URLSearchParams(window.location.search);
    void fetch("/api/leads/free-course", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pagePath: window.location.pathname,
        utmSource: params.get("utm_source") ?? "",
        utmMedium: params.get("utm_medium") ?? "",
        utmCampaign: params.get("utm_campaign") ?? "",
      }),
    }).then((response) => {
      try {
        if (response.ok) sessionStorage.setItem(key, "recorded");
        else sessionStorage.removeItem(key);
      } catch { /* sem ação */ }
    }).catch(() => {
      try { sessionStorage.removeItem(key); } catch { /* sem ação */ }
    });
  }, [userId]);
  return null;
}
