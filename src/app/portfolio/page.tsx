"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import CTA from "@/components/sections/cta";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { agencyProjects, type ProjectCategory } from "@/lib/projects-data";

type FilterCategory = "All" | ProjectCategory;

const categories: FilterCategory[] = ["All", "Web Apps", "E-Commerce", "Mobile Apps"];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? agencyProjects
      : agencyProjects.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0A2540]">
      <Navbar variant="dark" />
      <main className="pt-16">
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                Our Portfolio
              </span>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0A2540]">
                Live Client Systems
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#0A2540]/70">
                Sold and active production software—including 2 Sales Management
                web apps, a Shop Management POS system, and an E-Commerce
                platform.
              </p>
            </div>
            {/* Category Filter Pills */}
            <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                      active
                        ? "bg-[#0A2540] text-[#F1F5F9] shadow-md ring-2 ring-[#14B8A6]/60"
                        : "bg-white text-[#0A2540]/75 border border-slate-200 hover:border-[#14B8A6] hover:text-[#0A2540]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  <Card className="group h-full overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-[#14B8A6]/50 transition-all flex flex-col">
                    <div className="relative h-52 w-full overflow-hidden bg-[#0A2540]">
                      {project.gallery && project.gallery.length > 1 ? (
                        <div className="grid h-full grid-cols-[1.6fr_1fr] grid-rows-2 gap-1">
                          {project.gallery.slice(0, 3).map((image, imageIndex) => (
                            <div
                              key={image.src}
                              className={`relative overflow-hidden ${
                                imageIndex === 0
                                  ? "row-span-2"
                                  : project.gallery?.length === 2
                                    ? "row-span-2"
                                    : ""
                              }`}
                            >
                              <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                              />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <Image
                          src={project.image}
                          alt={project.title}
                          width={project.width}
                          height={project.height}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#0A2540]/90 px-3 py-1 text-[11px] font-semibold text-[#14B8A6] backdrop-blur-sm border border-[#14B8A6]/35">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                        {project.status}
                      </span>
                    </div>

                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-xl text-[#0A2540]">
                          {project.title}
                        </CardTitle>
                        <Link
                          href={project.caseStudyHref ?? project.solutionHref ?? "/contact"}
                          aria-label={`View details for ${project.title}`}
                          className="rounded-full p-1.5 text-[#0A2540]/50 hover:bg-[#14B8A6]/15 hover:text-[#14B8A6] transition-colors"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                      <p className="text-xs font-medium text-[#0A2540]/60">
                        {project.clientType}
                      </p>
                    </CardHeader>

                    <CardContent className="flex flex-1 flex-col justify-between pt-2">
                      <div>
                        <p className="text-sm text-[#0A2540]/75 leading-relaxed mb-3">
                          {project.description}
                        </p>
                        <div className="mb-3 rounded-lg bg-[#F1F5F9] px-3 py-2 text-xs text-[#0A2540]/85 flex items-start gap-2">
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#14B8A6]" />
                          <span>{project.beforeAfter}</span>
                        </div>
                        <div className="mb-4 inline-flex items-center gap-1.5 rounded-lg bg-[#F97316]/10 px-3 py-1.5 text-xs font-semibold text-[#F97316]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{project.outcome}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-medium text-[#0A2540]/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={project.caseStudyHref ?? project.solutionHref ?? "/contact"}
                          className="text-xs font-semibold text-[#14B8A6] hover:underline"
                        >
                          {project.caseStudyHref ? "View Case Study" : "View Solution"} →
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </div>
  );
}
