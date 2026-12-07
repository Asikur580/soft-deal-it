"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, MapPin, Clock, Briefcase } from "lucide-react";

const jobOpenings = [
  {
    title: "PHP / Laravel Full-Stack Developer",
    location: "Rajshahi / Remote",
    type: "Full-time",
    experience: "1.5+ Years",
    description:
      "Build and maintain Sales Management, Shop POS, and custom business web applications using PHP, Laravel, and MySQL.",
  },
  {
    title: "JavaScript / Next.js Developer",
    location: "Rajshahi / Remote",
    type: "Full-time",
    experience: "1.5+ Years",
    description:
      "Engineer fast storefronts, custom dashboards, and full-stack web apps with React, Next.js, Node.js, and TypeScript.",
  },
  {
    title: "Python (Django / FastAPI) Engineer",
    location: "Remote",
    type: "Full-time",
    experience: "1.5+ Years",
    description:
      "Design scalable backend APIs, automation workflows, and enterprise data platforms using Python frameworks and PostgreSQL.",
  },
  {
    title: "React Native Mobile Developer",
    location: "Rajshahi / Remote",
    type: "Full-time",
    experience: "1.5+ Years",
    description:
      "Deliver smooth cross-platform iOS and Android apps integrated with our web and e-commerce backends.",
  },
];

export default function Careers() {
  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0A2540]">
      <Navbar variant="dark" />
      <main className="pt-16">
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                Careers
              </span>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0A2540]">
                Join the Soft Deal Team
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#0A2540]/70">
                Work with engineers building real-world PHP, JavaScript, Python,
                and React Native systems used by growing businesses.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-14">
              {jobOpenings.map((job, index) => (
                <motion.div
                  key={job.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <Card className="h-full rounded-2xl border-slate-200 bg-white shadow-sm hover:shadow-lg hover:border-[#14B8A6]/50 transition-all">
                    <CardContent className="p-6 sm:p-7 flex flex-col justify-between h-full">
                      <div>
                        <h2 className="text-xl font-bold text-[#0A2540] mb-4">
                          {job.title}
                        </h2>
                        <div className="flex flex-wrap gap-4 text-xs font-medium text-[#0A2540]/75 mb-4">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-4 w-4 text-[#14B8A6]" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-[#14B8A6]" />
                            {job.type}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="h-4 w-4 text-[#F97316]" />
                            {job.experience}
                          </span>
                        </div>
                        <p className="text-sm text-[#0A2540]/75 leading-relaxed mb-6">
                          {job.description}
                        </p>
                      </div>

                      <Link href="/contact">
                        <button
                          type="button"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors"
                        >
                          <span>Apply Now</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#14B8A6]/30 bg-[#0A2540] p-8 sm:p-10 text-center text-[#F1F5F9]">
              <h2 className="text-2xl font-bold mb-3">
                Don&apos;t See the Right Role?
              </h2>
              <p className="text-sm sm:text-base text-[#F1F5F9]/75 mb-6 max-w-xl mx-auto">
                We&apos;re always excited to meet talented PHP, JavaScript,
                Python, and React Native developers. Send your portfolio or CV
                to our team.
              </p>
              <Link href="/contact">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full bg-[#14B8A6] px-6 py-2.5 text-sm font-semibold text-[#0A2540] hover:bg-[#14B8A6]/90 transition-colors"
                >
                  <span>Send Your CV</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
