import { useState } from "react";
import { Shield, Lock, CheckCircle, FileText, Clock, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface HealthRecord {
  id: string;
  type: string;
  summary: string;
  timestamp: Date;
  hash: string;
  verified: boolean;
}

const mockRecords: HealthRecord[] = [
  {
    id: "1",
    type: "Symptom Assessment",
    summary: "Headache and fatigue - Low risk assessment",
    timestamp: new Date("2025-01-09T10:30:00"),
    hash: "0x7f83b...2e4d",
    verified: true,
  },
  {
    id: "2",
    type: "Image Analysis",
    summary: "Skin condition analysis - Recommended dermatologist consultation",
    timestamp: new Date("2025-01-08T14:15:00"),
    hash: "0x9a2c1...8b3f",
    verified: true,
  },
  {
    id: "3",
    type: "Health Guidance",
    summary: "Nutrition and hydration recommendations provided",
    timestamp: new Date("2025-01-07T09:00:00"),
    hash: "0x3d5e7...1c9a",
    verified: true,
  },
];

const HealthLedger = () => {
  const [consentEnabled, setConsentEnabled] = useState(true);
  const [records] = useState<HealthRecord[]>(mockRecords);

  return (
    <div className="space-y-6">
      {/* Consent Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-agent-guidance/10 border border-primary/20">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                Blockchain-Secured Records
              </h3>
              <p className="text-sm text-muted-foreground max-w-md">
                Your health records are encrypted and stored on Azure Confidential Ledger. 
                Only you control who can access your data.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Data Consent</span>
            <Switch
              checked={consentEnabled}
              onCheckedChange={setConsentEnabled}
            />
          </div>
        </div>
      </div>

      {/* Records List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-semibold text-lg text-foreground">
            Your Health Records
          </h3>
          <span className="text-sm text-muted-foreground">
            {records.length} records on chain
          </span>
        </div>

        {records.map((record, index) => (
          <div
            key={record.id}
            className={cn(
              "p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all animate-slide-up",
              "hover:shadow-md"
            )}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                  <FileText className="w-5 h-5 text-secondary-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-foreground">{record.type}</h4>
                    {record.verified && (
                      <div className="flex items-center gap-1 text-xs text-risk-low">
                        <CheckCircle className="w-3 h-3" />
                        <span>Verified</span>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {record.summary}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{record.timestamp.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Hash className="w-3 h-3" />
                      <code className="font-mono">{record.hash}</code>
                    </div>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Lock className="w-4 h-4 mr-1" />
                Share
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Blockchain Info */}
      <div className="p-4 rounded-xl bg-muted/50 border border-border">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Shield className="w-4 h-4" />
          <span>
            Records secured by Azure Confidential Ledger • Tamper-proof • 
            HIPAA-compliant architecture
          </span>
        </div>
      </div>
    </div>
  );
};

export default HealthLedger;
