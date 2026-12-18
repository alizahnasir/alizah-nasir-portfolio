"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { designGroups } from "@/data/site";

export function DesignGallery() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const flatItems = useMemo(
    () =>
      designGroups.flatMap((group) =>
        group.items.map((item) => ({
          ...item,
          event: group.event,
          org: group.org,
        })),
      ),
    [],
  );

  const activeIndex = flatItems.findIndex((item) => item.id === activeId);
  const active = activeIndex >= 0 ? flatItems[activeIndex] : null;

  useEffect(() => {
    if (!active) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveId(null);
      if (e.key === "ArrowRight" && flatItems.length > 1) {
        setActiveId(flatItems[(activeIndex + 1) % flatItems.length].id);
      }
      if (e.key === "ArrowLeft" && flatItems.length > 1) {
        setActiveId(
          flatItems[(activeIndex - 1 + flatItems.length) % flatItems.length].id,
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, activeIndex, flatItems]);

  function scrollByAmount(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 380, behavior: "smooth" });
  }

  return (
    <section id="design" className="scroll-mt-24 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              index="05"
              eyebrow="Creative Graphics"
              title="Event visuals along the way."
              description="A lowkey strip of posters, speaker cards, and team graphics for GDGoC MAJU and TEDxMAJU — grouped by event."
            />
          </Reveal>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Scroll graphics left"
              onClick={() => scrollByAmount(-1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--foreground)]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll graphics right"
              onClick={() => scrollByAmount(1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--foreground)]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="subtle-scrollbar mt-9 flex items-start gap-8 overflow-x-auto pb-4 snap-x snap-proximity"
        >
          {designGroups.map((group) => (
            <div key={group.id} className="shrink-0 snap-start">
              <div className="mb-3 flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-2">
                <p className="text-xs font-medium text-[var(--foreground)]/85">
                  {group.event}{" "}
                  <span className="text-[var(--muted)]">· {group.org}</span>
                </p>
                <span className="font-[family-name:var(--font-mono)] text-[11px] tabular-nums text-[var(--muted)]">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-start gap-3.5">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-cursor="OPEN"
                    onClick={() => setActiveId(item.id)}
                    className="group w-[168px] shrink-0 text-left sm:w-[192px]"
                  >
                    <span className="relative block aspect-square w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] transition-colors duration-200 group-hover:border-[var(--line-strong)]">
                      <Image
                        src={item.src}
                        alt={`${group.event} — ${item.title}`}
                        fill
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        sizes="192px"
                      />
                    </span>
                    <span className="mt-2 block truncate text-xs text-[var(--muted)] transition-colors group-hover:text-[var(--foreground)]">
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveId(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--foreground)]">
                    {active.title}
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    {active.event} · {active.org}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="mr-2 font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--muted)]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(flatItems.length).padStart(2, "0")}
                  </span>
                  {flatItems.length > 1 ? (
                    <>
                      <button
                        type="button"
                        aria-label="Previous artwork"
                        onClick={() =>
                          setActiveId(
                            flatItems[
                              (activeIndex - 1 + flatItems.length) %
                                flatItems.length
                            ].id,
                          )
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next artwork"
                        onClick={() =>
                          setActiveId(
                            flatItems[(activeIndex + 1) % flatItems.length].id,
                          )
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </>
                  ) : null}
                  <button
                    type="button"
                    aria-label="Close preview"
                    onClick={() => setActiveId(null)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="relative flex max-h-[75vh] items-center justify-center bg-black p-4">
                <Image
                  src={active.src}
                  alt={active.title}
                  width={1400}
                  height={1400}
                  className="max-h-[70vh] w-auto rounded-lg object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
