import { ProductForm } from "@/components/admin/ProductForm";
import type { ProductFormData } from "@/lib/validations/product";

const empty: ProductFormData = {
  name: "",
  slug: "",
  short_description: "",
  description: "",
  price_per_unit: undefined,
  min_order_quantity: 10,
  price_variants: [],
  category: undefined,
  materials: [],
  colors: [],
  images: [],
  is_published: false,
  tags: [],
};

export default function AdminNewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Yeni ürün
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Ürün bilgilerini doldurun ve kaydedin.
        </p>
      </div>
      <ProductForm mode="new" defaultValues={empty} />
    </div>
  );
}
