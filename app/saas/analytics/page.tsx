"use client";
import { useState, useEffect } from "react";
import type { ReactNode } from "react";

type AlertSeverity = "critical" | "high" | "medium" | "low";
type DepartmentStatus = "critical" | "high" | "normal" | "low";
type ActivityType = "financial" | "onboarding" | "sla" | "audit" | "hr";
type ActivityFilter = "all" | ActivityType;
type DateRange = "7d" | "30d" | "90d" | "YTD";

type RevenuePoint = {
  month: string;
  billed: number;
  collected: number;
  projected: number;
};

type DepartmentPoint = {
  name: string;
  utilization: number;
  trend: string;
  capacity: number;
  patients: number;
  status: DepartmentStatus;
};

type AlertPoint = {
  id: string;
  title: string;
  detail: string;
  severity: AlertSeverity;
  time: string;
};

type ActivityPoint = {
  item: string;
  meta: string;
  time: string;
  user: string;
  type: ActivityType;
};

type HospitalPoint = {
  name: string;
  region: string;
  beds: number;
  occupancy: number;
  revenue: number;
  alerts: number;
  score: number;
};

type ThroughputPoint = {
  h: string;
  adm: number;
  dis: number;
};

type PayerPoint = {
  name: string;
  pct: number;
  color: string;
};

type SparklineProps = {
  values: number[];
  color?: string;
  w?: number;
  h?: number;
};

type DonutChartProps = {
  slices: PayerPoint[];
  size?: number;
};

type PanelProps = {
  children: ReactNode;
  className?: string;
};

type PanelHeaderProps = {
  title: string;
  sub: string;
  right?: ReactNode;
};


// ─── CURRENCY HELPER (1 USD = 1,600 NGN) ─────────────────────────────────────
const USD_TO_NGN = 1600;
const toNaira = (usd: number): number => usd * USD_TO_NGN;
const fmtNaira = (ngn: number): string => {
  if (ngn >= 1_000_000_000) return `₦${(ngn / 1_000_000_000).toFixed(2)}B`;
  if (ngn >= 1_000_000)     return `₦${(ngn / 1_000_000).toFixed(1)}M`;
  if (ngn >= 1_000)         return `₦${(ngn / 1_000).toFixed(0)}K`;
  return `₦${ngn.toFixed(0)}`;
};
// Revenue data is in USD thousands → convert to NGN millions for display label
const fmtRevThousands = (usdK: number): string => `₦${(usdK * USD_TO_NGN / 1_000_000).toFixed(0)}M`;

// ─── DATA ─────────────────────────────────────────────────────────────────────

const monthlyRevenue: RevenuePoint[] = [
  { month: "Sep", billed: 420, collected: 380, projected: 395 },
  { month: "Oct", billed: 450, collected: 405, projected: 418 },
  { month: "Nov", billed: 500, collected: 448, projected: 472 },
  { month: "Dec", billed: 540, collected: 492, projected: 518 },
  { month: "Jan", billed: 600, collected: 554, projected: 582 },
  { month: "Feb", billed: 660, collected: 610, projected: 638 },
];

const departments: DepartmentPoint[] = [
  { name: "Emergency",   utilization: 91, trend: "+4%", capacity: 120, patients: 109, status: "critical" },
  { name: "ICU",         utilization: 88, trend: "+5%", capacity: 45,  patients: 40,  status: "critical" },
  { name: "Radiology",   utilization: 82, trend: "+2%", capacity: 85,  patients: 70,  status: "high"     },
  { name: "Cardiology",  utilization: 76, trend: "-2%", capacity: 60,  patients: 46,  status: "high"     },
  { name: "Laboratory",  utilization: 74, trend: "-1%", capacity: 200, patients: 148, status: "normal"   },
  { name: "Pharmacy",    utilization: 69, trend: "+3%", capacity: 150, patients: 104, status: "normal"   },
  { name: "Orthopedics", utilization: 63, trend: "-2%", capacity: 80,  patients: 50,  status: "normal"   },
  { name: "Pediatrics",  utilization: 57, trend: "+1%", capacity: 70,  patients: 40,  status: "low"      },
];

