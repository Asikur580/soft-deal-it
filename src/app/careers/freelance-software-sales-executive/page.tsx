import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Clock,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Wallet,
} from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import JsonLd from "@/components/seo/json-ld";

const jobTitle = "Freelance Software Sales Executive";
const applySubject = `Application for ${jobTitle}`;

const pageDescription =
  "Soft Deal IT is hiring remote Freelance Software Sales Executives for Bangladesh and international markets. Earn 15%–25% commission per successful project.";

export const metadata: Metadata = {
  title: `${jobTitle} (Commission-Based)`,
  description: pageDescription,
  openGraph: {
    title: `${jobTitle} (Commission-Based) | Soft Deal IT`,
    description: pageDescription,
  },
};

// Date the role was published. Update it if the posting is re-opened.
const DATE_POSTED = "2026-12-17";

const positionDetails = [
  { icon: Briefcase, label: "Position", value: jobTitle },
  { icon: MapPin, label: "Work Mode", value: "100% Remote" },
  { icon: Globe2, label: "Market", value: "Bangladesh & International" },
  { icon: Clock, label: "Employment Type", value: "Freelance / Commission-Based" },
  { icon: Wallet, label: "Fixed Salary", value: "No Fixed Salary" },
  {
    icon: Wallet,
    label: "Commission",
    value: "15%–25% per successful project",
  },
];

const responsibilities = [
  "Find and acquire new software development clients.",
  "Generate leads through Facebook, LinkedIn, Google, and other platforms.",
  "Contact potential clients through calls, email, and social media.",
  "Understand clients' business needs and requirements.",
  "Present and promote our software development services.",
  "Arrange client meetings and software demonstrations.",
  "Follow up with potential clients and close deals.",
  "Build long-term relationships with clients.",
];

const services = [
  "Custom Software Development",
  "ERP & HRM Solutions",
  "Inventory & POS Management Software",
  "E-commerce Website Development",
  "Business Automation Solutions",
  "Website & Web Application Development",
  "API Development & Integration",
];

const requirements = [
  "Good communication and interpersonal skills.",
  "Ability to find and approach potential clients.",
  "Basic knowledge of IT and software development.",
  "Good negotiation and convincing skills.",
  "Self-motivated and target-oriented mindset.",
  "Previous sales or business development experience is a plus.",
  "Freshers with confidence and a willingness to learn are encouraged to apply.",
];

const commissionPolicy = [
  "Earn 15%–25% commission on successful projects.",
  "No earning limit — earn based on your sales performance.",
  "Commission will be paid after receiving payment from the client.",
  "Commission rates will depend on project value and sales contribution.",
];

const benefits = [
  "Work remotely from anywhere.",
  "Flexible working hours.",
  "Performance-based unlimited earning potential.",
  "Opportunity to work with local and international clients.",
  "Build your professional sales and business development career.",
];

const listHtml = (items: string[]) =>
  `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const jobPostingJsonLd = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: jobTitle,
  description: [
    `<p>${pageDescription}</p>`,
    "<h3>Key Responsibilities</h3>",
    listHtml(responsibilities),
    "<h3>Requirements</h3>",
    listHtml(requirements),
    "<h3>Commission &amp; Payment Policy</h3>",
    listHtml(commissionPolicy),
  ].join(""),
  datePosted: DATE_POSTED,
  employmentType: ["CONTRACTOR", "PART_TIME"],
  jobLocationType: "TELECOMMUTE",
  applicantLocationRequirements: {
    "@type": "Country",
    name: "Bangladesh",
  },
  hiringOrganization: {
    "@type": "Organization",
    name: siteConfig.name,
    sameAs: siteConfig.domain,
    logo: `${siteConfig.domain}/icon-512.png`,
  },
  directApply: false,
};

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-relaxed text-[#0A2540]/80 sm:text-base"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14B8A6]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="mb-5 text-xl font-bold text-[#0A2540]">{title}</h2>
      <BulletList items={items} />
    </div>
  );
}

export default function FreelanceSalesExecutiveJob() {
  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    applySubject
  )}`;
  const whatsappHref = buildWhatsAppUrl(
    `Hi Soft Deal IT, I want to apply for the ${jobTitle} position.`
  );

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0A2540]">
      <JsonLd data={jobPostingJsonLd} />
      <Navbar variant="dark" />
      <main className="pt-16">
        <section className="bg-[#0A2540] py-16 text-[#F1F5F9] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-sm text-[#F1F5F9]/70 transition hover:text-[#14B8A6]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Careers
            </Link>
            <div className="mt-10 max-w-4xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14B8A6]">
                We Are Hiring · Commission-Based
              </span>
              <h1 className="mt-3 text-3xl font-bold sm:text-5xl">
                {jobTitle}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#F1F5F9]/75 sm:text-lg">
                Soft Deal IT is looking for motivated, confident, and
                target-oriented individuals to join our team as Freelance
                Software Sales Executives. If you have good communication
                skills, enjoy connecting with people, and are interested in
                sales and business development, this opportunity is for you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C]"
                >
                  <Mail className="h-4 w-4" />
                  Apply by Email
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#14B8A6] px-6 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:bg-[#14B8A6]/90"
                >
                  <MessageCircle className="h-4 w-4" />
                  Apply on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-5 text-xl font-bold text-[#0A2540]">
                Position Details
              </h2>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {positionDetails.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#F97316]" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#0A2540]/55">
                        {label}
                      </dt>
                      <dd className="text-sm font-medium text-[#0A2540] sm:text-base">
                        {value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm text-[#0A2540]/65">
                Commission is based on project value and sales contribution.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Section title="Key Responsibilities" items={responsibilities} />
              <Section title="Requirements" items={requirements} />
              <Section title="Services You Will Sell" items={services} />
              <Section
                title="Commission & Payment Policy"
                items={commissionPolicy}
              />
            </div>

            <Section title="Why Join Soft Deal IT?" items={benefits} />

            <div className="rounded-2xl border border-[#14B8A6]/30 bg-[#0A2540] p-8 text-center text-[#F1F5F9] sm:p-10">
              <h2 className="mb-3 text-2xl font-bold">How to Apply</h2>
              <p className="mx-auto mb-2 max-w-xl text-sm text-[#F1F5F9]/75 sm:text-base">
                Send your CV or a brief introduction by email or WhatsApp.
              </p>
              <p className="mx-auto mb-6 max-w-xl text-sm text-[#F1F5F9]/75 sm:text-base">
                Subject:{" "}
                <span className="font-semibold text-[#F1F5F9]">
                  {applySubject}
                </span>
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C]"
                >
                  <Mail className="h-4 w-4" />
                  {siteConfig.email}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#14B8A6] px-6 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:bg-[#14B8A6]/90"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp: {siteConfig.internationalPhone}
                </a>
              </div>
              <p className="mt-6 text-sm text-[#F1F5F9]/60">
                Join Soft Deal IT and grow with us.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
