"use client";
import React, { useState } from "react";
import {
    Search,
    Menu,
    Plus,
    Filter,
    MoreVertical,
    Users,
    Building2,
    Activity,
    UserCircle,
    CheckCircle2,
    XCircle
} from "lucide-react";
import HospitalSidebar from "@/components/HospitalSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

// ==================== TYPES ====================
interface Department {
    id: string;
    name: string;
    head: string;
    staffCount: number;
    status: "Active" | "Inactive";
    location: string;
    lastUpdate: string;
}

// ==================== MOCK DATA ====================
const DEPARTMENTS: Department[] = [
    { id: "D-01", name: "Cardiology", head: "Dr. Alexander Simmons", staffCount: 12, status: "Active", location: "Wing A, Floor 3", lastUpdate: "2024-03-01" },
    { id: "D-02", name: "Emergency", head: "Dr. Sarah Chen", staffCount: 25, status: "Active", location: "Ground Floor, Entrance B", lastUpdate: "2024-03-05" },
    { id: "D-03", name: "Pediatrics", head: "Dr. Elena Garcia", staffCount: 8, status: "Active", location: "Wing B, Floor 2", lastUpdate: "2024-03-02" },
    { id: "D-04", name: "Radiology", head: "Dr. Wilson", staffCount: 15, status: "Active", location: "Basement, Room 12", lastUpdate: "2024-03-08" },
    { id: "D-05", name: "Surgery", head: "Dr. Robert Miller", staffCount: 18, status: "Inactive", location: "Wing C, Floor 4", lastUpdate: "2024-02-28" },
];

// ==================== MAIN PAGE ====================
export default function DepartmentsPage() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredDepartments = DEPARTMENTS.filter(d =>
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.head.toLowerCase().includes(searchQuery.toLowerCase())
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
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">Departments</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">Manage hospital departments and facilities</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Add Department
                        </button>
                        <ThemeToggle />
                    </div>
                </header>

                {/* Filters */}
                <div className="bg-background rounded-2xl p-4 border border-border mb-6 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search departments..."
                            className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDepartments.map((dept) => (
                        <div key={dept.id} className="bg-background rounded-3xl p-6 border border-border hover:shadow-xl transition-all group">
                            <div className="flex justify-between items-start mb-6">
                                <div className={`p-4 rounded-2xl bg-primary/5 border border-primary/10 text-primary transition-transform group-hover:scale-110`}>
                                    <Building2 className="w-6 h-6" />
                                </div>
                                <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${dept.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {dept.status === 'Active' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                                    {dept.status}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold mb-1 text-foreground group-hover:text-primary transition-colors">{dept.name}</h3>
                            <p className="text-sm text-muted-foreground mb-6">{dept.location}</p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground flex items-center gap-2">
                                        <UserCircle className="w-4 h-4" />
                                        Head
                                    </span>
                                    <span className="font-semibold text-foreground">{dept.head}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground flex items-center gap-2">
                                        <Users className="w-4 h-4" />
                                        Staff Count
                                    </span>
                                    <span className="font-semibold text-foreground">{dept.staffCount}</span>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
                                <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Last updated: {dept.lastUpdate}</span>
                                <button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
