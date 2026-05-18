import { SettingsForm } from "@/components/admin/SettingsForm";
import { getAllSiteSettingsAdmin } from "@/lib/supabase/queries/settings";

const LABELS: Record<string, string> = {
  hero_title: "Hero başlık",
  hero_subtitle: "Hero alt yazı",
  contact_email: "İletişim e-posta",
  contact_phone: "İletişim telefon",
  whatsapp_number: "WhatsApp numarası",
  company_name: "Şirket adı",
  company_address: "Adres",
  quote_min_quantity: "Teklif formu minimum adet (tam sayı, örn. 10)",
};

const SETTINGS_DEFAULTS: Record<string, string> = {
  quote_min_quantity: "10",
};

export default async function AdminSettingsPage() {
  let rows: Awaited<ReturnType<typeof getAllSiteSettingsAdmin>> = [];
  let error: string | null = null;

  try {
    rows = await getAllSiteSettingsAdmin();
  } catch (e) {
    console.error(e);
    error = "Ayarlar yüklenemedi.";
  }

  const initial: Record<string, string> = { ...SETTINGS_DEFAULTS };
  for (const r of rows) {
    if (r.value != null) initial[r.key] = r.value;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Site ayarları
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Mağaza metinleri ve iletişim bilgileri.
        </p>
      </div>

      {error ? (
        <p className="text-destructive text-sm">{error}</p>
      ) : (
        <SettingsForm initial={initial} labels={LABELS} />
      )}
    </div>
  );
}
