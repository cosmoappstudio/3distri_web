import Image from "next/image";
import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllProductsAdmin } from "@/lib/supabase/queries/products";
import { cn } from "@/lib/utils";

export default async function AdminProductsPage() {
  let products: Awaited<ReturnType<typeof getAllProductsAdmin>> = [];
  let error: string | null = null;

  try {
    products = await getAllProductsAdmin();
  } catch (e) {
    console.error(e);
    error = "Ürünler yüklenemedi.";
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Ürünler
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Ürünleri düzenleyin veya vitrine ekleyin.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className={cn(buttonVariants(), "inline-flex items-center")}
        >
          <Plus className="mr-1 size-4" />
          Yeni ürün
        </Link>
      </div>

      {error ? (
        <p className="text-destructive text-sm">{error}</p>
      ) : (
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-20">Görsel</TableHead>
                <TableHead>Ad</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Durum</TableHead>
                <TableHead className="text-right">İşlem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-muted-foreground h-24 text-center">
                    Henüz ürün yok.
                  </TableCell>
                </TableRow>
              ) : (
                products.map((p) => {
                  const thumb = p.images?.[0];
                  return (
                    <TableRow key={p.id}>
                      <TableCell>
                        <div className="relative size-14 overflow-hidden rounded-md bg-muted">
                          {thumb ? (
                            <Image
                              src={thumb}
                              alt=""
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          ) : (
                            <span className="text-muted-foreground flex h-full items-center justify-center text-[10px]">
                              —
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell>{p.category ?? "—"}</TableCell>
                      <TableCell>
                        {p.is_published ? (
                          <Badge>Yayında</Badge>
                        ) : (
                          <Badge variant="secondary">Taslak</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Link
                            href={`/admin/products/${p.id}`}
                            aria-label="Düzenle"
                            className={cn(
                              buttonVariants({
                                variant: "outline",
                                size: "icon",
                              }),
                            )}
                          >
                            <Pencil className="size-4" />
                          </Link>
                          <DeleteProductButton
                            productId={p.id}
                            productName={p.name}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
