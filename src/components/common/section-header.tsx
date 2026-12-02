import { ArrowRight } from "lucide-react";

export function SectionHeader({
  title,
  eyebrow,
  description,
  href,
  hrefLabel,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="text-center mb-12 lg:mb-16">
      {eyebrow && (
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-fresh uppercase mb-3">
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl lg:text-4xl font-bold text-charcoal tracking-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
      {href && hrefLabel && (
        <div className="mt-6 inline-flex items-center gap-2">
          <a href={href} className="text-sm font-medium text-brand-forest hover:text-brand-fresh transition-colors">
            {hrefLabel}
            <ArrowRight className="size-4" />
          </a>
        </div>
      )}
    </div>
  );
}
