import { NextRequest, NextResponse } from "next/server";
import { FREE_COURSE_COOKIE, hasValidFreeCourseAccess } from "../../../cursos-gratis/free-course-access";
import { getConfirmedFreeCourseUser } from "../../../../lib/free-course-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type LeadRequest = {
  whatsapp?: unknown;
  emailMarketingConsent?: unknown;
  whatsappMarketingConsent?: unknown;
  website?: unknown;
  pagePath?: unknown;
  utmSource?: unknown;
  utmMedium?: unknown;
  utmCampaign?: unknown;
};

function cleanString(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function json(data: object, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

// Aceita a sessão unificada e os cookies antigos ainda não vencidos.
export async function GET(request: NextRequest) {
  const legacy = hasValidFreeCourseAccess(request.cookies.get(FREE_COURSE_COOKIE)?.value);
  try {
    const user = await getConfirmedFreeCourseUser(true);
    const display = user?.user_metadata?.display_name;
    const name = user ? (typeof display === "string" && display.trim()) || user.email?.split("@")[0] || "Minha conta" : null;
    return json({ accessGranted: Boolean(user) || legacy, accountConnected: Boolean(user), name });
  } catch {
    return json({ accessGranted: legacy, accountConnected: false, name: null, unavailable: true });
  }
}

// Registra o interesse e os consentimentos opcionais do titular autenticado.
// Não cria novas credenciais de demonstração e não aceita e-mail do navegador.
export async function POST(request: NextRequest) {
  if (request.headers.get("origin") !== request.nextUrl.origin) return json({ ok: false }, 403);
  const user = await getConfirmedFreeCourseUser();
  if (!user?.email) return json({ ok: false }, 401);

  let body: LeadRequest;
  try {
    const input: unknown = await request.json();
    if (!input || typeof input !== "object" || Array.isArray(input)) return json({ ok: false }, 400);
    body = input as LeadRequest;
  } catch {
    return json({ ok: false }, 400);
  }
  if (cleanString(body.website, 120)) return json({ ok: false }, 400);

  const email = user.email.trim().toLowerCase();
  const displayName = cleanString(user.user_metadata?.display_name, 80) || email.split("@")[0].slice(0, 80);
  const name = displayName.length >= 2 ? displayName : "Aluno";
  const whatsapp = cleanString(body.whatsapp, 30);
  const pagePath = cleanString(body.pagePath, 240) || "/cursos-gratis/";
  const utmSource = cleanString(body.utmSource, 120);
  const utmMedium = cleanString(body.utmMedium, 120);
  const utmCampaign = cleanString(body.utmCampaign, 180);
  const emailMarketingConsent = body.emailMarketingConsent === true;
  const whatsappMarketingConsent = Boolean(whatsapp) && body.whatsappMarketingConsent === true;

  const supabaseUrl = (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/$/, "");
  const supabaseSecret = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!supabaseUrl || !supabaseSecret) return json({ ok: false }, 503);

  try {
    const supabaseResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/capture_lead`, {
      method: "POST",
      headers: {
        apikey: supabaseSecret,
        Authorization: `Bearer ${supabaseSecret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_name: name,
        p_email: email,
        p_whatsapp: whatsapp || null,
        p_email_marketing_consent: emailMarketingConsent,
        p_whatsapp_marketing_consent: whatsappMarketingConsent,
        p_source: "curso_gratis",
        p_event_type: "free_course_access",
        p_page_path: pagePath,
        p_utm_source: utmSource || null,
        p_utm_medium: utmMedium || null,
        p_utm_campaign: utmCampaign || null,
        p_metadata: { product: "cursos-gratis", modules: 3, videos: 23, account: "waldematica" },
      }),
      cache: "no-store",
    });
    if (!supabaseResponse.ok) {
      console.error("Free course contact registration failed:", supabaseResponse.status);
      return json({ ok: false }, 503);
    }
    return json({ ok: true, accessGranted: true });
  } catch {
    console.error("Free course contact registration failed.");
    return json({ ok: false }, 503);
  }
}
