import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { WhyMimi } from "@/components/site/WhyMimi";
import { OrderCTA } from "@/components/site/OrderCTA";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <WhyMimi />
        <OrderCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
