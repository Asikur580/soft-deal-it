import Navbar from "@/components/layout/navbar";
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
      <main className="pt-16">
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
