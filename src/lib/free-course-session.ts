// Mesmo contrato de cookies utilizado pelo Blog e pelo Enuncia.
// O site gratuito usa somente a chave publicável para autenticar alunos.
export function freeCourseSessionConfig() {
  if (process.env.NEXT_PUBLIC_WALDEMATICA_SHARED_SESSION !== "1") return null;
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  const domain = process.env.NEXT_PUBLIC_WALDEMATICA_COOKIE_DOMAIN;
  if (domain && domain !== ".waldematica.com.br") return null;
  return {
    url,
    key,
    cookieOptions: {
      name: domain ? "waldematica-conta-v1" : "waldematica-conta-local-v1",
      path: "/",
      sameSite: "lax" as const,
      secure: Boolean(domain),
      httpOnly: false,
      ...(domain ? { domain } : {}),
    },
  };
}

export function hasSharedCourseCookie(names: string[], name: string) {
  return names.some((value) => value === name || value.startsWith(`${name}.`));
}

export function confirmedCourseUser<T extends { email_confirmed_at?: string | null; is_anonymous?: boolean; email?: string }>(user: T | null, error: unknown): T | null {
  return !error && user?.email_confirmed_at && !user.is_anonymous && user.email ? user : null;
}
