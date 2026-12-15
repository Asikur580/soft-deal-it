export type ProjectCategory = "Web Apps" | "E-Commerce" | "Mobile Apps";

export interface AgencyProject {
  slug: string;
  solutionHref?: string;
  caseStudyHref?: string;
  title: string;
  clientType: string;
  category: ProjectCategory;
  status: string;
  outcome: string;
  beforeAfter: string;
  clientTestimonial?: string;
  description: string;
  technologies: string[];
  image: string;
  gallery?: { src: string; alt: string }[];
  width: number;
  height: number;
  featuredOnHome?: boolean;
}

export const agencyProjects: AgencyProject[] = [
  {
    slug: "radiant-agrovet-sales-order-management",
    caseStudyHref: "/portfolio/radiant-agrovet-sales-order-management",
    title: "Radiant Agrovet Sales Management System",
    clientType: "Agrovet Business · Radiant Agrovet",
    category: "Web Apps",
    status: "Client Project",
    outcome: "Centralized Order-to-Delivery Workflow",
    beforeAfter:
      "Moved sales order coordination from WhatsApp and phone calls into one trackable workflow.",
    clientTestimonial:
      "Soft Deal IT turned many of our manual tasks into software, saving us time and giving us a clearer view of our business.",
    description:
      "Sales officers submit orders, managers review and approve them, and admins prepare products for delivery. The system also provides sales summaries and top-selling product reports.",
    technologies: [],
    image: "/images/project/radiant-dashboard.png",
    gallery: [
      {
        src: "/images/project/radiant-dashboard.png",
        alt: "Radiant Agrovet sales management dashboard",
      },
      {
        src: "/images/project/radiant-total_sales.png",
        alt: "Radiant Agrovet total sales summary report",
      },
      {
        src: "/images/project/radiant-top_selling.png",
        alt: "Radiant Agrovet top-selling products report",
      },
    ],
    width: 1916,
    height: 909,
    featuredOnHome: false,
  },
  {
    slug: "sales-management-system-retail-wholesale",
    solutionHref: "/solutions/sales-management",
    title: "Sales Management System (v1)",
    clientType: "Wholesale & Distribution Client",
    category: "Web Apps",
    status: "Live in Client Use",
    outcome: "Invoicing, Stock & Due Ledger",
    beforeAfter: "Replaced paper billing & manual due books with instant digital invoices",
    description:
      "Custom web application built for daily billing, customer due/ledger tracking, purchase records, and real-time sales reporting.",
    technologies: ["PHP", "Laravel", "JavaScript", "MySQL"],
    image: "/images/project-saas.jpg",
    width: 680,
    height: 460,
    featuredOnHome: true,
  },
  {
    slug: "sales-management-system-field-operations",
    solutionHref: "/solutions/sales-management",
    title: "Sales Management System (v2)",
    clientType: "Multi-Branch Sales Client",
    category: "Web Apps",
    status: "Live in Client Use",
    outcome: "Order Pipeline & Team Tracking",
    beforeAfter: "Unified scattered Excel sheets into one live multi-branch dashboard",
    description:
      "Second deployed sales web platform handling dealer orders, field-sales collection tracking, role-based access, and monthly analytics.",
    technologies: ["Python", "Django", "React", "PostgreSQL"],
    image: "/images/project-portal.jpg",
    width: 710,
    height: 510,
    featuredOnHome: true,
  },
  {
    slug: "shop-management-pos-system",
    solutionHref: "/solutions/shop-management",
    title: "Shop Management System",
    clientType: "Retail Store Client",
    category: "Web Apps",
    status: "Live in Client Use",
    outcome: "POS Billing & Inventory Control",
    beforeAfter: "Cut counter checkout time & eliminated unexpected stock-outs",
    description:
      "Complete shop management software featuring fast counter billing, supplier & purchase logs, low-stock alerts, and profit/loss summaries.",
    technologies: ["PHP", "JavaScript", "Laravel", "MySQL"],
    image: "/images/service-web.jpg",
    width: 880,
    height: 690,
    featuredOnHome: true,
  },
  {
    slug: "custom-ecommerce-system",
    solutionHref: "/solutions/ecommerce",
    title: "Custom E-Commerce System",
    clientType: "Online Retail Client",
    category: "E-Commerce",
    status: "Live in Client Use",
    outcome: "Storefront, Cart & Admin Panel",
    beforeAfter: "Moved from manual inbox orders to 24/7 automated storefront checkout",
    description:
      "End-to-end e-commerce platform with responsive product catalog, cart & checkout flow, order lifecycle tracking, and merchant dashboard.",
    technologies: ["JavaScript", "Next.js", "Node.js", "PostgreSQL"],
    image: "/images/hero-devices.jpg",
    width: 1376,
    height: 768,
    featuredOnHome: true,
  },
  {
    slug: "react-native-commerce-companion",
    solutionHref: "/solutions/ecommerce",
    title: "Mobile Commerce & Order App",
    clientType: "Cross-Platform Solution",
    category: "Mobile Apps",
    status: "iOS & Android Ready",
    outcome: "React Native + REST APIs",
    beforeAfter: "Synced live store stock & orders directly to iOS and Android devices",
    description:
      "Cross-platform React Native mobile application synced with web inventory and order APIs for real-time customer ordering.",
    technologies: ["React Native", "JavaScript", "Python", "FastAPI"],
    image: "/images/project-mobile.jpg",
    width: 430,
    height: 420,
    featuredOnHome: false,
  },
  {
    slug: "custom-business-website-suite",
    solutionHref: "/contact",
    title: "Corporate & Agency Web Platform",
    clientType: "Business Websites",
    category: "Web Apps",
    status: "Fast & SEO Ready",
    outcome: "Modern Responsive UI",
    beforeAfter: "Turned static business profiles into lead-capturing digital storefronts",
    description:
      "Custom-engineered corporate websites and admin portals built for high conversion, fast load speeds, and clean maintainability.",
    technologies: ["Next.js", "JavaScript", "PHP", "Tailwind CSS"],
    image: "/images/service-mobile.jpg",
    width: 546,
    height: 580,
    featuredOnHome: false,
  },
];
