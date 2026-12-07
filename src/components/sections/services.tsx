"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  BarChart3,
  Store,
  ShoppingCart,
  Smartphone,
  Globe,
  Shield,
} from "lucide-react";

const services = [
  {
    icon: BarChart3,
    title: "Sales Management Web Apps",
    description:
      "Custom sales web applications for invoicing, customer due ledgers, dealer orders, and real-time daily/monthly sales reporting.",
    features: [
      "Invoice & Due Ledger Tracking",
      "Multi-Branch Sales Reports",
      "PHP / Python / JS Backends",
    ],
  },
  {
    icon: Store,
    title: "Shop Management & POS",
    description:
      "Complete retail shop software with fast counter billing, stock alerts, supplier purchase logs, and profit/loss tracking.",
    features: [
      "Fast Counter POS Billing",
      "Inventory & Low-Stock Alerts",
      "Supplier & Expense Tracking",
    ],
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Systems",
    description:
      "High-converting custom e-commerce storefronts with smart catalog search, cart/checkout flows, and full merchant admin panels.",
    features: [
      "Responsive Storefront UI",
      "Order & Delivery Lifecycle",
      "Payment & Courier APIs",
    ],
  },
  {
    icon: Smartphone,
    title: "React Native Mobile Apps",
    description:
      "Cross-platform iOS and Android applications built with React Native and synced seamlessly with your web dashboards.",
    features: [
      "Single Codebase iOS & Android",
      "Real-Time API Sync",
      "Clean Native-Feel UX",
    ],
  },
  {
    icon: Globe,
    title: "Custom Business Websites",
    description:
      "Modern, fast-loading company websites and landing pages engineered with Next.js, React, PHP, or Python.",
    features: [
      "SEO-Optimized Structure",
      "Responsive Across All Devices",
      "Custom CMS & Admin Controls",
    ],
  },
  {
    icon: Shield,
    title: "API Integration & Optimization",
    description:
      "Secure REST/GraphQL integrations, bug fixing, database tuning, and ongoing maintenance across PHP, JavaScript, and Python.",
    features: [
      "Bug Fixes & Speed Tuning",
      "Role-Based Multi-Auth",
      "24/7 Production Support",
    ],
  },
];

interface ServicesProps {
  theme?: "light" | "dark";
}

export default function Services({ theme = "light" }: ServicesProps) {
  const isDark = theme === "dark";

  return (
    <section
      id="services-catalog"
      className={`relative py-20 sm:py-24 overflow-hidden ${
        isDark ? "bg-[#0A2540] text-[#F1F5F9]" : "bg-[#F1F5F9] text-[#0A2540]"
      }`}
    >
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,rgba(20,184,166,0.14),transparent_72%)]"
        />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {isDark && (
              <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                What We Build
              </span>
            )}
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-4 ${
                isDark ? "text-[#F1F5F9]" : "text-[#0A2540]"
              }`}
            >
              Our <span className="text-[#14B8A6]">Services</span>
            </h2>
            <p
              className={`text-base sm:text-lg max-w-2xl mx-auto ${
                isDark ? "text-[#F1F5F9]/75" : "text-[#0A2540]/75"
              }`}
            >
              Production-ready business software, custom websites, and mobile
              apps tailored to your exact workflow.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`h-full transition-all duration-300 ${
                    isDark
                      ? "rounded-2xl border-[#14B8A6]/20 bg-[#061729]/80 text-[#F1F5F9] backdrop-blur-md hover:border-[#14B8A6]/60 hover:shadow-[0_12px_36px_rgba(20,184,166,0.2)]"
                      : "bg-white border-slate-200 hover:shadow-lg"
                  }`}
                >
                  <CardHeader>
                    <div
                      className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                        isDark
                          ? "bg-[#14B8A6]/15 text-[#14B8A6] ring-1 ring-[#14B8A6]/35"
                          : "bg-[#14B8A6]/15 text-[#14B8A6]"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle
                      className={`text-xl mb-2 ${
                        isDark ? "text-[#F1F5F9]" : "text-[#0A2540]"
                      }`}
                    >
                      {service.title}
                    </CardTitle>
                    <CardDescription
                      className={`text-sm leading-relaxed ${
                        isDark ? "text-[#F1F5F9]/70" : "text-[#0A2540]/75"
                      }`}
                    >
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className={`flex items-center text-sm ${
                            isDark ? "text-[#F1F5F9]/85" : "text-[#0A2540]/80"
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full mr-2.5 bg-[#F97316] shadow-[0_0_8px_rgba(249,115,22,0.75)]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
