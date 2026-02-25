import { DashboardLayout } from "@/components/DashboardLayout";
import { User, Bell, CreditCard, Link2, Send } from "lucide-react";

const Settings = () => {
  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold text-foreground mb-1">Settings</h1>
        <p className="text-sm text-muted-foreground mb-6">Manage your account and integrations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 animate-slide-up">
        {/* MT5 Connection */}
        <div className="bg-card border border-border rounded-xl p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Link2 className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">MT5 Connection</h3>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Server</label>
              <input
                type="text"
                placeholder="e.g. Exness-Real9"
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Account Number</label>
              <input
                type="text"
                placeholder="e.g. 12345678"
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Investor Password (read-only)</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button className="w-full bg-gradient-primary text-primary-foreground text-sm font-semibold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">
              Connect Account
            </button>
          </div>
        </div>

        {/* Telegram */}
        <div className="bg-card border border-border rounded-xl p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Send className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Telegram Reports</h3>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Bot Token</label>
              <input
                type="text"
                placeholder="Enter your Telegram bot token"
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Chat ID</label>
              <input
                type="text"
                placeholder="Your Telegram chat ID"
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button className="w-full bg-gradient-primary text-primary-foreground text-sm font-semibold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">
              Save & Test
            </button>
          </div>
        </div>

        {/* Subscription */}
        <div className="bg-card border border-border rounded-xl p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Subscription</h3>
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Current Plan</span>
            <span className="bg-warning/10 text-warning text-xs font-semibold px-2 py-0.5 rounded">Free Trial</span>
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">Trial Ends</span>
            <span className="text-sm font-mono text-foreground">Mar 4, 2026</span>
          </div>
          <button className="w-full border border-border text-foreground text-sm font-semibold py-2 px-4 rounded-lg hover:bg-accent transition-colors">
            Upgrade to Premium
          </button>
        </div>

        {/* Profile */}
        <div className="bg-card border border-border rounded-xl p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Profile</h3>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Email</label>
              <input
                type="email"
                defaultValue="trader@example.com"
                className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Country</label>
              <select className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                <option>South Africa</option>
                <option>Nigeria</option>
                <option>Kenya</option>
                <option>United Kingdom</option>
              </select>
            </div>
            <button className="w-full bg-gradient-primary text-primary-foreground text-sm font-semibold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
