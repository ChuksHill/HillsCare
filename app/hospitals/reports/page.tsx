"use client";
import React, { useState } from "react";
import {
    BarChart3,
    TrendingUp,
    Users,
    Activity,
    DollarSign,
    Calendar,
    Download,
    PieChart,
    ArrowUpRight,
    ArrowDownRight,
    Search,
    Menu,
    ChevronRight,
    FilePieChart,
    FileOutput,
    Plus
} from "lucide-react";
import HospitalSidebar from "@/components/HospitalSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

// ==================== MOCK DATA ====================
const REPORT_CARDS = [
    { title: "Patient Growth", value: "2,430", trend: "+12.5%", trendUp: true, icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
    { title: "Monthly Revenue", value: "$42,850", trend: "+18.2%", trendUp: true, icon: DollarSign, color: "text-green-500", bg: "bg-green-50" },
    { title: "Average Consultations", value: "48/day", trend: "-2.4%", trendUp: false, icon: Activity, color: "text-red-500", bg: "bg-red-50" },
    { title: "Inventory Turnover", value: "85%", trend: "+5.1%", trendUp: true, icon: BarChart3, color: "text-purple-500", bg: "bg-purple-50" },
];

const RECENT_REPORTS = [
    { id: "REP-001", name: "Monthly Financial Performance", date: "2024-03-01", type: "Financial", status: "Ready" },
    { id: "REP-002", name: "Quarterly Patient Demographics", date: "2024-02-15", type: "Demographics", status: "Ready" },
    { id: "REP-003", name: "Inventory Audit Q1", date: "2024-03-10", type: "Inventory", status: "Processing" },
    { id: "REP-004", name: "Staff Productivity Report", date: "2024-03-12", type: "Operations", status: "Ready" },
];

// ==================== MAIN PAGE ====================
export default function ReportsPage() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-muted/30">
            <HospitalSidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="flex-1 flex flex-col p-4 lg:p-8 max-w-[1600px] mx-auto w-full">
                {/* Header */}
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">Analytics & Reports</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">Insightful data and performance monitoring</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Generate New Report
                        </button>
                        <ThemeToggle />
                    </div>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {REPORT_CARDS.map((card, i) => (
                        <div key={i} className="bg-background rounded-3xl p-6 border border-border shadow-sm group hover:shadow-xl transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-2xl ${card.bg} ${card.color}`}>
                                    <card.icon className="w-6 h-6" />
                                </div>
                                <div className={`flex items-center gap-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${card.trendUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {card.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                    {card.trend}
                                </div>
                            </div>
                            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">{card.title}</h3>
                            <p className="text-2xl font-black text-foreground">{card.value}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    <div className="xl:col-span-2 space-y-6">
                        <div className="bg-background rounded-3xl border border-border overflow-hidden">
                            <div className="p-6 border-b border-border flex justify-between items-center">
                                <h2 className="text-xl font-black text-foreground">Recent Reports</h2>
                                <button className="text-sm font-bold text-primary hover:underline">View All</button>
                            </div>
                            <div className="divide-y divide-border">
                                {RECENT_REPORTS.map((report) => (
                                    <div key={report.id} className="p-6 flex items-center justify-between group hover:bg-muted/10 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                <FilePieChart className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-foreground">{report.name}</h4>
                                                <p className="text-[10px] font-medium text-muted-foreground uppercase">{report.type} · {report.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${report.status === 'Ready' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700 animate-pulse'}`}>
                                                {report.status}
                                            </span>
                                            <button className="p-2 hover:bg-muted rounded-xl transition-colors">
                                                <FileOutput className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="bg-background rounded-3xl border border-border p-8 flex flex-col items-center justify-center text-center">
                        <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-6 border border-primary/10">
                            <PieChart className="w-10 h-10" />
                        </div>
                        <h3 className="text-xl font-black text-foreground mb-2">Visual Insights</h3>
                        <p className="text-sm text-muted-foreground mb-8 max-w-xs">
                            Integration with Charting libraries (Recharts/Chart.js) will appear here for dynamic data visualization.
                        </p>
                        <button className="w-full py-3 bg-muted/50 hover:bg-muted rounded-2xl text-xs font-bold transition-colors flex items-center justify-center gap-2">
                            Learn more about Analytics
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
