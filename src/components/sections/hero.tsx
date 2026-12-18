"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { HeroAvatarStage, type HeroLens } from "@/components/hero/hero-avatar-stage";
import { MagneticButton } from "@/components/hero/magnetic-button";
import { site } from "@/data/site";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { cn } from "@/lib/utils";

const SOCIAL = [
  {
    href: site.links.linkedin,
    label: "LinkedIn",
    icon: Linkedin,
    external: true,
  },
  {
    href: site.links.github,
    label: "GitHub",
    icon: Github,
    external: true,
  },
  {
    href: `mailto:${site.links.email}`,
    label: "Email",
    icon: Mail,
    external: false,
  },
] as const;

const LENS_MODES: Array<{
  id: HeroLens;
  label: string;
  headlineNote: string;
  copy: string;
  ctaLabel: string;
  ctaHref: string;
}> = [
  {
    id: "all",
    label: "Full Picture",
    headlineNote: "Designing interfaces & engineering systems.",
    copy: "I build across the stack — frontend experiences people can feel, and backend systems that hold up. Alongside full-stack web apps, I lead campus design work and dive into ICPC algorithms, open source, and AI/ML.",
    ctaLabel: "Explore Selected Work",
    ctaHref: "#work",
  },
  {
    id: "tech",
    label: "Engineering",
    headlineNote: "Full-stack web, DBMS & algorithmic prep.",
    copy: "From Next.js and ASP.NET Core MVC with SQL Server to Python, C++, and Data Structures. Currently grinding ICPC problem sets, learning how real codebases work for GSoC, and exploring ML fundamentals.",
    ctaLabel: "Inspect Technical Builds",
    ctaHref: "#work",
  },
  {
    id: "creative",
    label: "Creative & Lead",
    headlineNote: "UI/UX direction, branding & campus events.",
    copy: "Freelance UI/UX and graphic design alongside leading GDG on Campus MAJU and designing for TEDxMAJU. Turning ideas into sharp visual identities, interactive flows, and campaigns people actually remember.",
    ctaLabel: "Browse Graphics Gallery",
    ctaHref: "#design",
  },
];

export function Hero() {
  const reduce = useSafeReducedMotion();
  const [lens, setLens] = useState<HeroLens>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 45, damping: 26, mass: 0.4 });
  const smoothY = useSpring(my, { stiffness: 45, damping: 26, mass: 0.4 });
  const glowX = useTransform(smoothX, [-0.5, 0.5], ["32%", "68%"]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], ["20%", "55%"]);

  const activeLens = LENS_MODES.find((m) => m.id === lens) ?? LENS_MODES[0];

  function onMove(e: React.MouseEvent<HTMLElement>) {
    if (reduce || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={onMove}
      className="relative isolate overflow-hidden pt-24 pb-12 sm:pt-28 lg:pb-16"
    >
      <div className="absolute inset-0 -z-30 bg-[var(--background)]" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -z-20 h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          left: reduce ? "58%" : glowX,
          top: reduce ? "36%" : glowY,
          background:
            "radial-gradient(circle, rgba(29,107,255,0.22) 0%, rgba(92,225,230,0.08) 42%, transparent 68%)",
        }}
      />
      <div className="hero-grid absolute inset-0 -z-10 opacity-70" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          <div className="order-2 max-w-xl lg:order-1">
            <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
              <span className="font-medium text-[var(--accent-soft)]">
                BS Computer Science
              </span>
              <span aria-hidden="true">·</span>
              <span>UI/UX &amp; Software</span>
              <span aria-hidden="true">·</span>
              <span>Karachi</span>
            </div>

            <motion.h1
              initial={reduce ? false : { opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.65rem,5.4vw,4.15rem)] leading-[1.02] font-bold tracking-tight text-[var(--foreground)] [text-wrap:balance]"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-[#60A5FA] via-[#5CE1E6] to-[#3B82F6] bg-clip-text text-transparent">
                {site.name}
              </span>
              .
            </motion.h1>

            <div className="mt-5 inline-flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1">
              {LENS_MODES.map((mode) => {
                const isSelected = lens === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setLens(mode.id)}
                    className={cn(
                      "rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0",
                      isSelected
                        ? "bg-[var(--accent)] text-white"
                        : "text-[var(--muted)] hover:text-[var(--foreground)]",
                    )}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activeLens.id}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="mt-5"
              >
                <p className="font-[family-name:var(--font-display)] text-lg font-medium text-[var(--foreground)] sm:text-xl">
                  {activeLens.headlineNote}
                </p>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
                  {activeLens.copy}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-[family-name:var(--font-mono)] text-[var(--foreground)]/70">
              <span>Next.js</span>
              <span aria-hidden="true">·</span>
              <span>ASP.NET Core</span>
              <span aria-hidden="true">·</span>
              <span>Python</span>
              <span aria-hidden="true">·</span>
              <span>C++</span>
              <span aria-hidden="true">·</span>
              <span>Figma</span>
              <span aria-hidden="true">·</span>
              <span>AI / ML</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton
                href={activeLens.ctaHref}
                primary
                data-cursor="EXPLORE"
              >
                {activeLens.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="#contact" data-cursor="CHAT">
                Get in Touch
              </MagneticButton>
            </div>

            <div className="mt-7 flex items-center gap-3">
              {SOCIAL.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  aria-label={item.label}
                  data-cursor={item.label.toUpperCase()}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--foreground)]/80 transition-colors duration-150 hover:border-[var(--accent)]/60 hover:bg-[var(--surface-elevated)] hover:text-[var(--foreground)]"
                >
                  <item.icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <HeroAvatarStage lens={lens} />
          </div>
        </div>
      </div>
    </section>
  );
}
