import { NextResponse, type NextRequest } from "next/server";
import { checkSiteGate } from "@/lib/site-gate";
import { updateSession } from "@/lib/supabase/middleware";

export async function proxy(request: NextRequest) {
  const blocked = await checkSiteGate(request);
  if (blocked) return blocked;

  const { pathname } = request.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return updateSession(request);
  }

  return NextResponse.next();
}

export const config = {
  // Mọi đường dẫn, kể cả /images và /brand; chỉ bỏ qua tệp CSS/JS đã build.
  matcher: ["/((?!_next/static/).*)"],
};
