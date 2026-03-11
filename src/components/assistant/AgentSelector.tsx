import { MessageSquare, AlertTriangle, BookOpen, Ambulance } from "lucide-react";
import { cn } from "@/lib/utils";

export type AgentType = "triage" | "risk" | "guidance" | "referral";

interface AgentSelectorProps {
  activeAgent: AgentType;
  onAgentChange: (agent: AgentType) => void;
}

const agents = [
  {
    id: "triage" as AgentType,
    name: "Triage",
    icon: MessageSquare,
    color: "agent-triage",
    description: "Symptom Collection",
  },
  {
    id: "risk" as AgentType,
    name: "Risk",
    icon: AlertTriangle,
    color: "agent-risk",
    description: "Risk Assessment",
  },
  {
    id: "guidance" as AgentType,
    name: "Guidance",
    icon: BookOpen,
    color: "agent-guidance",
    description: "Health Guidance",
  },
  {
    id: "referral" as AgentType,
    name: "Referral",
    icon: Ambulance,
    color: "agent-referral",
    description: "Care Referral",
  },
];

const AgentSelector = ({ activeAgent, onAgentChange }: AgentSelectorProps) => {
  return (
    <div className="flex items-center gap-2 p-2 bg-muted rounded-xl overflow-x-auto">
      {agents.map((agent) => {
        const isActive = activeAgent === agent.id;
        return (
          <button
            key={agent.id}
            onClick={() => onAgentChange(agent.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 whitespace-nowrap",
              isActive
                ? `bg-${agent.color} text-white shadow-md`
                : "bg-transparent text-muted-foreground hover:bg-card hover:text-foreground"
            )}
            style={isActive ? { backgroundColor: `hsl(var(--${agent.color}))` } : {}}
          >
            <agent.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{agent.name}</span>
          </button>
        );
      })}
    </div>
  );
};

export default AgentSelector;
