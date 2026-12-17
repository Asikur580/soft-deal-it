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

- **Confirmed:**
  - The four pricing packages. These are Business Website (Custom Quote), Sales / Shop POS (Live Demo Ready), E-Commerce System (Custom Quote), and Custom App / SaaS (Scope-Based).
  - "10+ Clients Served". This is the only stat in the homepage hero.
- **Not confirmed. Do not repeat these claims or add new ones like them without approval:**
  - "4+ Live Systems in Use", "100% Client Satisfaction", and "24/7 Dedicated Support". These were removed from the hero on 2026-12-17. "24/7" support still appears in the about page, about-agency, FAQ, pricing, and process sections.
  - The "4 live systems in production" claim in the FAQ.
  - The testimonial attributed to "Retail Store Client".
  - The testimonial attributed to "E-Commerce Business Client".
- **Radiant Agrovet:** Radiant Agrovet was a named client project. Its case study and portfolio entry were removed on 2026-12-17. Its testimonial is still on the homepage, and the decision about it is pending.
- **Do not invent:** client names, case studies, metrics, testimonials, or prices.

## Product Principles

1. **Credibility first.** Every claim must be one the company can support. When proof is not confirmed, use less proof rather than invented proof.
2. **Show working software.** Lead with real systems and live demos instead of abstract promises.
3. **Make contact easy.** Always give a clear way to start a conversation, through WhatsApp, email, or the contact form.
4. **Write for two audiences.** Copy must work for a Bangladeshi shop owner and for an international buyer.
