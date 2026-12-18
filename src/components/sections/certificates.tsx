"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { certificates } from "@/data/site";

export function Certificates() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollByAmount(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: "smooth" });
  }

  return (
    <section id="certificates" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              index="06"
              eyebrow="Certificates"
              title="Milestones completed along the way."
              description="Verified courses, competitive programming milestones, and technical foundations."
            />
          </Reveal>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Scroll certificates left"
              onClick={() => scrollByAmount(-1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--foreground)]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll certificates right"
              onClick={() => scrollByAmount(1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--foreground)]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="subtle-scrollbar mt-10 flex items-stretch gap-4 overflow-x-auto pb-4 snap-x snap-proximity"
        >
          {certificates.map((cert, index) => (
            <a
              key={cert.id}
              href={cert.href || "#certificates"}
              target={cert.href ? "_blank" : undefined}
              rel={cert.href ? "noreferrer" : undefined}
              data-cursor={cert.src ? "VIEW" : "PDF"}
              onClick={(e) => {
                if (!cert.href) e.preventDefault();
              }}
              className="group flex w-[285px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors duration-200 hover:border-[var(--accent)]/50 sm:w-[340px]"
            >
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--accent-soft)]">
                  {String(index + 1).padStart(2, "0")} · {cert.date}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[var(--foreground)]">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--muted)]">{cert.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/70">
                  {cert.detail}
                </p>
              </div>

              {cert.href ? (
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--foreground)]/80 transition-colors group-hover:text-[var(--accent-soft)]">
                  Open Certificate
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              ) : null}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
