import { DashboardLayout } from "@/components/DashboardLayout";
import { MetricCard } from "@/components/MetricCard";
import { EquityChart } from "@/components/EquityChart";
import { RecentTrades } from "@/components/RecentTrades";
import { BrokerCard } from "@/components/BrokerCard";
import { mockMetrics, mockBrokers } from "@/lib/mockData";
import { Bell, Download } from "lucide-react";

const Index = () => {
  const userCountry = "ZA";
  const countryBrokers = mockBrokers
    .filter((b) => b.isActive && b.countries.includes(userCountry))
    .sort((a, b) => a.displayPriority - b.displayPriority)
    .slice(0, 3);

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your trading performance at a glance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-lg border border-border text-muted-foreground hover:bg-accent transition-colors">
            <Bell className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 bg-gradient-primary text-primary-foreground text-sm font-semibold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Trial Banner */}
      <div className="bg-gradient-primary rounded-xl p-4 mb-6 flex items-center justify-between animate-slide-up">
        <div>
          <p className="text-primary-foreground font-semibold text-sm">
            🎉 Free Trial — 5 days remaining
          </p>
          <p className="text-primary-foreground/70 text-xs mt-0.5">
            Connect a partner broker to unlock free premium access
          </p>
        </div>
        <button className="bg-background/20 backdrop-blur text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-background/30 transition-colors">
          View Brokers
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {mockMetrics.map((metric, i) => (
          <MetricCard key={metric.label} {...metric} delay={i * 80} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <EquityChart />
        </div>
        <div className="bg-card border border-border rounded-xl p-5 shadow-card animate-slide-up" style={{ animationDelay: "250ms" }}>
          <h3 className="text-sm font-semibold text-foreground mb-4">Win/Loss Distribution</h3>
          <div className="flex items-center justify-center h-[240px]">
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(222 30% 16%)" strokeWidth="12" />
                <circle
                  cx="50" cy="50" r="40" fill="none"
                  stroke="hsl(160 72% 50%)" strokeWidth="12"
                  strokeDasharray={`${62.5 * 2.51} ${100 * 2.51}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold font-mono text-foreground">62.5%</span>
                <span className="text-xs text-muted-foreground">Win Rate</span>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-2">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 rounded-full bg-profit" />
              <span className="text-muted-foreground">Wins (5)</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span className="text-muted-foreground">Losses (3)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Trades */}
      <RecentTrades />

      {/* Broker Promotions */}
      {countryBrokers.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-foreground mb-1">Official Brokers in Your Region</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Open an account with a partner broker to unlock free premium access
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {countryBrokers.map((broker) => (
              <BrokerCard key={broker.id} broker={broker} />
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Index;
