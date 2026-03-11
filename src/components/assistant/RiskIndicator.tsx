import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle, AlertCircle, Phone } from "lucide-react";

type RiskLevel = "low" | "moderate" | "high" | "critical";

interface RiskIndicatorProps {
  level: RiskLevel;
  className?: string;
}

const riskConfig = {
  low: {
    label: "Low Risk",
    description: "Self-care may be appropriate",
    icon: CheckCircle,
    color: "bg-risk-low",
    textColor: "text-risk-low",
  },
  moderate: {
    label: "Moderate Risk",
    description: "Consider consulting a healthcare provider",
    icon: AlertCircle,
    color: "bg-risk-moderate",
    textColor: "text-risk-moderate",
  },
  high: {
    label: "High Risk",
    description: "Seek medical attention soon",
    icon: AlertTriangle,
    color: "bg-risk-high",
    textColor: "text-risk-high",
  },
  critical: {
    label: "Critical",
    description: "Seek immediate emergency care",
    icon: Phone,
    color: "bg-risk-critical",
    textColor: "text-risk-critical",
  },
};

const RiskIndicator = ({ level, className }: RiskIndicatorProps) => {
  const config = riskConfig[level];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "flex items-center gap-3 p-4 rounded-xl border",
        level === "critical" ? "bg-risk-critical/10 border-risk-critical/30" : "bg-card border-border",
        className
      )}
    >
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", config.color)}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <h4 className={cn("font-semibold", config.textColor)}>{config.label}</h4>
        <p className="text-sm text-muted-foreground">{config.description}</p>
      </div>
    </div>
  );
};

export default RiskIndicator;
