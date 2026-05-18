import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description?: ReactNode;
  eyebrow?: string;
};

export function PageHeader({ title, description, eyebrow }: PageHeaderProps) {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="bg-primary/80 pointer-events-none absolute -left-px top-1 h-[2.875rem] w-1 rounded-full sm:top-2 sm:h-[3.25rem]"
      />
      <div className="pl-5">
        {eyebrow ? (
          <p className="text-primary font-semibold text-xs uppercase tracking-[0.22em]">
            {eyebrow}
          </p>
        ) : null}
        <h1
          className={`font-heading text-foreground font-bold tracking-tight sm:text-4xl ${eyebrow ? "mt-1" : ""} text-3xl`}
        >
          {title}
        </h1>
        {description ? (
          <div className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
            {description}
          </div>
        ) : null}
      </div>
    </div>
  );
}
