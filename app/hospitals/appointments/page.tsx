"use client";
import React, { useState } from "react";
import {
    Search,
    Menu,
    Plus,
    Filter,
    Calendar as CalendarIcon,
    Clock,
    User,
    ChevronLeft,
    ChevronRight,
    MoreVertical,
    CheckCircle2,
    XCircle,
    AlertCircle,
    Video,
    MapPin
} from "lucide-react";
import HospitalSidebar from "@/components/HospitalSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

// ==================== TYPES ====================
interface Appointment {
    id: string;
    patient: string;
    doctor: string;
    date: string;
    time: string;
    type: "Consultation" | "Surgery" | "Checkup" | "Emergency" | "Follow-up";
    mode: "In-Person" | "Virtual";
    status: "Confirmed" | "Pending" | "Completed" | "Cancelled";
    department: string;
}

// ==================== MOCK DATA ====================
const APPOINTMENTS: Appointment[] = [
    { id: "A-5001", patient: "Sarah Johnson", doctor: "Dr. Simmons", date: "2024-03-20", time: "09:00 AM", type: "Consultation", mode: "In-Person", status: "Confirmed", department: "Cardiology" },
    { id: "A-5002", patient: "Michael Brown", doctor: "Dr. Chen", date: "2024-03-20", time: "10:30 AM", type: "Checkup", mode: "In-Person", status: "Confirmed", department: "General Medicine" },
    { id: "A-5003", patient: "Emily Davis", doctor: "Dr. Wilson", date: "2024-03-20", time: "11:15 AM", type: "Emergency", mode: "In-Person", status: "Pending", department: "ER" },
    { id: "A-5004", patient: "Robert Miller", doctor: "Dr. Garcia", date: "2024-03-21", time: "01:00 PM", type: "Surgery", mode: "In-Person", status: "Confirmed", department: "Surgery" },
    { id: "A-5005", patient: "Jessica Taylor", doctor: "Dr. Simmons", date: "2024-03-21", time: "02:30 PM", type: "Follow-up", mode: "Virtual", status: "Completed", department: "Cardiology" },
    { id: "A-5006", patient: "William Wilson", doctor: "Dr. Elena", date: "2024-03-21", time: "04:00 PM", type: "Consultation", mode: "Virtual", status: "Cancelled", department: "Psychiatry" },
];

// ==================== MAIN PAGE ====================
export default function AppointmentsPage() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [view, setView] = useState<"List" | "Calendar">("List");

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
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Appointments</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">Schedule and manage patient visits and surgeries</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Book Appointment
                        </button>
                        <ThemeToggle />
                        <div className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                            <span className="font-bold text-primary">MH</span>
                        </div>
                    </div>
                </header>

                {/* View Switcher & Filters */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div className="flex bg-background p-1 rounded-xl border border-border">
                        <button
                            onClick={() => setView("List")}
                            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${view === "List" ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-muted text-muted-foreground"}`}
                        >
                            List View
                        </button>
                        <button
                            onClick={() => setView("Calendar")}
                            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${view === "Calendar" ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-muted text-muted-foreground"}`}
                        >
                            Calendar
                        </button>
                    </div>

                    <div className="flex gap-2 flex-1 sm:flex-none">
                        <div className="relative flex-1 sm:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search appointments..."
                                className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            />
                        </div>
                        <button className="p-2 bg-background border border-border rounded-xl hover:bg-muted transition-colors">
                            <Filter className="w-5 h-5 text-muted-foreground" />
                        </button>
                    </div>
                </div>

                {/* List View */}
                {view === "List" && (
                    <div className="space-y-4">
                        {["2024-03-20", "2024-03-21"].map((date) => (
                            <div key={date} className="space-y-3">
                                <h3 className="text-sm font-bold text-muted-foreground flex items-center gap-2 px-2">
                                    <CalendarIcon className="w-4 h-4" />
                                    {new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                                </h3>
                                <div className="grid grid-cols-1 gap-3">
                                    {APPOINTMENTS.filter(a => a.date === date).map((apt) => (
                                        <div key={apt.id} className="bg-background rounded-2xl p-4 border border-border hover:shadow-lg transition-all border-l-4 border-l-primary group">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex flex-col items-center justify-center w-16 h-16 bg-muted rounded-xl border border-border">
                                                        <span className="text-xs font-bold text-primary">{apt.time.split(' ')[1]}</span>
                                                        <span className="text-sm font-black">{apt.time.split(' ')[0]}</span>
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h4 className="font-bold text-base group-hover:text-primary transition-colors">{apt.patient}</h4>
                                                            <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${apt.mode === 'Virtual' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                                                {apt.mode}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                                                            <User className="w-3 h-3" />
                                                            {apt.doctor} · {apt.department}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-4 md:gap-8">
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Visit Type</span>
                                                        <span className="text-sm font-semibold">{apt.type}</span>
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Status</span>
                                                        <span className={`
                                                            flex items-center gap-1 text-sm font-bold
                                                            ${apt.status === 'Confirmed' ? 'text-blue-500' :
                                                                apt.status === 'Completed' ? 'text-green-500' :
                                                                    apt.status === 'Pending' ? 'text-orange-500' :
                                                                        'text-red-500'}
                                                        `}>
                                                            {apt.status === 'Confirmed' ? <CheckCircle2 className="w-3.5 h-3.5" /> :
                                                                apt.status === 'Completed' ? <CheckCircle2 className="w-3.5 h-3.5" /> :
                                                                    apt.status === 'Pending' ? <Clock className="w-3.5 h-3.5" /> :
                                                                        <XCircle className="w-3.5 h-3.5" />}
                                                            {apt.status}
                                                        </span>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        {apt.mode === 'Virtual' && (
                                                            <button className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold hover:bg-purple-700 transition-colors flex items-center gap-2">
                                                                <Video className="w-3.5 h-3.5" />
                                                                Join
                                                            </button>
                                                        )}
                                                        <button className="p-2 hover:bg-muted rounded-xl transition-colors border border-border">
                                                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Calendar View Placeholder */}
                {view === "Calendar" && (
                    <div className="bg-background rounded-3xl border border-border p-8 text-center py-32">
                        <CalendarIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-20" />
                        <h3 className="text-xl font-bold text-muted-foreground">Interactive Calendar View</h3>
                        <p className="text-sm text-muted-foreground/60 max-w-sm mx-auto mt-2">
                            This view is currently under development. Use the List View to manage your appointments in the meantime.
                        </p>
                        <button
                            onClick={() => setView("List")}
                            className="mt-6 px-6 py-2 bg-primary/10 text-primary rounded-xl text-sm font-bold hover:bg-primary/20 transition-colors"
                        >
                            Back to List View
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
