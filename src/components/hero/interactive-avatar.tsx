"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { avatarLabels } from "@/data/site";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const ORBIT = ["</>", "✦", "◉", "+"] as const;

export function InteractiveAvatar() {
  const reduce = useSafeReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start end", "end start"],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  useEffect(() => {
    if (reduce) return;

    function onMove(e: MouseEvent) {
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const clampedX = Math.min(Math.max(nx, 0), 1);
      const clampedY = Math.min(Math.max(ny, 0), 1);

      setTilt({
        x: (clampedY - 0.5) * -6,
        y: (clampedX - 0.5) * 10,
      });
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce]);

  return (
    <motion.div
      ref={rootRef}
      className="relative mx-auto aspect-[3/4] w-full max-w-[440px]"
      style={reduce ? undefined : { y: scrollY, scale: scrollScale }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Atmosphere */}
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(196,92,84,0.22),transparent_70%)] blur-3xl" />
      <div className="absolute -inset-4 rounded-[2.5rem] border border-white/[0.04]" />

      <motion.div
        className={`relative h-full w-full ${reduce ? "" : "animate-float-y"}`}
        style={
          reduce
            ? undefined
            : {
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: "transform 140ms linear",
              }
        }
      >
        {/* Soft panel behind portrait */}
        <div className="absolute inset-x-6 bottom-0 top-10 rounded-[2rem] bg-gradient-to-b from-[#1a1816] to-[#0e0d0c] shadow-[0_40px_80px_rgba(0,0,0,0.45)]" />
        <div className="absolute inset-x-6 bottom-0 top-10 rounded-[2rem] border border-white/[0.08]" />

        {/* Main portrait — your real photo, cleaned for dark theme */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/avatar/portrait-transparent.png"
            alt="Alizah Nasir"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 440px"
            className="object-contain object-[center_70%] drop-shadow-[0_24px_50px_rgba(0,0,0,0.55)]"
          />
        </div>

        {/* Soft bottom fade into page */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111110] to-transparent" />
      </motion.div>

      {/* Orbiting marks */}
      {!reduce ? (
        <div className="pointer-events-none absolute inset-0">
          {ORBIT.map((symbol, i) => (
            <span
              key={symbol}
              className="absolute top-1/2 left-1/2 text-xs text-[#f2ebe3]/40"
              style={{
                animation: `orbit ${16 + i * 2.5}s linear infinite`,
                animationDelay: `${i * -3}s`,
              }}
              aria-hidden
            >
              {symbol}
            </span>
          ))}
        </div>
      ) : null}

      {/* Hover identity labels */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      >
        {avatarLabels.map((label, i) => {
          const positions = [
            "top-[10%] left-[2%]",
            "top-[14%] right-[0%]",
            "bottom-[20%] left-[-2%]",
            "bottom-[14%] right-[2%]",
          ];
          return (
            <span
              key={label}
              className={`absolute ${positions[i]} rounded-full border border-white/10 bg-[#111110]/80 px-3 py-1 text-[10px] tracking-[0.22em] text-[#f2ebe3]/90 backdrop-blur-md`}
            >
              {label}
            </span>
          );
        })}
      </div>
    </motion.div>
  );
}
