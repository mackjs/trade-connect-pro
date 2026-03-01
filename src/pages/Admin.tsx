import { DashboardLayout } from "@/components/DashboardLayout";
import { mockBrokers, mockCountries } from "@/lib/mockData";
import { useState } from "react";
import { Building2, Globe, Users, TrendingUp, Star, Check, X, Eye, EyeOff, Wifi, WifiOff, CreditCard, CalendarDays, BarChart3 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";

// Mock visit data
const dailyVisits = [
  { day: "Mon", visits: 120, unique: 89 },
  { day: "Tue", visits: 145, unique: 102 },
  { day: "Wed", visits: 132, unique: 94 },
  { day: "Thu", visits: 168, unique: 121 },
  { day: "Fri", visits: 189, unique: 140 },
  { day: "Sat", visits: 95, unique: 68 },
  { day: "Sun", visits: 78, unique: 55 },
];

const weeklyVisits = [
  { week: "W1", visits: 820, unique: 580 },
  { week: "W2", visits: 940, unique: 650 },
  { week: "W3", visits: 1100, unique: 780 },
  { week: "W4", visits: 1050, unique: 720 },
];

const monthlyVisits = [
  { month: "Sep", visits: 2800, unique: 1900 },
  { month: "Oct", visits: 3200, unique: 2200 },
  { month: "Nov", visits: 3600, unique: 2500 },
  { month: "Dec", visits: 3100, unique: 2100 },
  { month: "Jan", visits: 3900, unique: 2700 },
  { month: "Feb", visits: 4200, unique: 2950 },
];

const Admin = () => {
  const [activeTab, setActiveTab] = useState<"brokers" | "countries" | "analytics">("brokers");
  const [brokerStates, setBrokerStates] = useState<Record<string, boolean>>(
    Object.fromEntries(mockBrokers.map((b) => [b.id, b.isActive]))
  );
  const [visitPeriod, setVisitPeriod] = useState<"daily" | "weekly" | "monthly">("daily");

  const toggleBroker = (id: string) => {
    setBrokerStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visitData = visitPeriod === "daily" ? dailyVisits : visitPeriod === "weekly" ? weeklyVisits : monthlyVisits;
  const visitXKey = visitPeriod === "daily" ? "day" : visitPeriod === "weekly" ? "week" : "month";

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold text-foreground mb-1">Admin Panel</h1>
        <p className="text-sm text-muted-foreground mb-6">Manage brokers, countries, and view analytics</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-muted rounded-lg p-1 mb-6 w-fit animate-slide-up">
        {[
          { key: "brokers" as const, icon: Building2, label: "Brokers" },
          { key: "countries" as const, icon: Globe, label: "Countries" },
          { key: "analytics" as const, icon: TrendingUp, label: "Analytics" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === tab.key
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Brokers Tab */}
      {activeTab === "brokers" && (
        <div className="space-y-4 animate-slide-up">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Broker Management</h2>
            <button className="bg-gradient-primary text-primary-foreground text-sm font-semibold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">
              + Add Broker
            </button>
          </div>
          <div className="bg-card border border-border rounded-xl shadow-card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase">Broker</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground uppercase">Server</th>
                  <th className="text-center p-4 text-xs font-medium text-muted-foreground uppercase">Countries</th>
                  <th className="text-center p-4 text-xs font-medium text-muted-foreground uppercase">Featured</th>
                  <th className="text-center p-4 text-xs font-medium text-muted-foreground uppercase">Available</th>
                  <th className="text-center p-4 text-xs font-medium text-muted-foreground uppercase">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {mockBrokers.map((broker) => (
                  <tr key={broker.id} className="hover:bg-accent/40 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                          <Building2 className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <span className="font-medium text-foreground">{broker.name}</span>
                          {!brokerStates[broker.id] && (
                            <span className="ml-2 text-xs text-loss bg-loss/10 px-1.5 py-0.5 rounded">Hidden</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-mono text-xs text-muted-foreground">{broker.mtServerDetails}</td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-1 flex-wrap">
                        {broker.countries.slice(0, 3).map((c) => (
                          <span key={c} className="bg-secondary text-secondary-foreground text-xs px-1.5 py-0.5 rounded font-mono">
                            {c}
                          </span>
                        ))}
                        {broker.countries.length > 3 && (
                          <span className="text-xs text-muted-foreground">+{broker.countries.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      {broker.isFeatured ? (
                        <Star className="w-4 h-4 text-warning mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Switch
                          checked={brokerStates[broker.id]}
                          onCheckedChange={() => toggleBroker(broker.id)}
                        />
                        {brokerStates[broker.id] ? (
                          <Eye className="w-4 h-4 text-profit" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-loss" />
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-center font-mono text-muted-foreground">{broker.displayPriority}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Countries Tab */}
      {activeTab === "countries" && (
        <div className="space-y-4 animate-slide-up">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Country Management</h2>
            <button className="bg-gradient-primary text-primary-foreground text-sm font-semibold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">
              + Add Country
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockCountries.map((country) => {
              const brokerCount = mockBrokers.filter((b) => b.countries.includes(country.code)).length;
              return (
                <div key={country.code} className="bg-card border border-border rounded-xl p-4 shadow-card hover:border-primary/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded">{country.code}</span>
                      <span className="font-medium text-foreground">{country.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" />
                    <span>{brokerCount} broker{brokerCount !== 1 ? "s" : ""} assigned</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === "analytics" && (
        <div className="space-y-6 animate-slide-up">
          <h2 className="text-lg font-semibold text-foreground">Platform Analytics</h2>

          {/* User Status Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Users className="w-4 h-4" />
                <span className="text-xs">Total Users</span>
              </div>
              <p className="text-2xl font-bold font-mono text-foreground">1,284</p>
              <div className="flex items-center gap-1 mt-2 text-xs text-profit">
                <TrendingUp className="w-3 h-3" />
                <span>+8.2% this month</span>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Wifi className="w-4 h-4 text-profit" />
                <span className="text-xs">Online Now</span>
              </div>
              <p className="text-2xl font-bold font-mono text-profit">127</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <WifiOff className="w-3 h-3" />
                  <span>1,157 offline</span>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <CreditCard className="w-4 h-4 text-warning" />
                <span className="text-xs">Paid Subscribers</span>
              </div>
              <p className="text-2xl font-bold font-mono text-foreground">342</p>
              <div className="flex items-center gap-1 mt-2 text-xs text-profit">
                <TrendingUp className="w-3 h-3" />
                <span>26.6% conversion</span>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Building2 className="w-4 h-4 text-primary" />
                <span className="text-xs">Broker Activated</span>
              </div>
              <p className="text-2xl font-bold font-mono text-foreground">198</p>
              <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                <span>57.9% of subscribers</span>
              </div>
            </div>
          </div>

          {/* Subscription Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <h3 className="text-sm font-semibold text-foreground mb-4">Subscription Status</h3>
              <div className="space-y-3">
                {[
                  { label: "Free Tier", count: 942, pct: 73.4, color: "bg-muted-foreground" },
                  { label: "Monthly Plan", count: 198, pct: 15.4, color: "bg-primary" },
                  { label: "Annual Plan", count: 108, pct: 8.4, color: "bg-profit" },
                  { label: "Broker Sponsored", count: 36, pct: 2.8, color: "bg-warning" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${item.color}`} />
                    <span className="text-sm text-foreground w-32">{item.label}</span>
                    <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full transition-all`} style={{ width: `${item.pct}%` }} />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground w-12 text-right">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <h3 className="text-sm font-semibold text-foreground mb-4">Users per Broker</h3>
              <div className="space-y-3">
                {mockBrokers.map((broker, i) => {
                  const users = [480, 320, 280, 204][i];
                  const pct = (users / 480) * 100;
                  return (
                    <div key={broker.id} className="flex items-center gap-4">
                      <span className="text-sm text-foreground w-24 truncate">{broker.name}</span>
                      <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                        <div className="h-full bg-gradient-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground w-10 text-right">{users}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Visit Analysis */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">User Visit Analysis</h3>
              </div>
              <div className="flex gap-1 bg-muted rounded-lg p-1">
                {(["daily", "weekly", "monthly"] as const).map((period) => (
                  <button
                    key={period}
                    onClick={() => setVisitPeriod(period)}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all capitalize ${
                      visitPeriod === period
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={visitData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey={visitXKey} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar dataKey="visits" name="Total Visits" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="unique" name="Unique Users" fill="hsl(var(--primary) / 0.4)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Active Countries */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-card">
            <h3 className="text-sm font-semibold text-foreground mb-4">Active Countries</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {mockCountries.slice(0, 8).map((country, i) => {
                const users = [320, 280, 195, 148, 112, 89, 72, 68][i];
                return (
                  <div key={country.code} className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
                    <span className="font-mono text-xs bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded">{country.code}</span>
                    <span className="text-xs text-foreground truncate">{country.name}</span>
                    <span className="text-xs font-mono text-muted-foreground ml-auto">{users}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Admin;
