import { NextResponse } from "next/server";
import { getAdminUser } from "@/lib/auth/admin-session";

/** Use in Route Handlers. Returns 401 response if not admin, otherwise null. */
export async function requireAdminResponse(): Promise<NextResponse | null> {
  const { isAdmin } = await getAdminUser();
  if (!isAdmin) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  return null;
}
