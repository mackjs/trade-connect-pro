import { mockBrokers, mockCountries } from "@/lib/mockData";
import { useState } from "react";
import {
  Building2, Globe, Users, TrendingUp, Crown, CreditCard,
  BarChart3, ArrowRightLeft, Zap, Target, PieChart
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell,
  Legend, AreaChart, Area
} from "recharts";

// --- Mock analytics data ---
const brokerUserData = [
  { name: "Exness", total: 480, active: 342, premium: 128, sponsored: 86 },
  { name: "IC Markets", total: 320, active: 218, premium: 72, sponsored: 44 },
  { name: "XM", total: 280, active: 185, premium: 58, sponsored: 32 },
  { name: "FXTM", total: 204, active: 147, premium: 41, sponsored: 36 },
];

const countryDistribution = [
  { name: "South Africa", code: "ZA", users: 320 },
  { name: "Nigeria", code: "NG", users: 280 },
  { name: "Kenya", code: "KE", users: 195 },
  { name: "Australia", code: "AU", users: 148 },
  { name: "UAE", code: "AE", users: 112 },
  { name: "United Kingdom", code: "GB", users: 89 },
  { name: "India", code: "IN", users: 72 },
  { name: "Germany", code: "DE", users: 68 },
];

const subscriptionComparison = [
  { name: "Exness", subscription: 42, sponsored: 86 },
  { name: "IC Markets", subscription: 28, sponsored: 44 },
  { name: "XM", subscription: 26, sponsored: 32 },
  { name: "FXTM", subscription: 5, sponsored: 36 },
];

const conversionFunnel = [
  { stage: "Trial Users", value: 942, pct: 100 },
  { stage: "Broker Connected", value: 540, pct: 57.3 },
  { stage: "Verified Account", value: 342, pct: 36.3 },
  { stage: "Premium Unlock", value: 198, pct: 21.0 },
];

const conversionTrend = [
  { month: "Sep", rate: 14.2 },
  { month: "Oct", rate: 16.8 },
  { month: "Nov", rate: 18.5 },
  { month: "Dec", rate: 17.1 },
  { month: "Jan", rate: 19.8 },
  { month: "Feb", rate: 21.0 },
];

const pieData = [
  { name: "Subscription", value: 342, fill: "hsl(var(--primary))" },
  { name: "Broker Sponsored", value: 198, fill: "hsl(var(--warning))" },
  { name: "Free Tier", value: 744, fill: "hsl(var(--muted-foreground))" },
];

const CHART_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

const tooltipStyle = {
  backgroundColor: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "8px",
  fontSize: "12px",
  color: "hsl(var(--foreground))",
};

type Section = "broker" | "distribution" | "conversion";

