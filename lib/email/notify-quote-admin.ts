import "server-only";

type NotifyParams = {
  quoteId: string;
  customerName: string;
  customerEmail: string;
  productName: string;
  quantity: number;
};

/** Resend REST API — RESEND_API_KEY ve ADMIN_EMAIL tanımlıysa admin'e bildirim gönderir. */
export async function notifyAdminNewQuote(params: NotifyParams): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.ADMIN_EMAIL?.trim();
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ?? "onboarding@resend.dev";
  const base = process.env.NEXT_PUBLIC_BASE_URL?.trim() ?? "";

  if (!apiKey || !to) return;

  const panelLink = base
    ? `${base.replace(/\/$/, "")}/admin/quotes/${params.quoteId}`
    : `(panel: /admin/quotes/${params.quoteId})`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Yeni teklif talebi #${params.quoteId}`,
        text: [
          `Müşteri: ${params.customerName}`,
          `E-posta: ${params.customerEmail}`,
          `Ürün: ${params.productName}`,
          `Adet: ${params.quantity}`,
          "",
          `Panel: ${panelLink}`,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[notify-quote-admin] Resend:", res.status, body);
    }
  } catch (e) {
    console.error("[notify-quote-admin]", e);
  }
}
