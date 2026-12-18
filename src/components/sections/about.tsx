"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutFacts, exploringNow, site } from "@/data/site";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const FACT_LINKS: Record<string, string | undefined> = {
  Building: "#work",
  Creative: "#design",
  Exploring: "#skills",
  Currently: "#about",
  Leadership: "#experience",
  Studying: "#about",
  Stack: "#skills",
};

export function About() {
  const reduce = useSafeReducedMotion();

  function handleMouseMove(e: React.MouseEvent<HTMLLIElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="section-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="I like figuring out how things work."
          />
        </Reveal>

        <div className="mt-10 grid gap-12 lg:mt-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal delay={0.04}>
            <div className="max-w-2xl space-y-4 text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
              {site.aboutExtended.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-xs font-medium text-[var(--accent-soft)]">
                Right now
              </p>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {exploringNow.map((item, i) => (
                  <motion.li
                    key={item.title}
                    onMouseMove={handleMouseMove}
                    whileHover={reduce ? undefined : { y: -3 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="spotlight-card group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors duration-200 hover:border-[var(--accent)]/45"
                  >
                    <p className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--accent)]">
                      {String(i + 1).padStart(2, "0")}.
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--foreground)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] transition-colors group-hover:text-[var(--foreground)]/80">
                      {item.detail}
                    </p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="sticky top-24 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-7">
              <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--foreground)]">
                Quick Snapshot
              </p>
              <dl className="mt-4 divide-y divide-[var(--line)]">
                {aboutFacts.map((fact) => {
                  const href = FACT_LINKS[fact.label];
                  const value =
                    fact.label === "Currently" ? "ICPC · GSoC" : fact.value;

                  const content = (
                    <div className="flex items-start justify-between gap-4 py-4">
                      <div className="grid flex-1 grid-cols-[6.5rem_1fr] gap-3">
                        <dt className="text-xs font-medium text-[var(--muted)] transition-colors group-hover:text-[var(--accent-soft)]">
                          {fact.label}
                        </dt>
                        <dd className="text-sm leading-snug text-[var(--foreground)]/90">
                          {value}
                        </dd>
                      </div>
                      {href ? (
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                      ) : null}
                    </div>
                  );

                  if (href) {
                    return (
                      <div key={fact.label}>
                        <a href={href} className="group block">
                          {content}
                        </a>
                      </div>
                    );
                  }

                  return (
                    <div key={fact.label} className="group">
                      {content}
                    </div>
                  );
                })}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
