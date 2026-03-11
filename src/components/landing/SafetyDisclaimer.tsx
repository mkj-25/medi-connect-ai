import { AlertTriangle, Phone, ShieldCheck } from "lucide-react";

const SafetyDisclaimer = () => {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border shadow-sm">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                Healthcare Safety Guidelines
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                MediConnect provides general health guidance only and is not a substitute for professional medical advice. 
                We do not diagnose conditions or prescribe medications.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <AlertTriangle className="w-4 h-4 text-risk-moderate" />
                  <span>Risk levels for guidance only</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 text-risk-critical" />
                  <span>Emergency: Call local emergency services</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetyDisclaimer;
