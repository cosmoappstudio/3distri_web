"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SettingsFormProps = {
  initial: Record<string, string>;
  labels: Record<string, string>;
};

const ORDER = [
  "hero_title",
  "hero_subtitle",
  "contact_email",
  "contact_phone",
  "whatsapp_number",
  "company_name",
  "company_address",
  "quote_min_quantity",
];

export function SettingsForm({ initial, labels }: SettingsFormProps) {
  const [values, setValues] = useState(initial);
  const [loading, setLoading] = useState(false);

  const keys = useMemo(() => {
    const k = new Set([...ORDER, ...Object.keys(initial)]);
    return Array.from(k);
  }, [initial]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: values }),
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
      toast.success("Ayarlar güncellendi.");
    } catch {
      toast.error("Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {keys.map((key) => (
        <div key={key} className="space-y-2">
          <Label htmlFor={key}>{labels[key] ?? key}</Label>
          <Input
            id={key}
            value={values[key] ?? ""}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, [key]: e.target.value }))
            }
          />
        </div>
      ))}
      <Button type="submit" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Kaydediliyor
          </>
        ) : (
          "Kaydet"
        )}
      </Button>
    </form>
  );
}