export function AdminAnalytics() {
  const [section, setSection] = useState<Section>("broker");

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Analytics Dashboard</h2>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-1 bg-muted rounded-lg p-1 w-fit">
        {[
          { key: "broker" as const, icon: Building2, label: "Broker Metrics" },
          { key: "distribution" as const, icon: Globe, label: "User Distribution" },
          { key: "conversion" as const, icon: Target, label: "Conversion" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setSection(tab.key)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              section === tab.key
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* BROKER METRICS */}
      {section === "broker" && (
        <div className="space-y-6 animate-fade-in">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Users, label: "Total Users", value: "1,284", sub: "+8.2% this month", subColor: "text-profit" },
              { icon: Zap, label: "Active Users", value: "892", sub: "69.5% activity rate", subColor: "text-profit" },
              { icon: Crown, label: "Premium Unlocks", value: "299", sub: "Across all brokers", subColor: "text-warning" },
              { icon: Building2, label: "Broker Sponsored", value: "198", sub: "15.4% of total", subColor: "text-primary" },
            ].map((card) => (
              <div key={card.label} className="bg-card border border-border rounded-xl p-5 shadow-card">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <card.icon className="w-4 h-4" />
                  <span className="text-xs">{card.label}</span>
                </div>
                <p className="text-2xl font-bold font-mono text-foreground">{card.value}</p>
                <p className={`text-xs mt-1 ${card.subColor}`}>{card.sub}</p>
              </div>
            ))}
          </div>

          {/* Users per Broker Chart */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Users per Broker</h3>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={brokerUserData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar dataKey="total" name="Total" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="active" name="Active" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="premium" name="Premium" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subscription vs Broker Sponsored */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-2 mb-4">
                <ArrowRightLeft className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Subscription vs Broker-Sponsored</h3>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subscriptionComparison} layout="vertical" barGap={2}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} width={80} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                    <Bar dataKey="subscription" name="Paid Subscription" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="sponsored" name="Broker Sponsored" fill="hsl(var(--warning))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-2 mb-4">
                <PieChart className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">User Type Breakdown</h3>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPie>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={3}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={{ stroke: "hsl(var(--muted-foreground))" }}
                    >
                      {pieData.map((entry, i) => (
                        <Cell key={i} fill={entry.fill} stroke="hsl(var(--card))" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                  </RechartsPie>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* USER DISTRIBUTION */}
      {section === "distribution" && (
        <div className="space-y-6 animate-fade-in">
          {/* Country Distribution Chart */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Users per Country</h3>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={countryDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="code" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number) => [value, "Users"]}
                    labelFormatter={(label: string) => {
                      const c = countryDistribution.find((x) => x.code === label);
                      return c ? c.name : label;
                    }}
                  />
                  <Bar dataKey="users" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]}>
                    {countryDistribution.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Users per Broker + Country Table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Users per Broker</h3>
              </div>
              <div className="space-y-3">
                {brokerUserData.map((broker) => {
                  const pct = (broker.total / brokerUserData[0].total) * 100;
                  return (
                    <div key={broker.name} className="flex items-center gap-3">
                      <span className="text-sm text-foreground w-24 truncate">{broker.name}</span>
                      <div className="flex-1 bg-muted rounded-full h-2.5 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${pct}%`,
                            background: "var(--gradient-primary)",
                          }}
                        />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground w-12 text-right">{broker.total}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Country Overview</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {countryDistribution.map((country) => (
                  <div key={country.code} className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
                    <span className="font-mono text-xs bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded">
                      {country.code}
                    </span>
                    <span className="text-xs text-foreground truncate flex-1">{country.name}</span>
                    <span className="text-xs font-mono text-muted-foreground">{country.users}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONVERSION METRICS */}
      {section === "conversion" && (
        <div className="space-y-6 animate-fade-in">
          {/* Conversion Funnel */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Trial → Broker Conversion Funnel</h3>
            </div>
            <div className="space-y-3">
              {conversionFunnel.map((step, i) => (
                <div key={step.stage}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-foreground">{step.stage}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-muted-foreground">{step.value} users</span>
                      <span className={`text-xs font-mono font-semibold ${i === 0 ? "text-foreground" : "text-primary"}`}>
                        {step.pct}%
                      </span>
                    </div>
                  </div>
                  <div className="bg-muted rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${step.pct}%`,
                        background: i === 0 ? "hsl(var(--muted-foreground))" : "var(--gradient-primary)",
                        opacity: 1 - i * 0.15,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conversion Rate Trend */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-profit" />
              <h3 className="text-sm font-semibold text-foreground">Conversion Rate Trend</h3>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={conversionTrend}>
                  <defs>
                    <linearGradient id="convGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis
                    tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                    tickFormatter={(v) => `${v}%`}
                    domain={[10, 25]}
                  />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`, "Conversion Rate"]} />
                  <Area
                    type="monotone"
                    dataKey="rate"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fill="url(#convGrad)"
                    dot={{ fill: "hsl(var(--primary))", strokeWidth: 0, r: 4 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Conversion by Broker */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Conversion Rate by Broker</h3>
            </div>
            <div className="space-y-4">
              {brokerUserData.map((broker) => {
                const convRate = ((broker.premium / broker.total) * 100).toFixed(1);
                return (
                  <div key={broker.name} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-foreground">{broker.name}</span>
                        <span className="text-xs font-mono text-primary font-semibold">{convRate}%</span>
                      </div>
                      <div className="bg-muted rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${convRate}%`,
                            background: "var(--gradient-primary)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
