"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/layout/navbar";
import PageHeader from "@/components/layout/page-header";
import AboutAgency from "@/components/sections/about-agency";
import Process from "@/components/sections/process";
import CTA from "@/components/sections/cta";
import Footer from "@/components/layout/footer";
import { Target, Eye, ShieldCheck, Rocket, Code2, Headphones } from "lucide-react";

const values = [
  {
    icon: Code2,
    title: "Engineering Craftsmanship",
    description:
      "Clean TypeScript, modular architecture, and automated quality checks in every repository.",
  },
  {
    icon: Rocket,
    title: "Speed to Market",
    description:
      "Iterative sprints with weekly live demos so you ship faster without sacrificing stability.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Reliability",
    description:
      "Role-based access, encrypted APIs, and production monitoring built in from day one.",
  },
  {
    icon: Headphones,
    title: "Long-Term Partnership",
    description:
      "Post-launch maintenance, optimization, and 24/7 support as your user base scales.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white text-[#0A2540]">
      <Navbar variant="dark" />
      <main>
        <PageHeader
          eyebrow="About Soft Deal"
          title="Building Business Software"
          highlight="Since 2024"
          description="With 10+ clients served, Soft Deal builds custom web applications, websites, and React Native mobile apps across PHP, JavaScript, and Python."
        />

        <AboutAgency />

        {/* Mission & Vision */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="rounded-2xl border border-slate-200 bg-[#F1F5F9]/70 p-8"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A2540] text-[#14B8A6]">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#0A2540] mb-3">
                  Our Mission
                </h2>
                <p className="text-sm sm:text-base text-[#0A2540]/80 leading-relaxed">
                  To empower startups and growing companies with fast, secure, and
                  thoughtfully designed software solutions that unlock measurable
                  revenue, operational clarity, and lasting customer trust.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="rounded-2xl border border-slate-200 bg-[#F1F5F9]/70 p-8"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A2540] text-[#F97316]">
                  <Eye className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#0A2540] mb-3">
                  Our Vision
                </h2>
                <p className="text-sm sm:text-base text-[#0A2540]/80 leading-relaxed">
                  To be the most trusted engineering and product design partner for
                  digital-first brands worldwide—known for clarity, performance,
                  and human-centered craft.
                </p>
              </motion.div>
            </div>

            {/* Core Values */}
            <div className="mt-16">
              <div className="text-center mb-10">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                  What Drives Us
                </span>
                <h2 className="mt-2 text-3xl font-bold text-[#0A2540]">
                  Our Core Values
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {values.map((val) => {
                  const Icon = val.icon;
                  return (
                    <div
                      key={val.title}
                      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[#14B8A6]/50 transition-colors"
                    >
                      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14B8A6]/15 text-[#14B8A6]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-bold text-[#0A2540] mb-2">
                        {val.title}
                      </h3>
                      <p className="text-sm text-[#0A2540]/75 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
