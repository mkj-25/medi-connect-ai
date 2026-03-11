import { 
  Brain, 
  Eye, 
  Shield, 
  Cloud,
  MessageSquare,
  AlertTriangle,
  BookOpen,
  Ambulance 
} from "lucide-react";

const agents = [
  {
    id: "triage",
    name: "Triage Agent",
    description: "Collects symptoms and medical history through intelligent conversation",
    icon: MessageSquare,
    color: "bg-agent-triage",
    gradient: "from-agent-triage to-blue-400",
  },
  {
    id: "risk",
    name: "Risk Assessment Agent",
    description: "Analyzes symptoms to determine urgency and potential health risks",
    icon: AlertTriangle,
    color: "bg-agent-risk",
    gradient: "from-agent-risk to-purple-400",
  },
  {
    id: "guidance",
    name: "Guidance Agent",
    description: "Provides evidence-based health guidance and self-care recommendations",
    icon: BookOpen,
    color: "bg-agent-guidance",
    gradient: "from-agent-guidance to-teal-400",
  },
  {
    id: "referral",
    name: "Referral Agent",
    description: "Connects patients with healthcare facilities and emergency services",
    icon: Ambulance,
    color: "bg-agent-referral",
    gradient: "from-agent-referral to-orange-400",
  },
];

const technologies = [
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description: "Built on Azure with scalable microservices, Cosmos DB, and API Management",
    color: "text-agent-triage",
  },
  {
    icon: Brain,
    title: "Agentic AI",
    description: "Multi-agent system powered by Azure OpenAI GPT-4o for intelligent health guidance",
    color: "text-agent-risk",
  },
  {
    icon: Eye,
    title: "Computer Vision",
    description: "Azure Computer Vision for medical image analysis of skin conditions and wounds",
    color: "text-agent-guidance",
  },
  {
    icon: Shield,
    title: "Blockchain",
    description: "Azure Confidential Ledger for tamper-proof, consent-based health records",
    color: "text-agent-referral",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        {/* Multi-Agent System */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Intelligent Multi-Agent System
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Four specialized AI agents work together to provide comprehensive health guidance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {agents.map((agent, index) => (
            <div
              key={agent.id}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                <agent.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {agent.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {agent.description}
              </p>
              <div className={`absolute bottom-0 left-0 right-0 h-1 ${agent.color} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />
            </div>
          ))}
        </div>

        {/* Core Technologies */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Powered by Microsoft Azure
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Enterprise-grade cloud infrastructure meets cutting-edge AI technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={tech.title}
              className="flex gap-5 p-6 rounded-2xl bg-gradient-to-br from-card to-muted/30 border border-border animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-muted flex items-center justify-center ${tech.color}`}>
                <tech.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {tech.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {tech.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
