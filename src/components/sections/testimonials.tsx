"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

type Testimonial = {
  initials: string;
  quote: string;
  author: string;
  position: string;
  showStars?: boolean;
  /** Only quotes the client has approved in writing are shown on the site. */
  approved: boolean;
};

const testimonials: Testimonial[] = (
  [
  {
    initials: "RA",
    quote:
      "Soft Deal IT turned many of our manual tasks into software, saving us time and giving us a clearer view of our business.",
    author: "Radiant Agrovet",
    position: "Sales Management System Client",
    showStars: false,
    approved: true,
  },
  // Approved by the client on 2026-12-17. Set `approved: true` only after a
  // client confirms the wording. Never publish a quote they have not approved.
  {
    initials: "VT",
    quote:
      "We use Soft Deal's Shop Management System for our daily counter sales and stock. Billing is quicker, and we always know what we have in stock.",
    author: "Vision Technology",
    position: "Shop Management System Client",
    showStars: false,
    approved: true,
  },
  {
    initials: "AP",
    quote:
      "Soft Deal's Sales Management System keeps our orders, invoices, and customer dues in one place. Our team can now follow every order and payment in one system.",
    author: "Accueil Pharma International",
    position: "Sales Management System Client",
    showStars: false,
    approved: true,
  },
  ] satisfies Testimonial[]
).filter((testimonial) => testimonial.approved);

const gridLayout =
  testimonials.length === 1
    ? "mx-auto max-w-2xl grid-cols-1"
    : testimonials.length === 2
      ? "mx-auto max-w-4xl grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-3";

interface TestimonialsProps {
  theme?: "light" | "dark";
}

export default function Testimonials({ theme = "light" }: TestimonialsProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={`py-20 ${
        isDark ? "bg-[#061729] text-[#F1F5F9]" : "bg-[#F1F5F9]/75 text-[#0A2540]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-block mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
              Client Feedback
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-3 ${
                isDark ? "text-[#F1F5F9]" : "text-[#0A2540]"
              }`}
            >
              Trusted by Growing Businesses
            </h2>
            <p
              className={`text-sm sm:text-base max-w-2xl mx-auto ${
                isDark ? "text-[#F1F5F9]/75" : "text-[#0A2540]/70"
              }`}
            >
              Feedback from businesses that use our software to run their
              work.
            </p>
          </motion.div>
        </div>

        <div className={`grid gap-6 ${gridLayout}`}>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <Card
                className={`h-full transition-all duration-300 ${
                  isDark
                    ? "rounded-2xl border-[#14B8A6]/20 bg-[#0A2540]/80 text-[#F1F5F9]"
                    : "rounded-2xl border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-[#14B8A6]/50"
                }`}
              >
                <CardContent className="pt-6 flex flex-col justify-between h-full">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0A2540] text-xs font-bold text-[#14B8A6] ring-2 ring-[#14B8A6]/25">
                      {testimonial.initials}
                    </div>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isDark ? "text-[#F1F5F9]/85" : "text-[#0A2540]/80"
                      }`}
                    >
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          isDark ? "text-[#F1F5F9]" : "text-[#0A2540]"
                        }`}
                      >
                        {testimonial.author}
                      </p>
                      <p className="text-xs text-[#14B8A6]">
                        {testimonial.position}
                      </p>
                    </div>
                    {testimonial.showStars !== false && (
                      <div
                        className="flex items-center gap-0.5 text-[#F97316]"
                        aria-label="5 out of 5 stars"
                      >
                        {[0, 1, 2, 3, 4].map((star) => (
                          <Star key={star} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
