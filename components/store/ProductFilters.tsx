"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FunnelX, SlidersHorizontal } from "lucide-react";
import { useCallback, useMemo, useTransition } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** URL'de `cat` yok = tüm kategoriler; select içinde sabit "all" değeri */
const ALL = "all";

export type CatalogProduct = {
  id: string;
  materials: string[] | null;
  category: string | null;
};

type ProductFiltersProps = {
  products: CatalogProduct[];
  totalProductCount: number;
};

export function ProductFilters({
  products,
  totalProductCount,
}: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const materialOptions = useMemo(() => {
    const s = new Set<string>();
    for (const p of products) {
      for (const m of p.materials ?? []) s.add(m);
    }
    return Array.from(s).sort((a, b) => a.localeCompare(b, "tr"));
  }, [products]);

  const materialCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) {
      for (const m of p.materials ?? []) {
        map.set(m, (map.get(m) ?? 0) + 1);
      }
    }
    return map;
  }, [products]);

  const categoryOptions = useMemo(() => {
    const s = new Set<string>();
    for (const p of products) {
      if (p.category) s.add(p.category);
    }
    return Array.from(s).sort((a, b) => a.localeCompare(b, "tr"));
  }, [products]);

  const selectedMaterials = useMemo(
    () => new Set(searchParams.get("m")?.split(",").filter(Boolean) ?? []),
    [searchParams],
  );

  const rawCat = searchParams.get("cat");
  const selectedCategory =
    rawCat && categoryOptions.includes(rawCat) ? rawCat : ALL;

  const hasActiveFilters =
    selectedMaterials.size > 0 || selectedCategory !== ALL;

  const pushParams = useCallback(
    (next: { materials: Set<string>; category: string }) => {
      const params = new URLSearchParams(searchParams.toString());
      if (next.materials.size > 0) {
        params.set("m", Array.from(next.materials).join(","));
      } else {
        params.delete("m");
      }
      if (next.category && next.category !== ALL) {
        params.set("cat", next.category);
      } else {
        params.delete("cat");
      }
      startTransition(() => {
        router.push(`/products?${params.toString()}`);
      });
    },
    [router, searchParams],
  );

  const clearFilters = useCallback(() => {
    startTransition(() => {
      router.push("/products");
    });
  }, [router]);

  return (
    <aside
      className={cn(
        "ring-border/60 rounded-2xl border border-border/80 bg-card/90 shadow-lg shadow-black/[0.04] backdrop-blur-sm ring-1",
        "lg:sticky lg:top-[4.75rem] lg:self-start dark:shadow-black/30",
      )}
    >
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="text-muted-foreground size-4" />
          <p className="text-sm font-semibold tracking-tight">Filtrele</p>
        </div>
        <p className="text-muted-foreground mt-1 text-xs">
          Toplam{" "}
          <span className="text-foreground font-medium tabular-nums">
            {totalProductCount}
          </span>{" "}
          ürün
          {hasActiveFilters ? (
            <span className="text-primary font-medium"> · filtre uygulu</span>
          ) : null}
        </p>
      </div>

      <div className="space-y-5 px-4 py-4">
        <div>
          <p className="text-muted-foreground mb-2 text-xs font-medium uppercase tracking-wide">
            Materyal
          </p>
          <div className="space-y-2.5">
            {materialOptions.length === 0 ? (
              <p className="text-muted-foreground rounded-md border border-dashed border-border/80 bg-muted/30 px-3 py-2.5 text-xs leading-relaxed">
                Ürün kayıtlarında materyal bilgisi yok; vitrinde materyal
                seçenekleri tanımladığınızda buradan filtreleyebilirsiniz.
              </p>
            ) : (
              materialOptions.map((m) => {
                const count = materialCounts.get(m) ?? 0;
                const checked = selectedMaterials.has(m);
                return (
                  <label
                    key={m}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg border px-2.5 py-2 text-sm transition-colors",
                      checked
                        ? "border-primary/40 bg-primary/[0.06]"
                        : "border-transparent hover:bg-muted/50",
                    )}
                  >
                    <Checkbox
                      checked={checked}
                      disabled={pending}
                      onCheckedChange={(ch) => {
                        const next = new Set(selectedMaterials);
                        if (ch === true) next.add(m);
                        else next.delete(m);
                        pushParams({
                          materials: next,
                          category: selectedCategory,
                        });
                      }}
                    />
                    <span className="flex flex-1 items-center justify-between gap-2">
                      <span className="font-medium">{m}</span>
                      <span
                        className={cn(
                          "tabular-nums text-xs",
                          checked ? "text-primary" : "text-muted-foreground",
                        )}
                      >
                        {count}
                      </span>
                    </span>
                  </label>
                );
              })
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="category-select"
            className="text-muted-foreground text-xs font-medium uppercase tracking-wide"
          >
            Kategori
          </Label>
          <Select
            value={selectedCategory}
            onValueChange={(v) => {
              pushParams({
                materials: selectedMaterials,
                category: v ?? ALL,
              });
            }}
            disabled={pending || categoryOptions.length === 0}
          >
            <SelectTrigger
              id="category-select"
              className="h-10 w-full min-w-0 border-input bg-background"
            >
              <SelectValue placeholder="Kategori seçin" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>Tüm kategoriler</SelectItem>
              {categoryOptions.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {categoryOptions.length === 0 ? (
            <p className="text-muted-foreground text-xs">
              Yayınlanan ürünlerde kategori etiketi yok.
            </p>
          ) : null}
        </div>

        <Button
          type="button"
          variant={hasActiveFilters ? "secondary" : "outline"}
          size="sm"
          className={cn(
            "w-full gap-2 font-medium",
            hasActiveFilters &&
              "border-primary/20 bg-primary/10 hover:bg-primary/15",
          )}
          disabled={!hasActiveFilters || pending}
          onClick={clearFilters}
        >
          <FunnelX className="size-4" />
          Filtreleri temizle
        </Button>
      </div>
    </aside>
  );
}
