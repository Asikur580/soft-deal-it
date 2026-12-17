"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Can we see a live demo of your Sales, Shop, or E-Commerce software before buying?",
    a: "Yes! We have 10+ systems live in production, including Sales Management web apps, Shop Management POS, and E-Commerce platforms. Book a free 15-minute screen-share demo via WhatsApp or our form.",
  },
  {
    q: "Can you customize the Sales or Shop Management software for our workflow?",
    a: "Absolutely. We tailor invoice formats, VAT/discount rules, role permissions, custom reports, and branch setups to match how your business actually operates.",
  },
  {
    q: "Which technologies and frameworks do you use?",
    a: "We build across all major frameworks in PHP (Laravel), JavaScript (Next.js, React, Node.js), and Python (Django, FastAPI), plus React Native for iOS and Android mobile apps.",
  },
  {
    q: "How long does it take to launch a website or custom web app?",
    a: "Ready-to-deploy Shop/Sales software can go live in a few days. Business websites typically take 7–10 days, and custom E-Commerce or SaaS platforms take 2–4 weeks depending on scope.",
  },
  {
    q: "Can you build a React Native mobile app connected to our existing web system?",
    a: "Yes. We build REST/GraphQL APIs or connect directly to your PHP, Python, or Node.js backend so your mobile app and web dashboard share real-time data.",
  },
  {
    q: "Do you provide post-launch support and maintenance?",
    a: "Yes, every deployment includes onboarding and training, plus ongoing 24/7 technical support, bug fixes, backups, and feature upgrades.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 text-[#0A2540]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
            FAQ
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0A2540]">
            Common Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#0A2540]/70">
            Everything business owners ask before starting a project or booking
            a live software demo.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#14B8A6] bg-[#F1F5F9]/75"
                    : "border-slate-200 bg-white hover:border-[#14B8A6]/45"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#0A2540]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#14B8A6] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-[#0A2540]/75 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
