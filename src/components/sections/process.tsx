"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  PenTool,
  Code2,
  ClipboardCheck,
  Rocket,
  ChevronRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "Share your goals, vision & project requirements",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Plan & Design",
    description: "Clear roadmap, architecture & modern UI/UX design",
    icon: PenTool,
  },
  {
    number: "03",
    title: "Develop",
    description: "Build your product with clean, scalable code",
    icon: Code2,
  },
  {
    number: "04",
    title: "Test & QA",
    description: "Ensure security, performance & responsiveness",
    icon: ClipboardCheck,
  },
  {
    number: "05",
    title: "Deliver & Scale",
    description: "On-time launch with dedicated 24/7 support",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section className="bg-white py-20 text-[#0A2540]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
            Our Process
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0A2540]">
            How We Work
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#0A2540]/70">
            A simple and transparent workflow to turn your concept into a
            production-ready product.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 items-start">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative flex flex-col items-center text-center px-3"
              >
                {/* Connector Arrow on Desktop */}
                {index < steps.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="hidden lg:block absolute -right-3 top-6 h-5 w-5 text-[#14B8A6]/60"
                  />
                )}

                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#14B8A6]/35 bg-[#F1F5F9] text-[#0A2540] shadow-sm">
                  <Icon className="h-6 w-6 text-[#14B8A6]" />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#F97316] text-[10px] font-bold text-white shadow-sm">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#0A2540]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#0A2540]/70 leading-relaxed max-w-[190px]">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
