import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth/admin-session";

export const dynamic = "force-dynamic";

/** Yalnızca `/admin/login` — Edge/header’a bağlı değil */
export default async function AdminGuestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAdmin } = await getAdminUser();
  if (user && isAdmin) {
    redirect("/admin");
  }

  return <>{children}</>;
}
