"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Shield,
  Users,
  Clock,
  BarChart,
  Code2,
  HeartHandshake,
  Infinity as InfinityIcon,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Performance",
    description:
      "Our solutions are optimized for maximum speed and efficiency, ensuring your applications run smoothly and respond instantly.",
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description:
      "State-of-the-art security measures and best practices to protect your valuable data and ensure industry compliance.",
  },
  {
    icon: Users,
    title: "User-Centric Design",
    description:
      "Beautiful, intuitive interfaces crafted with your users in mind, delivering exceptional experiences across all devices.",
  },
  {
    icon: Clock,
    title: "24/7 Expert Support",
    description:
      "Round-the-clock technical support and maintenance from our dedicated team of experts, keeping your systems online.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Partnership",
    description:
      "We're your strategic partner in digital transformation, committed to driving measurable long-term business growth.",
  },
  {
    icon: InfinityIcon,
    title: "Scalable Solutions",
    description:
      "Future-proof architecture that grows effortlessly with your business without compromising speed or reliability.",
  },
  {
    icon: BarChart,
    title: "Advanced Analytics",
    description:
      "Powerful analytics and reporting capabilities providing actionable insights to drive informed business decisions.",
  },
  {
    icon: Code2,
    title: "Clean & Maintainable Code",
    description:
      "Well-structured, documented codebase that is easy to extend and maintain, following modern engineering standards.",
  },
];

interface FeaturesProps {
  theme?: "light" | "dark";
}

export default function Features({ theme = "dark" }: FeaturesProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={`relative py-20 sm:py-24 overflow-hidden ${
        isDark ? "bg-[#061729] text-[#F1F5F9]" : "bg-[#F1F5F9] text-[#0A2540]"
      }`}
    >
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(20,184,166,0.14),transparent_70%)]"
        />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            {isDark && (
              <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                Why Choose Us
              </span>
            )}
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-4 ${
                isDark ? "text-[#F1F5F9]" : "text-[#0A2540]"
              }`}
            >
              Why Choose{" "}
              <span className="text-[#14B8A6]">Soft Deal?</span>
            </h2>
            <p
              className={`text-base sm:text-lg max-w-2xl mx-auto ${
                isDark ? "text-[#F1F5F9]/75" : "text-[#0A2540]/75"
              }`}
            >
              We combine technical excellence with innovative thinking to deliver
              exceptional software solutions that drive your business forward.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                viewport={{ once: true }}
                className={`group rounded-2xl p-6 transition-all duration-300 ${
                  isDark
                    ? "border border-[#14B8A6]/15 bg-[#0A2540]/75 backdrop-blur-md hover:border-[#14B8A6]/55 hover:shadow-[0_12px_35px_rgba(20,184,166,0.18)]"
                    : "bg-white shadow-sm hover:shadow-md border border-slate-200"
                }`}
              >
                <div
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                    isDark
                      ? "bg-[#14B8A6]/15 text-[#14B8A6] ring-1 ring-[#14B8A6]/35"
                      : "bg-[#14B8A6]/15 text-[#14B8A6]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3
                  className={`text-lg font-semibold mb-2 ${
                    isDark ? "text-[#F1F5F9]" : "text-[#0A2540]"
                  }`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    isDark ? "text-[#F1F5F9]/70" : "text-[#0A2540]/75"
                  }`}
                >
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
