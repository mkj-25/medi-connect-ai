import { useState, useRef, useEffect } from "react";
import Header from "@/components/layout/Header";
import AgentSelector, { AgentType } from "@/components/assistant/AgentSelector";
import ChatMessage, { Message } from "@/components/assistant/ChatMessage";
import ChatInput from "@/components/assistant/ChatInput";
import RiskIndicator from "@/components/assistant/RiskIndicator";
import { ScrollArea } from "@/components/ui/scroll-area";

// Simulated agent responses - in production, these would come from Azure OpenAI
const getAgentResponse = (
  agent: AgentType,
  userMessage: string,
  hasImage: boolean
): { content: string; riskLevel?: "low" | "moderate" | "high" | "critical" } => {
  const responses: Record<AgentType, { content: string; riskLevel?: "low" | "moderate" | "high" | "critical" }> = {
    triage: {
      content: hasImage
        ? "Thank you for sharing the image. I can see you've uploaded a photo for analysis. Let me ask a few questions to better understand your concern:\n\n1. How long have you noticed this condition?\n2. Is there any pain, itching, or discomfort?\n3. Have you experienced any other symptoms?\n\nPlease describe what you're experiencing, and I'll help gather the information needed for assessment."
        : `Thank you for sharing your symptoms. I'm the Triage Agent, and I'll help collect information about your health concern.\n\nBased on what you've described: "${userMessage}"\n\nCould you please tell me:\n• When did these symptoms start?\n• On a scale of 1-10, how would you rate the severity?\n• Any other symptoms you've noticed?`,
    },
    risk: {
      content: `Based on the information gathered, I've completed the initial risk assessment.\n\n**Assessment Summary:**\nThe symptoms you've described suggest a ${hasImage ? "condition that may require professional evaluation" : "common health concern"}.\n\n**Contributing Factors:**\n• Duration of symptoms\n• Severity level reported\n• Presence of additional indicators\n\nI'm now passing this assessment to the Guidance Agent for recommendations.`,
      riskLevel: hasImage ? "moderate" : "low",
    },
    guidance: {
      content: `Based on the assessment, here are my recommendations:\n\n**Self-Care Suggestions:**\n• Stay well-hydrated\n• Get adequate rest\n• Monitor your symptoms\n\n**When to Seek Care:**\n• If symptoms worsen significantly\n• If new symptoms develop\n• If no improvement within 48-72 hours\n\n**Important Disclaimer:**\nThis guidance is informational only and not a substitute for professional medical advice. Please consult a healthcare provider for proper diagnosis and treatment.`,
    },
    referral: {
      content: `Based on your assessment, I can help connect you with appropriate care.\n\n**Recommended Care Level:**\n• Primary Care / Community Health Center\n\n**Near You (Demo Locations):**\n• Rural Health Clinic - 5 miles\n• Community Hospital - 12 miles\n• Telehealth Available - Immediate\n\n**Emergency Notice:**\nIf you experience severe symptoms such as difficulty breathing, chest pain, or loss of consciousness, please call emergency services (911) immediately.\n\nWould you like help scheduling an appointment or connecting to telehealth services?`,
    },
  };

  return responses[agent];
};

const initialMessages: Message[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hello! I'm MediConnect, your AI health assistant. I'm here to help guide you through understanding your health concerns.\n\n🩺 I can help with:\n• Symptom assessment\n• Health guidance\n• Medical image analysis\n• Connecting you with care\n\nHow can I assist you today? You can describe your symptoms, upload a photo, or use voice input.",
    agent: "triage",
    timestamp: new Date(),
  },
];

const Assistant = () => {
  const [activeAgent, setActiveAgent] = useState<AgentType>("triage");
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [currentRisk, setCurrentRisk] = useState<"low" | "moderate" | "high" | "critical" | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (content: string, image?: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
      image,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const response = getAgentResponse(activeAgent, content, !!image);
    
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: response.content,
      agent: activeAgent,
      timestamp: new Date(),
      riskLevel: response.riskLevel,
    };

    if (response.riskLevel) {
      setCurrentRisk(response.riskLevel);
    }

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);

    // Auto-advance agent in workflow
    if (activeAgent === "triage" && messages.length > 2) {
      setTimeout(() => setActiveAgent("risk"), 500);
    } else if (activeAgent === "risk") {
      setTimeout(() => setActiveAgent("guidance"), 500);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 pt-16 flex flex-col">
        <div className="container mx-auto px-4 py-4 flex-1 flex flex-col max-w-4xl">
          {/* Agent Selector */}
          <div className="mb-4">
            <AgentSelector activeAgent={activeAgent} onAgentChange={setActiveAgent} />
          </div>

          {/* Risk Indicator */}
          {currentRisk && (
            <div className="mb-4 animate-slide-up">
              <RiskIndicator level={currentRisk} />
            </div>
          )}

          {/* Chat Area */}
          <div className="flex-1 flex flex-col bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <ChatMessage key={message.id} message={message} />
                ))}
                {isLoading && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                    <span className="text-sm">MediConnect is thinking...</span>
                  </div>
                )}
              </div>
            </ScrollArea>

            <ChatInput onSend={handleSend} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Assistant;
