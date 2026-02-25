import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  change: number;
  delay?: number;
}

export function MetricCard({ label, value, change, delay = 0 }: MetricCardProps) {
  const isPositive = change > 0;
  const isNeutral = change === 0;

  return (
    <div
      className="bg-card border border-border rounded-xl p-5 shadow-card animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold font-mono tracking-tight text-foreground">
          {value}
        </span>
        <div
          className={`flex items-center gap-1 text-xs font-medium ${
            isNeutral
              ? "text-muted-foreground"
              : isPositive
              ? "text-profit"
              : "text-loss"
          }`}
        >
          {isNeutral ? (
            <Minus className="w-3 h-3" />
          ) : isPositive ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{isNeutral ? "—" : `${Math.abs(change)}%`}</span>
        </div>
      </div>
    </div>
  );
}
