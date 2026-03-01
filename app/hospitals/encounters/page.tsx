"use client";
import React, { useState } from "react";
import {
    Search,
    Menu,
    Plus,
    Filter,
    MoreVertical,
    ClipboardList,
    User,
    Calendar,
    Clock,
    FileText,
    Activity,
    Stethoscope,
    MessageSquare,
    ChevronRight,
    SearchCheck
} from "lucide-react";
import HospitalSidebar from "@/components/HospitalSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

// ==================== TYPES ====================
interface Encounter {
    id: string;
    patient: string;
    doctor: string;
    date: string;
    type: "Checkup" | "Emergency" | "Follow-up" | "Surgery";
    diagnosis: string;
    status: "Completed" | "In-Progress" | "Scheduled";
}

// ==================== MOCK DATA ====================
const ENCOUNTERS: Encounter[] = [
    { id: "ENC-901", patient: "Sarah Johnson", doctor: "Dr. Simmons", date: "2024-03-15", type: "Checkup", diagnosis: "Hypertension Monitoring", status: "Completed" },
    { id: "ENC-902", patient: "Michael Brown", doctor: "Dr. Chen", date: "2024-03-18", type: "Follow-up", diagnosis: "Post-surgery recovery", status: "In-Progress" },
    { id: "ENC-903", patient: "Emily Davis", doctor: "Dr. Wilson", date: "2024-03-20", type: "Emergency", diagnosis: "Acute Appendicitis", status: "Scheduled" },
    { id: "ENC-904", patient: "Robert Miller", doctor: "Dr. Garcia", date: "2024-03-10", type: "Surgery", diagnosis: "Knee Replacement", status: "Completed" },
    { id: "ENC-905", patient: "Jessica Taylor", doctor: "Dr. Simmons", date: "2024-03-19", type: "Checkup", diagnosis: "Routine Physical", status: "Scheduled" },
];

// ==================== MAIN PAGE ====================
export default function EncountersPage() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredEncounters = ENCOUNTERS.filter(enc =>
        enc.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
        enc.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
    );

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
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">Patient Encounters</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">Record and track patient-provider interactions</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            New Encounter
                        </button>
                        <ThemeToggle />
                    </div>
                </header>

                <div className="bg-background rounded-3xl border border-border overflow-hidden">
                    <div className="p-6 border-b border-border flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search encounters..."
                                className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="divide-y divide-border">
                        {filteredEncounters.map((enc) => (
                            <div key={enc.id} className="p-6 hover:bg-muted/20 transition-colors group">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex items-center gap-6">
                                        <div className="hidden sm:flex flex-col items-center justify-center w-20 h-20 bg-muted rounded-2xl border border-border">
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase">{new Date(enc.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                                            <span className="text-2xl font-black text-foreground">{new Date(enc.date).getDate()}</span>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{enc.patient}</h3>
                                                <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${enc.status === 'Completed' ? 'bg-green-100 text-green-700' : enc.status === 'In-Progress' ? 'bg-blue-100 text-blue-700' : 'bg-muted text-muted-foreground'}`}>
                                                    {enc.status}
                                                </span>
                                            </div>
                                            <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                                <Stethoscope className="w-3.5 h-3.5" />
                                                {enc.doctor} · {enc.type}
                                            </p>
                                            <div className="mt-3 flex items-center gap-3">
                                                <div className="px-3 py-1 bg-primary/5 border border-primary/10 rounded-lg flex items-center gap-2">
                                                    <Activity className="w-3.5 h-3.5 text-primary" />
                                                    <span className="text-xs font-bold text-foreground">{enc.diagnosis}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 ml-auto md:ml-0">
                                        <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-xl transition-all">
                                            <FileText className="w-4 h-4" />
                                            Notes
                                        </button>
                                        <button className="p-2 hover:bg-muted rounded-xl transition-colors">
                                            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 group-hover:text-primary transition-all" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
