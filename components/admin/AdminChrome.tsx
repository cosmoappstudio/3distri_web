"use client";

import { usePathname } from "next/navigation";
import { AdminSidebar } from "./AdminSidebar";

type AdminChromeProps = {
  children: React.ReactNode;
  pendingCount: number;
};

export function AdminChrome({ children, pendingCount }: AdminChromeProps) {
  const pathname = usePathname();
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <AdminSidebar pendingCount={pendingCount} />
      <main className="flex-1 bg-muted/20 p-4 sm:p-6 md:overflow-y-auto">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