const alertsData: AlertPoint[] = [
  { id: "ALT-2291", title: "Claim Rejection Spike",  detail: "North wing claims rejection rate moved from 3.8% to 7.1% in 48 hours.",    severity: "critical", time: "25m ago" },
  { id: "ALT-2290", title: "Bed Turnover Delay",     detail: "Average room prep time is 32 min above target in ICU cluster B.",           severity: "high",     time: "1h ago"  },
  { id: "ALT-2288", title: "Staff Shortage Flag",    detail: "Night shift ER coverage below 85% threshold — 3 positions unfilled.",       severity: "high",     time: "3h ago"  },
  { id: "ALT-2287", title: "Pharmacy Stock Risk",    detail: "12 critical SKUs have less than 5 days of inventory remaining.",            severity: "medium",   time: "5h ago"  },
  { id: "ALT-2283", title: "MRI Maintenance Due",    detail: "Scheduled calibration overdue by 2 days for Radiology Department.",         severity: "medium",   time: "7h ago"  },
  { id: "ALT-2278", title: "Lab Instrument Offline", detail: "Analyzer unit #4 at Metro General is offline — samples being rerouted.",    severity: "low",      time: "14h ago" },
];

const activityAll: ActivityPoint[] = [
  { item: "Insurance payout batch completed", meta: `${fmtNaira(toNaira(214900))} posted to receivables`,  time: "5m ago",     user: "System",     type: "financial"  },
  { item: "New facility onboarded",           meta: "St. Maria Cardiac Center connected",                   time: "27m ago",    user: "Admin",      type: "onboarding" },
  { item: "SLA warning resolved",             meta: "Lab integration back within threshold",                time: "52m ago",    user: "System",     type: "sla"        },
  { item: "Audit log export requested",       meta: "Regional admin: RGN-02",                              time: "1h ago",     user: "Sarah Chen", type: "audit"      },
  { item: "Staff schedule updated",           meta: "ICU shift coverage adjusted for weekend",              time: "2h ago",     user: "Mike Ross",  type: "hr"         },
  { item: "Claim batch resubmitted",          meta: "847 claims — Facility BH-14",                         time: "2h 30m ago", user: "System",     type: "financial"  },
];

const hospitals: HospitalPoint[] = [
  { name: "Memorial Central",   region: "North",   beds: 320, occupancy: 87, revenue: toNaira(842000),  alerts: 2, score: 91 },
  { name: "St. Mary's East",    region: "East",    beds: 245, occupancy: 79, revenue: toNaira(634000),  alerts: 0, score: 94 },
  { name: "Children's Health",  region: "South",   beds: 180, occupancy: 92, revenue: toNaira(512000),  alerts: 3, score: 86 },
  { name: "University Medical", region: "Central", beds: 410, occupancy: 81, revenue: toNaira(1124000), alerts: 1, score: 89 },
  { name: "Riverside Surgical", region: "West",    beds: 160, occupancy: 71, revenue: toNaira(398000),  alerts: 0, score: 92 },
];

const throughputHours: ThroughputPoint[] = [
  { h: "00", adm: 12, dis: 8  }, { h: "02", adm: 8,  dis: 5  },
  { h: "04", adm: 5,  dis: 3  }, { h: "06", adm: 14, dis: 9  },
  { h: "08", adm: 38, dis: 24 }, { h: "10", adm: 62, dis: 47 },
  { h: "12", adm: 71, dis: 58 }, { h: "14", adm: 84, dis: 63 },
  { h: "16", adm: 79, dis: 70 }, { h: "18", adm: 55, dis: 62 },
  { h: "20", adm: 41, dis: 48 }, { h: "22", adm: 28, dis: 35 },
];

const payerMix: PayerPoint[] = [
  { name: "Medicare",   pct: 34, color: "#3b82f6" },
  { name: "Commercial", pct: 28, color: "#0891b2" },
  { name: "Medicaid",   pct: 21, color: "#7c3aed" },
  { name: "Self-Pay",   pct: 11, color: "#d97706" },
  { name: "Other",      pct: 6,  color: "#9ca3af" },
];

