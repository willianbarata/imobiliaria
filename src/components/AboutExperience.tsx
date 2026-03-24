"use client";

import { motion } from "framer-motion";
import ParallaxOrnaments from "@/components/ParallaxOrnaments";

const easeInOut = [0.4, 0, 0.2, 1] as const;

export default function AboutExperience() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-28">
      <ParallaxOrnaments />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.14,
                delayChildren: 0.05
              }
            }
          }}
          className="grid grid-cols-12 gap-10"
        >
          <div className="col-span-12 md:col-span-5">
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.9, ease: easeInOut }
                }
              }}
              className="font-display text-4xl leading-[1.05] tracking-tight md:text-6xl"
            >
              Experience, curated.
            </motion.h2>
          </div>

          <div className="col-span-12 md:col-span-7">
            {[
              {
                title: "A calm, cinematic pace",
                body: "We treat every scroll as a reveal — slow, warm, and intentional. From first impression to final detail, the journey stays effortless."
              },
              {
                title: "Crafted interactions",
                body: "Subtle motion, depth, and soft transitions create a premium feel without distraction — designed to elevate photography and architecture."
              },
              {
                title: "Performance-minded",
                body: "High-end doesn't have to be heavy. Images are optimized, animations are scoped, and everything is tuned for a fluid experience."
              }
            ].map((b) => (
              <motion.div
                key={b.title}
                variants={{
                  hidden: { opacity: 0, y: 26 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.85, ease: easeInOut }
                  }
                }}
                className="mb-10 max-w-2xl"
              >
                <h3 className="text-sm font-medium tracking-[0.22em] text-bronze/90">
                  {b.title.toUpperCase()}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-dune/85 md:text-lg">
                  {b.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}