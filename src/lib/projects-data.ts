export type ProjectCategory = "Web Apps" | "E-Commerce" | "Mobile Apps";

export interface AgencyProject {
  slug: string;
  title: string;
  clientType: string;
  category: ProjectCategory;
  status: string;
  outcome: string;
  description: string;
  technologies: string[];
  image: string;
  width: number;
  height: number;
  featuredOnHome?: boolean;
}

export const agencyProjects: AgencyProject[] = [
  {
    slug: "sales-management-system-retail-wholesale",
    title: "Sales Management System (v1)",
    clientType: "Wholesale & Distribution Client",
    category: "Web Apps",
    status: "Live in Client Use",
    outcome: "Invoicing, Stock & Due Ledger",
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
    title: "Sales Management System (v2)",
    clientType: "Multi-Branch Sales Client",
    category: "Web Apps",
    status: "Live in Client Use",
    outcome: "Order Pipeline & Team Tracking",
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
    title: "Shop Management System",
    clientType: "Retail Store Client",
    category: "Web Apps",
    status: "Live in Client Use",
    outcome: "POS Billing & Inventory Control",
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
    title: "Custom E-Commerce System",
    clientType: "Online Retail Client",
    category: "E-Commerce",
    status: "Live in Client Use",
    outcome: "Storefront, Cart & Admin Panel",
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
    title: "Mobile Commerce & Order App",
    clientType: "Cross-Platform Solution",
    category: "Mobile Apps",
    status: "iOS & Android Ready",
    outcome: "React Native + REST APIs",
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
    title: "Corporate & Agency Web Platform",
    clientType: "Business Websites",
    category: "Web Apps",
    status: "Fast & SEO Ready",
    outcome: "Modern Responsive UI",
    description:
      "Custom-engineered corporate websites and admin portals built for high conversion, fast load speeds, and clean maintainability.",
    technologies: ["Next.js", "JavaScript", "PHP", "Tailwind CSS"],
    image: "/images/service-mobile.jpg",
    width: 546,
    height: 580,
    featuredOnHome: false,
  },
];
