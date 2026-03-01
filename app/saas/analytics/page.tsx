"use client";
import React, { useState, useEffect, useMemo, memo } from 'react';

// ==================== TYPES & INTERFACES ====================
interface AnalyticsMetric {
  id: string;
  label: string;
  value: string | number;
  trend: number;
  unit?: string;
  history: number[];
}

interface ActivityEvent {
  id: number;
  type: 'admission' | 'discharge' | 'surgery' | 'emergency';
  hospital: string;
  time: string;
  description: string;
  status: 'completed' | 'ongoing' | 'pending';
}

// ==================== MOCK DATA ====================
const METRICS: AnalyticsMetric[] = [
  { id: '1', label: 'Network Occupancy', value: 84.2, trend: 2.4, unit: '%', history: [82, 85, 83, 86, 84, 85, 84] },
  { id: '2', label: 'Daily Admissions', value: 1248, trend: -1.2, history: [1100, 1300, 1200, 1250, 1150, 1350, 1248] },
  { id: '3', label: 'Surgery Efficiency', value: 92.5, trend: 0.8, unit: '%', history: [90, 91, 89, 93, 92, 94, 92] },
  { id: '4', label: 'Avg Patient Stay', value: 4.2, trend: -0.5, unit: 'days', history: [4.5, 4.3, 4.4, 4.1, 4.3, 4.2, 4.2] },
  { id: '5', label: 'Resources Utility', value: 88.7, trend: 1.5, unit: '%', history: [85, 87, 86, 88, 89, 87, 88] },
  { id: '6', label: 'Patient Satisfaction', value: 4.8, trend: 0.1, unit: '/5', history: [4.7, 4.8, 4.7, 4.8, 4.9, 4.8, 4.8] }
];

const RECENT_ACTIVITY: ActivityEvent[] = [
  { id: 1, type: 'emergency', hospital: 'Memorial Central', time: '2m ago', description: 'Mass casualty protocol initiated', status: 'ongoing' },
  { id: 2, type: 'surgery', hospital: 'St. Mary\'s', time: '15m ago', description: 'Neuro-navigation surgery successful', status: 'completed' },
  { id: 3, type: 'admission', hospital: 'Children\'s Health', time: '24m ago', description: 'Pediatric specialized care admission', status: 'pending' },
  { id: 4, type: 'discharge', hospital: 'University Medical', time: '45m ago', description: 'Post-op recovery discharge', status: 'completed' },
  { id: 5, type: 'emergency', hospital: 'Northside Community', time: '1h ago', description: 'Cardiac arrest response team', status: 'completed' }
];

const TICKER_ITEMS = [
  "Beds availability Downtown: 12%",
  "New regulation COVID-24 updates synced",
  "Memorial Central: Backup generator test at 14:00",
  "Network wide latency: 45ms",
  "Pharmacy inventory alert: University District",
  "Staffing levels: Stable across all regions"
];

// ==================== SUB-COMPONENTS ====================

const MiniChart = memo(({ data }: { data: number[] }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;

  return (
    <div className="flex items-end gap-1 h-8">
      {data.map((val, i) => (
        <div
          key={i}
          className="w-1 bg-primary/40 rounded-t-sm hover:bg-primary transition-colors"
          style={{ height: `${((val - min) / range * 100) || 10}%` }}
        />
      ))}
    </div>
  );
});
MiniChart.displayName = 'MiniChart';

