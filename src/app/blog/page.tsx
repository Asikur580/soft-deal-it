"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, Clock, ChevronRight } from "lucide-react";
import { blogPosts } from "@/lib/blog-data";

export default function Blog() {
  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0A2540]">
      <Navbar variant="dark" />
      <main className="pt-16">
        <section className="py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                Agency Blog
              </span>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0A2540]">
                Latest Insights &amp; Guides
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#0A2540]/70">
                Practical articles on modern web development, mobile engineering,
                cloud architecture, and product design from the Soft Deal team.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <Link href={`/blog/${post.slug}`} className="block h-full group">
                    <Card className="h-full overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-[#14B8A6]/50 transition-all">
                      <div className="relative h-52 w-full overflow-hidden bg-[#0A2540]">
                        <Image
                          src={post.image}
                          alt={post.title}
                          width={880}
                          height={600}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-[#0A2540]/85 px-3 py-1 text-[11px] font-semibold text-[#14B8A6] backdrop-blur-sm">
                          {post.category}
                        </span>
                      </div>

                      <CardHeader>
                        <div className="flex items-center gap-3 text-xs text-[#0A2540]/60 mb-2">
                          <span className="inline-flex items-center gap-1">
                            <CalendarDays className="h-3.5 w-3.5 text-[#14B8A6]" />
                            {post.date}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#F97316]" />
                            {post.readTime}
                          </span>
                        </div>
                        <CardTitle className="text-xl text-[#0A2540] group-hover:text-[#14B8A6] transition-colors">
                          {post.title}
                        </CardTitle>
                      </CardHeader>

                      <CardContent>
                        <p className="text-sm text-[#0A2540]/75 leading-relaxed mb-5">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A2540] text-[11px] font-bold text-[#14B8A6]">
                              {post.author.initials}
                            </span>
                            <div className="text-xs">
                              <div className="font-semibold text-[#0A2540]">
                                {post.author.name}
                              </div>
                              <div className="text-[#0A2540]/60">
                                {post.author.role}
                              </div>
                            </div>
                          </div>

                          <span className="inline-flex items-center text-xs font-semibold text-[#F97316] group-hover:translate-x-0.5 transition-transform">
                            Read Article
                            <ChevronRight className="ml-1 h-4 w-4" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
