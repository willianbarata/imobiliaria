"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Props = {
  className?: string;
  children: ReactNode;
};

export default function TiltCard({ className, children }: Props) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const state = { rx: 0, ry: 0 };

    const apply = () => {
      rafId.current = null;

      el.style.transform = `perspective(1100px) rotateX(${state.rx}deg) rotateY(${state.ry}deg) translateZ(0)`;

      const shadowX = Math.round(state.ry * -2);
      const shadowY = Math.round(state.rx * 2 + 26);
      el.style.boxShadow = `0 0 0 1px rgba(255,255,255,0.06), ${shadowX}px ${shadowY}px 90px rgba(0,0,0,0.55)`;
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const dx = px - 0.5;
      const dy = py - 0.5;

      state.ry = dx * 9;
      state.rx = -dy * 9;

      if (rafId.current == null) rafId.current = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      if (rafId.current != null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }

      el.style.transition =
        "transform 650ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 650ms cubic-bezier(0.4, 0, 0.2, 1)";
      el.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)";
      el.style.boxShadow =
        "0 0 0 1px rgba(255,255,255,0.06), 0 30px 90px rgba(0,0,0,0.55)";

      window.setTimeout(() => {
        if (!ref.current) return;
        ref.current.style.transition = "";
      }, 680);
    };

    el.style.boxShadow =
      "0 0 0 1px rgba(255,255,255,0.06), 0 30px 90px rgba(0,0,0,0.55)";

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (rafId.current != null) cancelAnimationFrame(rafId.current);
      el.style.transform = "";
      el.style.boxShadow = "";
      el.style.transition = "";
    };
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      style={{ transformStyle: "preserve-3d" }}
      className={cn("transform-gpu will-change-transform", className)}
    >
      {children}
    </div>
  );
}