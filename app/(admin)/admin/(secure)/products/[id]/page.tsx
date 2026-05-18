import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { getProductByIdAdmin } from "@/lib/supabase/queries/products";
import { productRowToFormData } from "@/lib/mappers/product-form";

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminEditProductPage({ params }: PageProps) {
  const { id } = await params;
  let row = null as Awaited<ReturnType<typeof getProductByIdAdmin>>;

  try {
    row = await getProductByIdAdmin(id);
  } catch (e) {
    console.error(e);
  }

  if (!row) notFound();

  const defaultValues = productRowToFormData(row);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Ürün düzenle
        </h1>
        <p className="text-muted-foreground mt-1 text-sm font-mono">{row.id}</p>
      </div>
      <ProductForm
        mode="edit"
        productId={row.id}
        defaultValues={defaultValues}
      />
    </div>
  );
}
