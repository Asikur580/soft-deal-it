import Link from "next/link";
import SoftDealLogo from "@/components/brand/soft-deal-logo";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#061729] text-[#F1F5F9]/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="group inline-flex items-center">
              <SoftDealLogo
                theme="dark"
                size="lg"
                subtitle="Software & Digital Agency"
              />
            </Link>
            <p className="max-w-sm text-sm text-[#F1F5F9]/70 leading-relaxed">
              Full-cycle software, web, React Native, and SaaS engineering studio
              helping startups and enterprises launch scalable digital products.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#14B8A6]">
              Solutions
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/solutions/sales-management"
                  className="hover:text-[#14B8A6] transition-colors"
                >
                  Sales Management App
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/shop-management"
                  className="hover:text-[#14B8A6] transition-colors"
                >
                  Shop Management &amp; POS
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/ecommerce"
                  className="hover:text-[#14B8A6] transition-colors"
                >
                  Custom E-Commerce
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#14B8A6] transition-colors"
                >
                  All Services &amp; Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#14B8A6]">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/portfolio" className="hover:text-[#14B8A6] transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#14B8A6] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#14B8A6] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-[#14B8A6] transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#14B8A6]">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#14B8A6]" />
                <a
                  href="mailto:contact@softdeal.com"
                  className="hover:text-[#14B8A6] transition-colors"
                >
                  contact@softdeal.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#14B8A6]" />
                <a
                  href="tel:01824580580"
                  className="hover:text-[#14B8A6] transition-colors"
                >
                  01824580580
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#14B8A6]" />
                <span>Rajshahi, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#F1F5F9]/60">
          <p>© {new Date().getFullYear()} Soft Deal. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:text-[#14B8A6] transition-colors">
              Book Free Demo
            </Link>
            <span>•</span>
            <span>Modern • Fast • Secure • Scalable</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
