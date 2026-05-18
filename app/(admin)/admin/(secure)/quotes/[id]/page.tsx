import Link from "next/link";
import { notFound } from "next/navigation";
import { QuoteDetailForm } from "@/components/admin/QuoteDetailForm";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getQuoteByIdAdmin } from "@/lib/supabase/queries/quotes";
import { getSignedStlUrl } from "@/lib/supabase/storage";
import { cn } from "@/lib/utils";

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminQuoteDetailPage({ params }: PageProps) {
  const { id } = await params;
  let row = null as Awaited<ReturnType<typeof getQuoteByIdAdmin>>;

  try {
    row = await getQuoteByIdAdmin(id);
  } catch (e) {
    console.error(e);
  }

  if (!row) notFound();

  let stlHref: string | null = null;
  const raw = row.stl_file_url;
  if (raw) {
    if (raw.startsWith("http")) {
      stlHref = raw;
    } else {
      stlHref = await getSignedStlUrl(raw, 7200);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/quotes"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
        >
          ← Taleplere dön
        </Link>
        <Badge variant="outline" className="text-xs">
          {new Date(row.created_at).toLocaleString("tr-TR")}
        </Badge>
      </div>

      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Talep detayı
        </h1>
        <p className="text-muted-foreground mt-1 text-sm font-mono">{row.id}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Müşteri</CardTitle>
            <CardDescription>İletişim bilgileri</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <span className="text-muted-foreground">Ad: </span>
              {row.customer_name}
            </p>
            <p>
              <span className="text-muted-foreground">E-posta: </span>
              <a className="underline" href={`mailto:${row.customer_email}`}>
                {row.customer_email}
              </a>
            </p>
            {row.company_name ? (
              <p>
                <span className="text-muted-foreground">Firma: </span>
                {row.company_name}
              </p>
            ) : null}
            {row.phone ? (
              <p>
                <span className="text-muted-foreground">Telefon: </span>
                {row.phone}
              </p>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Üretim detayı</CardTitle>
            <CardDescription>Ürün ve işlem parametreleri</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <span className="text-muted-foreground">Ürün: </span>
              {row.product_name}
            </p>
            <p>
              <span className="text-muted-foreground">Miktar: </span>
              {row.quantity}
            </p>
            <p>
              <span className="text-muted-foreground">Renk: </span>
              {row.color}
            </p>
            {row.material && row.material !== "—" ? (
              <p>
                <span className="text-muted-foreground">Materyal (eski): </span>
                {row.material}
              </p>
            ) : null}
            {row.layer_height ? (
              <p>
                <span className="text-muted-foreground">Katman: </span>
                {row.layer_height}
              </p>
            ) : null}
            {row.infill_percentage != null ? (
              <p>
                <span className="text-muted-foreground">Doluluk: </span>%
                {row.infill_percentage}
              </p>
            ) : null}
            {stlHref ? (
              <p>
                <span className="text-muted-foreground">Dosya: </span>
                <a
                  className="text-primary underline"
                  href={stlHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  Marka logosunu indir
                </a>
              </p>
            ) : null}
          </CardContent>
        </Card>
      </div>

      {row.notes ? (
        <Card>
          <CardHeader>
            <CardTitle>Müşteri notu</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm whitespace-pre-wrap">{row.notes}</p>
          </CardContent>
        </Card>
      ) : null}

      <div>
        <h2 className="mb-3 text-lg font-medium">Yönetim</h2>
        <QuoteDetailForm quote={row} />
      </div>
    </div>
  );
}
