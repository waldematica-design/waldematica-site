"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import gateStyles from "./FreeCourseGate.module.css";

// O catálogo e a plataforma de demonstração continuam inalterados.
type Props = { modules: { videos: unknown[] }[] };
const DEMO_URL = "/cursos-gratis/plataforma/";
const RETURN_PATH = encodeURIComponent("/auth/cursos-gratis/");
const SIGNUP_URL = `https://blog.waldematica.com.br/criar-conta/?next=${RETURN_PATH}`;
const LOGIN_URL = `https://blog.waldematica.com.br/entrar/?next=${RETURN_PATH}`;

export default function FreeCoursePlayer({ modules }: Props) {
  const [accessGranted, setAccessGranted] = useState(false);
  const [accountConnected, setAccountConnected] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);
  const [whatsapp, setWhatsapp] = useState("");
  const [emailConsent, setEmailConsent] = useState(false);
  const [whatsappConsent, setWhatsappConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const videoCount = modules.reduce((count, course) => count + course.videos.length, 0);

  useEffect(() => {
    let mounted = true;
    fetch("/api/leads/free-course", { cache: "no-store" })
      .then(async (response) => response.ok ? await response.json() as { accessGranted?: boolean; accountConnected?: boolean } : null)
      .then((data) => {
        if (mounted) {
          setAccessGranted(data?.accessGranted === true);
          setAccountConnected(data?.accountConnected === true);
        }
      })
      .catch(() => { if (mounted) { setAccessGranted(false); setAccountConnected(false); } })
      .finally(() => { if (mounted) setCheckingAccess(false); });
    return () => { mounted = false; };
  }, []);

  async function saveContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setMessage("");
    setFailed(false);
    try {
      const params = new URLSearchParams(window.location.search);
      const response = await fetch("/api/leads/free-course", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          whatsapp: whatsapp.trim(),
          emailMarketingConsent: emailConsent,
          whatsappMarketingConsent: Boolean(whatsapp.trim()) && whatsappConsent,
          website,
          pagePath: window.location.pathname,
          utmSource: params.get("utm_source") ?? "",
          utmMedium: params.get("utm_medium") ?? "",
          utmCampaign: params.get("utm_campaign") ?? "",
        }),
      });
      if (!response.ok) throw new Error("contact_registration_failed");
      setMessage("Informações enviadas. Você já pode continuar estudando.");
    } catch {
      setFailed(true);
      setMessage("Não foi possível salvar agora. Você pode continuar estudando normalmente.");
    } finally {
      setLoading(false);
    }
  }

  if (checkingAccess) {
    return <div className={gateStyles.loadingCard} role="status">Conferindo o acesso às aulas...</div>;
  }

  if (accessGranted) {
    return (
      <div className={gateStyles.gate}>
        <div className={gateStyles.copy}>
          <span className={gateStyles.eyebrow}>ACESSO GRATUITO LIBERADO</span>
          <h3>Conheça a Waldemática IA por dentro.</h3>
          <p>Explore o ambiente de demonstração e assista às {videoCount} videoaulas gratuitas de Álgebra, Geometria Plana e Trigonometria.</p>
          <div className={gateStyles.benefits}>
            <span>✓ Aulas gratuitas</span>
            <span>✓ Sem criar conta na Waldemática IA</span>
          </div>
        </div>
        <div className={gateStyles.form}>
          <Link href={DEMO_URL} target="_blank" rel="noopener noreferrer" className={gateStyles.submit}>
            Abrir plataforma gratuita em outra aba <span>→</span>
          </Link>
          <p className={gateStyles.privacy}>Os recursos premium são apenas demonstrativos e requerem assinatura.</p>
          {!accountConnected ? (
            <p className={gateStyles.privacy}>Seu acesso anterior permanece válido até o vencimento. <a href={SIGNUP_URL}>Crie sua conta Waldemática</a> ou <a href={LOGIN_URL}>entre na conta existente</a> para continuar usando os serviços gratuitos.</p>
          ) : (
            <details>
              <summary>Receber novidades e ofertas (opcional)</summary>
              <form onSubmit={saveContact}>
                <div className={gateStyles.field}>
                  <label htmlFor="free-course-whatsapp">WhatsApp <span>opcional</span></label>
                  <input id="free-course-whatsapp" type="tel" autoComplete="tel" value={whatsapp} onChange={(event) => { setWhatsapp(event.target.value); if (!event.target.value.trim()) setWhatsappConsent(false); }} maxLength={30} placeholder="(19) 99999-9999" />
                </div>
                <div className={gateStyles.honeypot} aria-hidden="true">
                  <label htmlFor="free-course-website">Website</label>
                  <input id="free-course-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                </div>
                <label className={gateStyles.checkRow}><input type="checkbox" checked={emailConsent} onChange={(event) => setEmailConsent(event.target.checked)} /><span>Quero receber novidades, aulas e ofertas da Waldemática por e-mail.</span></label>
                {whatsapp.trim() && <label className={gateStyles.checkRow}><input type="checkbox" checked={whatsappConsent} onChange={(event) => setWhatsappConsent(event.target.checked)} /><span>Autorizo contato da Waldemática pelo WhatsApp.</span></label>}
                {message && <p className={failed ? gateStyles.error : gateStyles.privacy} role="status">{message}</p>}
                <button className={gateStyles.submit} type="submit" disabled={loading}>{loading ? "Salvando..." : "Enviar informações opcionais"}</button>
                <p className={gateStyles.privacy}>O envio não é necessário para assistir às aulas. Consulte nossa <Link href="/politica-de-privacidade">Política de Privacidade</Link>.</p>
              </form>
            </details>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={gateStyles.gate}>
      <div className={gateStyles.gateGlow} />
      <div className={gateStyles.copy}>
        <span className={gateStyles.eyebrow}>ACESSO GRATUITO</span>
        <h3>Libere os 3 módulos com sua conta Waldemática.</h3>
        <p>Uma única conta para o Blog, o Enuncia e as {videoCount} videoaulas gratuitas de Álgebra, Geometria Plana e Trigonometria.</p>
        <div className={gateStyles.benefits}>
          <span>✓ Cadastro gratuito</span>
          <span>✓ Sem cartão de crédito</span>
          <span>✓ Mesmo login do Blog e do Enuncia</span>
        </div>
      </div>
      <div className={gateStyles.form}>
        <a href={SIGNUP_URL} className={gateStyles.submit}>Criar minha conta gratuita <span>→</span></a>
        <a href={LOGIN_URL} className={gateStyles.submit}>Já tenho conta · Entrar <span>→</span></a>
        <p className={gateStyles.privacy}>A conta gratuita não concede acesso aos cursos pagos da Waldemática IA. Consulte nossa <Link href="/politica-de-privacidade">Política de Privacidade</Link>.</p>
      </div>
    </div>
  );
}
