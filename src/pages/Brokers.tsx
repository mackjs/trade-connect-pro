import { DashboardLayout } from "@/components/DashboardLayout";
import { BrokerCard } from "@/components/BrokerCard";
import { mockBrokers, mockCountries } from "@/lib/mockData";
import { useState } from "react";
import { Globe } from "lucide-react";

const Brokers = () => {
  const [selectedCountry, setSelectedCountry] = useState("ZA");

  const filteredBrokers = mockBrokers
    .filter((b) => b.isActive && b.countries.includes(selectedCountry))
    .sort((a, b) => a.displayPriority - b.displayPriority);

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold text-foreground mb-1">Partner Brokers</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Open an account with a partner broker to unlock free premium access
        </p>
      </div>

      {/* Country Filter */}
      <div className="flex items-center gap-3 mb-6 animate-slide-up">
        <Globe className="w-4 h-4 text-muted-foreground" />
        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="bg-card border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {mockCountries.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
        <span className="text-xs text-muted-foreground">
          {filteredBrokers.length} broker{filteredBrokers.length !== 1 ? "s" : ""} available
        </span>
      </div>

      {filteredBrokers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBrokers.map((broker) => (
            <BrokerCard key={broker.id} broker={broker} />
          ))}
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl p-12 text-center shadow-card">
          <p className="text-muted-foreground">No brokers available for this region yet.</p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Brokers;
