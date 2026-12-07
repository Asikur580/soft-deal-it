"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
}

export default function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#0A2540] pt-32 pb-16 sm:pt-36 sm:pb-20 text-[#F1F5F9]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_20%,rgba(20,184,166,0.2),rgba(10,37,64,0.96)_68%,#061729_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            {eyebrow}
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl">
            {title}{" "}
            {highlight && <span className="text-[#14B8A6]">{highlight}</span>}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-[#F1F5F9]/80">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
