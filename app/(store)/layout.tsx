import { Navbar } from "@/components/store/Navbar";
import { Footer } from "@/components/store/Footer";
import { getPublicSiteSettings } from "@/lib/supabase/queries/settings";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let settings: Record<string, string> = {};
  try {
    settings = await getPublicSiteSettings();
  } catch {
    settings = {};
  }

  const companyName = settings.company_name ?? "3Distri";
  const contactEmail = settings.contact_email ?? "info@3dprint.com";
  const contactPhone = settings.contact_phone ?? "";
  const whatsappNumber = settings.whatsapp_number ?? "";

  return (
    <>
      <Navbar />
      <div className="flex-1 [--section-y:clamp(4rem,8vw,6.5rem)]">{children}</div>
      <Footer
        companyName={companyName}
        contactEmail={contactEmail}
        contactPhone={contactPhone}
        whatsappNumber={whatsappNumber}
      />
    </>
  );
}
