import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { confirmedCourseUser, freeCourseSessionConfig, hasSharedCourseCookie } from "./free-course-session";

export async function getConfirmedFreeCourseUser() {
  const config = freeCourseSessionConfig();
  if (!config) return null;
  const cookieStore = await cookies();
  if (!hasSharedCourseCookie(cookieStore.getAll().map(({ name }) => name), config.cookieOptions.name)) return null;
  try {
    const supabase = createServerClient(config.url, config.key, {
      cookieOptions: config.cookieOptions,
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // Server Components não escrevem cookies; o proxy renova a sessão.
          }
        },
      },
    });
    const { data: { user }, error } = await supabase.auth.getUser();
    return confirmedCourseUser(user, error);
  } catch {
    return null;
  }
}
