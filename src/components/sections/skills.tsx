"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, Layers, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups, skillLevelLegend } from "@/data/site";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { cn } from "@/lib/utils";

const PRESENTATION = [
  { id: "programming", label: "Build", blurb: "Languages & CS core", side: "tech" },
  { id: "frontend", label: "Web", blurb: "Interfaces & motion", side: "both" },
  { id: "backend", label: "Systems", blurb: "Data, APIs, SQL", side: "tech" },
  { id: "design", label: "Design", blurb: "UI, graphics, brand", side: "creative" },
  { id: "ai-ml", label: "Exploring", blurb: "AI / ML experiments", side: "tech" },
  { id: "lead", label: "Lead", blurb: "Events & teams", side: "creative" },
  { id: "tools", label: "Tools", blurb: "Git, Vercel, labs", side: "tech" },
] as const;

const PROOF_NOTES: Record<string, { project: string; href: string; note: string }> = {
  programming: {
    project: "ICPC & Coursework Labs",
    href: "#about",
    note: "Practicing algorithms, C++ OOP, Python scripting, and Packet Tracer VLAN labs.",
  },
  frontend: {
    project: "FuelGuard & Sakura Pathways",
    href: "#work",
    note: "Built responsive product storytelling with Next.js, Tailwind CSS, and Framer Motion.",
  },
  backend: {
    project: "Wallet App (ASP.NET Core + SQL Server)",
    href: "#work",
    note: "Modeled relational schemas, audit trails, budgets, and authenticated reporting.",
  },
  design: {
    project: "GDGoC MAJU & TEDxMAJU Graphics",
    href: "#design",
    note: "Directed speaker promos, Figma bootcamp campaigns, and cohesive campus visual systems.",
  },
  "ai-ml": {
    project: "AI/ML Foundations & Prompts",
    href: "#about",
    note: "Moving beyond tools into Python ML evaluation, models, and product concepts.",
  },
  lead: {
    project: "GDG on Campus Lead Organizer",
    href: "#experience",
    note: "Coordinating campus teams, event proposals, campaigns, and on-ground operations.",
  },
  tools: {
    project: "Open Source & Deployment Workflow",
    href: "#work",
    note: "Shipping web builds on Vercel and learning larger codebases via Git & GitHub.",
  },
};

function LevelIndicator({ level }: { level: (typeof skillLevelLegend)[number]["id"] }) {
  const label =
    level === "can-use" ? "Can use" : level === "studying" ? "Studying" : "Exploring";
  const symbol = level === "can-use" ? "●" : level === "studying" ? "◐" : "○";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs whitespace-nowrap",
        level === "can-use" && "text-emerald-400",
        level === "studying" && "text-[var(--accent-soft)]",
        level === "exploring" && "text-[var(--muted)]",
      )}
    >
      <span aria-hidden="true">{symbol}</span>
      <span>{label}</span>
    </span>
  );
}

export function Skills() {
  const reduce = useSafeReducedMotion();
  const [active, setActive] = useState<string>(PRESENTATION[0].id);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const activeMeta = PRESENTATION.find((p) => p.id === active) ?? PRESENTATION[0];
  const activeGroup = skillGroups.find((g) => g.id === active) ?? skillGroups[0];
  const proof = PROOF_NOTES[active] ?? PROOF_NOTES.programming;

  function handleSelectCategory(id: string) {
    setActive(id);
    setSelectedSkill(null);
  }

  return (
    <section id="skills" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="section-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Skills & Craft"
            title="Where my engineering and creative tracks meet."
            description="No inflated percentages. Every item states plainly whether I build with it today, study it in depth, or actively explore it."
          />
        </Reveal>

        <Reveal delay={0.04}>
          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2">
            {skillLevelLegend.map((item) => (
              <li key={item.id} className="flex items-center gap-2.5 text-sm text-[var(--muted)]">
                <LevelIndicator level={item.id} />
                <span aria-hidden="true">·</span>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {PRESENTATION.map((item) => {
            const group = skillGroups.find((g) => g.id === item.id);
            if (!group) return null;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectCategory(item.id)}
                className={cn(
                  "relative rounded-xl border p-4 text-left transition-colors duration-150",
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent)]/12"
                    : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]",
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[var(--accent-soft)]">
                    {item.label}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--muted)]">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </span>
                <span className="mt-2 block font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--foreground)]">
                  {group.title}
                </span>
                <span className="mt-1 block text-xs text-[var(--muted)]">{item.blurb}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]"
          >
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
                <div>
                  <span className="text-xs font-medium text-[var(--accent-soft)]">
                    {activeMeta.label} Track
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                    {activeGroup.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--muted)]">
                    {activeGroup.description}
                  </p>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--muted)]">
                  {String(activeGroup.items.length).padStart(2, "0")} entries
                </span>
              </div>

              <ul className="mt-2 divide-y divide-[var(--line)]">
                {activeGroup.items.map((item) => {
                  const isFocused = selectedSkill === item.name;
                  return (
                    <li key={item.name}>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedSkill(isFocused ? null : item.name)
                        }
                        className={cn(
                          "w-full py-4 text-left transition-colors duration-150 sm:px-2",
                          isFocused
                            ? "bg-white/[0.03]"
                            : "hover:bg-white/[0.02]",
                        )}
                      >
                        <span className="flex items-center justify-between gap-4">
                          <span className="text-base font-medium text-[var(--foreground)]">
                            {item.name}
                          </span>
                          <LevelIndicator level={item.level} />
                        </span>
                        <span className="mt-1.5 block text-sm leading-relaxed text-[var(--muted)]">
                          {item.detail}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent-soft)]">
                  {activeMeta.side === "creative" ? (
                    <Sparkles className="h-4 w-4" />
                  ) : activeMeta.side === "both" ? (
                    <Layers className="h-4 w-4" />
                  ) : (
                    <Code2 className="h-4 w-4" />
                  )}
                  <span>
                    {activeMeta.side === "creative"
                      ? "Creative & Community Side"
                      : activeMeta.side === "both"
                        ? "Design × Code Bridge"
                        : "Technical & Systems Side"}
                  </span>
                </div>

                <h4 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                  In Practice: {proof.project}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {proof.note}
                </p>

                {selectedSkill ? (
                  <div className="mt-5 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-4">
                    <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--accent-soft)]">
                      Selected Focus
                    </p>
                    <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
                      {selectedSkill}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="border-t border-[var(--line)] pt-5">
                <a
                  href={proof.href}
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent-soft)] whitespace-nowrap"
                >
                  See related work
                  <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
