"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-20 bg-[#0A2540] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(20,184,166,0.18),transparent_70%)]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#14B8A6]/35 bg-gradient-to-br from-[#0A2540] via-[#081e36] to-[#061729] px-6 py-14 sm:px-12 text-center shadow-[0_20px_60px_rgba(6,23,41,0.7)]">
          <div className="pointer-events-none absolute inset-x-12 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#14B8A6] to-transparent" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold text-[#F1F5F9] mb-4"
          >
            Ready to Transform Your Business?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-base sm:text-lg text-[#F1F5F9]/80 mb-8 max-w-2xl mx-auto"
          >
            Join hundreds of successful businesses that trust Soft Deal for modern
            websites, custom software, and scalable growth.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link href="#contact">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-7 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_0_26px_rgba(249,115,22,0.5)] hover:bg-[#EA580C] hover:shadow-[0_0_32px_rgba(249,115,22,0.75)] transition-all"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
