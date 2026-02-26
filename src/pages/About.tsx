import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, BarChart3, Send, FileText, Zap } from "lucide-react";

const values = [
  {
    icon: Zap,
    title: "Automation First",
    desc: "We eliminate manual trade logging so you can focus on what matters — trading.",
  },
  {
    icon: Shield,
    title: "Security by Design",
    desc: "Read-only investor passwords ensure your trading account is never at risk.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Decisions",
    desc: "We turn raw MetaTrader data into actionable performance analytics.",
  },
  {
    icon: Send,
    title: "Stay Accountable",
    desc: "Automated Telegram reports and PDF exports keep you disciplined every week.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-gradient">FXPipsLog</Link>
          <div className="flex items-center gap-3">
            <Link to="/"><Button variant="ghost" size="sm">Home</Button></Link>
            <Link to="/contact"><Button variant="ghost" size="sm">Contact</Button></Link>
            <Link to="/auth"><Button size="sm" className="bg-gradient-primary text-primary-foreground font-semibold">Sign In</Button></Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
          About <span className="text-gradient">FXPipsLog</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          FXPipsLog was built by traders, for traders. We believe every forex trader deserves
          professional-grade analytics without the complexity of spreadsheets or expensive third-party tools.
        </p>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-card border border-border rounded-xl p-8 md:p-12 shadow-card">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl">
            To provide MT4 and MT5 traders with the most reliable, automated trading journal software that
            transforms raw trade data into clear performance insights. We aim to help traders improve consistency,
            manage risk effectively, and build long-term profitability through data-driven decision making.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8 text-center">What We Stand For</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card border border-border rounded-xl p-6 shadow-card flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What we offer */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-secondary/50 border border-border rounded-xl p-8 md:p-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">What FXPipsLog Offers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: BarChart3, text: "Automatic MT4 & MT5 trade tracking" },
              { icon: FileText, text: "Professional PDF report exports" },
              { icon: Send, text: "Weekly Telegram performance reports" },
              { icon: Zap, text: "Advanced analytics dashboard with equity curves" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 bg-accent rounded-lg p-4">
                <Icon className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm font-medium text-foreground">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        <div className="bg-gradient-primary rounded-2xl p-10 md:p-14 text-center shadow-glow">
          <h2 className="text-3xl font-bold text-primary-foreground mb-3">Ready to Get Started?</h2>
          <p className="text-primary-foreground/80 mb-6">Start your 7-day free trial and take control of your trading performance.</p>
          <Link to="/auth">
            <Button size="lg" className="bg-background text-foreground font-bold px-8 hover:bg-background/90">
              Create Free Account <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm text-muted-foreground">© {new Date().getFullYear()} FXPipsLog. All rights reserved.</span>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
            <Link to="/auth" className="hover:text-foreground transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
