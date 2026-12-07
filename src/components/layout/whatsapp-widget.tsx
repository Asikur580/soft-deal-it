"use client";

import { useState } from "react";
import { MessageCircle, X, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const quickMessages = [
  {
    label: "Sales Management Demo",
    text: "Hi Soft Deal, I want to see a live demo of your Sales Management web application.",
  },
  {
    label: "Shop / POS System Demo",
    text: "Hi Soft Deal, I want a demo of your Shop Management & POS software.",
  },
  {
    label: "E-Commerce Website / App",
    text: "Hi Soft Deal, I want to build an E-Commerce website or React Native app.",
  },
  {
    label: "Custom Project Quote",
    text: "Hi Soft Deal, I'd like to discuss a custom software or website project.",
  },
];

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 sm:w-80 overflow-hidden rounded-2xl border border-[#14B8A6]/35 bg-[#0A2540] text-[#F1F5F9] shadow-[0_20px_50px_rgba(6,23,41,0.7)]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#061729] px-4 py-3">
            <div>
              <p className="text-sm font-bold text-[#F1F5F9]">
                Chat with Soft Deal
              </p>
              <p className="text-[11px] text-[#14B8A6]">
                Typically replies within minutes
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp menu"
              className="rounded-lg p-1 text-[#F1F5F9]/70 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-3 space-y-2">
            <p className="px-1 text-[11px] font-medium text-[#F1F5F9]/70">
              Select a topic to start on WhatsApp:
            </p>
            {quickMessages.map((item) => (
              <a
                key={item.label}
                href={buildWhatsAppUrl(item.text)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#061729]/75 px-3 py-2.5 text-xs font-medium text-[#F1F5F9] hover:border-[#14B8A6]/60 hover:bg-[#14B8A6]/15 transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#F97316]" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Chat on WhatsApp"
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#14B8A6] px-4 py-3 text-sm font-semibold text-[#0A2540] shadow-[0_8px_28px_rgba(20,184,166,0.45)] hover:bg-[#2DD4BF] hover:scale-105 transition-all"
      >
        <MessageCircle className="h-5 w-5 fill-current" />
        <span className="hidden sm:inline">WhatsApp Demo</span>
      </button>
    </div>
  );
}
