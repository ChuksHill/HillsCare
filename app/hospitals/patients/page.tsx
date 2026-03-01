"use client";
import React, { useState } from "react";
import {
    Search,
    Menu,
    Bell,
    Plus,
    Filter,
    MoreVertical,
    FileText,
    Mail,
    Phone,
    ChevronLeft,
    ChevronRight,
    UserRound
} from "lucide-react";
import HospitalSidebar from "@/components/HospitalSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

// ==================== TYPES ====================
interface Patient {
    id: string;
    name: string;
    age: number;
    gender: string;
    bloodType: string;
    lastVisit: string;
    status: "Inpatient" | "Outpatient" | "Emergency";
    records: number;
    email: string;
    phone: string;
}

// ==================== MOCK DATA ====================
const PATIENTS: Patient[] = [
    { id: "P-1001", name: "Sarah Johnson", age: 34, gender: "Female", bloodType: "O+", lastVisit: "2024-03-10", status: "Outpatient", records: 12, email: "sarah.j@example.com", phone: "+1 234 567 890" },
    { id: "P-1002", name: "Michael Brown", age: 45, gender: "Male", bloodType: "A-", lastVisit: "2024-03-12", status: "Inpatient", records: 8, email: "m.brown@example.com", phone: "+1 234 567 891" },
    { id: "P-1003", name: "Emily Davis", age: 28, gender: "Female", bloodType: "B+", lastVisit: "2024-03-15", status: "Emergency", records: 3, email: "emily.d@example.com", phone: "+1 234 567 892" },
    { id: "P-1004", name: "Robert Miller", age: 62, gender: "Male", bloodType: "O-", lastVisit: "2024-03-08", status: "Inpatient", records: 25, email: "robert.m@example.com", phone: "+1 234 567 893" },
    { id: "P-1005", name: "Jessica Taylor", age: 19, gender: "Female", bloodType: "AB+", lastVisit: "2024-03-14", status: "Outpatient", records: 5, email: "jessica.t@example.com", phone: "+1 234 567 894" },
    { id: "P-1006", name: "William Wilson", age: 52, gender: "Male", bloodType: "A+", lastVisit: "2024-03-11", status: "Outpatient", records: 15, email: "w.wilson@example.com", phone: "+1 234 567 895" },
];

// ==================== MAIN PAGE ====================
export default function PatientsPage() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredPatients = PATIENTS.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.id.toLowerCase().includes(searchQuery.toLowerCase())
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
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Patient Directory</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">Manage and view all registered hospital patients</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Register Patient
                        </button>
                        <ThemeToggle />
                        <div className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                            <span className="font-bold text-primary">MH</span>
                        </div>
                    </div>
                </header>

                {/* Filters & Search */}
                <div className="bg-background rounded-2xl p-4 border border-border mb-6 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search by name or ID..."
                            className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2">
                        <button className="flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors">
                            <Filter className="w-4 h-4 text-muted-foreground" />
                            Filters
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors">
                            Export
                        </button>
                    </div>
                </div>

                {/* Patient Table */}
                <div className="bg-background rounded-3xl border border-border shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-muted/50 text-muted-foreground text-xs uppercase tracking-wider border-b border-border">
                                    <th className="px-6 py-4 font-semibold">Patient</th>
                                    <th className="px-6 py-4 font-semibold">ID & Age</th>
                                    <th className="px-6 py-4 font-semibold">Contact</th>
                                    <th className="px-6 py-4 font-semibold">Medical</th>
                                    <th className="px-6 py-4 font-semibold">Status</th>
                                    <th className="px-6 py-4 text-right font-semibold">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {filteredPatients.map((patient) => (
                                    <tr key={patient.id} className="group hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center font-bold text-primary text-xs border border-primary/10 group-hover:scale-105 transition-transform">
                                                    {patient.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold">{patient.name}</p>
                                                    <p className="text-xs text-muted-foreground">{patient.gender}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-medium text-foreground">{patient.id}</p>
                                            <p className="text-xs text-muted-foreground">{patient.age} years</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                    <Mail className="w-3 h-3" />
                                                    {patient.email}
                                                </div>
                                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                    <Phone className="w-3 h-3" />
                                                    {patient.phone}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1">
                                                <p className="text-xs font-bold text-foreground">Blood: {patient.bloodType}</p>
                                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                    <FileText className="w-3 h-3" />
                                                    {patient.records} records
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`
                                                px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                                                ${patient.status === 'Inpatient' ? 'bg-blue-100 text-blue-700' :
                                                    patient.status === 'Outpatient' ? 'bg-green-100 text-green-700' :
                                                        'bg-red-100 text-red-700'}
                                            `}>
                                                {patient.status}
                                            </span>
                                            <p className="text-[10px] text-muted-foreground mt-1 ml-1">Last: {patient.lastVisit}</p>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 hover:bg-muted rounded-lg transition-colors text-primary" title="View Records">
                                                    <FileText className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 hover:bg-muted rounded-lg transition-colors" title="Settings">
                                                    <MoreVertical className="w-4 h-4 text-muted-foreground" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="px-6 py-4 bg-muted/20 border-t border-border flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">
                            Showing <span className="font-semibold text-foreground">{filteredPatients.length}</span> of <span className="font-semibold text-foreground">{PATIENTS.length}</span> patients
                        </p>
                        <div className="flex gap-2">
                            <button className="p-2 hover:bg-background rounded-lg border border-border transition-colors disabled:opacity-50" disabled>
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-background rounded-lg border border-border transition-colors">
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
