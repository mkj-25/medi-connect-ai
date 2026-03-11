import Header from "@/components/layout/Header";
import HealthLedger from "@/components/records/HealthLedger";
import Footer from "@/components/landing/Footer";

const Records = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Health Records
            </h1>
            <p className="text-muted-foreground">
              Your blockchain-secured health history with full consent control
            </p>
          </div>

          <HealthLedger />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Records;
