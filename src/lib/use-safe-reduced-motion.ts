"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * SSR-safe wrapper around framer-motion's useReducedMotion().
 * Returns false during SSR and initial hydration so server and client
 * trees always match, then syncs with the user's reduced-motion preference.
 */
export function useSafeReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? Boolean(prefersReduced) : false;
}
