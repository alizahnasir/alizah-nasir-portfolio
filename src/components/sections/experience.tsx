"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/data/site";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { cn } from "@/lib/utils";

function TimelineProgressBeam({
  targetRef,
}: {
  targetRef: RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 75%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleY }}
      className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-[var(--accent-soft)] via-[var(--accent)] to-[var(--accent)]/40"
    />
  );
}

export function Experience() {
  const reduce = useSafeReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [mounted, setMounted] = useState(false);

  const firstId = `${experiences[0]?.role}-${experiences[0]?.org}`;
  const [openId, setOpenId] = useState<string | null>(firstId);
  const [activeScrollIndex, setActiveScrollIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - window.innerHeight * 0.36) -
              Math.abs(b.boundingClientRect.top - window.innerHeight * 0.36),
          );
        if (visible[0]) {
          const idx = Number(visible[0].target.getAttribute("data-exp-index"));
          if (!Number.isNaN(idx)) setActiveScrollIndex(idx);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function jumpToRole(index: number, id: string) {
    setOpenId(id);
    setActiveScrollIndex(index);
    const target = itemRefs.current[index];
    if (target) {
      target.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
      });
    }
  }

  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <SectionHeading
                index="04"
                eyebrow="Experience & Leadership"
                title="Roles I’ve held, and what I did in them."
                description="Scroll through the timeline to trace campus leadership, design direction, and operations work."
              />
            </Reveal>

            <div className="mt-8 hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 lg:block">
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                <span className="text-xs font-medium text-[var(--muted)]">
                  Timeline Tracker
                </span>
                <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--accent-soft)]">
                  {String(activeScrollIndex + 1).padStart(2, "0")} /{" "}
                  {String(experiences.length).padStart(2, "0")}
                </span>
              </div>
              <ol className="mt-3 space-y-1">
                {experiences.map((item, idx) => {
                  const id = `${item.role}-${item.org}`;
                  const isCurrent = activeScrollIndex === idx;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => jumpToRole(idx, id)}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-xs transition-colors duration-150",
                          isCurrent
                            ? "bg-[var(--accent)]/14 text-[var(--foreground)]"
                            : "text-[var(--muted)] hover:bg-white/[0.03] hover:text-[var(--foreground)]",
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={cn(
                              "font-[family-name:var(--font-mono)] text-[11px] tabular-nums",
                              isCurrent
                                ? "text-[var(--accent-soft)]"
                                : "text-[var(--muted)]",
                            )}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="truncate font-medium">{item.role}</span>
                        </span>
                        <span className="shrink-0 font-[family-name:var(--font-mono)] text-[11px] text-[var(--muted)]">
                          {item.stage}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div ref={listRef} className="relative pl-7 sm:pl-9">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[7px] w-[2px] rounded-full bg-[var(--line)] sm:left-[9px]"
            >
              {mounted && !reduce ? (
                <TimelineProgressBeam targetRef={listRef} />
              ) : null}
            </div>

            <div className="space-y-5">
              {experiences.map((item, index) => {
                const id = `${item.role}-${item.org}`;
                const isOpen = openId === id;
                const isScrollActive = activeScrollIndex === index;
                const isReached = index <= activeScrollIndex;

                return (
                  <div
                    key={id}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    data-exp-index={index}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-7 -left-7 flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 sm:-left-9 sm:h-5 sm:w-5",
                        isScrollActive
                          ? "scale-110 border-[var(--accent-soft)] bg-[var(--accent)] shadow-[0_0_16px_rgba(92,225,230,0.55)]"
                          : isReached
                            ? "border-[var(--accent)] bg-[#0c152e]"
                            : "border-[var(--line-strong)] bg-[var(--background)]",
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-colors duration-300",
                          isScrollActive
                            ? "bg-white"
                            : isReached
                              ? "bg-[var(--accent-soft)]"
                              : "bg-[var(--muted)]/50",
                        )}
                      />
                    </span>

                    <div
                      className={cn(
                        "overflow-hidden rounded-2xl border transition-all duration-300",
                        isScrollActive
                          ? "border-[var(--accent)]/55 bg-[var(--surface)] shadow-[0_16px_44px_rgba(29,107,255,0.12)]"
                          : "border-[var(--line)] bg-[var(--surface)]/75 hover:border-[var(--line-strong)]",
                      )}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenId(isOpen ? null : id)}
                        className="group flex w-full items-start justify-between gap-4 p-5 text-left transition-colors duration-150 sm:p-6"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2.5 text-xs">
                            <span className="font-[family-name:var(--font-mono)] tabular-nums text-[var(--muted)]">
                              {item.period}
                            </span>
                            <span aria-hidden="true" className="text-[var(--muted)]">
                              ·
                            </span>
                            <span
                              className={cn(
                                "font-medium transition-colors",
                                isScrollActive
                                  ? "text-[var(--accent-soft)]"
                                  : "text-[var(--muted)]",
                              )}
                            >
                              {item.stage}
                            </span>
                          </span>
                          <span className="mt-2 block font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
                            {item.role}
                          </span>
                          <span className="mt-1 block text-sm text-[var(--muted)]">
                            {item.org}
                          </span>
                        </span>

                        <motion.span
                          animate={reduce ? undefined : { rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--muted)] transition-colors group-hover:border-[var(--accent)]/50 group-hover:text-[var(--foreground)]"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            initial={reduce ? false : { opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduce ? undefined : { opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          >
                            <div className="border-t border-[var(--line)] px-5 pt-4 pb-6 sm:px-6">
                              <p className="text-sm leading-relaxed text-[var(--foreground)]/80">
                                {item.summary}
                              </p>
                              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                {item.points.map((point, pointIndex) => (
                                  <li
                                    key={point}
                                    className="rounded-xl border border-[var(--line)] bg-[var(--background)]/55 p-3.5 text-sm leading-relaxed text-[var(--muted)]"
                                  >
                                    <span className="mr-2 font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--accent-soft)]">
                                      {String(pointIndex + 1).padStart(2, "0")}.
                                    </span>
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
