"use client";
import React, { useState } from "react";
import {
    LayoutDashboard,
    Users,
    UserRound,
    Shield,
    Receipt,
    Calendar,
    ClipboardList,
    Store,
    FileText,
    Settings,
    LogOut,
    Bell,
    Search,
    Menu,
    X,
    Plus,
    TrendingUp,
    Activity,
    CreditCard,
    UserPlus,
    MoreVertical,
    ChevronRight,
    Clock,
    AlertCircle
} from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import HospitalSidebar from "@/components/HospitalSidebar";

// ==================== TYPES ====================
interface StatCardProps {
    label: string;
    value: string | number;
    trend: string;
    trendUp: boolean;
    icon: React.ElementType;
    color: string;
}

interface Appointment {
    id: string;
    patient: string;
    doctor: string;
    time: string;
    type: "Consultation" | "Surgery" | "Checkup" | "Emergency";
    status: "Confirmed" | "Pending" | "Completed" | "Cancelled";
}

// ==================== MOCK DATA ====================
const APPOINTMENTS: Appointment[] = [
    { id: "1", patient: "Sarah Johnson", doctor: "Dr. Simmons", time: "09:00 AM", type: "Consultation", status: "Confirmed" },
    { id: "2", patient: "Michael Brown", doctor: "Dr. Chen", time: "10:30 AM", type: "Checkup", status: "Confirmed" },
    { id: "3", patient: "Emily Davis", doctor: "Dr. Wilson", time: "11:15 AM", type: "Emergency", status: "Pending" },
    { id: "4", patient: "Robert Miller", doctor: "Dr. Garcia", time: "01:00 PM", type: "Surgery", status: "Confirmed" },
    { id: "5", patient: "Jessica Taylor", doctor: "Dr. Simmons", time: "02:30 PM", type: "Consultation", status: "Completed" },
];

