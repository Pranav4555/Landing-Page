import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { ChatShowcase } from "@/components/sections/ChatShowcase";
import { PartnersLogos } from "@/components/sections/PartnersLogos";
import { Features } from "@/components/sections/Features";
import { Footer } from "@/components/sections/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <PartnersLogos />
      <ChatShowcase />
      <Features />
      <Footer />
    </div>
  );
};

export default Index;