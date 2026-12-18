import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-[family-name:var(--font-display)] font-semibold text-[var(--foreground)]">
            {site.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>Karachi · BS Computer Science · MAJU</span>
        </div>

        <div className="flex items-center gap-6">
          <p className="font-[family-name:var(--font-mono)] text-xs tabular-nums" suppressHydrationWarning>
            © {new Date().getFullYear()}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--foreground)]/80 transition-colors hover:text-[var(--accent-soft)] whitespace-nowrap shrink-0"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
