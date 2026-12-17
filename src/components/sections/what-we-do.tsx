"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Code2, Smartphone, CheckCircle2 } from "lucide-react";

type Feature = { name: string; detail: string };

const softwareFeatures: Feature[] = [
  { name: "Sales Management", detail: "Billing, dealer orders & customer dues" },
  { name: "Shop POS", detail: "Counter sales, stock & daily profit" },
  { name: "HRM", detail: "Employees, attendance & live staff tracking" },
  { name: "CRM", detail: "Customers, leads & follow-ups" },
  { name: "E-Commerce", detail: "Online store, orders & admin panel" },
];

const appFeatures: Feature[] = [
  { name: "Business Websites", detail: "Show your company and collect inquiries" },
  { name: "Mobile Apps", detail: "Android & iOS apps for your customers or team" },
  { name: "Dashboards & Reports", detail: "See your business numbers in one place" },
  { name: "Integrations", detail: "Payment gateways & third-party APIs" },
  { name: "Support", detail: "Maintenance, updates & 24/7 help after launch" },
];

function FeatureList({ items }: { items: Feature[] }) {
  return (
    <ul className="space-y-3 sm:col-span-6">
      {items.map((item) => (
        <li key={item.name} className="flex items-start gap-2.5 text-sm">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
          <span>
            <span className="font-semibold text-[#0A2540]">{item.name}</span>
            <span className="block text-[#0A2540]/70">{item.detail}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function WhatWeDo() {
  return (
    <section id="services" className="bg-white py-20 text-[#0A2540]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
            Our Services
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0A2540]">
            What We Do
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#0A2540]/70">
            We build software that runs your business every day: sales, shop,
            staff, and customers. We also build websites and mobile apps. Our
            clients are in Bangladesh and abroad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Card 1: Business Management Software */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-slate-200 bg-[#F1F5F9]/60 p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-[#14B8A6]/50 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0A2540] text-[#14B8A6] shadow-sm">
                <Code2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0A2540]">
                  Business Management Software
                </h3>
                <p className="text-sm text-[#0A2540]/65">
                  Ready systems, customized to how you work
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <FeatureList items={softwareFeatures} />

              <div className="sm:col-span-6">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
                  <Image
                    src="/images/service-web.jpg"
                    alt="Custom web application dashboard on MacBook Pro"
                    width={880}
                    height={690}
                    className="h-44 sm:h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Websites & Mobile Apps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-slate-200 bg-[#F1F5F9]/60 p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-[#14B8A6]/50 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0A2540] text-[#14B8A6] shadow-sm">
                <Smartphone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0A2540]">
                  Websites &amp; Mobile Apps
                </h3>
                <p className="text-sm text-[#0A2540]/65">
                  Built from scratch for your business
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <FeatureList items={appFeatures} />

              <div className="sm:col-span-6">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#0A2540] shadow-md">
                  <Image
                    src="/images/service-mobile.jpg"
                    alt="React Native Android and iOS mobile app showcase"
                    width={546}
                    height={580}
                    className="h-44 sm:h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
