import { Building2, ExternalLink, Star } from "lucide-react";
import { Broker } from "@/lib/mockData";

interface BrokerCardProps {
  broker: Broker;
}

export function BrokerCard({ broker }: BrokerCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-card hover:border-primary/30 transition-all duration-300 hover:shadow-glow animate-slide-up">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground">{broker.name}</h4>
            <p className="text-xs text-muted-foreground">{broker.mtServerDetails}</p>
          </div>
        </div>
        {broker.isFeatured && (
          <div className="flex items-center gap-1 bg-warning/10 text-warning px-2 py-1 rounded-md text-xs font-medium">
            <Star className="w-3 h-3" />
            Featured
          </div>
        )}
      </div>
      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{broker.description}</p>
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        {broker.countries.slice(0, 4).map((c) => (
          <span key={c} className="bg-secondary text-secondary-foreground text-xs px-2 py-0.5 rounded-md font-mono">
            {c}
          </span>
        ))}
        {broker.countries.length > 4 && (
          <span className="text-xs text-muted-foreground">+{broker.countries.length - 4} more</span>
        )}
      </div>
      <div className="flex gap-2">
        <button className="flex-1 bg-gradient-primary text-primary-foreground text-sm font-semibold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
          Open Account
          <ExternalLink className="w-3 h-3" />
        </button>
        <button className="px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:bg-accent transition-colors">
          Connect
        </button>
      </div>
    </div>
  );
}
