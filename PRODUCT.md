# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Business owners in Bangladesh, mainly small and mid-size wholesale, distribution, and retail businesses. They are looking for sales management, shop POS, or e-commerce software, or a custom web application.
- **Also primary:** International clients who want custom web applications, SaaS products, or mobile apps built by an outsourced team.
- **Secondary:** Job candidates, currently freelance software sales executives, who visit the Careers section.

## Product Purpose

Soft Deal IT (short name "Soft Deal") is a software and digital agency based in Rajshahi, Bangladesh. The website presents the agency and its software products, and it gives prospective clients a way to contact the team.

The website's main measure of success is **brand trust and search visibility**. A visitor who searches for "Soft Deal IT" or for its services should find a credible, professional company. Demo requests through WhatsApp, quote requests through the contact form, and job applications are supporting actions.

## Positioning

Soft Deal IT sells ready, working business systems (Sales Management, Shop Management POS, and Custom E-Commerce) that it customizes for each client's workflow. It also builds fully custom web and mobile applications. Visitors can ask for a live demo of a product before they buy it.

## Operating Context

- Visitors often find the site through Google search or the company Facebook page.
- The contact form sends submissions through Web3Forms to `softdealit2024@gmail.com`. The access key is in `.env.local` as `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` and is inlined at build time.
- Most sales conversations move to WhatsApp (`+8801824580580`) or email (`contact@softdealit.com`).
- The site is a static export (`output: "export"`, `trailingSlash: true`) built with Next.js 14, Tailwind CSS, and framer-motion. Canonical domain: `https://softdealit.com`.

## Capabilities and Constraints

- **Services:** custom software development, ERP and HRM solutions, inventory and POS software, e-commerce websites, business automation, websites and web applications, API development and integration, and React Native mobile apps.
- **Product pages:** `/solutions/sales-management`, `/solutions/shop-management`, `/solutions/ecommerce`.
- **Other routes:** `/services`, `/portfolio`, `/about`, `/contact`, `/blog`, `/careers`, and `/careers/freelance-software-sales-executive`.
- **Technologies named in site copy:** PHP/Laravel, JavaScript/Next.js/Node.js, Python/Django/FastAPI, React Native, MySQL, and PostgreSQL.
- **Static export constraint:** every dynamic route needs `generateStaticParams`. Route changes must also update `src/app/sitemap.ts`.
- **Blog authors:** Asikur Rahman and Golam Kibria. Their job titles are not decided yet; the site shows "Soft Deal IT" as a placeholder.

## Brand Commitments

- **Names:** "Soft Deal IT" (full name) and "Soft Deal" (short name).
- **Tagline:** "Software & Digital Agency".
- **Location:** Rajshahi, Bangladesh.
- **Social profiles:** Facebook, LinkedIn (`soft-deal-it`), and GitHub (`softdealit`), as listed in `src/lib/site-config.ts`.
- **Brand assets:** the logo and social covers are in `business-kit/`.

## Evidence on Hand

- **Confirmed by the owner on 2026-12-17:**
  - The four pricing packages. These are Business Website (Custom Quote), Sales / Shop POS (Live Demo Ready), E-Commerce System (Custom Quote), and Custom App / SaaS (Scope-Based).
  - "10+ Clients Served" and "10+ Live Systems". The hero stats are "10+ Live Systems", "10+ Clients Served", and "Free Live Demo" (set 2026-12-17).
  - 10+ live systems in client use, including Sales Management, Shop Management POS, and E-Commerce platforms. The whole site uses "10+" (updated 2026-12-17; the earlier count was 4).
  - 24/7 support for clients.
  - Client ideas, designs, and data are kept fully confidential.
- **Removed as unprovable:** "100% Client Satisfaction". It was removed from the hero on 2026-12-17. Do not reintroduce it.
- **Testimonials (2026-12-17):** The homepage shows only named-company quotes. Radiant Agrovet's quote is live. Vision Technology (Shop Management) and Accueil Pharma International (Sales Management) approved their quotes on 2026-12-17; all three are live. The unnamed "Retail Store Client" and "E-Commerce Business Client" quotes were removed.
- **Do not invent:** client names, case studies, metrics, testimonials, or prices.

## Product Principles

1. **Credibility first.** Every claim must be one the company can support. When proof is not confirmed, use less proof rather than invented proof.
2. **Show working software.** Lead with real systems and live demos instead of abstract promises.
3. **Make contact easy.** Always give a clear way to start a conversation, through WhatsApp, email, or the contact form.
4. **Write for two audiences.** Copy must work for a Bangladeshi shop owner and for an international buyer.
