import Header from "@/components/layout/Header";
import Footer from "@/components/landing/Footer";
import { Cloud, Brain, Eye, Shield, Users, Globe, Zap, Heart } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              About MediConnect
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Bridging the healthcare gap for rural communities through intelligent AI assistance
            </p>
          </div>

          {/* Mission */}
          <section className="mb-16">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-agent-guidance/10 border border-primary/20">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center flex-shrink-0">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-3">
                    Our Mission
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    MediConnect aims to democratize healthcare access for the 3.4 billion people 
                    living in rural areas worldwide. By combining cutting-edge AI technology with 
                    user-centric design, we provide intelligent health guidance that's accessible,
                    affordable, and available 24/7—even in areas with limited connectivity.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Technology Stack */}
          <section className="mb-16">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">
              Technology Stack
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Cloud,
                  title: "Azure Cloud Architecture",
                  description: "Scalable microservices built on Azure Functions, Cosmos DB for global data distribution, and API Management for secure endpoints.",
                  color: "text-agent-triage",
                },
                {
                  icon: Brain,
                  title: "Multi-Agent AI System",
                  description: "Four specialized AI agents powered by Azure OpenAI GPT-4o work together: Triage, Risk Assessment, Guidance, and Referral.",
                  color: "text-agent-risk",
                },
                {
                  icon: Eye,
                  title: "Computer Vision",
                  description: "Azure Computer Vision and custom ML models analyze medical images for skin conditions, wounds, and document extraction.",
                  color: "text-agent-guidance",
                },
                {
                  icon: Shield,
                  title: "Blockchain Records",
                  description: "Azure Confidential Ledger provides tamper-proof, consent-based health record storage with full patient control.",
                  color: "text-agent-referral",
                },
              ].map((tech) => (
                <div key={tech.title} className="p-6 rounded-xl bg-card border border-border">
                  <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4 ${tech.color}`}>
                    <tech.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                    {tech.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{tech.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Features */}
          <section className="mb-16">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">
              Key Features
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Globe, label: "Multilingual Support", desc: "English, Spanish, Hindi" },
                { icon: Zap, label: "Voice Input", desc: "Hands-free interaction" },
                { icon: Users, label: "Rural-First Design", desc: "Low-bandwidth optimized" },
              ].map((feature) => (
                <div key={feature.label} className="text-center p-6 rounded-xl bg-muted/50">
                  <feature.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-1">{feature.label}</h4>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Demo Flow */}
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">
              How MediConnect Works
            </h2>
            <div className="space-y-4">
              {[
                { step: 1, title: "User describes symptoms", desc: "Text, voice, or image upload" },
                { step: 2, title: "Triage Agent collects info", desc: "Smart follow-up questions" },
                { step: 3, title: "Risk Assessment", desc: "AI evaluates urgency level" },
                { step: 4, title: "Guidance provided", desc: "Evidence-based recommendations" },
                { step: 5, title: "Referral if needed", desc: "Connect to local healthcare" },
                { step: 6, title: "Record saved", desc: "Blockchain-secured with consent" },
              ].map((item) => (
                <div key={item.step} className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center text-white font-bold">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
