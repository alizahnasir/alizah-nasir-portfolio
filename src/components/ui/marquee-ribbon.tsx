const ITEMS = [
  "Full-Stack Web Engineering",
  "UI/UX & Brand Direction",
  "ICPC Algorithms & C++",
  "Open Source & GSoC Prep",
  "GDGoC MAJU Leadership",
  "Early AI & ML Exploration",
] as const;

export function MarqueeRibbon() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-[var(--line)] bg-[var(--surface)] py-3.5 select-none"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8">
            <span className="font-[family-name:var(--font-display)] text-sm font-medium text-[var(--foreground)]/80">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
