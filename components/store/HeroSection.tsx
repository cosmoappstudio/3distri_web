import Link from "next/link";
import {
  Clock,
  LayoutGrid,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroSectionProps = {
  title: string;
  subtitle: string;
  whatsappNumber: string;
};

function waHref(num: string): string | null {
  const digits = num.replace(/\D/g, "");
  return digits.length > 0
    ? `https://wa.me/${digits}?text=${encodeURIComponent("Merhaba, teklif almak istiyorum.")}`
    : null;
}

export function HeroSection({
  title,
  subtitle,
  whatsappNumber,
}: HeroSectionProps) {
  const whatsappHref = waHref(whatsappNumber);

  const explorePrimary = cn(
    buttonVariants({ size: "lg" }),
    "inline-flex h-11 min-w-[11rem] bg-white px-6 text-zinc-950 shadow-lg shadow-black/25 transition-all hover:scale-[1.02] hover:bg-zinc-100",
  );

  const teklifSecondary = cn(
    buttonVariants({ variant: "outline", size: "lg" }),
    "inline-flex h-11 border-white/25 bg-white/[0.04] px-6 text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10",
  );

  return (
    <section className="relative overflow-hidden bg-zinc-950 text-white">
      <div className="store-grid-bg pointer-events-none absolute inset-0 opacity-90" />
      <div className="bg-primary/[0.12] absolute -right-40 -top-36 size-[28rem] rounded-full blur-[100px]" />
      <div className="bg-cyan-400/15 absolute -left-24 top-1/4 size-[20rem] rounded-full blur-[90px]" />
      <div className="from-zinc-950/20 pointer-events-none absolute inset-x-0 bottom-0 top-1/3 bg-gradient-to-b to-zinc-950" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
        <div className="gap-14 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur-sm">
              <span className="bg-primary h-1.5 w-1.5 animate-pulse rounded-full" />
              Markanıza özel 3D promosyon üretimi
            </div>
            <h1 className="font-heading text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl md:leading-[1.1]">
              {title}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {subtitle}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/products"
                className={cn(explorePrimary, "justify-center gap-2")}
              >
                <LayoutGrid className="size-4" aria-hidden />
                Modelleri Keşfet
              </Link>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(teklifSecondary, "justify-center gap-2")}
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Teklif Al
                </a>
              ) : (
                <Link
                  href="/contact#teklif"
                  className={cn(teklifSecondary, "justify-center gap-2")}
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Teklif Al
                </Link>
              )}
            </div>
          </div>

          <div className="mt-12 flex w-full max-w-md flex-col gap-4 lg:mt-0 lg:max-w-sm">
            {[
              {
                icon: Clock,
                t: "24 saat içinde",
                d: "Talebinize hızlı ön geri dönüş",
              },
              {
                icon: ShieldCheck,
                t: "Kalite ve net süreç",
                d: "Tekrarlanabilir üretim, şeffaf teklif",
              },
            ].map(({ icon: Icon, t, d }) => (
              <div
                key={t}
                className="flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 backdrop-blur-md transition-transform hover:border-white/15"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/25 text-white">
                  <Icon className="size-5" strokeWidth={2} />
                </span>
                <div>
                  <p className="font-heading font-semibold">{t}</p>
                  <p className="text-sm text-zinc-400">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
