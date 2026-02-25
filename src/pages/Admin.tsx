import { DashboardLayout } from "@/components/DashboardLayout";
import { mockBrokers, mockCountries } from "@/lib/mockData";
import { useState } from "react";
import { Building2, Globe, Users, TrendingUp, Star, Check, X } from "lucide-react";

const Admin = () => {
  const [activeTab, setActiveTab] = useState<"brokers" | "countries" | "analytics">("brokers");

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
                  <th className="text-center p-4 text-xs font-medium text-muted-foreground uppercase">Active</th>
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
                        <span className="font-medium text-foreground">{broker.name}</span>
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
                      {broker.isActive ? (
                        <Check className="w-4 h-4 text-profit mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-loss mx-auto" />
                      )}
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
        <div className="space-y-4 animate-slide-up">
          <h2 className="text-lg font-semibold text-foreground">Broker Performance Analytics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Users", value: "1,284", icon: Users },
              { label: "Broker Sponsored", value: "342", icon: Building2 },
              { label: "Active Countries", value: "13", icon: Globe },
              { label: "Conversion Rate", value: "26.6%", icon: TrendingUp },
            ].map((stat) => (
              <div key={stat.label} className="bg-card border border-border rounded-xl p-5 shadow-card">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <stat.icon className="w-4 h-4" />
                  <span className="text-xs">{stat.label}</span>
                </div>
                <p className="text-2xl font-bold font-mono text-foreground">{stat.value}</p>
              </div>
            ))}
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
      )}
    </DashboardLayout>
  );
};

export default Admin;
