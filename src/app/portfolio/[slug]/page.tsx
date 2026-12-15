import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import CTA from "@/components/sections/cta";
import { agencyProjects } from "@/lib/projects-data";

const caseStudies = agencyProjects.filter((project) => project.caseStudyHref);

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = caseStudies.find((item) => item.slug === params.slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
  };
}

export default function ProjectCaseStudy({
  params,
}: {
  params: { slug: string };
}) {
  const project = caseStudies.find((item) => item.slug === params.slug);
  if (!project) notFound();

  const gallery = project.gallery ?? [
    { src: project.image, alt: project.title },
  ];

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0A2540]">
      <Navbar variant="dark" />
      <main className="pt-20">
        <section className="bg-[#0A2540] py-16 text-[#F1F5F9] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm text-[#F1F5F9]/70 transition hover:text-[#14B8A6]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Link>
            <div className="mt-10 max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                Client Project · {project.clientType}
              </span>
              <h1 className="mt-3 text-3xl font-bold sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#F1F5F9]/75 sm:text-lg">
                {project.description}
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {gallery.map((image, index) => (
                <div
                  key={image.src}
                  className={`relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${
                    index === 0 ? "aspect-[16/9] md:col-span-2" : "aspect-[16/9]"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={index === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
              ))}
            </div>

            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                  The Challenge
                </span>
                <h2 className="mt-2 text-2xl font-bold">From calls to a shared workflow</h2>
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-[#0A2540]/75 lg:col-span-2 sm:text-base">
                <p>
                  Before the system, sales orders were coordinated through WhatsApp
                  messages and phone calls. That made it harder for the team to
                  follow each order through approval and fulfillment.
                </p>
                <p>
                  Soft Deal IT built a sales management web application for
                  Radiant Agrovet that brings order entry, manager approval,
                  product packing, delivery coordination, and sales reporting into
                  one system.
                </p>
              </div>
            </div>

            <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                Order Workflow
              </span>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  "Sales Officer submits an order",
                  "Manager reviews and approves it",
                  "Admin packs the products",
                  "Products are prepared for delivery",
                ].map((step, index) => (
                  <div key={step} className="flex gap-3 rounded-xl bg-[#F1F5F9] p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0A2540] text-sm font-bold text-[#14B8A6]">
                      {index + 1}
                    </span>
                    <p className="pt-1 text-sm font-medium leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold">Sales reports</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#0A2540]/70">
                  The team can view sales summaries and top-selling product
                  reports.
                </p>
              </div>
              {project.clientTestimonial && (
                <div className="rounded-2xl bg-[#0A2540] p-6 text-[#F1F5F9] shadow-sm sm:p-8">
                  <CheckCircle2 className="h-6 w-6 text-[#14B8A6]" />
                  <p className="mt-4 text-lg font-semibold leading-relaxed">
                    “{project.clientTestimonial}”
                  </p>
                  <p className="mt-3 text-sm text-[#F1F5F9]/65">Radiant Agrovet</p>
                </div>
              )}
            </div>

            <div className="mt-12 flex justify-center">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#14B8A6]"
              >
                More Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
