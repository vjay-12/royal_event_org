import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FluidDivider from "@/components/FluidDivider";
import Manifesto from "@/components/Manifesto";
import Celebrations from "@/components/Celebrations";
import Lookbook from "@/components/Lookbook";
import WeddingPackage from "@/components/WeddingPackage";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#191614]">
      <Navbar />
      <main>
        <Hero />
        <FluidDivider />
        <Manifesto />
        <Celebrations />
        <Lookbook />
        <WeddingPackage />
      </main>
      <ContactFooter />
    </div>
  );
}
