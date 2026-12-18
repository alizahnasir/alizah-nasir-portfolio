"use client";

import { useEffect, useState } from "react";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

type Frame = "left" | "center" | "right";

export function PixelHeroAvatar() {
  const reduce = useSafeReducedMotion();
  const [frame, setFrame] = useState<Frame>("center");

  useEffect(() => {
    if (reduce) return;

    function handleMouseMove(e: MouseEvent) {
      const xRatio = e.clientX / window.innerWidth;

      if (xRatio < 0.35) setFrame("left");
      else if (xRatio > 0.65) setFrame("right");
      else setFrame("center");
    }

    function handleMouseLeave() {
      setFrame("center");
    }

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [reduce]);

  const framePosition: Record<Frame, string> = {
    left: "0% 0%",
    center: "50% 0%",
    right: "100% 0%",
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(196,92,84,0.18),transparent_70%)] blur-3xl" />

      <div className="relative rounded-[1.75rem] border border-white/10 bg-[#FAF6F2] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-5">
        <div className={reduce ? undefined : "animate-typing-bob"}>
          <div
            role="img"
            aria-label="Pixel art avatar working on laptop and following cursor"
            className="aspect-[16/27] w-52 bg-no-repeat sm:w-64 lg:w-72"
            style={{
              backgroundImage: "url('/pixel-avatar-strip.png')",
              backgroundSize: "300% 100%",
              backgroundPosition: framePosition[frame],
              imageRendering: "auto",
            }}
          />
        </div>
      </div>

      <div className="mt-3 h-2 w-36 rounded-full bg-[#E8B4B8]/35 blur-[1px]" />
    </div>
  );
}
