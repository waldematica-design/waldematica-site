import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { freeCourseSessionConfig, hasSharedCourseCookie } from "./lib/free-course-session";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const config = freeCourseSessionConfig();
  if (config && hasSharedCourseCookie(request.cookies.getAll().map(({ name }) => name), config.cookieOptions.name)) {
    try {
      const supabase = createServerClient(config.url, config.key, {
        cookieOptions: config.cookieOptions,
        cookies: {
          getAll: () => request.cookies.getAll(),
          setAll(cookiesToSet, headers) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
            Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
          },
        },
      });
      await supabase.auth.getClaims();
    } catch {
      // A autorização efetiva ainda é verificada na página, com getUser().
    }
  }
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

// Não altera cache, sessões ou desempenho das páginas comerciais.
export const config = { matcher: ["/cursos-gratis/plataforma/:path*"] };
