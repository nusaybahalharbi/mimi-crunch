import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Granola } from "@/components/site/Granola";
import { WhyMimi } from "@/components/site/WhyMimi";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Granola />
        <WhyMimi />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
