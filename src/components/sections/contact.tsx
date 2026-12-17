"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/site-config";

const projectTypes = [
  "Sales Management Demo",
  "Shop Management / POS Demo",
  "E-Commerce System Demo",
  "Custom Web Application (PHP / Python / JS)",
  "React Native Mobile App",
  "Business Website",
];

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  projectType: z.string().min(1, "Please select a project or demo type"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

// Web3Forms access keys are designed to be public; submissions go to the
// email address registered with the key. Get one at https://web3forms.com.
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface ContactProps {
  theme?: "light" | "dark";
}

export default function Contact({ theme = "light" }: ContactProps) {
  const isDark = theme === "dark";
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      projectType: projectTypes[0],
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New inquiry: ${values.projectType}`,
          from_name: "Soft Deal IT Website",
          name: values.name,
          email: values.email,
          replyto: values.email,
          interested_in: values.projectType,
          message: values.message,
        }),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("Submission failed");

      setStatus("success");
      form.reset({
        name: "",
        email: "",
        projectType: projectTypes[0],
        message: "",
      });
    } catch {
      setStatus("error");
    }
  }

  const isSubmitting = status === "submitting";

  return (
    <section
      id="contact"
      className={`py-16 sm:py-20 ${
        isDark ? "bg-[#0A2540] text-[#F1F5F9]" : "bg-white text-[#0A2540]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Get in Touch + Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <span className="inline-block mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
              Request a Demo or Quote
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-3 ${
                isDark ? "text-[#F1F5F9]" : "text-[#0A2540]"
              }`}
            >
              Let&apos;s Work <span className="text-[#14B8A6]">Together</span>
            </h2>
            <p
              className={`mb-8 text-sm sm:text-base max-w-md leading-relaxed ${
                isDark ? "text-[#F1F5F9]/75" : "text-[#0A2540]/75"
              }`}
            >
              Want a live demo of our Sales Management, Shop Management, or
              E-Commerce systems—or a custom web/mobile build? Reach out today.
            </p>
            <div className="space-y-4">
              {[
                { icon: Mail, text: siteConfig.email },
                { icon: Phone, text: siteConfig.phone },
                { icon: MapPin, text: siteConfig.location },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-center space-x-3.5">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        isDark
                          ? "bg-[#14B8A6]/15 text-[#14B8A6] ring-1 ring-[#14B8A6]/35"
                          : "bg-[#14B8A6]/15 text-[#14B8A6]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        isDark ? "text-[#F1F5F9]/90" : "text-[#0A2540]/85"
                      }`}
                    >
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Demo & Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className={`lg:col-span-7 ${
              isDark
                ? "rounded-2xl border border-[#14B8A6]/25 bg-[#061729]/85 p-6 sm:p-8 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.4)]"
                : "rounded-2xl border border-slate-200 bg-[#F1F5F9]/50 p-6 sm:p-8"
            }`}
          >
            <div aria-live="polite">
              {status === "success" && (
                <div
                  className={`mb-6 flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${
                    isDark
                      ? "border border-[#14B8A6]/40 bg-[#14B8A6]/15 text-[#F1F5F9]"
                      : "bg-teal-50 text-teal-800"
                  }`}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                  <span>
                    Thank you! Your inquiry has been sent. We&apos;ll reply to
                    your email soon.
                  </span>
                </div>
              )}
              {status === "error" && (
                <div
                  role="alert"
                  className={`mb-6 flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${
                    isDark
                      ? "border border-[#F97316]/45 bg-[#F97316]/10 text-[#F1F5F9]"
                      : "border border-orange-200 bg-orange-50 text-orange-900"
                  }`}
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  <span>
                    Your message could not be sent. Please try again, or contact
                    us at{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-semibold underline underline-offset-2"
                    >
                      {siteConfig.email}
                    </a>{" "}
                    or on WhatsApp.
                  </span>
                </div>
              )}
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={isDark ? "text-[#F1F5F9]" : ""}>
                          Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your name"
                            className={
                              isDark
                                ? "border-[#14B8A6]/25 bg-[#0A2540]/90 text-[#F1F5F9] placeholder:text-[#F1F5F9]/45 focus-visible:ring-[#14B8A6]"
                                : "bg-white"
                            }
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={isDark ? "text-[#F1F5F9]" : ""}>
                          Email
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your email"
                            className={
                              isDark
                                ? "border-[#14B8A6]/25 bg-[#0A2540]/90 text-[#F1F5F9] placeholder:text-[#F1F5F9]/45 focus-visible:ring-[#14B8A6]"
                                : "bg-white"
                            }
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="projectType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={isDark ? "text-[#F1F5F9]" : ""}>
                        Interested In
                      </FormLabel>
                      <FormControl>
                        <select
                          {...field}
                          className={`flex h-9 w-full rounded-md border px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 ${
                            isDark
                              ? "border-[#14B8A6]/25 bg-[#0A2540]/90 text-[#F1F5F9] focus-visible:ring-[#14B8A6]"
                              : "border-input bg-white text-[#0A2540] focus-visible:ring-ring"
                          }`}
                        >
                          {projectTypes.map((type) => (
                            <option
                              key={type}
                              value={type}
                              className={isDark ? "bg-[#0A2540] text-[#F1F5F9]" : ""}
                            >
                              {type}
                            </option>
                          ))}
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={isDark ? "text-[#F1F5F9]" : ""}>
                        Project Details
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about your business or the demo you'd like to see..."
                          className={`min-h-[100px] ${
                            isDark
                              ? "border-[#14B8A6]/25 bg-[#0A2540]/90 text-[#F1F5F9] placeholder:text-[#F1F5F9]/45 focus-visible:ring-[#14B8A6]"
                              : "bg-white"
                          }`}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C] transition-all disabled:cursor-not-allowed disabled:opacity-70 ${
                      isDark
                        ? "shadow-[0_0_22px_rgba(249,115,22,0.45)] hover:shadow-[0_0_28px_rgba(249,115,22,0.7)]"
                        : "shadow-sm"
                    }`}
                  >
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                    {isSubmitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Hi Soft Deal, I'm interested in: ${form.watch("projectType")}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                      isDark
                        ? "border border-[#14B8A6]/45 bg-[#0A2540] text-[#14B8A6] hover:bg-[#14B8A6]/15"
                        : "border border-[#14B8A6] text-[#0A2540] hover:bg-[#14B8A6]/10"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
