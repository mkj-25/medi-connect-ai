import { cn } from "@/lib/utils";
import { User, Bot, Image as ImageIcon } from "lucide-react";
import type { AgentType } from "./AgentSelector";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  agent?: AgentType;
  timestamp: Date;
  image?: string;
  riskLevel?: "low" | "moderate" | "high" | "critical";
}

interface ChatMessageProps {
  message: Message;
}

const agentColors: Record<AgentType, string> = {
  triage: "bg-agent-triage",
  risk: "bg-agent-risk",
  guidance: "bg-agent-guidance",
  referral: "bg-agent-referral",
};

const agentNames: Record<AgentType, string> = {
  triage: "Triage Agent",
  risk: "Risk Assessment",
  guidance: "Guidance Agent",
  referral: "Referral Agent",
};

const riskColors = {
  low: "bg-risk-low",
  moderate: "bg-risk-moderate",
  high: "bg-risk-high",
  critical: "bg-risk-critical",
};

const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex gap-3 animate-slide-up",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center",
          isUser
            ? "bg-primary"
            : message.agent
            ? agentColors[message.agent]
            : "bg-muted"
        )}
      >
        {isUser ? (
          <User className="w-5 h-5 text-primary-foreground" />
        ) : (
          <Bot className="w-5 h-5 text-white" />
        )}
      </div>

      {/* Content */}
      <div
        className={cn(
          "max-w-[75%] rounded-2xl px-4 py-3",
          isUser
            ? "bg-primary text-primary-foreground rounded-br-md"
            : "bg-card border border-border rounded-bl-md"
        )}
      >
        {/* Agent Label */}
        {!isUser && message.agent && (
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-muted-foreground">
              {agentNames[message.agent]}
            </span>
            {message.riskLevel && (
              <span
                className={cn(
                  "text-xs px-2 py-0.5 rounded-full text-white font-medium",
                  riskColors[message.riskLevel]
                )}
              >
                {message.riskLevel.toUpperCase()} RISK
              </span>
            )}
          </div>
        )}

        {/* Image */}
        {message.image && (
          <div className="mb-2 rounded-lg overflow-hidden bg-muted">
            <img
              src={message.image}
              alt="Uploaded medical image"
              className="max-w-full h-auto"
            />
          </div>
        )}

        {/* Text Content */}
        <p className={cn(
          "text-sm leading-relaxed whitespace-pre-wrap",
          isUser ? "text-primary-foreground" : "text-foreground"
        )}>
          {message.content}
        </p>

        {/* Timestamp */}
        <span
          className={cn(
            "text-xs mt-2 block",
            isUser ? "text-primary-foreground/70" : "text-muted-foreground"
          )}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
};

export default ChatMessage;
