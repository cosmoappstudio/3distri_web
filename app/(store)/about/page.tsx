import type { Metadata } from "next";
import { PageHeader } from "@/components/store/PageHeader";

export const metadata: Metadata = {
  title: "Hakkımızda",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-[var(--section-y)] pt-10 sm:px-6 sm:pt-12">
      <PageHeader
        eyebrow="Hakkımızda"
        title="Antalya'dan Geleceğin Üretim Teknolojisine: 3Distri"
        description='Antalya merkezli bir teknoloji ve tasarım girişimi olarak, markaların kurumsal kimliklerini "üçüncü boyuta" taşımak amacıyla yola çıktık.'
      />

      <div className="border-border/80 bg-card/70 mt-10 space-y-6 rounded-2xl border p-8 text-[0.9375rem] leading-relaxed shadow-sm sm:p-10">
        <p className="text-muted-foreground">
          3Distri, geleneksel toptan promosyon anlayışını, 3D yazıcı teknolojilerinin
          esnekliği ve hızıyla yeniden tanımlıyor. Klasik çakmak, kalem veya standart
          ajandaların ötesine geçerek; markaların ruhunu yansıtan, tamamen onlara özel
          figürler, anahtarlıklar, kalemlikler ve masaüstü aksesuarları tasarlayıp
          üretiyoruz.
        </p>
        <p className="text-muted-foreground">
          Vizyonumuz; markaların müşterileriyle kurduğu bağa, dokunulabilir ve
          unutulmaz 3 boyutlu tasarımlarla değer katmak. Sürdürülebilir üretim
          süreçlerimizle, çevreye zarar vermeden yüksek kaliteli kurumsal çözümler
          sunuyoruz.
        </p>
      </div>
    </div>
  );
}
