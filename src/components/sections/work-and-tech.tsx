"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Globe,
  Smartphone,
  Cpu,
  Layers,
  Database,
  Code2,
  Terminal,
  Server,
} from "lucide-react";
import { agencyProjects } from "@/lib/projects-data";

const techStack = [
  { name: "PHP / Laravel", icon: Server },
  { name: "JavaScript", icon: Terminal },
  { name: "Next.js / React", icon: Globe },
  { name: "Node.js", icon: Cpu },
  { name: "Python", icon: Code2 },
  { name: "Django / FastAPI", icon: Layers },
  { name: "React Native", icon: Smartphone },
  { name: "MySQL / Postgres", icon: Database },
];

export default function WorkAndTech() {
  const liveSystems = agencyProjects.filter((p) => p.featuredOnHome);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#0A2540] py-20 text-[#F1F5F9]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_30%_50%,rgba(20,184,166,0.14),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: 4 Live Deployed Systems */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="md:col-span-4"
              >
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                  Live in Production
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#F1F5F9]">
                  Sold &amp; Active Systems
                </h2>
                <p className="mt-2.5 text-sm text-[#F1F5F9]/75 leading-relaxed">
                  2 Sales Management apps, 1 Shop Management system, and 1
                  E-Commerce platform actively used by our clients.
                </p>
                <Link href="/portfolio" className="mt-5 inline-block">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(249,115,22,0.45)] hover:bg-[#EA580C] transition-all"
                  >
                    <span>Explore All Systems</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </Link>
              </motion.div>

              {/* 4 Live Systems Grid (2x2) */}
              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {liveSystems.map((project, idx) => (
                  <motion.div
                    key={project.slug}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group overflow-hidden rounded-xl border border-[#14B8A6]/30 bg-[#061729] p-3 shadow-lg hover:border-[#14B8A6] transition-all"
                  >
                    <div className="relative overflow-hidden rounded-lg bg-[#051322]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={project.width}
                        height={project.height}
                        className="h-28 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#0A2540]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#14B8A6] border border-[#14B8A6]/40">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                        {project.status}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                      <Link
                        href={project.solutionHref ?? "/portfolio"}
                        className="font-semibold text-[#F1F5F9] hover:text-[#14B8A6] truncate transition-colors"
                      >
                        {project.title}
                      </Link>
                      <Link
                        href={project.solutionHref ?? "#contact"}
                        className="shrink-0 text-[10px] font-semibold text-[#F97316] hover:underline"
                      >
                        View Demo →
                      </Link>
                    </div>
                    <p className="mt-1 text-[11px] text-[#F1F5F9]/65 truncate">
                      {project.outcome} • {project.technologies.slice(0, 2).join(", ")}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Technologies We Use (PHP, JS, Python + React Native) */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-8"
          >
            <h3 className="text-base font-bold text-[#F1F5F9] mb-1">
              Technologies We Use
            </h3>
            <p className="text-xs text-[#F1F5F9]/65 mb-4">
              All frameworks across PHP, JavaScript &amp; Python + React Native
            </p>
            <div className="grid grid-cols-4 gap-2.5">
              {techStack.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.name}
                    className="flex flex-col items-center justify-center rounded-xl border border-[#14B8A6]/20 bg-[#061729]/80 px-2 py-3 text-center hover:border-[#14B8A6]/60 transition-colors"
                  >
                    <Icon className="h-5 w-5 text-[#14B8A6]" />
                    <span className="mt-1.5 text-[10px] font-medium text-[#F1F5F9]/85 leading-tight">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
