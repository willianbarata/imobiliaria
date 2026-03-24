"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ParallaxOrnaments from "@/components/ParallaxOrnaments";

const easeInOut = [0.4, 0, 0.2, 1] as const;

const images = [
  "/images/gallery/g1.jpg",
  "/images/gallery/g2.jpg",
  "/images/gallery/g3.jpg",
  "/images/gallery/g4.jpg",
  "/images/gallery/g5.jpg",
  "/images/gallery/g6.jpg",
  "/images/gallery/g7.jpg",
  "/images/gallery/g8.jpg"
];

export default function Gallery() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-28">
      <ParallaxOrnaments />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
            Gallery
          </h2>
          <p className="mt-4 text-base leading-relaxed text-dune/85 md:text-lg">
            Light, texture, and space — captured in moments.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-4 md:mt-16 md:gap-6">
          {images.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.9, ease: easeInOut, delay: i * 0.02 }}
              className={
                i % 7 === 0
                  ? "col-span-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] md:col-span-7"
                  : i % 5 === 0
                    ? "col-span-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] md:col-span-5"
                    : "col-span-6 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] md:col-span-4"
              }
            >
              <div className="group relative aspect-[4/3] overflow-hidden">
                <Image
                  src={src}
                  alt={`Gallery image ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 400px"
                  className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}