"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import avatarCenter from "@/assets/images/avatar_center_blue_1797550944774.jpg";
import avatarLeft from "@/assets/images/avatar_left_blue_1797550944244.jpg";
import avatarRight from "@/assets/images/avatar_right_blue_1797550944309.jpg";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

type Frame = "left" | "center" | "right";
export type HeroLens = "all" | "tech" | "creative";

const FRAMES: Record<Frame, StaticImageData> = {
  left: avatarLeft,
  center: avatarCenter,
  right: avatarRight,
};

const CAREER_TAGS = [
  {
    id: "build",
    lens: "tech" as const,
    title: "Build",
    detail: "Web & Software",
    note: "Full-stack & DBMS projects",
    href: "#work",
    x: "4%",
    y: "12%",
  },
  {
    id: "create",
    lens: "creative" as const,
    title: "Create",
    detail: "Design & Visuals",
    note: "UI, posters, campaigns",
    href: "#design",
    x: "70%",
    y: "9%",
  },
  {
    id: "lead",
    lens: "creative" as const,
    title: "Lead",
    detail: "Events & Teams",
    note: "GDGoC & TEDxMAJU",
    href: "#experience",
    x: "3%",
    y: "64%",
  },
  {
    id: "explore",
    lens: "tech" as const,
    title: "Explore",
    detail: "ICPC & AI/ML",
    note: "Algorithms & open source",
    href: "#skills",
    x: "72%",
    y: "66%",
  },
] as const;

const IDLE_MS = 2200;

