"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const packages = [
  {
    name: "Business Website",
    tagline: "Fast Company Presence",
    badge: "Starter",
    priceLabel: "Custom Quote",
    delivery: "7–10 Days Delivery",
    featured: false,
    features: [
      "Modern Responsive Design",
      "SEO & Speed Optimization",
      "Contact Form + WhatsApp Lead",
      "Admin / Content Controls",
      "30 Days Free Support",
    ],
    whatsappText:
      "Hi Soft Deal, I want a quote for the Business Website package.",
  },
  {
    name: "Sales / Shop POS",
    tagline: "Ready + Customizable System",
    badge: "Most Popular",
    priceLabel: "Live Demo Ready",
    delivery: "Fast Deployment",
    featured: true,
    features: [
      "Billing, Invoice & POS Counter",
      "Stock & Low-Inventory Alerts",
      "Customer Due & Supplier Ledger",
      "Daily Profit / Loss Reports",
      "Staff Roles + Training Included",
    ],
    whatsappText:
      "Hi Soft Deal, I want a live demo and pricing for your Sales / Shop Management software.",
  },
  {
    name: "E-Commerce System",
    tagline: "Full Online Storefront",
    badge: "Growth",
    priceLabel: "Custom Quote",
    delivery: "2–3 Weeks Delivery",
    featured: false,
    features: [
      "Storefront + Cart & Checkout",
      "Order & Delivery Tracking",
      "Merchant Admin Dashboard",
      "Payment & Courier API Ready",
      "Mobile-First Shopping UX",
    ],
    whatsappText:
      "Hi Soft Deal, I want a demo and quote for the E-Commerce System package.",
  },
  {
    name: "Custom App / SaaS",
    tagline: "PHP, Python, JS & React Native",
    badge: "Tailored",
    priceLabel: "Scope-Based",
    delivery: "Agile Sprints",
    featured: false,
    features: [
      "Custom Web App Architecture",
      "React Native iOS & Android App",
      "REST / GraphQL APIs",
      "Multi-Auth & Cloud Hosting",
      "24/7 Maintenance Options",
    ],
    whatsappText:
      "Hi Soft Deal, I want to discuss a custom Web Application or React Native Mobile App.",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 text-[#0A2540]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
            Packages &amp; Pricing
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0A2540]">
            Transparent Solutions for Every Stage
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#0A2540]/70">
            Start with our proven Sales, Shop POS, or E-Commerce systems—or
            commission a custom web and React Native build.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className={`relative flex flex-col justify-between rounded-2xl p-6 transition-all ${
                pkg.featured
                  ? "border-2 border-[#14B8A6] bg-[#0A2540] text-[#F1F5F9] shadow-[0_20px_50px_rgba(10,37,64,0.28)]"
                  : "border border-slate-200 bg-[#F1F5F9]/55 text-[#0A2540] shadow-sm hover:border-[#14B8A6]/60 hover:shadow-md"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                      pkg.featured
                        ? "bg-[#F97316] text-white"
                        : "bg-[#14B8A6]/15 text-[#14B8A6]"
                    }`}
                  >
                    {pkg.featured && <Sparkles className="h-3 w-3" />}
                    {pkg.badge}
                  </span>
                  <span
                    className={`text-[11px] font-medium ${
                      pkg.featured ? "text-[#14B8A6]" : "text-[#0A2540]/60"
                    }`}
                  >
                    {pkg.delivery}
                  </span>
                </div>

                <h3
                  className={`mt-4 text-xl font-bold ${
                    pkg.featured ? "text-[#F1F5F9]" : "text-[#0A2540]"
                  }`}
                >
                  {pkg.name}
                </h3>
                <p
                  className={`mt-1 text-xs ${
                    pkg.featured ? "text-[#F1F5F9]/70" : "text-[#0A2540]/65"
                  }`}
                >
                  {pkg.tagline}
                </p>

                <div
                  className={`mt-5 border-y py-3 text-lg font-bold ${
                    pkg.featured
                      ? "border-white/10 text-[#14B8A6]"
                      : "border-slate-200 text-[#0A2540]"
                  }`}
                >
                  {pkg.priceLabel}
                </div>

                <ul className="mt-5 space-y-2.5">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2 text-xs sm:text-sm ${
                        pkg.featured ? "text-[#F1F5F9]/85" : "text-[#0A2540]/80"
                      }`}
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 space-y-2.5">
                <a
                  href={buildWhatsAppUrl(pkg.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                    pkg.featured
                      ? "bg-[#F97316] text-white shadow-[0_0_20px_rgba(249,115,22,0.45)] hover:bg-[#EA580C]"
                      : "bg-[#0A2540] text-[#F1F5F9] hover:bg-[#14B8A6] hover:text-[#0A2540]"
                  }`}
                >
                  <span>WhatsApp Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <Link
                  href="#contact"
                  className={`block text-center text-xs font-medium hover:underline ${
                    pkg.featured ? "text-[#F1F5F9]/75" : "text-[#0A2540]/70"
                  }`}
                >
                  Or request via form
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
