"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export default function LuxuryCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }

    mq.addListener(update);
    return () => mq.removeListener(update);
  }, [reducedMotion]);

  const ringSize = 44;
  const dotSize = 6;

  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const ringSpringX = useSpring(ringX, { stiffness: 420, damping: 46, mass: 0.6 });
  const ringSpringY = useSpring(ringY, { stiffness: 420, damping: 46, mass: 0.6 });

  const dotSpringX = useSpring(dotX, { stiffness: 900, damping: 60, mass: 0.35 });
  const dotSpringY = useSpring(dotY, { stiffness: 900, damping: 60, mass: 0.35 });

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      ringX.set(e.clientX - ringSize / 2);
      ringY.set(e.clientY - ringSize / 2);
      dotX.set(e.clientX - dotSize / 2);
      dotY.set(e.clientY - dotSize / 2);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [dotSize, enabled, ringSize, ringX, ringY, dotX, dotY]);

  const styles = useMemo(
    () => ({
      ring: {
        x: ringSpringX,
        y: ringSpringY
      },
      dot: {
        x: dotSpringX,
        y: dotSpringY
      }
    }),
    [dotSpringX, dotSpringY, ringSpringX, ringSpringY]
  );

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={styles.ring}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block h-[44px] w-[44px] rounded-full border border-white/25 bg-white/[0.03] backdrop-blur-[2px]"
      />
      <motion.div
        aria-hidden="true"
        style={styles.dot}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block h-[6px] w-[6px] rounded-full bg-sand/70"
      />
    </>
  );
}