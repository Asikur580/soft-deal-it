import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CalendarDays, Clock, ChevronLeft, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/blog-data";
import { siteConfig } from "@/lib/site-config";
import JsonLd from "@/components/seo/json-ld";

function toIsoDate(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return undefined;
  // Use local date parts: toISOString() would shift the day in UTC+ timezones.
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  return `${parsed.getFullYear()}-${month}-${day}`;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ id: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const post = blogPosts.find((p) => p.slug === params.id);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Soft Deal IT`,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { id: string };
}) {
  const post = blogPosts.find((p) => p.slug === params.id);
  if (!post) notFound();

  const postUrl = `${siteConfig.domain}/blog/${post.slug}/`;
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${siteConfig.domain}${post.image}`,
    datePublished: toIsoDate(post.date),
    author: { "@type": "Person", name: post.author.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.domain}/icon-512.png`,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
    url: postUrl,
    keywords: post.tags.join(", "),
    articleSection: post.category,
  };

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-white text-[#0A2540]">
      <JsonLd data={blogPostingJsonLd} />
      <Navbar variant="dark" />
      <main className="pt-24 pb-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#0A2540]/70 hover:text-[#14B8A6] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Blog</span>
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Main Article Column */}
            <article className="lg:col-span-8">
              <div className="mb-8">
                <span className="inline-block rounded-full bg-[#14B8A6]/15 px-3 py-1 text-xs font-semibold text-[#14B8A6] mb-4">
                  {post.category}
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0A2540] leading-tight">
                  {post.title}
                </h1>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#0A2540]/65">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 text-[#14B8A6]" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#F97316]" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              <div className="mb-10 overflow-hidden rounded-2xl border border-slate-200 bg-[#0A2540] shadow-md">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={1000}
                  height={600}
                  className="h-64 sm:h-96 w-full object-cover"
                />
              </div>

              <div className="space-y-6 text-base text-[#0A2540]/85 leading-relaxed">
                {post.paragraphs.map((section, idx) => (
                  <div key={idx}>
                    {section.heading && (
                      <h2 className="mt-8 mb-3 text-2xl font-bold text-[#0A2540]">
                        {section.heading}
                      </h2>
                    )}
                    <p>{section.body}</p>
                    {section.bullets && (
                      <ul className="mt-4 space-y-2 pl-5 list-disc marker:text-[#14B8A6]">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </article>

            {/* Right Sidebar (matches Header/Footer max-w-7xl width) */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-[#F1F5F9]/70 p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#14B8A6] mb-4">
                  Author
                </h2>
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0A2540] text-sm font-bold text-[#14B8A6]">
                    {post.author.initials}
                  </span>
                  <div>
                    <div className="font-semibold text-[#0A2540]">
                      {post.author.name}
                    </div>
                    <div className="text-xs text-[#0A2540]/65">
                      {post.author.role}
                    </div>
                  </div>
                </div>

                <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#14B8A6] mb-3">
                  Topics
                </h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-[#0A2540]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#14B8A6]/35 bg-[#0A2540] p-6 text-[#F1F5F9]">
                <h3 className="text-lg font-bold mb-2">
                  Need a Custom System?
                </h3>
                <p className="text-xs sm:text-sm text-[#F1F5F9]/75 mb-5 leading-relaxed">
                  Book a free 15-minute live demo of our Sales Management, Shop
                  POS, or E-Commerce platforms.
                </p>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors"
                >
                  <span>Book Free Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Related Posts */}
          <section className="mt-16 border-t border-slate-200 pt-14">
            <h2 className="text-2xl font-bold text-[#0A2540] mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedPosts.map((rel) => (
                <Link key={rel.slug} href={`/blog/${rel.slug}`} className="group">
                  <Card className="h-full rounded-2xl border-slate-200 bg-[#F1F5F9]/50 hover:border-[#14B8A6]/50 hover:shadow-md transition-all">
                    <CardHeader>
                      <span className="text-xs font-semibold text-[#14B8A6]">
                        {rel.category}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-[#0A2540] group-hover:text-[#14B8A6] transition-colors">
                        {rel.title}
                      </h3>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-[#0A2540]/75 mb-4">
                        {rel.excerpt}
                      </p>
                      <span className="inline-flex items-center text-xs font-semibold text-[#F97316]">
                        Read More <ArrowRight className="ml-1 h-3.5 w-3.5" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
