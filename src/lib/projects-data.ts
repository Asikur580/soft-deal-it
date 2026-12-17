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
    slug: "sales-management-system",
    solutionHref: "/solutions/sales-management",
    title: "Sales Management System",
    clientType: "Wholesale, Distribution & Multi-Branch Clients",
    category: "Web Apps",
    status: "Live in Client Use",
    outcome: "Invoicing, Dealer Orders & Due Ledger",
    beforeAfter: "Replaced paper billing, manual due books, and scattered Excel sheets with one live dashboard",
    description:
      "Sales web application for daily billing, dealer orders, customer due/ledger tracking, purchase records, field-sales collection, role-based access, and real-time sales reporting.",
    technologies: ["PHP", "Laravel", "JavaScript", "MySQL"],
    image: "/images/project-saas.jpg",
    width: 680,
    height: 460,
    featuredOnHome: true,
  },
  {
    slug: "hrm-system",
    solutionHref: "/solutions/hrm",
    title: "HRM System",
    clientType: "Teams & Field Workforce",
    category: "Web Apps",
    status: "Live in Client Use",
    outcome: "Employees, Attendance & Live Tracking",
    beforeAfter: "Brings employee records, attendance, and field-staff location into one dashboard",
    description:
      "Human resource management system for employee records, daily attendance, and live location tracking of field staff.",
    technologies: [],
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
