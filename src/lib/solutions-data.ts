export interface SolutionPageData {
  slug: "sales-management" | "shop-management" | "ecommerce" | "hrm";
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  targetAudience: string;
  deployedCount: string;
  image: string;
  width: number;
  height: number;
  techStack: string[];
  beforeItems: string[];
  afterItems: string[];
  modules: {
    title: string;
    detail: string;
  }[];
  whatsappMessage: string;
}

export const solutionsData: Record<string, SolutionPageData> = {
  "sales-management": {
    slug: "sales-management",
    eyebrow: "Live Client Product • 2 Active Deployments",
    title: "Sales Management",
    highlight: "Web Application",
    description:
      "Replace manual ledgers and scattered spreadsheets with a battle-tested sales, billing, dealer order, and due-tracking web system already running live for businesses.",
    targetAudience: "Wholesalers, Distributors & Multi-Branch Sales Teams",
    deployedCount: "Part of Our 10+ Live Systems in Production",
    image: "/images/project-saas.jpg",
    width: 680,
    height: 460,
    techStack: ["PHP / Laravel", "Python / Django", "JavaScript / React", "MySQL / PostgreSQL"],
    beforeItems: [
      "Manual paper invoices and calculation errors",
      "Lost customer due/baki records across notebooks",
      "No real-time visibility into field sales or branch totals",
      "Hours wasted compiling monthly profit & collection reports",
    ],
    afterItems: [
      "Instant digital invoice generation with auto tax & discounts",
      "Live customer due ledger & payment collection reminders",
      "Real-time branch, dealer & sales-rep performance tracking",
      "One-click daily, weekly & monthly sales analytics",
    ],
    modules: [
      {
        title: "Smart Invoicing & Billing",
        detail: "Fast sales entry with printable PDF invoices, return adjustments, and partial payments.",
      },
      {
        title: "Customer Due & Ledger",
        detail: "Track every customer's credit limit, opening balance, paid history, and pending dues.",
      },
      {
        title: "Dealer & Team Orders",
        detail: "Manage field-agent orders, approvals, and branch-wise targets with role permissions.",
      },
      {
        title: "Real-Time Reports",
        detail: "Instant daily cash flow, top-selling items, and staff performance summaries.",
      },
    ],
    whatsappMessage:
      "Hi Soft Deal, I saw your Sales Management Web Application page and want a free 15-min live demo.",
  },
  "shop-management": {
    slug: "shop-management",
    eyebrow: "Live Client Product • Active Retail POS",
    title: "Shop Management",
    highlight: "& POS Software",
    description:
      "Control counter billing, stock levels, supplier purchases, daily expenses, and net profit in one fast web application built for retail shops and showrooms.",
    targetAudience: "Retail Stores, Super Shops, Electronics & Showrooms",
    deployedCount: "Sold & Actively Used Daily by Client",
    image: "/images/service-web.jpg",
    width: 880,
    height: 690,
    techStack: ["PHP / Laravel", "JavaScript", "MySQL", "POS Receipt Print"],
    beforeItems: [
      "Slow manual checkout causing customer queues",
      "Running out of fast-moving stock unexpectedly",
      "No clear idea of daily net profit after shop expenses",
      "Difficulty tracking supplier bills and purchase returns",
    ],
    afterItems: [
      "Seconds-fast POS billing with barcode & receipt printing",
      "Automatic low-stock alerts before items run out",
      "Accurate daily profit/loss accounting with expense logs",
      "Complete supplier purchase history & due tracking",
    ],
    modules: [
      {
        title: "Fast Counter POS",
        detail: "Quick product search, barcode support, discounts, and thermal/A4 receipt printing.",
      },
      {
        title: "Inventory & Stock Alerts",
        detail: "Live stock counts per item with automatic alerts when inventory drops below threshold.",
      },
      {
        title: "Supplier & Purchase Logs",
        detail: "Record purchase bills, stock-in updates, and pending supplier payments cleanly.",
      },
      {
        title: "Expense & Profit Report",
        detail: "Track rent, utility, and staff costs against sales for true net profit visibility.",
      },
    ],
    whatsappMessage:
      "Hi Soft Deal, I want a live demo of your Shop Management & POS Software for my store.",
  },
  ecommerce: {
    slug: "ecommerce",
    eyebrow: "Live Client Product • Storefront + Admin",
    title: "Custom E-Commerce",
    highlight: "Web & Mobile System",
    description:
      "Launch a high-converting online store with custom branding, seamless cart & checkout, live order tracking, and optional React Native mobile app sync.",
    targetAudience: "Retail Brands, D2C Merchants & Multi-Category Stores",
    deployedCount: "Sold & Running Live in Client Production",
    image: "/images/hero-devices.jpg",
    width: 1376,
    height: 768,
    techStack: ["Next.js / React", "Node.js / PHP", "React Native", "PostgreSQL"],
    beforeItems: [
      "Taking orders manually via inbox screenshots",
      "Messy stock mismatches between online & offline sales",
      "Slow template sites that lose mobile shoppers",
      "No automated order status tracking for customers",
    ],
    afterItems: [
      "24/7 automated storefront with fast cart & checkout",
      "Real-time inventory synced with your admin panel",
      "Sub-second mobile-first UX built for conversions",
      "Order tracking, courier updates & React Native app option",
    ],
    modules: [
      {
        title: "Conversion-First Storefront",
        detail: "Fast category filtering, smart product search, variants, and mobile-ready checkout.",
      },
      {
        title: "Merchant Admin Panel",
        detail: "Manage products, flash sales, coupons, customer orders, and revenue reports easily.",
      },
      {
        title: "Payment & Courier Ready",
        detail: "Supports cash-on-delivery, online payment gateways, and courier booking APIs.",
      },
      {
        title: "React Native Mobile Sync",
        detail: "Optional iOS & Android shopping app connected directly to your store database.",
      },
    ],
    whatsappMessage:
      "Hi Soft Deal, I want a demo and quote for your Custom E-Commerce System.",
  },
  hrm: {
    slug: "hrm",
    eyebrow: "Live Client Product • HR & Field Teams",
    title: "HRM",
    highlight: "System",
    description:
      "Manage employee records, daily attendance, and live location tracking of your field staff from one web dashboard.",
    targetAudience: "Businesses with Office Staff & Field Teams",
    deployedCount: "Part of Our 10+ Live Systems in Production",
    image: "/images/project-portal.jpg",
    width: 710,
    height: 510,
    techStack: [],
    beforeItems: [
      "Employee information kept in paper files and spreadsheets",
      "Attendance recorded in registers and checked by hand",
      "No way to see where field staff are during work hours",
    ],
    afterItems: [
      "All employee records in one searchable dashboard",
      "Daily attendance recorded and reviewed in the system",
      "Live location of field staff on the map during work hours",
    ],
    modules: [
      {
        title: "Employee Management",
        detail: "Keep each employee's profile, role, department, and contact details in one place.",
      },
      {
        title: "Attendance",
        detail: "Record daily attendance and review who is present, absent, or late.",
      },
      {
        title: "Live Tracking",
        detail: "See the live location of field staff so managers know where the team is working.",
      },
    ],
    whatsappMessage:
      "Hi Soft Deal, I saw your HRM System page and want a free 15-min live demo.",
  },
};
