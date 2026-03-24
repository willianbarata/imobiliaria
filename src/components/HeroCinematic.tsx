"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export default function HeroCinematic() {
  const reducedMotion = usePrefersReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const exteriorWrapRef = useRef<HTMLDivElement | null>(null);
  const exteriorParallaxRef = useRef<HTMLDivElement | null>(null);
  const interiorWrapRef = useRef<HTMLDivElement | null>(null);
  const interiorParallaxRef = useRef<HTMLDivElement | null>(null);
  const vignetteRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const exteriorWrap = exteriorWrapRef.current;
    const exteriorParallax = exteriorParallaxRef.current;
    const interiorWrap = interiorWrapRef.current;
    const interiorParallax = interiorParallaxRef.current;
    const vignette = vignetteRef.current;
    const lens = lensRef.current;

    if (
      !section ||
      !exteriorWrap ||
      !exteriorParallax ||
      !interiorWrap ||
      !interiorParallax ||
      !vignette ||
      !lens
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(exteriorWrap, {
        opacity: 1,
        scale: 1.04,
        y: 0,
        filter: "blur(0px)"
      });
      gsap.set(exteriorParallax, { y: 0 });

      gsap.set(interiorWrap, {
        opacity: 0,
        scale: 1.12,
        y: 14,
        filter: "blur(18px)"
      });
      gsap.set(interiorParallax, { y: 12 });

      gsap.set(vignette, { opacity: 0.45 });
      gsap.set(lens, { opacity: 0.0, scale: 1.15 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=240%",
          scrub: 1.25,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      // Approach
      tl.to(
        exteriorWrap,
        {
          scale: 1.18,
          y: -24
        },
        0
      )
        .to(
          exteriorParallax,
          {
            y: 18
          },
          0
        )
        .to(
          vignette,
          {
            opacity: 0.62
          },
          0.15
        );

      // Transition: blur + crossfade
      tl.to(
        exteriorWrap,
        {
          opacity: 0,
          filter: "blur(16px)",
          scale: 1.26
        },
        0.58
      )
        .to(
          interiorWrap,
          {
            opacity: 1,
            filter: "blur(0px)",
            scale: 1.02,
            y: 0
          },
          0.58
        )
        .to(
          interiorParallax,
          {
            y: -8
          },
          0.58
        )
        .to(
          lens,
          {
            opacity: 0.22,
            scale: 1
          },
          0.62
        );

      // Settle into the interior scene
      tl.to(
        interiorWrap,
        {
          scale: 1,
          filter: "blur(0px)"
        },
        0.88
      ).to(
        vignette,
        {
          opacity: 0.5
        },
        0.9
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Cinematic hero"
      className="relative h-[100svh] w-full overflow-hidden bg-ink"
    >
      <div className="absolute inset-0">
        <div
          ref={exteriorWrapRef}
          className="absolute inset-0 will-change-transform"
        >
          <div
            ref={exteriorParallaxRef}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src="/images/hero/exterior.jpg"
              alt="Exterior luxury mansion"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/55" />
        </div>

        <div
          ref={interiorWrapRef}
          className="absolute inset-0 will-change-transform"
        >
          <div
            ref={interiorParallaxRef}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src="/images/hero/interior.jpg"
              alt="Interior luxury living room"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/60" />
        </div>

        <div
          ref={lensRef}
          className="pointer-events-none absolute -inset-24 opacity-0 [background:radial-gradient(900px_circle_at_50%_40%,rgba(176,141,87,0.20)_0%,rgba(176,141,87,0.06)_35%,rgba(0,0,0,0)_70%)]"
        />

        <div
          ref={vignetteRef}
          className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(1200px_circle_at_50%_40%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.45)_55%,rgba(0,0,0,0.92)_100%)]"
        />

        <div className="grain-overlay animate-grain" />
      </div>
    </section>
  );
}