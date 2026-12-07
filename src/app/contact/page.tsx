"use client";

import Navbar from "@/components/layout/navbar";
import PageHeader from "@/components/layout/page-header";
import Contact from "@/components/sections/contact";
import Footer from "@/components/layout/footer";
import { Clock, ShieldCheck, MessageSquare } from "lucide-react";

const commitments = [
  {
    icon: Clock,
    title: "Fast Response",
    description: "Our engineering lead replies within 2 business hours.",
  },
  {
    icon: MessageSquare,
    title: "Free Discovery Call",
    description: "30-minute technical scoping & honest timeline estimate.",
  },
  {
    icon: ShieldCheck,
    title: "NDA Protected",
    description: "Your product idea, designs, and data stay 100% confidential.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A2540]">
      <Navbar variant="dark" />
      <main>
        <PageHeader
          eyebrow="Contact Us"
          title="Start Your Next"
          highlight="Project"
          description="Tell us what you're building—whether it's a business website, mobile app, or custom SaaS platform, our team is ready to help."
        />

        {/* Quick Commitments Bar */}
        <section className="border-b border-slate-200 bg-[#F1F5F9]/70 py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {commitments.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0A2540] text-[#14B8A6]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-[#0A2540]">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs text-[#0A2540]/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <Contact theme="light" />
      </main>
      <Footer />
    </div>
  );
}
