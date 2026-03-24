"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export default function ParallaxOrnaments() {
  const reducedMotion = usePrefersReducedMotion();

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const backRef = useRef<HTMLDivElement | null>(null);
  const midRef = useRef<HTMLDivElement | null>(null);
  const foreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const wrap = wrapRef.current;
    const back = backRef.current;
    const mid = midRef.current;
    const fore = foreRef.current;

    if (!wrap || !back || !mid || !fore) return;

    const ctx = gsap.context(() => {
      const trigger = {
        trigger: wrap,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.1
      } as const;

      gsap.to(back, { y: 80, ease: "none", scrollTrigger: trigger });
      gsap.to(mid, { y: 140, ease: "none", scrollTrigger: trigger });
      gsap.to(fore, { y: 220, ease: "none", scrollTrigger: trigger });
    }, wrap);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div
        ref={backRef}
        className="absolute -left-40 top-24 h-[440px] w-[440px] rounded-full bg-bronze/10 blur-3xl"
      />
      <div
        ref={midRef}
        className="absolute -right-24 top-1/3 h-[520px] w-[520px] rounded-full bg-dune/10 blur-3xl"
      />
      <div
        ref={foreRef}
        className="absolute left-1/3 top-1/2 h-[380px] w-[380px] rounded-full bg-white/5 blur-2xl"
      />
    </div>
  );
}