const claimHistory = [4.1, 3.8, 3.9, 4.0, 3.7, 3.8, 4.2, 4.9];
const mrrHistory   = [1.52, 1.55, 1.58, 1.60, 1.64, 1.70, 1.75, 1.84];
const hosHistory   = [112, 118, 121, 125, 128, 134, 137, 146];
const losHistory   = [3.1, 3.0, 2.9, 3.0, 2.9, 2.8, 2.8, 2.7];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function Sparkline({ values, color = "#3b82f6", w = 88, h = 28 }: SparklineProps) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 2) - 1;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block opacity-60">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DonutChart({ slices, size = 130 }: DonutChartProps) {
  const r = 42, cx = size / 2, cy = size / 2;
  const circ = 2 * Math.PI * r;
  const arcs = slices.map((slice, index) => {
    const cumulativePct = slices
      .slice(0, index)
      .reduce((sum, item) => sum + item.pct, 0);
    const dash = (slice.pct / 100) * circ;
    const gap = circ - dash;
    const offset = -(cumulativePct / 100) * circ;
    return { ...slice, dash, gap, offset };
  });

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="flex-shrink-0">
      {arcs.map((s) => {
        return (
          <circle
            key={s.name} cx={cx} cy={cy} r={r}
            fill="none" stroke={s.color} strokeWidth="18"
            strokeDasharray={`${s.dash} ${s.gap}`} strokeDashoffset={s.offset}
            style={{ transform: "rotate(-90deg)", transformOrigin: `${cx}px ${cy}px`, transition: "stroke-dasharray 600ms ease" }}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={28} fill="white" />
      <text x={cx} y={cy - 4} textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="700" fontFamily="monospace">PAYER</text>
      <text x={cx} y={cy + 8} textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="700" fontFamily="monospace">MIX</text>
    </svg>
  );
}

// ─── LIVE TICKER ──────────────────────────────────────────────────────────────

const tickerItems = [
  `▲ Monthly Revenue +12.4%  ·  146 Active Facilities`,
  "⚠ Claim rejection elevated — North wing",
  "✓ EMR integration restored: LB-03",
  "▲ Patient throughput +8.3% vs 7-day average",
  "⚑ ICU Cluster B bed turnover SLA breach",
  `✓ Insurance batch ${fmtNaira(toNaira(214900))} posted`,
];

function LiveTicker() {
  const [idx, setIdx]         = useState(0);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setIdx(i => (i + 1) % tickerItems.length); setVisible(true); }, 350);
    }, 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex-1 max-w-md flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 overflow-hidden">
      <span className="font-mono text-xs font-bold bg-red-500 text-white px-1.5 py-0.5 rounded shrink-0 animate-pulse">
        LIVE
      </span>
      <span
        className="font-mono text-xs text-slate-600 whitespace-nowrap overflow-hidden text-ellipsis transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      >
        {tickerItems[idx]}
      </span>
    </div>
  );
}

// ─── CONFIGS ─────────────────────────────────────────────────────────────────

const sevConfig: Record<AlertSeverity, { badge: string; row: string }> = {
  critical: { badge: "bg-red-100 text-red-600 border border-red-200",         row: "border-red-100"    },
  high:     { badge: "bg-amber-100 text-amber-700 border border-amber-200",   row: "border-amber-100"  },
  medium:   { badge: "bg-blue-100 text-blue-600 border border-blue-200",      row: "border-slate-200"  },
  low:      { badge: "bg-slate-100 text-slate-500 border border-slate-200",   row: "border-slate-200"  },
};

const deptStatusConfig: Record<DepartmentStatus, { dot: string; bar: string }> = {
  critical: { dot: "bg-red-500 animate-pulse",   bar: "from-red-400 to-red-500"      },
  high:     { dot: "bg-amber-400",               bar: "from-amber-300 to-amber-500"  },
  normal:   { dot: "bg-emerald-500",             bar: "from-emerald-400 to-teal-500" },
  low:      { dot: "bg-slate-300",              bar: "from-slate-300 to-slate-400"  },
};

