"use client";

import { useCallback, useState } from "react";
import { UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type LogoUploaderProps = {
  onPathReady: (path: string | null) => void;
  disabled?: boolean;
  className?: string;
};

const ACCEPT = ".pdf,.png,.svg,application/pdf,image/png,image/svg+xml";

export function LogoUploader({
  onPathReady,
  disabled,
  className,
}: LogoUploaderProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const onFile = useCallback(
    async (file: File) => {
      setError(null);
      setLoading(true);
      try {
        const fd = new FormData();
        fd.set("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const json: unknown = await res.json();
        if (!res.ok) {
          const msg =
            typeof json === "object" &&
            json !== null &&
            "error" in json &&
            typeof (json as { error: unknown }).error === "string"
              ? (json as { error: string }).error
              : "Yükleme başarısız";
          throw new Error(msg);
        }
        const path =
          typeof json === "object" &&
          json !== null &&
          "path" in json &&
          typeof (json as { path: unknown }).path === "string"
            ? (json as { path: string }).path
            : null;
        if (!path) throw new Error("Yanıt hatalı");
        setFileName(file.name);
        onPathReady(path);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Hata");
        setFileName(null);
      } finally {
        setLoading(false);
      }
    },
    [onPathReady],
  );

  return (
    <div className={cn("space-y-2", className)}>
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-border p-6 text-center text-sm transition-colors hover:bg-muted/50">
        <UploadCloud className="mb-2 size-8 text-muted-foreground" />
        <span className="font-medium">PDF, PNG veya SVG yükleyin</span>
        <span className="text-muted-foreground mt-1 text-xs">
          Marka logonuz — en fazla 10 MB. Opsiyonel.
        </span>
        <input
          type="file"
          accept={ACCEPT}
          className="sr-only"
          disabled={disabled || loading}
          onChange={(ev) => {
            const f = ev.target.files?.[0];
            if (f) void onFile(f);
            ev.target.value = "";
          }}
        />
      </label>
      {loading ? (
        <p className="text-muted-foreground text-xs">Yükleniyor…</p>
      ) : null}
      {fileName ? (
        <p className="text-xs text-emerald-600 dark:text-emerald-400">
          Yüklendi: {fileName}
        </p>
      ) : null}
      {error ? <p className="text-destructive text-xs">{error}</p> : null}
      <div className="flex gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disabled || loading || !fileName}
          onClick={() => {
            setFileName(null);
            onPathReady(null);
          }}
        >
          Dosyayı kaldır
        </Button>
      </div>
    </div>
  );
}
