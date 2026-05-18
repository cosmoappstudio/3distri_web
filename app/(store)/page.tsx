import Link from "next/link";
import { Layers, Leaf, PackageOpen, Palette, Truck } from "lucide-react";
import { HeroSection } from "@/components/store/HeroSection";
import { ProductGrid } from "@/components/store/ProductGrid";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { parseQuoteMinQuantity } from "@/lib/quote-min-quantity";
import { getPublishedProducts } from "@/lib/supabase/queries/products";
import { getPublicSiteSettings } from "@/lib/supabase/queries/settings";
import { isSupabasePublicConfigured } from "@/lib/supabase/anon-server";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

const DEFAULT_HERO_TITLE =
  "Sıradan Promosyonları Unutun. Markanıza Özel 3D Çözümlerle Tanışın!";
const DEFAULT_HERO_SUBTITLE =
  "3Distri, markanızın kimliğini yansıtan özel tasarım anahtarlıklar, kalemlikler, kartlıklar ve çok daha fazlasını yüksek kaliteli 3D baskı teknolojisiyle toptan üretiyor. Antalya'dan tüm Türkiye'ye, markanızı masalarda ve ceplerde kalıcı kılıyoruz.";

export default async function HomePage() {
  const configOk = isSupabasePublicConfigured();
  let settings: Record<string, string> = {};
  let products = null as Awaited<ReturnType<typeof getPublishedProducts>> | null;
  let error: string | null = null;

  try {
    settings = await getPublicSiteSettings();
    products = await getPublishedProducts();
  } catch (e) {
    console.error(e);
    error =
      "İçerik yüklenirken bir sorun oluştu. Lütfen daha sonra tekrar deneyin.";
  }

  if (!configOk && !error) {
    error =
      "Supabase anahtarları bulunamadı. Proje kökündeki `.env.local` içinde NEXT_PUBLIC_SUPABASE_URL ve NEXT_PUBLIC_SUPABASE_ANON_KEY olduğundan emin olun; terminalde boş export etmeyin (`unset NEXT_PUBLIC_SUPABASE_URL NEXT_PUBLIC_SUPABASE_ANON_KEY`). Sonra geliştirme sunucusunu yeniden başlatın.";
  }

  const heroTitle = settings.hero_title ?? DEFAULT_HERO_TITLE;
  const heroSubtitle = settings.hero_subtitle ?? DEFAULT_HERO_SUBTITLE;
  const whatsappNumber = settings.whatsapp_number ?? "";
  const quoteMin = parseQuoteMinQuantity(settings);

  const sectionY = "[padding-block:var(--section-y)]";

  return (
    <>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        whatsappNumber={whatsappNumber}
      />

      {error ? (
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6">
          <div
            role="alert"
            className="rounded-2xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-center text-sm text-destructive"
          >
            {error}
          </div>
        </div>
      ) : null}

      <section
        className={cn(
          "mx-auto max-w-6xl px-4 sm:px-6",
          sectionY,
        )}
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-primary font-semibold text-xs uppercase tracking-[0.2em]">
            Değer önerimiz
          </p>
          <h2 className="font-heading text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Neden 3Distri?
          </h2>
          <p className="text-muted-foreground mt-4 text-sm leading-relaxed sm:text-base">
            Geleneksel promosyon ürünleri kataloğa sıkışıp kalmıştır. Sizin markanız ise
            benzersizdir. 3Distri olarak biz:
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: PackageOpen,
              title: "Kalıp Maliyetsiz Üretim",
              desc:
                "Minimum sipariş adetlerinde esneklik ve kalıp maliyeti olmadan hızlı üretim sağlıyoruz.",
            },
            {
              icon: Palette,
              title: "Sınırsız Tasarım Özgürlüğü",
              desc:
                "Sadece logonuzu basmıyoruz; logonuzun formunda anahtarlıklar, markanıza özel karakterde kalemlikler tasarlıyoruz.",
            },
            {
              icon: Leaf,
              title: "Çevre Dostu Malzemeler",
              desc:
                "Üretimlerimizde doğada çözünebilen, bio-plastik (PLA) bazlı sürdürülebilir malzemeler kullanıyoruz.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <Card
              key={title}
              className="group border-border/70 bg-card/80 hover:border-primary/25 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <CardHeader className="space-y-4">
                <span className="bg-primary/10 text-primary ring-primary/15 inline-flex size-11 items-center justify-center rounded-xl ring-1 transition-colors group-hover:bg-primary/15">
                  <Icon className="size-6" strokeWidth={2} />
                </span>
                <CardTitle className="font-heading text-xl font-bold">
                  {title}
                </CardTitle>
                <CardDescription className="text-muted-foreground text-sm leading-relaxed">
                  {desc}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section
        className={cn(
          "border-border/60 bg-gradient-to-b from-muted/55 to-muted/25 dark:from-muted/25 dark:to-background/65 border-y",
          sectionY,
        )}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <div className="text-primary inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]">
              <Layers className="size-3.5" />
              Ürünler
            </div>
            <h2 className="font-heading text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
              Öne çıkanlar
            </h2>
            <p className="text-muted-foreground max-w-lg text-sm leading-relaxed">
              Yayınladığımız ürünlerden bir seçki. Tam listeyi katalogdan inceleyin;
              ürün detayında doğrudan teklif oluşturabilirsiniz.
            </p>
          </div>
          <Link
            href="/products"
            className={cn(buttonVariants({ size: "lg" }), "h-11 shrink-0 shadow-sm")}
          >
            Tüm katalog
          </Link>
        </div>
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
          <ProductGrid
            products={(products ?? []).slice(0, 6)}
            emptyMessage="Henüz vitrinde ürün yok."
          />
        </div>
      </section>

      <section
        className={cn("mx-auto max-w-6xl px-4 sm:px-6", sectionY)}
      >
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="font-heading text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
            Birlikte böyle ilerliyoruz
          </h2>
          <p className="text-muted-foreground mt-3 text-sm sm:text-base">
            Net adımlar; kimin ne zaman devreye gireceği belli bir yol haritası.
          </p>
        </div>
        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden
            className="bg-border/80 absolute left-0 right-0 top-10 hidden h-px lg:block xl:left-[12%] xl:right-[12%]"
          />
          {[
            "Ürün seçin veya ihtiyaçları paylaşın.",
            `Teklif formunu doldurun — minimum ${quoteMin} adet.`,
            "Teklifimizi görün ve onaylayın.",
            "Üretim ve teslim; süreç boyunca erişilebiliriz.",
          ].map((text, i) => (
            <div
              key={text}
              className="bg-card ring-border/60 relative rounded-2xl border border-transparent bg-gradient-to-br from-background to-muted/40 p-5 shadow-sm ring-1 transition-transform hover:-translate-y-1"
            >
              <span className="bg-primary text-primary-foreground font-heading mb-4 inline-flex size-10 items-center justify-center rounded-full text-sm font-bold shadow-md ring-4 ring-background">
                {i + 1}
              </span>
              <p className="text-foreground text-sm font-medium leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-zinc-950 py-14 text-white md:py-20">
        <div className="bg-primary/[0.15] absolute -bottom-40 right-[-20%] size-[24rem] rounded-full blur-[100px]" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:flex-row sm:items-center sm:gap-12 sm:px-6">
          <div className="flex gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
              <Truck className="size-7 text-cyan-200" strokeWidth={1.75} />
            </span>
            <div className="max-w-lg">
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Projenizi anlatın — hızlı dönüş alın
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Ürün, adet ve istediğiniz teslim yaklaşımı için tek kanaldan yazın;
                gerekli netlikte teklifle yanıtlıyoruz.
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-end">
            {(settings.whatsapp_number ?? "").replace(/\D/g, "") ? (
              <a
                href={`https://wa.me/${(settings.whatsapp_number ?? "").replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "inline-flex h-11 bg-white px-6 text-zinc-950 shadow-lg hover:bg-zinc-100",
                )}
              >
                WhatsApp ile yazın
              </a>
            ) : null}
            <a
              href={`mailto:${settings.contact_email ?? "info@3dprint.com"}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "inline-flex h-11 border-white/30 bg-transparent px-6 text-white hover:bg-white/10",
              )}
            >
              E-posta gönder
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
