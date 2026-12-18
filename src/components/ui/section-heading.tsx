import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <div className="mb-4 flex flex-wrap items-center gap-2.5 text-sm">
        {index ? (
          <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--accent)]">
            {index}.
          </span>
        ) : null}
        {eyebrow ? (
          <span className="font-medium text-[var(--foreground)]/80">
            {eyebrow}
          </span>
        ) : null}
        <span className="hidden h-px w-8 bg-[var(--line-strong)] sm:block" />
      </div>
      <h2 className="font-[family-name:var(--font-display)] text-[2rem] leading-[1.08] font-semibold tracking-tight text-[var(--foreground)] [text-wrap:balance] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
