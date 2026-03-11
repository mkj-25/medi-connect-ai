import Header from "@/components/layout/Header";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import SafetyDisclaimer from "@/components/landing/SafetyDisclaimer";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <SafetyDisclaimer />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
