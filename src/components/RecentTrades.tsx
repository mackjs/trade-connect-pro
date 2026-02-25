import { mockTrades } from "@/lib/mockData";

export function RecentTrades() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-card animate-slide-up" style={{ animationDelay: "300ms" }}>
      <h3 className="text-sm font-semibold text-foreground mb-4">Recent Trades</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-muted-foreground text-xs uppercase tracking-wider">
              <th className="text-left pb-3 font-medium">Symbol</th>
              <th className="text-left pb-3 font-medium">Type</th>
              <th className="text-right pb-3 font-medium">Lots</th>
              <th className="text-right pb-3 font-medium">Pips</th>
              <th className="text-right pb-3 font-medium">Profit</th>
              <th className="text-right pb-3 font-medium">Closed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockTrades.slice(0, 6).map((trade) => (
              <tr key={trade.id} className="hover:bg-accent/50 transition-colors">
                <td className="py-3 font-mono font-medium text-foreground">{trade.symbol}</td>
                <td className="py-3">
                  <span
                    className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold ${
                      trade.type === "BUY"
                        ? "bg-profit/10 text-profit"
                        : "bg-loss/10 text-loss"
                    }`}
                  >
                    {trade.type}
                  </span>
                </td>
                <td className="py-3 text-right font-mono text-muted-foreground">{trade.lots}</td>
                <td className={`py-3 text-right font-mono ${trade.pips >= 0 ? "text-profit" : "text-loss"}`}>
                  {trade.pips > 0 ? "+" : ""}{trade.pips}
                </td>
                <td className={`py-3 text-right font-mono font-medium ${trade.profit >= 0 ? "text-profit" : "text-loss"}`}>
                  {trade.profit >= 0 ? "+" : ""}${Math.abs(trade.profit).toFixed(2)}
                </td>
                <td className="py-3 text-right text-muted-foreground text-xs">
                  {trade.closeTime.split(" ")[0]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
