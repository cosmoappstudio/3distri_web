import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { QuoteRow } from "@/types/database";
import { cn } from "@/lib/utils";

function statusBadgeClass(status: string) {
  switch (status) {
    case "pending":
      return "border-amber-200 bg-amber-100 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100";
    case "reviewing":
      return "border-sky-200 bg-sky-100 text-sky-950 dark:bg-sky-950/40 dark:text-sky-100";
    case "quoted":
      return "border-violet-200 bg-violet-100 text-violet-950 dark:bg-violet-950/40 dark:text-violet-100";
    case "accepted":
      return "border-emerald-200 bg-emerald-100 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100";
    case "rejected":
      return "border-red-200 bg-red-100 text-red-950 dark:bg-red-950/40 dark:text-red-100";
    default:
      return "";
  }
}

function statusLabel(status: string) {
  const labels: Record<string, string> = {
    pending: "Bekliyor",
    reviewing: "İnceleniyor",
    quoted: "Teklif verildi",
    accepted: "Kabul",
    rejected: "Red",
  };
  return labels[status] ?? status;
}

type QuoteTableProps = {
  quotes: QuoteRow[];
};

export function QuoteTable({ quotes }: QuoteTableProps) {
  return (
    <div className="rounded-md border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tarih</TableHead>
            <TableHead>Müşteri</TableHead>
            <TableHead>Ürün</TableHead>
            <TableHead className="text-right">Miktar</TableHead>
            <TableHead>Renk</TableHead>
            <TableHead>Durum</TableHead>
            <TableHead className="text-right">İşlem</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {quotes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-muted-foreground h-24 text-center">
                Henüz talep yok.
              </TableCell>
            </TableRow>
          ) : (
            quotes.map((q) => (
              <TableRow key={q.id}>
                <TableCell className="whitespace-nowrap text-sm">
                  {new Date(q.created_at).toLocaleString("tr-TR")}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{q.customer_name}</span>
                    <span className="text-muted-foreground text-xs">
                      {q.customer_email}
                    </span>
                  </div>
                </TableCell>
                <TableCell>{q.product_name}</TableCell>
                <TableCell className="text-right">{q.quantity}</TableCell>
                <TableCell>{q.color}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={statusBadgeClass(q.status)}
                  >
                    {statusLabel(q.status)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Link
                    href={`/admin/quotes/${q.id}`}
                    className={cn(
                      buttonVariants({ size: "sm", variant: "outline" }),
                    )}
                  >
                    Detay
                  </Link>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
