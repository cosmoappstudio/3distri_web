import { notifyAdminNewQuote } from "@/lib/email/notify-quote-admin";
import { parseQuoteMinQuantity } from "@/lib/quote-min-quantity";
import { createClient } from "@/lib/supabase/server";
import { createQuoteSchema } from "@/lib/validations/quote";
import { NextResponse } from "next/server";

async function fetchQuoteMinQuantity(): Promise<number> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", "quote_min_quantity")
      .maybeSingle();
    if (data?.value != null) {
      return parseQuoteMinQuantity({ quote_min_quantity: data.value });
    }
  } catch (e) {
    console.error("fetchQuoteMinQuantity:", e);
  }
  return parseQuoteMinQuantity({});
}

export async function POST(req: Request) {
  try {
    const minQty = await fetchQuoteMinQuantity();
    const quoteSchema = createQuoteSchema(minQty);

    const body: unknown = await req.json();
    const parsed = quoteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Geçersiz form verisi",
          details: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const supabase = await createClient();
    const payload = {
      customer_name: parsed.data.customer_name,
      customer_email: parsed.data.customer_email,
      company_name: parsed.data.company_name ?? null,
      phone: parsed.data.phone ?? null,
      product_id: parsed.data.product_id ?? null,
      product_name: parsed.data.product_name,
      quantity: parsed.data.quantity,
      material: "—",
      color: parsed.data.color,
      infill_percentage: null,
      layer_height: null,
      notes: parsed.data.notes ?? null,
      stl_file_url: parsed.data.stl_file_url ?? null,
    };

    const { data, error } = await supabase
      .from("quotes")
      .insert(payload)
      .select("id")
      .single();

    if (error) throw error;

    void notifyAdminNewQuote({
      quoteId: data.id,
      customerName: parsed.data.customer_name,
      customerEmail: parsed.data.customer_email,
      productName: parsed.data.product_name,
      quantity: parsed.data.quantity,
    });

    return NextResponse.json({
      success: true,
      quote_id: data.id,
      message: "Talebiniz alındı. 24 saat içinde dönüş yapacağız.",
    });
  } catch (err) {
    console.error("Quote API error:", err);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
