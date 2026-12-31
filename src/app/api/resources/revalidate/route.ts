import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

const ADMIN_COOKIE_NAME = "aivstack_admin_session";
const SESSION_SECRET = "aivstack_super_secure_admin_session_token_2026";

function isAuthed(req: NextRequest): boolean {
  const session = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return session === SESSION_SECRET;
}

export async function POST(req: NextRequest) {
  if (!isAuthed(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const slug = typeof body.slug === "string" ? body.slug.trim() : "";
    const previousSlug =
      typeof body.previousSlug === "string" ? body.previousSlug.trim() : "";
    const scope = typeof body.scope === "string" ? body.scope.trim() : "resources";

    revalidatePath("/");
    revalidatePath("/sitemap.xml");

    if (scope === "works") {
      revalidatePath("/portfolio");
      if (slug) revalidatePath(`/portfolio/${slug}`);
      if (previousSlug && previousSlug !== slug) {
        revalidatePath(`/portfolio/${previousSlug}`);
      }
    } else if (scope === "clients") {
      // Home already revalidated above
    } else {
      revalidatePath("/resources");
      if (slug) revalidatePath(`/resources/${slug}`);
      if (previousSlug && previousSlug !== slug) {
        revalidatePath(`/resources/${previousSlug}`);
      }
    }

    return NextResponse.json({ revalidated: true });
  } catch {
    return NextResponse.json({ error: "Revalidation failed" }, { status: 500 });
  }
}
