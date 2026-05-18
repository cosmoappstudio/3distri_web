"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Menu } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/store/ThemeToggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Anasayfa" },
  { href: "/products", label: "Ürünler" },
  { href: "/about", label: "Hakkımızda" },
  { href: "/contact", label: "İletişim" },
];

function NavLink({
  href,
  label,
  mobile,
}: {
  href: string;
  label: string;
  mobile?: boolean;
}) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium transition-colors",
        mobile
          ? "rounded-lg px-3 py-2.5 hover:bg-muted"
          : "relative py-1",
        !mobile && active
          ? "text-foreground"
          : !mobile
            ? "text-muted-foreground hover:text-foreground"
            : active
              ? "bg-primary/10 text-foreground"
              : "text-foreground",
      )}
    >
      {!mobile && active ? (
        <span
          className="bg-primary absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full"
          aria-hidden
        />
      ) : null}
      {label}
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="border-border/60 bg-background/80 supports-[backdrop-filter]:bg-background/70 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md ring-2 ring-background transition-transform group-hover:scale-[1.03]">
            <Box className="size-[1.15rem]" strokeWidth={2.25} />
          </span>
          <span className="font-heading text-foreground text-lg font-bold tracking-tight">
            3Distri
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <NavLink key={l.href} href={l.href} label={l.label} />
          ))}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle className="text-muted-foreground" />
          <Link
            href="/products"
            className={cn(
              buttonVariants({ size: "sm" }),
              "hidden shadow-sm sm:inline-flex",
            )}
          >
            Katalog
          </Link>
          <Sheet>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "md:hidden",
              )}
              aria-label="Menü"
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)]">
              <SheetHeader>
                <SheetTitle className="font-heading font-bold">Menü</SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-1">
                {links.map((l) => (
                  <NavLink
                    key={l.href}
                    href={l.href}
                    label={l.label}
                    mobile
                  />
                ))}
              </div>
              <Link
                href="/products"
                className={cn(buttonVariants(), "mt-8 w-full")}
              >
                Kataloğu aç
              </Link>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
