"use client";

import { motion } from "framer-motion";
import RippleButton from "@/components/RippleButton";

const easeInOut = [0.4, 0, 0.2, 1] as const;

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.95, ease: easeInOut }}
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] px-8 py-14 shadow-glow md:px-14"
        >
          <div className="absolute -inset-24 opacity-70 [background:radial-gradient(700px_circle_at_25%_45%,rgba(176,141,87,0.20)_0%,rgba(0,0,0,0)_62%)]" />
          <div className="absolute -inset-24 opacity-60 [background:radial-gradient(900px_circle_at_80%_40%,rgba(201,187,166,0.12)_0%,rgba(0,0,0,0)_62%)]" />

          <div className="relative grid grid-cols-12 gap-10">
            <div className="col-span-12 md:col-span-7">
              <h2 className="font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
                Ready to step inside?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-dune/85 md:text-lg">
                Book a private showing or request a curated list of available
                estates — delivered with discretion.
              </p>
            </div>

            <div className="col-span-12 flex items-center gap-4 md:col-span-5 md:justify-end">
              <RippleButton className="min-w-[190px]">Request a Viewing</RippleButton>
              <RippleButton variant="outline" className="min-w-[170px]">
                Contact Concierge
              </RippleButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}