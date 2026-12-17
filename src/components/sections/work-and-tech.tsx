"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { agencyProjects } from "@/lib/projects-data";

const techStack = [
  "PHP / Laravel",
  "JavaScript",
  "Next.js / React",
  "Node.js",
  "Python",
  "Django / FastAPI",
  "React Native",
  "MySQL / PostgreSQL",
];

const ease = [0.25, 1, 0.5, 1] as const;

function splitFeatures(outcome: string) {
  return outcome
    .split(/\s*,\s*|\s*&\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function WorkAndTech() {
  const liveSystems = agencyProjects.filter((p) => p.featuredOnHome);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#0A2540] py-20 text-[#F1F5F9] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
              Our Work
            </span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Sold &amp; Active Systems
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#F1F5F9]/75">
              Our clients use 10+ of our systems to run their sales, shops,
              staff, and online stores. Each one is customized to the
              client&apos;s workflow.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#14B8A6]/40 px-5 py-2.5 text-sm font-semibold text-[#F1F5F9] transition-colors hover:border-[#14B8A6] hover:bg-[#14B8A6]/10 md:self-auto"
          >
            <span>See All Projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Systems */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {liveSystems.map((project, idx) => {
            const href = project.solutionHref ?? "/portfolio";
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#14B8A6]/20 bg-[#061729] transition-colors hover:border-[#14B8A6]/60 focus-within:border-[#14B8A6] focus-within:ring-2 focus-within:ring-[#14B8A6] focus-within:ring-offset-2 focus-within:ring-offset-[#0A2540]"
              >
                <div className="relative aspect-[2/1] overflow-hidden bg-[#051322]">
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 620px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/40 bg-[#0A2540]/90 px-3 py-1 text-xs font-semibold text-[#14B8A6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" />
                    {project.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-bold">
                    <Link
                      href={href}
                      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                      aria-describedby={`${project.slug}-features`}
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-[#F1F5F9]/60">
                    {project.clientType}
                  </p>

                  <ul
                    id={`${project.slug}-features`}
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    {splitFeatures(project.outcome).map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full bg-[#14B8A6]/10 px-3 py-1 text-xs font-medium text-[#F1F5F9]/85"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <span className="mt-5 inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#14B8A6] transition-colors group-hover:text-[#2DD4BF]">
                    View Details
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:gap-8"
        >
          <h3 className="shrink-0 text-sm font-semibold text-[#F1F5F9]">
            Built with
          </h3>
          <ul className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-white/10 bg-[#061729]/80 px-3 py-1.5 text-xs font-medium text-[#F1F5F9]/80"
              >
                {tech}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