const actIconConfig: Record<ActivityType, string> = {
  financial:  "from-emerald-600 to-emerald-400",
  onboarding: "from-blue-600 to-blue-400",
  sla:        "from-red-600 to-red-400",
  audit:      "from-amber-600 to-amber-400",
  hr:         "from-purple-600 to-purple-400",
};

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────

function Panel({ children, className = "" }: PanelProps) {
  return (
    <div className={`bg-white border border-slate-200 rounded-xl p-4 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function PanelHeader({ title, sub, right }: PanelHeaderProps) {
  return (
    <div className="flex justify-between items-start gap-2 mb-3">
      <div>
        <h3 className="font-bold text-sm text-slate-800 tracking-tight leading-tight mb-0.5">{title}</h3>
        <p className="text-xs text-slate-400">{sub}</p>
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────

export default function HMSAnalytics() {
  const [range, setRange] = useState<DateRange>("30d");
  const [hospital, setHospital]         = useState("all");
  const [acknowledged, setAcknowledged] = useState<Record<string, boolean>>({});
  const [activeFilter, setActiveFilter] = useState<ActivityFilter>("all");
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);

  const ackAlert = (id: string) => setAcknowledged((p) => ({ ...p, [id]: true }));

  const filteredActivity = activeFilter === "all"
    ? activityAll
    : activityAll.filter(a => a.type === activeFilter);

  const maxBilled = Math.max(...monthlyRevenue.map(d => d.billed));
  const maxAdm    = Math.max(...throughputHours.map(d => d.adm));

  const sevOrder: Record<AlertSeverity, number> = { critical: 0, high: 1, medium: 2, low: 3 };
  const sortedAlerts = [...alertsData].sort((a, b) => {
    const ackDiff = (acknowledged[a.id] ? 1 : 0) - (acknowledged[b.id] ? 1 : 0);
    return ackDiff !== 0 ? ackDiff : sevOrder[a.severity] - sevOrder[b.severity];
  });

  const unackCount = alertsData.filter(a => !acknowledged[a.id]).length;

  const kpis = [
    { label: "Monthly Recurring Revenue", value: fmtNaira(toNaira(1_840_000)), trend: "+12.4%", sub: `Target ${fmtNaira(toNaira(1_750_000))} · exceeded`, spark: mrrHistory,   color: "#3b82f6", up: true,  live: true  },
    { label: "Active Hospitals",           value: "146",                        trend: "+9 new", sub: "Churn: 0 · net expansion",                           spark: hosHistory,   color: "#10b981", up: true              },
    { label: "Avg Bed Occupancy",          value: "83%",                        trend: "+1.7%",  sub: "28,400 beds system-wide",                            spark: [79,80,80,81,81,82,82,83], color: "#8b5cf6", up: true },
    { label: "Claim Rejection Rate",       value: "4.9%",                       trend: "+0.8%",  sub: "Threshold 5.0% · Warning",                           spark: claimHistory, color: "#ef4444", up: false, warn: true  },
    { label: "Avg Patient Stay",           value: "2.7 days",                   trend: "-0.3d",  sub: "vs 3.0d national benchmark",                         spark: losHistory,   color: "#10b981", up: true              },
    { label: "Platform Uptime",            value: "99.97%",                     trend: "+0.02%", sub: "SLA target 99.9% · exceeded",                        spark: [99.8,99.9,99.9,99.95,99.97,99.96,99.98,99.97], color: "#3b82f6", up: true },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* ── TOPNAV ── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between gap-4 h-14 px-6 bg-white border-b border-slate-200 shadow-sm">

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800 leading-tight tracking-tight">HMS Platform</p>
            <p className="text-xs text-slate-400" style={{ fontFamily: "'DM Mono', monospace" }}>Production · v3.8.1</p>
          </div>
        </div>

        <LiveTicker />

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-xs text-slate-500" style={{ fontFamily: "'DM Mono', monospace" }}>All systems operational</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-xs font-bold text-white">
            AD
          </div>
        </div>
      </nav>

      {/* ── CONTENT ── */}
      <div className="max-w-screen-2xl mx-auto px-4 md:px-6 py-6">

        {/* ── PAGE HEADER ── */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-1" style={{ fontFamily: "'DM Mono', monospace" }}>
              SaaS Admin Command Center
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight leading-none mb-1">
              Hospital Analytics
            </h1>
            <p className="text-sm text-slate-500">Real-time operational and financial telemetry across all 146 partner hospitals.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex border border-slate-200 rounded-lg overflow-hidden shadow-sm">
              {(["7d", "30d", "90d", "YTD"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`px-3 py-1.5 text-xs font-semibold border-r border-slate-200 last:border-r-0 transition-colors cursor-pointer
                    ${range === r ? "bg-blue-50 text-blue-600" : "bg-white text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`}
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {r}
                </button>
              ))}
            </div>

            <select
              value={hospital}
              onChange={e => setHospital(e.target.value)}
              className="px-3 py-1.5 text-xs bg-white border border-slate-200 text-slate-700 rounded-lg outline-none cursor-pointer shadow-sm"
            >
              <option value="all">All Hospitals</option>
              {hospitals.map(h => <option key={h.name} value={h.name}>{h.name}</option>)}
            </select>

            <button className="px-3 py-1.5 text-xs font-semibold border border-slate-200 bg-white text-slate-700 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer shadow-sm">
              Download Report
            </button>
            <button className="px-3 py-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shadow-sm">
              Generate Report
            </button>
          </div>
        </div>

        {/* ── KPI STRIP ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5 mb-3">
          {kpis.map((k) => (
            <div
              key={k.label}
              className={`bg-white border rounded-xl p-3 relative overflow-hidden hover:shadow-md transition-all cursor-default
                ${k.warn
                  ? "border-l-4 border-l-red-500 border-t border-r border-b border-slate-200"
                  : "border-slate-200 hover:border-slate-300"}`}
            >
              <div className="flex justify-between items-start mb-2">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide leading-snug pr-1" style={{ fontFamily: "'DM Mono', monospace" }}>
                  {k.label}
                </p>
                {k.live && (
                  <span className="text-white bg-red-500 rounded shrink-0 animate-pulse font-bold" style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px", padding: "2px 5px" }}>
                    LIVE
                  </span>
                )}
              </div>
              <div className="flex items-end justify-between mb-1.5">
                <h2 className="text-lg font-bold text-slate-800 tracking-tight leading-none">{k.value}</h2>
                <Sparkline values={k.spark} color={k.color} w={72} h={24} />
              </div>
              <p className={`text-xs font-semibold mb-0.5 ${k.up ? "text-emerald-600" : "text-red-500"}`} style={{ fontFamily: "'DM Mono', monospace" }}>
                {k.trend}
              </p>
              <p className="text-xs text-slate-400 leading-snug">{k.sub}</p>
            </div>
          ))}
        </div>

        {/* ── MAIN GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-3">

          {/* Revenue Chart — spans 2 rows */}
          <Panel className="lg:row-span-2">
            <PanelHeader
              title="Revenue vs Collection"
              sub="Billed, collected and projected — Naira (millions)"
              right={
                <div className="flex flex-col gap-1 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block w-3 h-2 rounded-sm bg-blue-100 border border-blue-300" />Billed
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block w-3 h-2 rounded-sm bg-blue-500" />Collected
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block w-3 h-0.5 bg-amber-400" />Projected
                  </span>
                </div>
              }
            />

            <div className="flex items-end gap-1.5 h-48 mb-3">
              {monthlyRevenue.map(d => {
                const bH = (d.billed / maxBilled) * 100;
                const cH = (d.collected / maxBilled) * 100;
                const pH = (d.projected / maxBilled) * 100;
                return (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-1.5 h-full">
                    <div className="flex-1 w-full relative flex items-end justify-center gap-0.5">
                      <div
                        className="w-5/12 min-h-1 rounded-t bg-blue-100 border border-blue-200 hover:bg-blue-200 transition-colors cursor-pointer"
                        style={{ height: `${bH}%` }}
                        title={`Billed ${fmtRevThousands(d.billed)}`}
                      />
                      <div
                        className="w-5/12 min-h-1 rounded-t bg-gradient-to-t from-blue-600 to-blue-400 hover:brightness-110 transition-all cursor-pointer"
                        style={{ height: `${cH}%` }}
                        title={`Collected ${fmtRevThousands(d.collected)}`}
                      />
                      <div
                        className="absolute left-1 right-1 h-0.5 bg-amber-400 rounded-full"
                        style={{ bottom: `${pH}%` }}
                        title={`Projected ${fmtRevThousands(d.projected)}`}
                      />
                    </div>
                    <span className="text-xs text-slate-400 font-medium" style={{ fontFamily: "'DM Mono', monospace" }}>{d.month}</span>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
              {[
                { label: "Total Billed",    val: fmtRevThousands(monthlyRevenue.reduce((s,d) => s + d.billed,    0)), cls: "text-slate-800" },
                { label: "Total Collected", val: fmtRevThousands(monthlyRevenue.reduce((s,d) => s + d.collected, 0)), cls: "text-slate-800" },
                { label: "Collection Rate", val: "91.2%",                                                              cls: "text-emerald-600" },
                { label: "vs Target",       val: `+${fmtNaira(toNaira(48000))}`,                                      cls: "text-emerald-600" },
              ].map(s => (
                <div key={s.label} className="bg-slate-50 rounded-lg p-2">
                  <p className="text-slate-400 uppercase mb-0.5" style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px" }}>{s.label}</p>
                  <p className={`text-sm font-bold ${s.cls}`}>{s.val}</p>
                </div>
              ))}
            </div>
          </Panel>

          {/* Throughput */}
          <Panel>
            <PanelHeader
              title="Patient Throughput"
              sub="Admissions vs discharges — 24 hours"
              right={
                <div className="flex gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><span className="inline-block w-2 h-2 rounded-sm bg-cyan-400" />Admissions</span>
                  <span className="flex items-center gap-1"><span className="inline-block w-2 h-2 rounded-sm bg-violet-400" />Discharges</span>
                </div>
              }
            />
            <div className="flex items-end gap-0.5 h-24 mb-3">
              {throughputHours.map(d => {
                const aH = (d.adm / maxAdm) * 100;
                const dH = (d.dis / maxAdm) * 100;
                return (
                  <div key={d.h} className="flex-1 flex flex-col items-center gap-0.5 h-full">
                    <div className="flex-1 w-full flex items-end justify-center gap-px">
                      <div className="w-5/12 min-h-0.5 rounded-t-sm bg-cyan-400" style={{ height: `${aH}%` }} />
                      <div className="w-5/12 min-h-0.5 rounded-t-sm bg-violet-400 opacity-80" style={{ height: `${dH}%` }} />
                    </div>
                    {["00","06","12","18","22"].includes(d.h) && (
                      <span className="text-slate-400 leading-none" style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px" }}>{d.h}</span>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-2.5">
              {[
                { l: "Admissions",  v: "1,428"  },
                { l: "Discharges",  v: "1,311"  },
                { l: "Emergencies", v: "126"    },
                { l: "Avg Stay",    v: "2.7 days"},
              ].map(s => (
                <div key={s.l} className="bg-slate-50 rounded-lg p-2">
                  <p className="text-slate-400 uppercase mb-0.5" style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px" }}>{s.l}</p>
                  <p className="text-sm font-bold text-slate-800">{s.v}</p>
                </div>
              ))}
            </div>
          </Panel>

          {/* Payer Mix */}
          <Panel>
            <PanelHeader title="Payer Mix" sub="Revenue distribution by payer type" />
            <div className="flex items-center gap-3">
              <DonutChart slices={payerMix} size={120} />
              <div className="flex-1 flex flex-col gap-2.5">
                {payerMix.map(p => (
                  <div key={p.name} className="grid grid-cols-[8px_auto_28px_1fr] items-center gap-1.5">
                    <span className="w-2 h-2 rounded-sm" style={{ background: p.color }} />
                    <span className="text-xs font-semibold text-slate-700">{p.name}</span>
                    <span className="text-xs text-slate-400 text-right" style={{ fontFamily: "'DM Mono', monospace" }}>{p.pct}%</span>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${p.pct}%`, background: p.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Panel>

          {/* Department Utilization */}
          <Panel>
            <PanelHeader title="Department Utilization" sub="Capacity usage by clinical area" />
            <div className="flex flex-col gap-2.5">
              {departments.map(d => {
                const sc = deptStatusConfig[d.status];
                return (
                  <div key={d.name} className="flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${sc.dot}`} />
                        <span className="text-xs font-semibold text-slate-700">{d.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded" style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px" }}>
                          {d.patients}/{d.capacity}
                        </span>
                        <span className={`text-xs font-bold ${d.trend.startsWith("+") ? "text-red-500" : "text-emerald-600"}`}>
                          {d.trend}
                        </span>
                        <span className="text-xs font-semibold text-slate-700 w-8 text-right" style={{ fontFamily: "'DM Mono', monospace" }}>
                          {d.utilization}%
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full bg-gradient-to-r ${sc.bar}`} style={{ width: `${d.utilization}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <button className="mt-3 text-xs font-semibold text-blue-500 hover:text-blue-700 transition-colors cursor-pointer bg-transparent border-none">
              View all departments →
            </button>
          </Panel>

          {/* Alerts */}
          <Panel>
            <PanelHeader
              title="Risk & SLA Alerts"
              sub={`${unackCount} unacknowledged item${unackCount !== 1 ? "s" : ""}`}
              right={
                <span className="text-xs font-bold bg-red-50 text-red-600 border border-red-200 rounded-full px-2.5 py-0.5" style={{ fontFamily: "'DM Mono', monospace" }}>
                  {alertsData.length} open
                </span>
              }
            />
            <div className="flex flex-col gap-1.5">
              {sortedAlerts.map(a => {
                const isAck = !!acknowledged[a.id];
                const isExp = expandedAlert === a.id;
                const sc    = sevConfig[a.severity];
                return (
                  <div
                    key={a.id}
                    onClick={() => setExpandedAlert(isExp ? null : a.id)}
                    className={`rounded-lg border p-2.5 cursor-pointer transition-all
                      ${isExp ? "border-blue-300 bg-blue-50" : `${sc.row} bg-white hover:border-slate-300 hover:bg-slate-50`}
                      ${isAck ? "opacity-50" : ""}`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-start gap-2 flex-1 min-w-0">
                        <span className={`text-xs font-bold uppercase px-1.5 py-0.5 rounded shrink-0 mt-0.5 ${sc.badge}`} style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px" }}>
                          {a.severity}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-800 mb-0.5">{a.title}</p>
                          <p className="text-xs text-slate-500 leading-snug">{a.detail}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-0.5 shrink-0">
                        <span className="text-slate-400" style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px" }}>{a.id}</span>
                        <span className="text-slate-400" style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px" }}>{a.time}</span>
                      </div>
                    </div>
                    {isExp && (
                      <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-blue-200" onClick={e => e.stopPropagation()}>
                        {!isAck ? (
                          <button onClick={() => ackAlert(a.id)} className="px-2.5 py-1 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors cursor-pointer border-none">
                            Acknowledge
                          </button>
                        ) : (
                          <span className="text-xs font-semibold text-emerald-600">✓ Acknowledged</span>
                        )}
                        <button className="px-2.5 py-1 text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 rounded transition-colors cursor-pointer">Escalate</button>
                        <button className="px-2.5 py-1 text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 rounded transition-colors cursor-pointer">View Detail</button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-100 text-xs text-slate-400">
              <span>{unackCount} unacknowledged · {alertsData.length - unackCount} acknowledged</span>
              <button className="text-blue-500 hover:text-blue-700 font-semibold transition-colors cursor-pointer bg-transparent border-none">View all →</button>
            </div>
          </Panel>

          {/* Hospital Table */}
          <Panel>
            <PanelHeader
              title="Hospital Performance"
              sub="Real-time metrics across network"
              right={
                <button className="text-xs font-semibold text-blue-500 hover:text-blue-700 transition-colors cursor-pointer bg-transparent border-none">
                  View all 146 →
                </button>
              }
            />
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {["Facility","Region","Beds","Occupancy","Revenue (₦)","Alerts","Score"].map(h => (
                    <th
                      key={h}
                      className="text-left text-slate-400 uppercase pb-2 border-b border-slate-100 font-semibold"
                      style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.05em" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {hospitals.map((h, i) => (
                  <tr key={h.name} className={`hover:bg-slate-50 transition-colors ${i < hospitals.length - 1 ? "border-b border-slate-100" : ""}`}>
                    <td className="py-2.5 text-xs font-semibold text-slate-800 pr-2">{h.name}</td>
                    <td className="py-2.5 pr-2">
                      <span className="text-slate-500 bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5" style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px" }}>{h.region}</span>
                    </td>
                    <td className="py-2.5 text-xs text-slate-600 pr-2">{h.beds}</td>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden shrink-0">
                          <div
                            className={`h-full rounded-full ${h.occupancy >= 90 ? "bg-red-400" : h.occupancy >= 80 ? "bg-amber-400" : "bg-emerald-400"}`}
                            style={{ width: `${h.occupancy}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-600" style={{ fontFamily: "'DM Mono', monospace" }}>{h.occupancy}%</span>
                      </div>
                    </td>
                    <td className="py-2.5 text-xs text-slate-700 font-medium pr-2">{fmtNaira(h.revenue)}</td>
                    <td className="py-2.5 pr-2">
                      <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold border ${
                        h.alerts > 0 ? "bg-red-50 text-red-600 border-red-200" : "bg-slate-100 text-slate-400 border-slate-200"
                      }`} style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px" }}>
                        {h.alerts}
                      </span>
                    </td>
                    <td className="py-2.5">
                      <span className={`inline-block text-xs font-bold px-1.5 py-0.5 rounded border ${
                        h.score >= 92
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : h.score >= 88
                            ? "bg-blue-50 text-blue-600 border-blue-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                      }`} style={{ fontFamily: "'DM Mono', monospace" }}>
                        {h.score}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>

        </div>

        {/* ── ACTIVITY FEED ── */}
        <Panel>
          <div className="flex flex-wrap justify-between items-start gap-3 mb-3">
            <div>
              <h3 className="font-bold text-sm text-slate-800 tracking-tight leading-tight mb-0.5">Platform Activity</h3>
              <p className="text-xs text-slate-400">Recent events across all tenants and integrations</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["all", "financial", "onboarding", "sla", "audit", "hr"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize cursor-pointer border transition-all
                    ${activeFilter === f
                      ? "bg-blue-50 border-blue-300 text-blue-600"
                      : "bg-white border-slate-200 text-slate-500 hover:text-slate-700 hover:border-slate-300"}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
            {filteredActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-white transition-all">
                <span className={`w-7 h-7 rounded-lg bg-gradient-to-br ${actIconConfig[a.type]} shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 mb-0.5 leading-snug">{a.item}</p>
                  <p className="text-xs text-slate-500 mb-0.5 leading-snug">{a.meta}</p>
                  <p className="text-slate-400" style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px" }}>{a.user}</p>
                </div>
                <span className="text-slate-400 whitespace-nowrap shrink-0" style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px" }}>
                  {a.time}
                </span>
              </div>
            ))}
          </div>

          <button className="mt-3 w-full py-2 text-xs font-semibold border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700 rounded-lg transition-colors cursor-pointer">
            Load more activity
          </button>
        </Panel>

      </div>
    </div>
  );
}

