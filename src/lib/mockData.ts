// Mock data for the FX Trade Journal
export interface Trade {
  id: string;
  symbol: string;
  type: "BUY" | "SELL";
  openTime: string;
  closeTime: string;
  openPrice: number;
  closePrice: number;
  lots: number;
  profit: number;
  pips: number;
  commission: number;
  swap: number;
}

export interface Broker {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
  referralLink: string;
  isActive: boolean;
  isFeatured: boolean;
  displayPriority: number;
  countries: string[];
  mtServerDetails: string;
}

export interface PerformanceMetric {
  label: string;
  value: string;
  change: number;
  prefix?: string;
}

export const mockTrades: Trade[] = [
  { id: "1", symbol: "EURUSD", type: "BUY", openTime: "2026-02-24 08:30", closeTime: "2026-02-24 14:15", openPrice: 1.0845, closePrice: 1.0892, lots: 0.5, profit: 235, pips: 47, commission: -3.5, swap: 0 },
  { id: "2", symbol: "GBPJPY", type: "SELL", openTime: "2026-02-24 10:00", closeTime: "2026-02-24 16:45", openPrice: 189.42, closePrice: 188.96, lots: 0.3, profit: 138, pips: 46, commission: -2.1, swap: -1.2 },
  { id: "3", symbol: "USDJPY", type: "BUY", openTime: "2026-02-23 09:15", closeTime: "2026-02-23 13:30", openPrice: 150.22, closePrice: 149.88, lots: 0.4, profit: -136, pips: -34, commission: -2.8, swap: 0 },
  { id: "4", symbol: "XAUUSD", type: "BUY", openTime: "2026-02-23 11:00", closeTime: "2026-02-23 17:00", openPrice: 2935.5, closePrice: 2948.3, lots: 0.1, profit: 128, pips: 128, commission: -5.0, swap: 0 },
  { id: "5", symbol: "EURUSD", type: "SELL", openTime: "2026-02-22 07:45", closeTime: "2026-02-22 12:00", openPrice: 1.0870, closePrice: 1.0835, lots: 0.8, profit: 280, pips: 35, commission: -5.6, swap: -0.8 },
  { id: "6", symbol: "GBPUSD", type: "BUY", openTime: "2026-02-22 13:00", closeTime: "2026-02-22 18:30", openPrice: 1.2645, closePrice: 1.2598, lots: 0.5, profit: -235, pips: -47, commission: -3.5, swap: 0 },
  { id: "7", symbol: "AUDUSD", type: "BUY", openTime: "2026-02-21 02:00", closeTime: "2026-02-21 09:45", openPrice: 0.6388, closePrice: 0.6422, lots: 1.0, profit: 340, pips: 34, commission: -7.0, swap: 0.5 },
  { id: "8", symbol: "NZDUSD", type: "SELL", openTime: "2026-02-21 05:30", closeTime: "2026-02-21 11:15", openPrice: 0.5712, closePrice: 0.5698, lots: 0.6, profit: 84, pips: 14, commission: -4.2, swap: -0.3 },
];

export const mockBrokers: Broker[] = [
  { id: "1", name: "Exness", logoUrl: "", description: "Ultra-low spreads, instant withdrawals, regulated globally. Ideal for scalpers and day traders.", referralLink: "#", isActive: true, isFeatured: true, displayPriority: 1, countries: ["ZA", "NG", "KE", "AE", "IN"], mtServerDetails: "Exness-Real9" },
  { id: "2", name: "IC Markets", logoUrl: "", description: "Raw spreads from 0.0 pips. True ECN execution with deep liquidity pools.", referralLink: "#", isActive: true, isFeatured: true, displayPriority: 2, countries: ["AU", "ZA", "GB", "DE", "AE"], mtServerDetails: "ICMarkets-MT5-2" },
  { id: "3", name: "XM", logoUrl: "", description: "No requotes, no hidden fees. 1000+ instruments. Regulated by ASIC, CySEC, IFSC.", referralLink: "#", isActive: true, isFeatured: false, displayPriority: 3, countries: ["NG", "KE", "GH", "PH", "MY"], mtServerDetails: "XMGlobal-MT5" },
  { id: "4", name: "FXTM", logoUrl: "", description: "Award-winning platform with educational resources and copy trading features.", referralLink: "#", isActive: true, isFeatured: true, displayPriority: 1, countries: ["NG", "KE", "ZA", "TZ", "UG"], mtServerDetails: "ForexTimeFXTM-MT5" },
];

export const mockCountries = [
  { code: "ZA", name: "South Africa" },
  { code: "NG", name: "Nigeria" },
  { code: "KE", name: "Kenya" },
  { code: "AU", name: "Australia" },
  { code: "GB", name: "United Kingdom" },
  { code: "AE", name: "UAE" },
  { code: "DE", name: "Germany" },
  { code: "IN", name: "India" },
  { code: "GH", name: "Ghana" },
  { code: "PH", name: "Philippines" },
  { code: "MY", name: "Malaysia" },
  { code: "TZ", name: "Tanzania" },
  { code: "UG", name: "Uganda" },
];

export const mockMetrics: PerformanceMetric[] = [
  { label: "Net Profit", value: "$834.00", change: 12.4, prefix: "$" },
  { label: "Win Rate", value: "62.5%", change: 3.2 },
  { label: "Total Trades", value: "8", change: 0 },
  { label: "Profit Factor", value: "1.84", change: 5.1 },
];

export const mockEquityCurve = [
  { date: "Feb 17", equity: 10000 },
  { date: "Feb 18", equity: 10235 },
  { date: "Feb 19", equity: 10180 },
  { date: "Feb 20", equity: 10420 },
  { date: "Feb 21", equity: 10844 },
  { date: "Feb 22", equity: 10889 },
  { date: "Feb 23", equity: 10881 },
  { date: "Feb 24", equity: 11254 },
];
