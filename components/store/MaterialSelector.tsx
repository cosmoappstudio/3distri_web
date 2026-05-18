"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type MaterialSelectorProps = {
  /** Available material labels */
  options: string[];
  value: string[];
  onChange: (next: string[]) => void;
};

/** Checkbox group used on the catalog filters (see also ProductFilters). */
export function MaterialSelector({
  options,
  value,
  onChange,
}: MaterialSelectorProps) {
  const set = new Set(value);

  return (
    <div className="space-y-3" role="group" aria-label="Materyal seçimi">
      {options.map((opt) => (
        <div key={opt} className="flex items-center gap-2">
          <Checkbox
            id={`mat-${opt}`}
            checked={set.has(opt)}
            onCheckedChange={(c) => {
              const next = new Set(value);
              if (c === true) next.add(opt);
              else next.delete(opt);
              onChange(Array.from(next));
            }}
          />
          <Label htmlFor={`mat-${opt}`} className="font-normal">
            {opt}
          </Label>
        </div>
      ))}
    </div>
  );
}
