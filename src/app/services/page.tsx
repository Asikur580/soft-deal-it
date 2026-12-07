import Navbar from "@/components/layout/navbar";
import PageHeader from "@/components/layout/page-header";
import WhatWeDo from "@/components/sections/what-we-do";
import Services from "@/components/sections/services";
import Pricing from "@/components/sections/pricing";
import Process from "@/components/sections/process";
import CTA from "@/components/sections/cta";
import Footer from "@/components/layout/footer";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A2540]">
      <Navbar variant="dark" />
      <main>
        <PageHeader
          eyebrow="Our Services"
          title="Software &amp; Digital"
          highlight="Solutions"
          description="From high-converting business websites to scalable SaaS platforms and cross-platform mobile apps, we engineer products built for growth."
        />
        <WhatWeDo />
        <Services theme="light" />
        <Pricing />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
