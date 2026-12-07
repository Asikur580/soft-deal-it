export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  author: {
    name: string;
    role: string;
    initials: string;
  };
  tags: string[];
  paragraphs: {
    heading?: string;
    body: string;
    bullets?: string[];
  }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-high-converting-saas-websites-with-nextjs",
    title: "Building High-Converting SaaS Websites with Next.js",
    excerpt:
      "How modern server rendering, clean visual hierarchy, and sub-second page loads turn visitors into product signups.",
    date: "November 18, 2026",
    readTime: "5 min read",
    category: "Web Engineering",
    image: "/images/service-web.jpg",
    author: {
      name: "Tariq Rahman",
      role: "Lead Frontend Architect",
      initials: "TR",
    },
    tags: ["Next.js", "SaaS", "Performance", "UI/UX"],
    paragraphs: [
      {
        body: "First impressions happen in milliseconds. For B2B SaaS startups and digital agencies, your website is both your storefront and proof of engineering quality.",
      },
      {
        heading: "Why Speed & Clarity Win Conversions",
        body: "Combining Next.js App Router server components with optimized imagery keeps Time to First Byte low while presenting clear, scannable value propositions above the fold.",
        bullets: [
          "Focused above-the-fold headline and single primary CTA",
          "Automatic image sizing and modern WebP/AVIF delivery",
          "Consistent 60-30-10 color hierarchy for effortless scanning",
          "Accessible keyboard navigation and responsive mobile layouts",
        ],
      },
      {
        heading: "Shipping Maintainable Design Systems",
        body: "At Soft Deal, every client project starts with reusable Tailwind design tokens and strongly typed TypeScript components so future features ship in days rather than weeks.",
      },
    ],
  },
  {
    slug: "cross-platform-mobile-apps-flutter-vs-react-native",
    title: "Cross-Platform Mobile Apps: Flutter vs. React Native",
    excerpt:
      "A practical agency breakdown of performance, UI consistency, and time-to-market when choosing your mobile stack.",
    date: "November 10, 2026",
    readTime: "7 min read",
    category: "Mobile Development",
    image: "/images/service-mobile.jpg",
    author: {
      name: "Nadia Karim",
      role: "Mobile Tech Lead",
      initials: "NK",
    },
    tags: ["Flutter", "React Native", "iOS", "Android"],
    paragraphs: [
      {
        body: "Most startups don't want to maintain two separate native codebases when launching an MVP. Both Flutter and React Native let teams ship iOS and Android apps from one unified codebase.",
      },
      {
        heading: "Choosing the Right Tool for Your Product",
        body: "We evaluate animation complexity, native SDK integrations, and your existing web engineering team before recommending a framework.",
        bullets: [
          "Flutter excels at custom pixel-consistent UI and 60/120fps animations",
          "React Native shines when sharing TypeScript business logic with a Next.js web app",
          "Shared CI/CD pipelines reduce release cycles by over 40%",
        ],
      },
    ],
  },
  {
    slug: "scalable-multi-tenant-saas-architecture-guide",
    title: "Best Practices for Scalable Multi-Tenant SaaS Architecture",
    excerpt:
      "Learn the key patterns for database isolation, role-based auth, and zero-downtime cloud deployments.",
    date: "October 29, 2026",
    readTime: "8 min read",
    category: "Cloud & Backend",
    image: "/images/project-saas.jpg",
    author: {
      name: "Arif Hossain",
      role: "Principal Cloud Engineer",
      initials: "AH",
    },
    tags: ["SaaS", "Cloud", "PostgreSQL", "Security"],
    paragraphs: [
      {
        body: "Scaling from 10 beta customers to 10,000 organizations requires clean tenant isolation, predictable caching, and strict access controls from day one.",
      },
      {
        heading: "Core Pillars of Production SaaS",
        body: "Before adding complex microservices, prioritize rock-solid schema boundaries, observability, and automated integration tests.",
        bullets: [
          "Row-level tenant scoping and RBAC middleware",
          "Connection pooling and read replicas for analytics queries",
          "Structured logging, error tracking, and uptime alerts",
        ],
      },
    ],
  },
  {
    slug: "securing-modern-web-apis-checklist",
    title: "Securing Modern Web Applications & APIs: Agency Checklist",
    excerpt:
      "Essential security practices—from rate limiting and input validation to OAuth2 and encrypted secrets management.",
    date: "October 14, 2026",
    readTime: "6 min read",
    category: "Security",
    image: "/images/project-portal.jpg",
    author: {
      name: "Tariq Rahman",
      role: "Lead Frontend Architect",
      initials: "TR",
    },
    tags: ["Security", "APIs", "Authentication", "DevOps"],
    paragraphs: [
      {
        body: "Security isn't a post-launch add-on. Every API endpoint, authentication flow, and third-party webhook deserves defense-in-depth.",
      },
      {
        heading: "Our Pre-Launch Security Audit",
        body: "Every Soft Deal release passes a rigorous checklist before hitting production:",
        bullets: [
          "Strict Zod schema validation on every API payload",
          "HTTP-only secure session cookies and CSRF protection",
          "Automated dependency vulnerability scanning in CI",
        ],
      },
    ],
  },
];
