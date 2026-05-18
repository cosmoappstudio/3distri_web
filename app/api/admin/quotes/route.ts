import { listQuotesAdmin } from "@/lib/supabase/queries/quotes";
import { requireAdminResponse } from "@/lib/auth/require-admin-api";
import { NextResponse } from "next/server";

export async function GET() {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  try {
    const rows = await listQuotesAdmin();
    return NextResponse.json({ data: rows });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