export function HeroAvatarStage({ lens = "all" }: { lens?: HeroLens }) {
  const reduce = useSafeReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<Frame>("center");
  const [blinking, setBlinking] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const currentRef = useRef<Frame>("center");
  const idleTimer = useRef<number | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 36, damping: 24, mass: 0.5 });
  const parallaxY = useSpring(rawY, { stiffness: 36, damping: 24, mass: 0.5 });
  const springTiltX = useSpring(tiltX, { stiffness: 130, damping: 18 });
  const springTiltY = useSpring(tiltY, { stiffness: 130, damping: 18 });
  const tagsX = useTransform(parallaxX, (v) => v * 0.65);
  const tagsY = useTransform(parallaxY, (v) => v * 0.65);
  const glowX = useTransform(parallaxX, (v) => `${50 + v * 4.5}%`);
  const glowY = useTransform(parallaxY, (v) => `${46 + v * 3.5}%`);

  useEffect(() => {
    if (reduce) return;

    function clearIdle() {
      if (idleTimer.current != null) {
        window.clearTimeout(idleTimer.current);
        idleTimer.current = null;
      }
    }

    function scheduleIdle() {
      clearIdle();
      idleTimer.current = window.setTimeout(() => {
        currentRef.current = "center";
        setFrame("center");
        rawX.set(0);
        rawY.set(0);
        tiltX.set(0);
        tiltY.set(0);
      }, IDLE_MS);
    }

    function pickFrame(ratio: number, prev: Frame): Frame {
      if (prev === "left") {
        if (ratio > 0.46) return ratio > 0.68 ? "right" : "center";
        return "left";
      }
      if (prev === "right") {
        if (ratio < 0.54) return ratio < 0.32 ? "left" : "center";
        return "right";
      }
      if (ratio < 0.33) return "left";
      if (ratio > 0.67) return "right";
      return "center";
    }

    function onMove(e: MouseEvent) {
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      const ratio = e.clientX / Math.max(window.innerWidth, 1);
      const next = pickFrame(ratio, currentRef.current);
      if (next !== currentRef.current) {
        currentRef.current = next;
        setFrame(next);
      }

      const localX = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const localY = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      rawX.set(-localX * 8);
      rawY.set(-localY * 4.5);

      if (inside) {
        tiltY.set(localX * 5.5);
        tiltX.set(-localY * 4);
      } else {
        tiltX.set(0);
        tiltY.set(0);
      }
      scheduleIdle();
    }

    function onLeave() {
      clearIdle();
      currentRef.current = "center";
      setFrame("center");
      rawX.set(0);
      rawY.set(0);
      tiltX.set(0);
      tiltY.set(0);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      clearIdle();
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY, reduce, tiltX, tiltY]);

  useEffect(() => {
    if (reduce) return;
    let timeoutId: number;

    function blinkOnce() {
      if (currentRef.current !== "center") {
        timeoutId = window.setTimeout(scheduleNext, 1800 + Math.random() * 2200);
        return;
      }
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 90);
      window.setTimeout(() => {
        if (currentRef.current === "center") {
          setBlinking(true);
          window.setTimeout(() => setBlinking(false), 70);
        }
      }, 140);
      scheduleNext();
    }

    function scheduleNext() {
      timeoutId = window.setTimeout(blinkOnce, 2800 + Math.random() * 4200);
    }

    scheduleNext();
    return () => window.clearTimeout(timeoutId);
  }, [reduce]);

  return (
    <motion.div
      ref={rootRef}
      className="relative mx-auto aspect-[4/4.5] w-full max-w-[540px] overflow-hidden rounded-3xl border border-[var(--line-strong)] bg-[#0c152e] shadow-[0_30px_90px_rgba(3,8,24,0.65)] lg:max-w-none lg:aspect-auto lg:h-[min(74vh,640px)]"
      initial={reduce ? false : { opacity: 1, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setActiveTag(null);
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(92,225,230,0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(circle at 50% 45%, transparent 25%, black 85%)",
        }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute z-10 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen blur-3xl transition-opacity duration-300"
        style={{
          left: reduce ? "50%" : glowX,
          top: reduce ? "46%" : glowY,
          opacity: hovered ? 0.55 : 0.32,
          background:
            "radial-gradient(circle, rgba(92,225,230,0.34) 0%, rgba(29,107,255,0.2) 45%, transparent 72%)",
        }}
      />

      <div className="pointer-events-none absolute inset-[8%] z-10 rounded-full border border-[var(--accent-soft)]/15" />
      <div className="pointer-events-none absolute inset-[18%] z-10 rounded-full border border-dashed border-[var(--accent-soft)]/10" />

      <motion.div
        className="absolute inset-0 z-0 flex items-end justify-center"
        style={
          reduce
            ? undefined
            : {
                x: parallaxX,
                y: parallaxY,
                rotateX: springTiltX,
                rotateY: springTiltY,
                transformPerspective: 1000,
              }
        }
      >
        <motion.div
          className={`relative h-full w-full max-w-[520px] transition-[filter,opacity] duration-100 ${
            blinking ? "opacity-88 brightness-[0.94]" : "opacity-100"
          }`}
          animate={reduce ? undefined : { scale: hovered ? 1.03 : 1.01 }}
          transition={{ type: "spring", stiffness: 200, damping: 24 }}
          style={{
            maskImage:
              "radial-gradient(ellipse 86% 92% at 50% 54%, black 66%, transparent 100%)",
          }}
        >
          {(Object.keys(FRAMES) as Frame[]).map((key) => (
            <Image
              key={key}
              src={FRAMES[key]}
              alt=""
              fill
              priority={key === "center"}
              sizes="(max-width: 1024px) 90vw, 520px"
              className={`object-cover object-bottom transition-opacity duration-200 ease-out ${
                frame === key ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            />
          ))}
          <span className="sr-only">
            Interactive illustration of Alizah Nasir with cobalt headphones and laptop that follows your cursor
          </span>
        </motion.div>
      </motion.div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#0c152e] via-[#0c152e]/50 to-transparent"
      />

      <motion.div
        className="absolute inset-0 z-20"
        style={reduce ? undefined : { x: tagsX, y: tagsY }}
      >
        {CAREER_TAGS.map((tag, i) => {
          const isActive = activeTag === tag.id;
          const isLensHighlighted = lens !== "all" && tag.lens === lens;
          const isDimmed = lens !== "all" && tag.lens !== lens;

          return (
            <motion.a
              key={tag.id}
              href={tag.href}
              data-cursor="JUMP"
              className="absolute hidden sm:block"
              style={{ left: tag.x, top: tag.y }}
              initial={reduce ? false : { opacity: 1, y: 6 }}
              animate={{
                opacity: isDimmed ? 0.42 : 1,
                y: 0,
                scale: isLensHighlighted ? 1.04 : 1,
              }}
              transition={{ delay: 0.3 + i * 0.06, duration: 0.35 }}
              onMouseEnter={() => setActiveTag(tag.id)}
              onMouseLeave={() => setActiveTag(null)}
              whileHover={reduce ? undefined : { y: -3 }}
            >
              <div
                className={`rounded-xl border px-3.5 py-2.5 backdrop-blur-md transition-colors duration-200 ${
                  isActive || isLensHighlighted
                    ? "border-[var(--accent-soft)]/70 bg-[#132043]/92 shadow-[0_12px_32px_rgba(29,107,255,0.28)]"
                    : "border-[var(--line-strong)] bg-[#0c152e]/85"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--foreground)]">
                    {tag.title}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-soft)]" />
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{tag.detail}</p>
                <p
                  className={`overflow-hidden text-[11px] text-[var(--accent-soft)] transition-all duration-200 ${
                    isActive ? "mt-1.5 max-h-8 opacity-100" : "mt-0 max-h-0 opacity-0"
                  }`}
                >
                  {tag.note}
                </p>
              </div>
            </motion.a>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
