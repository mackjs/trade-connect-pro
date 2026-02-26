import { Link } from "react-router-dom";
import {
  BarChart3,
  TrendingUp,
  FileText,
  Send,
  Shield,
  ArrowRight,
  CheckCircle2,
  LineChart,
  Clock,
  Layers,
  Target,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: TrendingUp, text: "Entry and exit prices" },
  { icon: Layers, text: "Lot size" },
  { icon: Shield, text: "Stop loss and take profit" },
  { icon: Target, text: "Risk-reward ratio (RR)" },
  { icon: BarChart3, text: "Profit and loss" },
  { icon: Clock, text: "Trade duration" },
  { icon: Zap, text: "Currency pair" },
];

const analytics = [
  "Win rate and loss rate",
  "Profit factor",
  "Maximum drawdown",
  "Expectancy",
  "Average risk per trade",
  "Equity curve",
  "Monthly and weekly growth percentage",
  "Pair performance breakdown",
];

const telegramFeatures = [
  "Total trades",
  "Win percentage",
  "Net profit or loss",
  "Drawdown statistics",
  "Best and worst performing pairs",
];

const pdfFeatures = [
  "Starting and closing balance",
  "Full trade history",
  "Equity curve charts",
  "Risk metrics",
  "Broker and account details",
];

const traderTypes = [
  "MT4 traders",
  "MT5 traders",
  "Day traders and swing traders",
  "Prop firm traders",
  "Funded account traders",
  "Traders who want structured performance tracking",
];

function SectionCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-card border border-border rounded-xl p-8 md:p-12 shadow-card ${className}`}
    >
      {children}
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
          <span className="text-muted-foreground">{item}</span>
        </li>
      ))}
    </ul>
  );
}

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-gradient">FXPipsLog</span>
          <div className="flex items-center gap-3">
            <Link to="/about">
              <Button variant="ghost" size="sm">About</Button>
            </Link>
            <Link to="/contact">
              <Button variant="ghost" size="sm">Contact</Button>
            </Link>
            <Link to="/auth">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" className="bg-gradient-primary text-primary-foreground font-semibold">
                Start Free Trial
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(174_72%_50%/0.08),transparent_60%)]" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 text-center relative">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-8 text-xs font-semibold text-primary">
            <Zap className="w-3.5 h-3.5" />
            7-Day Free Trial — No Credit Card Required
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight max-w-4xl mx-auto">
            FXPipsLog – Automated{" "}
            <span className="text-gradient">MT4 & MT5</span> Trading Journal
            Software
          </h1>
          <h2 className="text-lg sm:text-xl text-muted-foreground mt-6 max-w-3xl mx-auto leading-relaxed">
            Track, Analyze and Improve Your Forex Trading Performance
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            FXPipsLog is a professional forex trading journal software built for
            traders who use MetaTrader 4 (MT4) and MetaTrader 5 (MT5). It
            automatically tracks trades using a secure investor (read-only)
            login and transforms raw trade data into powerful performance
            analytics.
          </p>
          <p className="text-foreground font-semibold mt-6 font-mono text-sm tracking-wide">
            No spreadsheets. No manual entry. No complexity.
          </p>
          <div className="flex items-center justify-center gap-4 mt-10">
            <Link to="/dashboard">
              <Button
                size="lg"
                className="bg-gradient-primary text-primary-foreground font-bold text-base px-8 shadow-glow hover:opacity-90 transition-opacity"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Auto Tracking */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <SectionCard>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            Automatic MT4 & MT5 Trade Tracking
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            FXPipsLog connects directly to your MetaTrader account and
            automatically logs every detail of your trades.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-3 bg-secondary/50 rounded-lg p-4 border border-border"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {text}
                </span>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-6 italic">
            This makes FXPipsLog a true automated trading journal for MT4 and
            MT5 users.
          </p>
        </SectionCard>
      </section>

      {/* Analytics Dashboard */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <SectionCard>
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
              <LineChart className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Advanced Forex Trading Analytics Dashboard
              </h2>
              <p className="text-muted-foreground mt-2">
                Turn your trading history into actionable insights with built-in
                metrics.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            <CheckList items={analytics.slice(0, 4)} />
            <CheckList items={analytics.slice(4)} />
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            The FXPipsLog dashboard helps traders make data-driven decisions and
            improve long-term consistency.
          </p>
        </SectionCard>
      </section>

      {/* Telegram + PDF side by side */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-chart-2/20 flex items-center justify-center">
              <Send className="w-5 h-5 text-chart-2" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Weekly Telegram Trading Reports
            </h2>
          </div>
          <p className="text-muted-foreground text-sm mb-5">
            Receive automated weekly performance summaries directly to Telegram.
          </p>
          <CheckList items={telegramFeatures} />
          <p className="text-xs text-muted-foreground mt-5 italic">
            This built-in Telegram trading report system helps traders stay
            accountable and disciplined.
          </p>
        </SectionCard>

        <SectionCard>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-warning" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Professional PDF Reports
            </h2>
          </div>
          <p className="text-muted-foreground text-sm mb-5">
            Export weekly or monthly PDF reports with full trading details.
          </p>
          <CheckList items={pdfFeatures} />
          <p className="text-xs text-muted-foreground mt-5 italic">
            FXPipsLog makes it easy to maintain a professional forex trading
            journal with PDF export.
          </p>
        </SectionCard>
      </section>

      {/* Built for Serious Traders */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <SectionCard>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Built for Serious Forex Traders
          </h2>
          <p className="text-muted-foreground mb-6">
            FXPipsLog is ideal for traders who demand structured performance
            tracking.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {traderTypes.map((type) => (
              <div
                key={type}
                className="flex items-center gap-2 bg-accent rounded-lg px-4 py-3 text-sm text-foreground font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                {type}
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            If you're looking for a reliable MetaTrader trade tracker and forex
            performance journal, FXPipsLog provides the tools you need.
          </p>
        </SectionCard>
      </section>

      {/* Security */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-secondary/50 border border-border rounded-xl p-8 md:p-10 flex items-start gap-5">
          <div className="w-12 h-12 rounded-xl bg-profit/10 flex items-center justify-center shrink-0">
            <Shield className="w-6 h-6 text-profit" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground mb-2">
              Secure and Read-Only Access
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your trading account is connected using an investor password
              (read-only access). FXPipsLog never executes trades or modifies
              your account. Security and data protection are prioritized at
              every level.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        <div className="bg-gradient-primary rounded-2xl p-10 md:p-16 text-center shadow-glow">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Start Your 7-Day Free Trial
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-2">
            Experience automated trade tracking, advanced forex analytics,
            Telegram performance reports, and downloadable PDF summaries.
          </p>
          <p className="text-primary-foreground font-bold font-mono text-sm mb-8">
            Track every pip. Improve every week.
          </p>
          <Link to="/dashboard">
            <Button
              size="lg"
              className="bg-background text-foreground font-bold text-base px-10 hover:bg-background/90 transition-colors"
            >
              Start Using FXPipsLog Today
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} FXPipsLog. All rights reserved.
          </span>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/about" className="hover:text-foreground transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
            <Link to="/auth" className="hover:text-foreground transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
