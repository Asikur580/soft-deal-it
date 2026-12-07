"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Lightbulb, ShieldCheck, Users } from "lucide-react";
import SoftDealLogo from "@/components/brand/soft-deal-logo";

const techTags = [
  "PHP (Laravel)",
  "JavaScript",
  "React / Next.js",
  "Node.js",
  "Python",
  "Django / FastAPI",
  "React Native",
  "MySQL / PostgreSQL",
];

const pillars = [
  {
    icon: Lightbulb,
    title: "Production-Proven Systems",
    description: "Sales, Shop & E-Commerce software actively running for clients",
  },
  {
    icon: ShieldCheck,
    title: "Multi-Stack Flexibility",
    description: "Full expertise across PHP, JavaScript & Python frameworks",
  },
  {
    icon: Users,
    title: "Dedicated Client Support",
    description: "Reliable maintenance, updates & 24/7 assistance post-launch",
  },
];

export default function AboutAgency() {
  return (
    <section id="about" className="bg-[#F1F5F9] py-20 text-[#0A2540]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Studio Card with Authentic Metrics */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 flex justify-center"
          >
            <div className="relative w-full max-w-[270px]">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 h-36 w-36 rounded-2xl border-b-[6px] border-l-[6px] border-[#14B8A6]"
              />
              <div className="relative overflow-hidden rounded-2xl bg-[#0A2540] text-[#F1F5F9] shadow-xl border border-[#14B8A6]/30">
                <div className="relative h-40 w-full">
                  <Image
                    src="/images/project-portal.jpg"
                    alt="Soft Deal studio workspace"
                    width={710}
                    height={510}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-[#0A2540]/30 to-transparent" />
                </div>

                <div className="p-5 pt-2">
                  <div className="mb-3">
                    <SoftDealLogo theme="dark" size="md" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-3">
                    <div>
                      <div className="text-xl font-bold text-[#14B8A6]">10+</div>
                      <div className="text-[11px] text-[#F1F5F9]/70">Clients</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-[#F97316]">2024</div>
                      <div className="text-[11px] text-[#F1F5F9]/70">Founded</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Center: Agency Overview + Real Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
              About Our Agency
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#0A2540]">
              Soft Deal IT
            </h2>
            <p className="mt-1 text-sm font-medium text-[#0A2540]/65">
              Custom Web Applications, Websites &amp; React Native Apps (Since 2024)
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#0A2540]/80 leading-relaxed">
              At <strong className="text-[#0A2540]">Soft Deal IT</strong>, with
              10+ satisfied clients, we build practical, battle-tested software
              using PHP, JavaScript, Python, and React Native. Our delivered
              Sales Management, Shop Management, and E-Commerce systems are
              actively used by businesses every day.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-[#0A2540] shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: 3 Agency Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-4 space-y-4"
          >
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-[#14B8A6]/50 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#14B8A6]/15 text-[#14B8A6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0A2540]">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#0A2540]/70">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
