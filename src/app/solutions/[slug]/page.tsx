import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { solutionsData } from "@/lib/solutions-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  MessageCircle,
  Layers,
} from "lucide-react";

export function generateStaticParams() {
  return Object.keys(solutionsData).map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const solution = solutionsData[params.slug];
  if (!solution) return {};
  return {
    title: `${solution.title} ${solution.highlight}`,
    description: solution.description,
    openGraph: {
      title: `${solution.title} ${solution.highlight} | Soft Deal`,
      description: solution.description,
      images: [solution.image],
    },
  };
}

export default function SolutionDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const solution = solutionsData[params.slug];
  if (!solution) notFound();

  return (
    <div className="min-h-screen bg-white text-[#0A2540]">
      <Navbar variant="dark" />

      <main>
        {/* Dark Deep Blue Hero */}
        <section className="relative overflow-hidden bg-[#0A2540] pt-32 pb-20 text-[#F1F5F9]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_70%_40%,rgba(20,184,166,0.22),rgba(10,37,64,0.95)_68%,#061729_100%)]"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/35 bg-[#14B8A6]/10 px-3.5 py-1 text-xs font-semibold text-[#14B8A6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  {solution.eyebrow}
                </span>

                <h1 className="mt-5 text-4xl font-bold sm:text-5xl leading-[1.12]">
                  {solution.title}{" "}
                  <span className="block text-[#14B8A6]">{solution.highlight}</span>
                </h1>

                <p className="mt-4 text-base text-[#F1F5F9]/80 leading-relaxed max-w-xl">
                  {solution.description}
                </p>

                <p className="mt-3 text-xs font-medium text-[#14B8A6]">
                  Built for: {solution.targetAudience}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(solution.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_26px_rgba(249,115,22,0.5)] hover:bg-[#EA580C] transition-all"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Book Free 15-Min Live Demo</span>
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/45 bg-[#061729]/75 px-6 py-3.5 text-sm font-medium text-[#F1F5F9] hover:border-[#14B8A6] hover:bg-[#14B8A6]/15 transition-all"
                  >
                    <span>Request Custom Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {solution.techStack.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-2">
                  {solution.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#061729]/80 px-3 py-1 text-xs font-medium text-[#F1F5F9]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                )}
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#14B8A6]/30 bg-[#061729] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                  <Image
                    src={solution.image}
                    alt={`${solution.title} ${solution.highlight}`}
                    width={solution.width}
                    height={solution.height}
                    priority
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Before vs After Comparison */}
        <section className="bg-[#F1F5F9] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                Real Business Impact
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0A2540]">
                Before vs. After Soft Deal
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 mb-4">
                  Before (Manual Workflow)
                </span>
                <ul className="space-y-3.5">
                  {solution.beforeItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#0A2540]/75"
                    >
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border-2 border-[#14B8A6] bg-[#0A2540] p-7 text-[#F1F5F9] shadow-lg">
                <span className="inline-block rounded-full bg-[#14B8A6]/20 px-3 py-1 text-xs font-semibold text-[#14B8A6] mb-4">
                  After (Automated System)
                </span>
                <ul className="space-y-3.5">
                  {solution.afterItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#F1F5F9]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Core Modules */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                Included Features
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[#0A2540]">
                Key System Modules
              </h2>
            </div>

            <div
              className={`grid grid-cols-1 gap-6 ${
                solution.modules.length === 3
                  ? "md:grid-cols-3"
                  : "sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {solution.modules.map((mod) => (
                <div
                  key={mod.title}
                  className="rounded-2xl border border-slate-200 bg-[#F1F5F9]/60 p-6 hover:border-[#14B8A6]/60 transition-colors"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A2540] text-[#14B8A6]">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0A2540] mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-[#0A2540]/75 leading-relaxed">
                    {mod.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
