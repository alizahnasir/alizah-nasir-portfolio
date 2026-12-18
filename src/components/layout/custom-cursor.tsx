"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

export function CustomCursor() {
  const reduce = useSafeReducedMotion();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;
    setEnabled(true);

    function onMove(e: MouseEvent) {
      setPos({ x: e.clientX, y: e.clientY });
      setActive(true);
      const el = (e.target as HTMLElement | null)?.closest("[data-cursor]") as
        | HTMLElement
        | null;
      setLabel(el?.dataset.cursor ?? "");
    }

    function onLeave() {
      setActive(false);
    }

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduce]);

  useEffect(() => {
    if (!enabled || !active) {
      document.body.classList.remove("has-custom-cursor");
      return;
    }
    document.body.classList.add("has-custom-cursor");
    return () => {
      document.body.classList.remove("has-custom-cursor");
    };
  }, [enabled, active]);

  if (!enabled || !active) return null;

  const expanded = Boolean(label);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[120] hidden md:block"
      animate={{
        x: pos.x - (expanded ? 28 : 5),
        y: pos.y - (expanded ? 28 : 5),
      }}
      transition={{ type: "spring", stiffness: 560, damping: 38, mass: 0.16 }}
    >
      <div
        className={`flex items-center justify-center rounded-full border text-[11px] font-medium tracking-wide text-white transition-all duration-150 ${
          expanded
            ? "h-14 w-14 border-[var(--accent-soft)] bg-[var(--accent)]/90 shadow-[0_8px_28px_rgba(29,107,255,0.42)] backdrop-blur-md"
            : "h-2.5 w-2.5 border-white/60 bg-white/80"
        }`}
      >
        {expanded ? label : null}
      </div>
    </motion.div>
  );
}
