"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/site";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { cn } from "@/lib/utils";

type Project = (typeof projects)[number];

const PROJECT_FILTERS = [
  { id: "all", label: "All Builds" },
  { id: "product", label: "Product & UI" },
  { id: "systems", label: "Systems & Engineering" },
] as const;

type ProjectFilter = (typeof PROJECT_FILTERS)[number]["id"];

function matchesFilter(project: Project, filter: ProjectFilter): boolean {
  if (filter === "all") return true;
  if (filter === "product") {
    return project.id === "fuelguard" || project.id === "volunteer-connect";
  }
  return project.id === "wallet" || project.id === "sakura";
}

function ProjectModal({
  active,
  onClose,
}: {
  active: Project;
  onClose: () => void;
}) {
  const [imageIndex, setImageIndex] = useState(0);
  const currentSrc = active.images[imageIndex] ?? active.cover;

  useEffect(() => {
    setImageIndex(0);
  }, [active.id]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && active.images.length > 1) {
        setImageIndex((prev) => (prev + 1) % active.images.length);
      }
      if (e.key === "ArrowLeft" && active.images.length > 1) {
        setImageIndex((prev) => (prev - 1 + active.images.length) % active.images.length);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active.images.length, onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/80 p-4 backdrop-blur-md sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={active.title}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
              <span className="font-[family-name:var(--font-mono)] tabular-nums text-[var(--accent)]">
                {active.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{active.category}</span>
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)]">
              {active.title}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--muted)]">{active.tagline}</p>
          </div>
          <button
            type="button"
            aria-label="Close project modal"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-xl border border-[var(--line)] bg-black">
          <Image
            src={currentSrc}
            alt={`${active.title} preview ${imageIndex + 1}`}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 840px"
          />
          {active.images.length > 1 ? (
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
              <span className="rounded-md bg-black/75 px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs tabular-nums text-white/90 backdrop-blur-sm">
                {String(imageIndex + 1).padStart(2, "0")} /{" "}
                {String(active.images.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() =>
                    setImageIndex(
                      (prev) => (prev - 1 + active.images.length) % active.images.length,
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white backdrop-blur-sm transition-colors hover:border-[var(--accent)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() =>
                    setImageIndex((prev) => (prev + 1) % active.images.length)
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white backdrop-blur-sm transition-colors hover:border-[var(--accent)]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {active.images.length > 1 ? (
          <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
            {active.images.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setImageIndex(idx)}
                className={cn(
                  "relative aspect-[16/10] overflow-hidden rounded-lg border transition-all duration-150",
                  imageIndex === idx
                    ? "border-[var(--accent)] opacity-100"
                    : "border-[var(--line)] opacity-55 hover:opacity-90",
                )}
              >
                <Image
                  src={src}
                  alt={`${active.title} thumbnail ${idx + 1}`}
                  fill
                  className="object-cover object-top"
                  sizes="140px"
                />
              </button>
            ))}
          </div>
        ) : null}

        <p className="mt-6 text-[15px] leading-relaxed text-[var(--foreground)]/90">
          {active.summary}
        </p>

        <div className="mt-8 grid gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-2">
          {(
            [
              ["Why it mattered", active.problem],
              ["How we approached it", active.approach],
              ["What we built", active.built],
              ["What it taught me", active.learning],
            ] as const
          ).map(([label, body]) => (
            <div key={label}>
              <h4 className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--foreground)]">
                {label}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 border-t border-[var(--line)] pt-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-[var(--foreground)]/80">Technology</p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-[var(--muted)]">
              {active.tech.join(" · ")}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[var(--foreground)]/80">Collaborators</p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
              {active.collaborators.join(" · ")}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {active.links.demo ? (
            <a
              href={active.links.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-strong)] whitespace-nowrap shrink-0"
            >
              Visit Live Project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <span className="text-xs text-[var(--muted)]">
              Academic build · Local deployment
            </span>
          )}
          {active.links.github ? (
            <a
              href={active.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--line-strong)] px-4 py-2.5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-white/30 whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" />
              View Code
            </a>
          ) : null}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  featured,
  onOpen,
}: {
  project: Project;
  featured: boolean;
  onOpen: () => void;
}) {
  const reduce = useSafeReducedMotion();

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <motion.article
      layout
      onMouseMove={handleMouseMove}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "spotlight-card group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--accent)]/50",
        featured ? "lg:col-span-7" : "lg:col-span-5",
      )}
    >
      <button
        type="button"
        data-cursor="VIEW"
        onClick={onOpen}
        aria-label={`Open ${project.title} case study`}
        className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-offset-[-3px]"
      />

      <div
        className={cn(
          "relative w-full overflow-hidden border-b border-[var(--line)] bg-black/50",
          featured ? "aspect-[16/9]" : "aspect-[16/10]",
        )}
      >
        <Image
          src={project.cover}
          alt={`${project.title} cover`}
          fill
          className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          sizes={featured ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-white/75">
              {project.number} · {project.category}
            </p>
            <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.title}
            </h3>
          </div>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-colors duration-150 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>

      <div className="relative z-0 flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-sm font-medium text-[var(--foreground)]">
            {project.tagline}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
            {project.summary}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
          <p className="truncate font-[family-name:var(--font-mono)] text-xs text-[var(--foreground)]/70">
            {project.tech.slice(0, 4).join(" · ")}
          </p>
          <span className="shrink-0 text-xs font-medium text-[var(--accent-soft)] transition-colors group-hover:text-[var(--accent)]">
            Case Study
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [active, setActive] = useState<Project | null>(null);

  const visibleProjects = projects.filter((p) => matchesFilter(p, filter));

  return (
    <section id="work" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="section-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Selected Work"
              title="Things I’ve built, and what they taught me."
              description="Web products, database-backed software, and engineering coursework. Click any card to inspect screenshots and architecture notes."
            />
          </Reveal>

          <div className="inline-flex w-fit items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shrink-0">
            {PROJECT_FILTERS.map((item) => {
              const isSelected = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0",
                    isSelected
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid gap-6 lg:grid-cols-12"
        >
          {visibleProjects.map((project, index) => {
            const featured =
              visibleProjects.length === 2
                ? index === 0
                : index === 0 || index === 3;
            return (
              <ProjectCard
                key={project.id}
                project={project}
                featured={featured}
                onOpen={() => setActive(project)}
              />
            );
          })}
        </motion.div>
      </div>

      <AnimatePresence>
        {active ? (
          <ProjectModal active={active} onClose={() => setActive(null)} />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
