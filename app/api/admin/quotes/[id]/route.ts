import { createServiceClient } from "@/lib/supabase/service";
import { requireAdminResponse } from "@/lib/auth/require-admin-api";
import type { Database } from "@/types/database";
import { z } from "zod";
import { NextResponse } from "next/server";

type QuoteUpdate = Database["public"]["Tables"]["quotes"]["Update"];

const quoteStatusSchema = z.enum([
  "pending",
  "reviewing",
  "quoted",
  "accepted",
  "rejected",
]);

const patchSchema = z.object({
  status: quoteStatusSchema.optional(),
  admin_notes: z.string().nullable().optional(),
  quoted_price: z.coerce.number().min(0).nullable().optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: "Geçersiz id" }, { status: 400 });
  }

  try {
    const json: unknown = await req.json();
    const parsed = patchSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Geçersiz veri", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const supabase = createServiceClient();
    const updates: QuoteUpdate = {
      updated_at: new Date().toISOString(),
    };
    if (parsed.data.status !== undefined) updates.status = parsed.data.status;
    if (parsed.data.admin_notes !== undefined) {
      updates.admin_notes = parsed.data.admin_notes;
    }
    if (parsed.data.quoted_price !== undefined) {
      updates.quoted_price =
        parsed.data.quoted_price === null
          ? null
          : String(parsed.data.quoted_price);
    }

    const { data, error } = await supabase
      .from("quotes")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error) throw error;

    return NextResponse.json({ data });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