const StatCard = ({ label, value, trend, trendUp, icon: Icon, color }: StatCardProps) => (
    <div className="bg-background rounded-2xl p-6 border border-border hover:shadow-xl transition-all duration-300 group cursor-pointer relative overflow-hidden">
        <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 opacity-5 transition-transform group-hover:scale-110 ${color}`}>
            <Icon className="w-full h-full" />
        </div>
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
                <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
            </div>
            <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${trendUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                <TrendingUp className={`w-3 h-3 ${!trendUp && 'rotate-180'}`} />
                {trend}
            </div>
        </div>
        <h3 className="text-sm font-medium text-muted-foreground mb-1">{label}</h3>
        <p className="text-2xl font-bold tracking-tight">{value}</p>
    </div>
);

// ==================== MAIN PAGE ====================
export default function HospitalDashboard() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-muted/30">
            <HospitalSidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="flex-1 flex flex-col p-4 lg:p-8 max-w-[1600px] mx-auto w-full">
                {/* Top Header */}
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Main Dashboard</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">Welcome back, Memorial Central Hospital</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <div className="relative flex-1 sm:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search anything..."
                                className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            />
                        </div>
                        <button className="relative p-2 hover:bg-muted rounded-xl transition-colors border border-border bg-background group">
                            <Bell className="w-5 h-5 text-muted-foreground group-hover:scale-110 transition-transform" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background" />
                        </button>
                        <ThemeToggle />
                        <div className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                            <span className="font-bold text-primary">MH</span>
                        </div>
                    </div>
                </header>

                {/* Stats Grid */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <StatCard
                        label="Total Patients"
                        value="14,230"
                        trend="+12%"
                        trendUp={true}
                        icon={Users}
                        color="bg-blue-500"
                    />
                    <StatCard
                        label="Daily Appointments"
                        value="48"
                        trend="+5%"
                        trendUp={true}
                        icon={Calendar}
                        color="bg-purple-500"
                    />
                    <StatCard
                        label="Avg Charity Rate"
                        value="92%"
                        trend="-2%"
                        trendUp={false}
                        icon={Activity}
                        color="bg-green-500"
                    />
                    <StatCard
                        label="Recent Revenue"
                        value="$42,850"
                        trend="+18%"
                        trendUp={true}
                        icon={CreditCard}
                        color="bg-orange-500"
                    />
                </section>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
                    {/* Appointment List */}
                    <div className="xl:col-span-2 bg-background rounded-3xl p-8 border border-border shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h2 className="text-xl font-bold">Upcoming Appointments</h2>
                                <p className="text-sm text-muted-foreground mt-1">Check and manage your daily schedule</p>
                            </div>
                            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                                <Plus className="w-4 h-4" />
                                New Appointment
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-muted-foreground text-xs uppercase tracking-wider border-b border-border">
                                        <th className="pb-4 font-semibold">Patient Name</th>
                                        <th className="pb-4 font-semibold">Type</th>
                                        <th className="pb-4 font-semibold">Visit Time</th>
                                        <th className="pb-4 font-semibold">Status</th>
                                        <th className="pb-4 text-right font-semibold">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {APPOINTMENTS.map((apt) => (
                                        <tr key={apt.id} className="group hover:bg-muted/30 transition-colors">
                                            <td className="py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center font-bold text-primary text-xs border border-primary/10">
                                                        {apt.patient.split(' ').map((n: string) => n[0]).join('')}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold">{apt.patient}</p>
                                                        <p className="text-xs text-muted-foreground">with {apt.doctor}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-5">
                                                <span className="text-sm font-medium">{apt.type}</span>
                                            </td>
                                            <td className="py-5">
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <Clock className="w-4 h-4" />
                                                    {apt.time}
                                                </div>
                                            </td>
                                            <td className="py-5">
                                                <span className={`
                          px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                          ${apt.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' :
                                                        apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                                            apt.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                                                'bg-red-100 text-red-700'}
                        `}>
                                                    {apt.status}
                                                </span>
                                            </td>
                                            <td className="py-5 text-right">
                                                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                                    <MoreVertical className="w-4 h-4 text-muted-foreground" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <button className="w-full mt-6 py-3 text-sm font-semibold text-primary hover:bg-primary/5 rounded-xl transition-colors flex items-center justify-center gap-2 group">
                            View All Appointments
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Side Actions/Activity */}
                    <div className="space-y-8">
                        {/* Quick Actions */}
                        <div className="bg-primary rounded-3xl p-8 text-primary-foreground shadow-2xl shadow-primary/30 relative overflow-hidden group">
                            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500" />
                            <h2 className="text-xl font-bold mb-2">Hospital Quick Actions</h2>
                            <p className="text-primary-foreground/70 text-sm mb-8">Access essential hospital management tools instantly.</p>

                            <div className="grid grid-cols-2 gap-3">
                                <button className="flex flex-col items-center gap-3 p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/10 group/btn">
                                    <div className="p-3 bg-white/10 rounded-xl group-hover/btn:scale-110 transition-transform">
                                        <UserPlus className="w-5 h-5 text-white" />
                                    </div>
                                    <span className="text-xs font-bold">New Patient</span>
                                </button>
                                <button className="flex flex-col items-center gap-3 p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/10 group/btn">
                                    <div className="p-3 bg-white/10 rounded-xl group-hover/btn:scale-110 transition-transform">
                                        <Activity className="w-5 h-5 text-white" />
                                    </div>
                                    <span className="text-xs font-bold">ER Triage</span>
                                </button>
                            </div>
                        </div>

                        {/* Notifications/Alerts */}
                        <div className="bg-background rounded-3xl p-8 border border-border">
                            <h2 className="text-xl font-bold mb-6">Recent Alerts</h2>
                            <div className="space-y-6">
                                {[
                                    { icon: AlertCircle, color: "text-red-500", bg: "bg-red-50", title: "Blood Bank Low", message: "O- Negative supply below safety limit", time: "10 min ago" },
                                    { icon: Activity, color: "text-blue-500", bg: "bg-blue-50", title: "New Lab Results", message: "Patient Sarah Johnson's biopsy ready", time: "1 hr ago" },
                                    { icon: Clock, color: "text-purple-500", bg: "bg-purple-50", title: "Shift Change", message: "Nursing shift B starting in 30 mins", time: "2 hr ago" },
                                ].map((alert, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className={`flex-shrink-0 w-10 h-10 rounded-xl ${alert.bg} flex items-center justify-center`}>
                                            <alert.icon className={`w-5 h-5 ${alert.color}`} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold truncate">{alert.title}</p>
                                            <p className="text-xs text-muted-foreground truncate mb-1">{alert.message}</p>
                                            <span className="text-[10px] font-semibold text-muted-foreground/60">{alert.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
