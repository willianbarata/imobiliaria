"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltCard from "@/components/TiltCard";
import ParallaxOrnaments from "@/components/ParallaxOrnaments";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Property = {
  title: string;
  location: string;
  image: string;
  stats: string[];
};

export default function FeaturedPropertiesHorizontal() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const properties = useMemo<Property[]>(
    () => [
      {
        title: "Cliffside Horizon",
        location: "Praia Privada • Sunset-facing",
        image: "/images/properties/p1.jpg",
        stats: ["6 Beds", "8 Baths", "Infinity Pool"]
      },
      {
        title: "Ocean Terrace",
        location: "Coastal Ridge • Panoramic Views",
        image: "/images/properties/p2.jpg",
        stats: ["5 Beds", "7 Baths", "Wine Cellar"]
      },
      {
        title: "Serene Pavilion",
        location: "Garden Estate • Quiet Luxury",
        image: "/images/properties/p3.jpg",
        stats: ["4 Beds", "6 Baths", "Spa Suite"]
      },
      {
        title: "Golden Atrium",
        location: "Modernist Icon • Warm Stone",
        image: "/images/properties/p4.jpg",
        stats: ["7 Beds", "9 Baths", "Private Cinema"]
      },
      {
        title: "Lumen House",
        location: "Architectural Masterpiece",
        image: "/images/properties/p5.jpg",
        stats: ["6 Beds", "8 Baths", "Sky Lounge"]
      }
    ],
    []
  );

  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      gsap.set(track, { x: 0 });

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: 1.1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-ink py-24 md:py-28"
    >
      <ParallaxOrnaments />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
            Featured Properties
          </h2>
          <p className="mt-4 text-base leading-relaxed text-dune/85 md:text-lg">
            A curated collection of residences where architecture, light, and
            landscape align.
          </p>
        </div>
      </div>

      <div className="relative mt-12 md:mt-16">
        <div className="overflow-x-auto md:overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-max gap-6 px-6 pb-8 will-change-transform md:pb-0"
          >
            {properties.map((p) => (
              <TiltCard
                key={p.title}
                className="group relative h-[520px] w-[78vw] max-w-[520px] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-[2px]"
              >
                <div className="absolute inset-0">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 78vw, 520px"
                    className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="translate-y-2 opacity-0 transition-all duration-500 ease-in-out group-hover:translate-y-0 group-hover:opacity-100">
                    <h3 className="font-display text-2xl tracking-tight md:text-3xl">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm text-dune/90 md:text-base">
                      {p.location}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.stats.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs tracking-wide text-sand/85 backdrop-blur-md"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100">
                  <div className="absolute -inset-24 [background:radial-gradient(700px_circle_at_30%_70%,rgba(176,141,87,0.20)_0%,rgba(0,0,0,0)_62%)]" />
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent" />
      </div>
    </section>
  );
}