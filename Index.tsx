import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import DemoWidget from "@/components/DemoWidget";
import Features from "@/components/Features";
import Accuracy from "@/components/Accuracy";
import Integrations from "@/components/Integrations";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <HowItWorks />
      <DemoWidget />
      <Features />
      <Accuracy />
      <Integrations />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