const MetricCard = memo(({ metric }: { metric: AnalyticsMetric }) => (
  <div className="bg-background border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
          {metric.label}
        </p>
        <h3 className="text-2xl font-bold text-foreground">
          {metric.value}{metric.unit}
        </h3>
      </div>
      <MiniChart data={metric.history} />
    </div>
    <div className="flex items-center gap-2">
      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${metric.trend > 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
        }`}>
        {metric.trend > 0 ? '+' : ''}{metric.trend}%
      </span>
      <span className="text-xs text-muted-foreground">vs last 24h</span>
    </div>
  </div>
));
MetricCard.displayName = 'MetricCard';

const ActivityItem = memo(({ event }: { event: ActivityEvent }) => (
  <div className="flex gap-4 p-4 hover:bg-muted/30 transition-colors border-b border-border last:border-0">
    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${event.type === 'emergency' ? 'bg-red-500/10 text-red-500' :
        event.type === 'surgery' ? 'bg-blue-500/10 text-blue-500' :
          event.type === 'admission' ? 'bg-green-500/10 text-green-500' : 'bg-slate-500/10 text-slate-500'
      }`}>
      {event.type === 'emergency' && '⚠️'}
      {event.type === 'surgery' && '🔪'}
      {event.type === 'admission' && '📥'}
      {event.type === 'discharge' && '📤'}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex justify-between items-start mb-1">
        <h4 className="font-semibold text-foreground text-sm truncate">{event.hospital}</h4>
        <span className="text-[10px] text-muted-foreground font-medium uppercase">{event.time}</span>
      </div>
      <p className="text-xs text-muted-foreground mb-2 line-clamp-1">{event.description}</p>
      <div className="flex items-center gap-2">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${event.status === 'ongoing' ? 'bg-yellow-500 text-white' :
            event.status === 'completed' ? 'bg-green-500 text-white' : 'bg-slate-500 text-white'
          }`}>
          {event.status}
        </span>
        <span className="text-[10px] text-muted-foreground">{event.type}</span>
      </div>
    </div>
  </div>
));
ActivityItem.displayName = 'ActivityItem';

const LiveTicker = memo(() => (
  <div className="bg-primary text-primary-foreground py-2 px-4 shadow-inner overflow-hidden flex items-center gap-4">
    <div className="flex items-center gap-2 shrink-0">
      <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
      <span className="text-xs font-bold uppercase tracking-widest whitespace-nowrap">LIVE UPDATES</span>
    </div>
    <div className="flex-1 overflow-hidden relative h-5">
      <div className="absolute inset-0 flex items-center gap-12 whitespace-nowrap animate-marquee">
        {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, i) => (
          <span key={i} className="text-xs font-medium opacity-90">{item}</span>
        ))}
      </div>
    </div>
  </div>
));
LiveTicker.displayName = 'LiveTicker';

// ==================== MAIN COMPONENT ====================
export default function AnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('24h');

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Banner */}
      <LiveTicker />

      <main className="max-w-[1920px] mx-auto p-4 lg:p-6 xl:p-8">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-2 tracking-tight">
              Clinical Intelligence Dashboard
            </h1>
            <p className="text-muted-foreground text-lg">
              Comprehensive real-time analytics across your healthcare network
            </p>
          </div>

          <div className="flex bg-muted/50 p-1 rounded-xl border border-border">
            {['1h', '24h', '7d', '30d'].map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${timeRange === range
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                  }`}
              >
                {range}
              </button>
            ))}
          </div>
        </header>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {METRICS.map(metric => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Main Analytics Content */}
          <div className="xl:col-span-2 space-y-8">
            {/* Main Growth Chart Visualization Placeholder */}
            <div className="bg-background rounded-3xl border border-border p-6 shadow-sm overflow-hidden min-h-[400px] flex flex-col">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-1">Network Performance Growth</h2>
                  <p className="text-sm text-muted-foreground">Aggregated data from all facilities</p>
                </div>
                <div className="flex gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg border border-border">
                    <div className="w-3 h-3 bg-primary rounded-full" />
                    <span className="text-xs font-bold">Occupancy</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg border border-border">
                    <div className="w-3 h-3 bg-secondary rounded-full" />
                    <span className="text-xs font-bold">Admissions</span>
                  </div>
                </div>
              </div>

              {/* Chart Placeholder Visualization */}
              <div className="flex-1 flex items-end gap-2 lg:gap-4 relative pt-10">
                {/* Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between py-2 border-l border-b border-border">
                  {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-full border-t border-dashed border-border/50" />)}
                </div>

                {/* Data Bars */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end gap-1 relative z-10 group cursor-pointer">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-foreground text-background px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      {Math.round(40 + Math.random() * 60)}k
                    </div>
                    <div
                      className="w-full bg-primary/20 rounded-t-lg hover:bg-primary/40 transition-all"
                      style={{ height: `${30 + Math.random() * 40}%` }}
                    />
                    <div
                      className="w-full bg-primary rounded-t-lg hover:brightness-110 transition-all"
                      style={{ height: `${20 + Math.random() * 30}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 px-2">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
                  <span key={m} className="text-[10px] font-bold text-muted-foreground uppercase">{m}</span>
                ))}
              </div>
            </div>

            {/* Region Comparison Table */}
            <div className="bg-background rounded-3xl border border-border overflow-hidden shadow-sm">
              <div className="p-6 border-b border-border">
                <h3 className="text-lg font-bold text-foreground">Regional Benchmarks</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted/30 text-left">
                      <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Region</th>
                      <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Growth</th>
                      <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Efficiency</th>
                      <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Profitability</th>
                      <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {['Downtown', 'Westside', 'Eastside', 'Northside', 'Medical Dist.'].map((region, i) => (
                      <tr key={region} className="hover:bg-muted/20 transition-colors">
                        <td className="px-6 py-4">
                          <span className="text-sm font-bold text-foreground">{region}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${60 + i * 8}%` }} />
                            </div>
                            <span className="text-xs font-semibold">{60 + i * 8}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-semibold px-2 py-1 bg-green-500/10 text-green-500 rounded">High</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-medium text-foreground">${(12.4 + i * 2.5).toFixed(1)}M</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-green-500">▲</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Side Panels */}
          <div className="space-y-8">
            {/* Live Activity Feed */}
            <div className="bg-background rounded-3xl border border-border overflow-hidden shadow-sm flex flex-col h-full max-h-[500px]">
              <div className="p-6 border-b border-border flex justify-between items-center bg-muted/10">
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  Live Activity
                </h3>
                <button className="text-xs font-bold text-primary hover:underline">View All</button>
              </div>
              <div className="overflow-y-auto flex-1 custom-scrollbar">
                {RECENT_ACTIVITY.map(event => (
                  <ActivityItem key={event.id} event={event} />
                ))}
              </div>
              <div className="p-4 bg-muted/20 border-t border-border mt-auto">
                <p className="text-[10px] text-center text-muted-foreground font-medium uppercase tracking-widest">
                  Auto-updating every 30s
                </p>
              </div>
            </div>

            {/* Resource Distribution Card */}
            <div className="bg-primary rounded-3xl p-6 text-primary-foreground shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <span className="text-8xl">📊</span>
              </div>
              <h3 className="text-xl font-bold mb-4 relative z-10">Resource Utilization</h3>
              <div className="space-y-4 relative z-10">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="opacity-80">Medical Staff</span>
                    <span>94%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-full bg-white rounded-full w-[94%]" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="opacity-80">ER Equipment</span>
                    <span>82%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-full bg-white rounded-full w-[82%]" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="opacity-80">Operating Rooms</span>
                    <span>76%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-full bg-white rounded-full w-[76%]" />
                  </div>
                </div>
              </div>
              <button className="w-full mt-6 py-3 bg-white text-primary rounded-xl font-bold hover:bg-opacity-90 transition-all">
                Optimize Allocation
              </button>
            </div>
          </div>
        </div>
      </main>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: hsl(var(--border));
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
}
