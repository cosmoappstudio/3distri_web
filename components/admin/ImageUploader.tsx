"use client";

import Image from "next/image";
import { useState } from "react";
import { Loader2, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ImageUploaderProps = {
  urls: string[];
  onChange: (urls: string[]) => void;
  max?: number;
  disabled?: boolean;
  className?: string;
};

export function ImageUploader({
  urls,
  onChange,
  max = 5,
  disabled,
  className,
}: ImageUploaderProps) {
  const [loading, setLoading] = useState(false);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    const remaining = max - urls.length;
    if (remaining <= 0) {
      toast.error(`En fazla ${max} görsel yükleyebilirsiniz.`);
      return;
    }
    setLoading(true);
    try {
      const nextUrls = [...urls];
      const list = Array.from(files).slice(0, remaining);
      for (const file of list) {
        const fd = new FormData();
        fd.set("file", file);
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: fd,
        });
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
        const url =
          typeof json === "object" &&
          json !== null &&
          "url" in json &&
          typeof (json as { url: unknown }).url === "string"
            ? (json as { url: string }).url
            : null;
        if (!url) throw new Error("Yanıt hatalı");
        nextUrls.push(url);
      }
      onChange(nextUrls);
      toast.success("Görseller yüklendi.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Hata");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {urls.map((url, i) => (
          <div
            key={url}
            className="group relative aspect-square overflow-hidden rounded-md border border-border bg-muted"
          >
            <Image
              src={url}
              alt=""
              fill
              sizes="200px"
              className="object-cover"
            />
            <Button
              type="button"
              size="icon"
              variant="destructive"
              className="absolute right-1 top-1 size-8 opacity-0 transition-opacity group-hover:opacity-100"
              disabled={disabled || loading}
              onClick={() => {
                const next = urls.filter((_, idx) => idx !== i);
                onChange(next);
              }}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ))}
      </div>

      {urls.length < max ? (
        <label
          className={cn(
            "inline-flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-border px-3 py-2 text-sm transition-colors hover:bg-muted",
            (disabled || loading) && "pointer-events-none opacity-60",
          )}
        >
          {loading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Upload className="size-4" />
          )}
          Görsel ekle ({urls.length}/{max})
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            className="sr-only"
            disabled={disabled || loading}
            onChange={(e) => void onFiles(e.target.files)}
          />
        </label>
      ) : null}
    </div>
  );
}
