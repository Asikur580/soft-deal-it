"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { SoftDealMark } from "@/components/brand/soft-deal-logo";

const heroStats = [
  { value: "4+", label: "Live Systems in Use" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24/7", label: "Dedicated Support" },
];

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] lg:min-h-screen flex items-center overflow-hidden bg-[#0A2540] pt-24 pb-16 sm:pt-28 sm:pb-20 text-[#F1F5F9]">
      {/* Studio atmospheric lighting (60% Deep Blue #0A2540 + 30% Teal #14B8A6 glow) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_72%_45%,rgba(20,184,166,0.22),rgba(10,37,64,0.95)_65%,#061729_100%)]" />
        <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#14B8A6]/12 blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061729] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Balanced, Crisp Typography & Focal CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 text-left"
          >
            {/* Refined Brand Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#14B8A6]/35 bg-[#14B8A6]/10 px-3.5 py-1.5 backdrop-blur-md shadow-[0_0_20px_rgba(20,184,166,0.12)]">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#F8FAFC] p-0.5 shadow-sm">
                <SoftDealMark theme="light" className="h-4 w-4" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                Soft Deal IT Studio
              </span>
            </div>

            {/* Clean 2-Line Headline */}
            <h1 className="mt-6 text-4xl font-bold tracking-normal text-[#F1F5F9] sm:text-5xl xl:text-[3.35rem] leading-[1.15]">
              <span className="block">Turn Your Ideas Into</span>
              <span className="mt-1 block bg-gradient-to-r from-[#14B8A6] via-[#2DD4BF] to-[#14B8A6] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(20,184,166,0.3)]">
                Digital Reality
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base sm:text-lg text-[#F1F5F9]/75 leading-relaxed">
              Custom web applications, React Native mobile apps &amp; websites
              powered by PHP, JavaScript &amp; Python.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="#contact">
                <button
                  type="button"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#F97316] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_6px_26px_rgba(249,115,22,0.5)] hover:bg-[#EA580C] hover:shadow-[0_8px_32px_rgba(249,115,22,0.75)] hover:-translate-y-0.5 transition-all"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Link>

              <Link href="#work">
                <button
                  type="button"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#14B8A6]/40 bg-[#061729]/75 px-6 py-3.5 text-sm font-medium text-[#F1F5F9] hover:border-[#14B8A6] hover:bg-[#14B8A6]/15 hover:-translate-y-0.5 transition-all"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#14B8A6]/20 text-[#14B8A6]">
                    <Play className="h-2.5 w-2.5 fill-current" />
                  </span>
                  <span>Live Systems</span>
                </button>
              </Link>
            </div>

            {/* Evenly Spaced 3-Column Metrics */}
            <div className="mt-10 max-w-md border-t border-white/10 pt-6">
              <div className="grid grid-cols-3 divide-x divide-white/10">
                {heroStats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={idx === 0 ? "pr-4" : idx === 1 ? "px-4" : "pl-4"}
                  >
                    <div className="text-2xl font-bold tracking-tight text-[#F1F5F9]">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[#14B8A6]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Full-Frame Studio Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-6 relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-[#14B8A6]/20 blur-3xl"
            />

            <div className="relative overflow-hidden rounded-2xl border border-[#14B8A6]/30 bg-[#061729] shadow-[0_24px_75px_rgba(0,0,0,0.68)]">
              <Image
                src="/images/hero-devices.jpg"
                alt="Soft Deal agency web and mobile app showcase on laptop and smartphones"
                width={1376}
                height={768}
                priority
                className="block h-auto w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_68%,rgba(6,23,41,0.5)_100%)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
