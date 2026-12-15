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
};

const testimonials: Testimonial[] = [
  {
    initials: "RA",
    quote:
      "Soft Deal IT turned many of our manual tasks into software, saving us time and giving us a clearer view of our business.",
    author: "Radiant Agrovet",
    position: "Sales Management System Client",
    showStars: false,
  },
  {
    initials: "SP",
    quote:
      "The Shop Management system made counter billing, supplier tracking, and stock alerts effortless. It paid for itself within the first few months.",
    author: "Retail Store Client",
    position: "Shop Management User",
  },
  {
    initials: "EC",
    quote:
      "Soft Deal built our custom E-Commerce platform cleanly and fast. Order management and admin controls work smoothly for our whole team.",
    author: "E-Commerce Business Client",
    position: "Online Retail Storefront",
  },
];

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
              Feedback from businesses actively running our Sales, Shop, and
              E-Commerce software in production.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
