import { Suspense } from "react";
import { AdminLoginForm } from "./admin-login-form";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
          <Skeleton className="h-64 w-full max-w-md rounded-xl" />
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
