import Link from "next/link";
import {
  Boxes,
  Mail,
  Phone,
  MessageCircle,
  Sparkles,
} from "lucide-react";

type FooterProps = {
  companyName: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
};

function waLink(num: string) {
  const digits = num.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "#";
}

export function Footer({
  companyName,
  contactEmail,
  contactPhone,
  whatsappNumber,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/80 bg-gradient-to-b from-muted/50 to-muted/80 dark:from-card/60 dark:to-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:gap-12 sm:px-6 md:grid-cols-[1.35fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="bg-primary/15 text-primary flex size-10 items-center justify-center rounded-xl">
              <Boxes className="size-5" strokeWidth={2} />
            </span>
            <span className="font-heading text-lg font-bold tracking-tight">
              {companyName}
            </span>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
            Kurumsal 3D baskı üretimi: toptan fiyatlar, net iletişim ve tekrarlanabilir kalite ile
            projenizi hızlıca hayata geçiriyoruz.
          </p>
        </div>
        <div>
          <p className="text-foreground text-xs font-semibold uppercase tracking-[0.15em]">
            Keşfedin
          </p>
          <ul className="text-muted-foreground mt-4 space-y-3 text-sm">
            <li>
              <Link
                className="hover:text-primary inline-flex rounded-md underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                href="/products"
              >
                Ürün kataloğu
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-primary inline-flex rounded-md underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                href="/about"
              >
                Hakkımızda
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-primary inline-flex rounded-md underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                href="/contact"
              >
                Teklif talebi
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-foreground text-xs font-semibold uppercase tracking-[0.15em]">
            İletişim
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${contactEmail}`}
                className="text-muted-foreground hover:text-primary group inline-flex items-center gap-2.5 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="bg-background border-border inline-flex size-9 items-center justify-center rounded-lg border shadow-sm dark:bg-muted/50">
                  <Mail className="text-primary size-4" aria-hidden />
                </span>
                <span>{contactEmail}</span>
              </a>
            </li>
            {contactPhone ? (
              <li>
                <span className="text-muted-foreground inline-flex items-center gap-2.5">
                  <span className="bg-background border-border inline-flex size-9 items-center justify-center rounded-lg border shadow-sm dark:bg-muted/50">
                    <Phone className="text-primary size-4" aria-hidden />
                  </span>
                  {contactPhone}
                </span>
              </li>
            ) : null}
            <li>
              <a
                href={waLink(whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary inline-flex items-center gap-2.5 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="bg-background border-border inline-flex size-9 items-center justify-center rounded-lg border shadow-sm dark:bg-muted/50">
                  <MessageCircle className="text-primary size-4" aria-hidden />
                </span>
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-5">
        <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center text-xs sm:flex-row sm:px-6 sm:text-left">
          <p>
            © {year} {companyName}. Tüm hakları saklıdır.
          </p>
          <p className="text-muted-foreground flex items-center justify-center gap-1.5 opacity-85 sm:justify-end">
            <Sparkles className="text-primary size-3.5 shrink-0" aria-hidden />
            <span>Profesyonel toptan 3D baskı</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
