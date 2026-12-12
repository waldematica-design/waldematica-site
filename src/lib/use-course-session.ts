"use client";

import { useEffect, useState } from "react";

type CourseSession = { unavailable?: boolean; accessGranted: boolean; accountConnected: boolean; name: string | null };
type Result = CourseSession | "loading" | "unavailable";
let pending: Promise<Result> | undefined;

function readSession() {
  // Cabeçalho e aulas compartilham apenas a consulta em andamento.
  pending ??= fetch("/api/leads/free-course", {
    cache: "no-store",
    credentials: "same-origin",
    signal: AbortSignal.timeout(15000),
  }).then(async (response): Promise<Result> => {
    if (!response.ok) return "unavailable";
    return await response.json() as CourseSession;
  }).catch((): Result => "unavailable").finally(() => { pending = undefined; });
  return pending;
}

export function useCourseSession() {
  const [session, setSession] = useState<Result>("loading");


  useEffect(() => {
    let active = true;
    async function refresh() {
      const result = await readSession();
      if (active) setSession(result);
    }
    function onVisible() {
      if (document.visibilityState === "visible") void refresh();
    }
    function onRestore(event: PageTransitionEvent) {
      if (event.persisted) void refresh();
    }
    function onRetry() {
      setSession("loading");
      void refresh();
    }
    void refresh();
    window.addEventListener("waldematica:retry-account", onRetry);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onRestore);
    return () => {
      active = false;
      window.removeEventListener("waldematica:retry-account", onRetry);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onRestore);
    };
  }, []);

  function retry() {
    window.dispatchEvent(new Event("waldematica:retry-account"));
  }
  return { session, retry };
}
