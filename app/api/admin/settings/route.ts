import { createServiceClient } from "@/lib/supabase/service";
import { requireAdminResponse } from "@/lib/auth/require-admin-api";
import { z } from "zod";
import { NextResponse } from "next/server";

const bodySchema = z.object({
  settings: z.record(z.string(), z.string()),
});

export async function PUT(req: Request) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  try {
    const json: unknown = await req.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Geçersiz veri", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const supabase = createServiceClient();
    const now = new Date().toISOString();
    const rows = Object.entries(parsed.data.settings).map(([key, value]) => ({
      key,
      value,
      updated_at: now,
    }));

    const { error } = await supabase.from("site_settings").upsert(rows, {
      onConflict: "key",
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
