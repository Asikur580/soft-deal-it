import Navbar from "@/components/layout/navbar";
import Hero from "@/components/sections/hero";
import WhatWeDo from "@/components/sections/what-we-do";
import AboutAgency from "@/components/sections/about-agency";
import Process from "@/components/sections/process";
import WorkAndTech from "@/components/sections/work-and-tech";
import Testimonials from "@/components/sections/testimonials";
import Contact from "@/components/sections/contact";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A2540] text-[#F1F5F9]">
      <Navbar variant="dark" />
      <main>
        <Hero />
        <WhatWeDo />
        <AboutAgency />
        <Process />
        <WorkAndTech />
        <Testimonials theme="light" />
        <Contact theme="dark" />
      </main>
      <Footer />
    </div>
  );
}
