import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Celebrations from "@/components/Celebrations";
import LookbookSection from "@/components/LookbookSection";
import WeddingPackage from "@/components/WeddingPackage";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-silk text-ink-primary">
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <Celebrations />
        <LookbookSection />
        <WeddingPackage />
      </main>
      <ContactFooter />
    </div>
  );
}
