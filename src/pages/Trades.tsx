import { DashboardLayout } from "@/components/DashboardLayout";
import { mockTrades } from "@/lib/mockData";

const Trades = () => {
  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold text-foreground mb-1">Trade Journal</h1>
        <p className="text-sm text-muted-foreground mb-6">Complete history of your MT5 trades</p>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-card overflow-hidden animate-slide-up">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Symbol</th>
                <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Type</th>
                <th className="text-right p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Lots</th>
                <th className="text-right p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Open Price</th>
                <th className="text-right p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Close Price</th>
                <th className="text-right p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Pips</th>
                <th className="text-right p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Commission</th>
                <th className="text-right p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Swap</th>
                <th className="text-right p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Profit</th>
                <th className="text-right p-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Closed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mockTrades.map((trade) => (
                <tr key={trade.id} className="hover:bg-accent/40 transition-colors">
                  <td className="p-4 font-mono font-medium text-foreground">{trade.symbol}</td>
                  <td className="p-4">
                    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold ${
                      trade.type === "BUY" ? "bg-profit/10 text-profit" : "bg-loss/10 text-loss"
                    }`}>
                      {trade.type}
                    </span>
                  </td>
                  <td className="p-4 text-right font-mono text-muted-foreground">{trade.lots}</td>
                  <td className="p-4 text-right font-mono text-muted-foreground">{trade.openPrice}</td>
                  <td className="p-4 text-right font-mono text-muted-foreground">{trade.closePrice}</td>
                  <td className={`p-4 text-right font-mono ${trade.pips >= 0 ? "text-profit" : "text-loss"}`}>
                    {trade.pips > 0 ? "+" : ""}{trade.pips}
                  </td>
                  <td className="p-4 text-right font-mono text-muted-foreground">${trade.commission.toFixed(2)}</td>
                  <td className="p-4 text-right font-mono text-muted-foreground">${trade.swap.toFixed(2)}</td>
                  <td className={`p-4 text-right font-mono font-medium ${trade.profit >= 0 ? "text-profit" : "text-loss"}`}>
                    {trade.profit >= 0 ? "+" : ""}${Math.abs(trade.profit).toFixed(2)}
                  </td>
                  <td className="p-4 text-right text-muted-foreground text-xs">{trade.closeTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Trades;
