"use client";
import React, { useState } from "react";
import {
    Search,
    Menu,
    Plus,
    Filter,
    MoreVertical,
    Mail,
    Phone,
    Shield,
    Users,
    Stethoscope,
    Briefcase,
    Activity,
    CheckCircle2,
    XCircle,
    Clock
} from "lucide-react";
import HospitalSidebar from "@/components/HospitalSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

// ==================== TYPES ====================
interface StaffMember {
    id: string;
    name: string;
    role: "Doctor" | "Nurse" | "Admin" | "Technician";
    department: string;
    status: "On-Duty" | "Off-Duty" | "On-Leave";
    email: string;
    phone: string;
    specialization?: string;
    shift: string;
}

// ==================== MOCK DATA ====================
const STAFF: StaffMember[] = [
    { id: "S-201", name: "Dr. Alexander Simmons", role: "Doctor", department: "Cardiology", status: "On-Duty", email: "a.simmons@hillscare.com", phone: "+1 555 101", specialization: "Senior Cardiologist", shift: "Day (8AM - 4PM)" },
    { id: "S-202", name: "Nurse Sarah Miller", role: "Nurse", department: "Emergency", status: "On-Duty", email: "s.miller@hillscare.com", phone: "+1 555 102", shift: "Night (8PM - 4AM)" },
    { id: "S-203", name: "Dr. Elena Garcia", role: "Doctor", department: "Pediatrics", status: "Off-Duty", email: "e.garcia@hillscare.com", phone: "+1 555 103", specialization: "Pediatric Surgeon", shift: "Day (8AM - 4PM)" },
    { id: "S-204", name: "Admin John Chen", role: "Admin", department: "Administration", status: "On-Duty", email: "j.chen@hillscare.com", phone: "+1 555 104", shift: "Morning (6AM - 2PM)" },
    { id: "S-205", name: "Nurse James Wilson", role: "Nurse", department: "ICU", status: "On-Leave", email: "j.wilson@hillscare.com", phone: "+1 555 105", shift: "Day (8AM - 4PM)" },
    { id: "S-206", name: "Tech Maria Rodriguez", role: "Technician", department: "Radiology", status: "On-Duty", email: "m.rodriguez@hillscare.com", phone: "+1 555 106", shift: "Evening (4PM - 12AM)" },
];

// ==================== MAIN PAGE ====================
export default function StaffPage() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredStaff = STAFF.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getRoleIcon = (role: StaffMember["role"]) => {
        switch (role) {
            case "Doctor": return <Stethoscope className="w-5 h-5 text-blue-500" />;
            case "Nurse": return <Activity className="w-5 h-5 text-purple-500" />;
            case "Admin": return <Briefcase className="w-5 h-5 text-orange-500" />;
            case "Technician": return <Shield className="w-5 h-5 text-green-500" />;
            default: return <Users className="w-5 h-5 text-muted-foreground" />;
        }
    };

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
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Staff Management</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">View and manage hospital personnel across all departments</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Add Staff Member
                        </button>
                        <ThemeToggle />
                        <div className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                            <span className="font-bold text-primary">MH</span>
                        </div>
                    </div>
                </header>

                {/* Search & Filters */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="md:col-span-2 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search by name, ID, or department..."
                            className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-background border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors">
                        <Filter className="w-4 h-4 text-muted-foreground" />
                        Department
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-background border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors">
                        All Roles
                    </button>
                </div>

                {/* Staff Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredStaff.map((member) => (
                        <div key={member.id} className="bg-background rounded-3xl p-6 border border-border hover:shadow-xl transition-all duration-300 group">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center font-bold text-lg text-primary border border-border group-hover:scale-110 transition-transform">
                                        {member.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{member.name}</h3>
                                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                                            {getRoleIcon(member.role)}
                                            {member.role} · {member.id}
                                        </p>
                                    </div>
                                </div>
                                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                    <MoreVertical className="w-5 h-5 text-muted-foreground" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Department</span>
                                    <span className="font-semibold px-2 py-0.5 bg-muted rounded-md">{member.department}</span>
                                </div>
                                {member.specialization && (
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Specialization</span>
                                        <span className="font-medium text-blue-600">{member.specialization}</span>
                                    </div>
                                )}
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Status</span>
                                    <span className={`
                                        flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wider
                                        ${member.status === 'On-Duty' ? 'text-green-500' :
                                            member.status === 'Off-Duty' ? 'text-red-500' :
                                                'text-orange-500'}
                                    `}>
                                        {member.status === 'On-Duty' ? <CheckCircle2 className="w-3.5 h-3.5" /> :
                                            member.status === 'Off-Duty' ? <XCircle className="w-3.5 h-3.5" /> :
                                                <Clock className="w-3.5 h-3.5" />}
                                        {member.status}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-border flex gap-2">
                                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-muted/50 hover:bg-muted rounded-xl text-xs font-semibold transition-colors">
                                    <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                                    Email
                                </button>
                                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-muted/50 hover:bg-muted rounded-xl text-xs font-semibold transition-colors">
                                    <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                                    Call
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredStaff.length === 0 && (
                    <div className="text-center py-20 bg-background rounded-3xl border border-dashed border-border">
                        <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                        <h3 className="text-lg font-bold text-muted-foreground">No staff members found</h3>
                        <p className="text-sm text-muted-foreground/60">Try adjusting your search or filters</p>
                    </div>
                )}
            </main>
        </div>
    );
}
