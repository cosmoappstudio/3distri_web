"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Settings,
  FileText,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/client";

const links = [
  { href: "/admin", label: "Panel", icon: LayoutDashboard },
  { href: "/admin/quotes", label: "Talepler", icon: FileText, badge: true },
  { href: "/admin/products", label: "Ürünler", icon: Package },
  { href: "/admin/settings", label: "Ayarlar", icon: Settings },
];

type AdminSidebarProps = {
  pendingCount: number;
};

export function AdminSidebar({ pendingCount }: AdminSidebarProps) {
  const pathname = usePathname();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/admin/login";
  }

  return (
    <aside className="flex w-full flex-col border-r border-border bg-sidebar md:sticky md:top-0 md:h-screen md:w-56 md:shrink-0">
      <div className="border-b border-border px-4 py-4 md:px-5">
        <p className="font-heading text-sm font-semibold">Yönetim</p>
        <p className="text-muted-foreground text-xs">3Distri</p>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-3">
        {links.map(({ href, label, icon: Icon, badge }) => {
          const active =
            href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/60",
              )}
            >
              <Icon className="size-4" />
              <span className="flex-1">{label}</span>
              {badge && pendingCount > 0 ? (
                <Badge variant="secondary" className="ml-auto text-xs">
                  {pendingCount}
                </Badge>
              ) : null}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto border-t border-border p-3">
        <Button
          type="button"
          variant="ghost"
          className="w-full justify-start gap-2"
          onClick={() => void signOut()}
        >
          <LogOut className="size-4" />
          Çıkış
        </Button>
      </div>
    </aside>
  );
}
