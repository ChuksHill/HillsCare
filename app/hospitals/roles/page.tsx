"use client";
import React, { useState } from "react";
import {
    Plus,
    Shield,
    ShieldCheck,
    Settings,
    MoreVertical,
    Users,
    Key,
    Lock,
    Eye,
    CheckSquare,
    ChevronDown,
    Menu
} from "lucide-react";
import HospitalSidebar from "@/components/HospitalSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

// ==================== TYPES ====================
interface Role {
    id: string;
    name: string;
    description: string;
    userCount: number;
    permissions: string[];
    status: "Active" | "Inactive";
}

// ==================== MOCK DATA ====================
const ROLES: Role[] = [
    { id: "R-01", name: "Administrator", description: "Full system access and management", userCount: 2, permissions: ["all"], status: "Active" },
    { id: "R-02", name: "Doctor", description: "Manage patients, appointments, and medical records", userCount: 15, permissions: ["patient_view", "appointment_manage", "records_edit"], status: "Active" },
    { id: "R-03", name: "Nurse", description: "Patient care and observations", userCount: 30, permissions: ["patient_view", "records_view", "observation_add"], status: "Active" },
    { id: "R-04", name: "Accountant", description: "Billing, invoices, and financial reports", userCount: 3, permissions: ["billing_manage", "reports_view"], status: "Active" },
    { id: "R-05", name: "Inventory Manager", description: "Pharmacy and medical supplies", userCount: 2, permissions: ["inventory_manage", "orders_create"], status: "Inactive" },
];

// ==================== MAIN PAGE ====================
export default function RolesPage() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-muted/30">
            <HospitalSidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="flex-1 flex flex-col p-4 lg:p-8 max-w-[1600px] mx-auto w-full">
                {/* Header */}
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">Roles & Permissions</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">Manage access control and staff roles</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Create New Role
                        </button>
                        <ThemeToggle />
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {ROLES.map((role) => (
                        <div key={role.id} className="bg-background rounded-3xl p-6 border border-border hover:shadow-xl transition-all group relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6">
                                <button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-4 border border-primary/10">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-black text-foreground">{role.name}</h3>
                                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{role.description}</p>
                            </div>

                            <div className="flex items-center gap-2 mb-6">
                                <Users className="w-4 h-4 text-primary" />
                                <span className="text-sm font-bold text-foreground">{role.userCount} users</span>
                                <span className={`ml-auto px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${role.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {role.status}
                                </span>
                            </div>

                            <div className="space-y-3">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Key Permissions</p>
                                <div className="flex flex-wrap gap-2">
                                    {role.permissions.map((perm) => (
                                        <span key={perm} className="px-3 py-1 bg-muted rounded-lg text-xs font-medium text-muted-foreground border border-border">
                                            {perm.replace('_', ' ')}
                                        </span>
                                    ))}
                                    {role.permissions[0] === 'all' && (
                                        <span className="px-3 py-1 bg-primary/10 rounded-lg text-xs font-bold text-primary border border-primary/20">
                                            Full System Access
                                        </span>
                                    )}
                                </div>
                            </div>

                            <button className="w-full mt-8 py-2.5 bg-muted/50 hover:bg-primary hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 group/btn">
                                <Settings className="w-3.5 h-3.5" />
                                Manage Permissions
                            </button>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
