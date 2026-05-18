import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth/admin-session";

export const dynamic = "force-dynamic";

function safeAdminReturnPath(raw: string): string {
  if (!raw.startsWith("/admin")) return "/admin";
  if (raw === "/admin/login" || raw.startsWith("/admin/login/")) {
    return "/admin";
  }
  return raw;
}

/** Korunan panel rotaları (`/admin`, `/admin/quotes`, …) */
export default async function AdminSecureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathnameHeader = (await headers()).get("x-pathname") ?? "";
  const returnPath = safeAdminReturnPath(pathnameHeader || "/admin");

  const { user, isAdmin } = await getAdminUser();

  if (!user) {
    redirect(`/admin/login?next=${encodeURIComponent(returnPath)}`);
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center p-8">
        <p className="text-destructive font-medium">
          Bu alana erişim yetkiniz yok.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
