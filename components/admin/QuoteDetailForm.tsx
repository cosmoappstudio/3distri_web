"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { QuoteRow } from "@/types/database";

const STATUSES = [
  "pending",
  "reviewing",
  "quoted",
  "accepted",
  "rejected",
] as const;

function statusLabel(s: string) {
  const m: Record<string, string> = {
    pending: "Bekliyor",
    reviewing: "İnceleniyor",
    quoted: "Teklif verildi",
    accepted: "Kabul",
    rejected: "Red",
  };
  return m[s] ?? s;
}

type QuoteDetailFormProps = {
  quote: QuoteRow;
};

export function QuoteDetailForm({ quote }: QuoteDetailFormProps) {
  const router = useRouter();
  const [status, setStatus] = useState(String(quote.status));
  const [adminNotes, setAdminNotes] = useState(quote.admin_notes ?? "");
  const [quotedPrice, setQuotedPrice] = useState(
    quote.quoted_price != null ? String(quote.quoted_price) : "",
  );
  const [loading, setLoading] = useState(false);

  async function onSave() {
    setLoading(true);
    try {
      const priceNum =
        quotedPrice.trim() === "" ? null : Number(quotedPrice.replace(",", "."));
      if (priceNum !== null && Number.isNaN(priceNum)) {
        toast.error("Geçerli bir fiyat girin.");
        setLoading(false);
        return;
      }
      const res = await fetch(`/api/admin/quotes/${quote.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          admin_notes: adminNotes || null,
          quoted_price: priceNum,
        }),
      });
      const json: unknown = await res.json();
      if (!res.ok) {
        const msg =
          typeof json === "object" &&
          json !== null &&
          "error" in json &&
          typeof (json as { error: unknown }).error === "string"
            ? (json as { error: string }).error
            : "Kayıt başarısız";
        toast.error(msg);
        return;
      }
      toast.success("Güncellendi.");
      router.refresh();
    } catch {
      toast.error("Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 rounded-lg border border-border bg-card p-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Durum</Label>
          <Select
            value={status}
            onValueChange={(v) => setStatus(v ?? "pending")}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {statusLabel(s)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="quoted_price">Teklif fiyatı (₺)</Label>
          <Input
            id="quoted_price"
            inputMode="decimal"
            value={quotedPrice}
            onChange={(e) => setQuotedPrice(e.target.value)}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="admin_notes">Admin notu</Label>
        <Textarea
          id="admin_notes"
          rows={4}
          value={adminNotes}
          onChange={(e) => setAdminNotes(e.target.value)}
        />
      </div>
      <Button onClick={() => void onSave()} disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Kaydediliyor
          </>
        ) : (
          "Kaydet"
        )}
      </Button>
    </div>
  );
}
