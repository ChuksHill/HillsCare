"use client";
import React, { useState } from "react";
import {
    Plus,
    Filter,
    MoreVertical,
    FileText,
    Receipt,
    Download,
    Search,
    CreditCard,
    DollarSign,
    CheckCircle2,
    Clock,
    XCircle,
    ArrowUpRight,
    SearchCheck,
    Menu
} from "lucide-react";
import HospitalSidebar from "@/components/HospitalSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

// ==================== TYPES ====================
interface Invoice {
    id: string;
    patient: string;
    date: string;
    amount: number;
    status: "Paid" | "Pending" | "Overdue";
    method?: string;
}

// ==================== MOCK DATA ====================
const INVOICES: Invoice[] = [
    { id: "INV-201", patient: "Sarah Johnson", date: "2024-03-15", amount: 450.00, status: "Paid", method: "Credit Card" },
    { id: "INV-202", patient: "Michael Brown", date: "2024-03-18", amount: 120.00, status: "Pending" },
    { id: "INV-203", patient: "Emily Davis", date: "2024-03-12", amount: 850.00, status: "Overdue" },
    { id: "INV-204", patient: "Robert Miller", date: "2024-03-19", amount: 2100.00, status: "Paid", method: "Bank Transfer" },
    { id: "INV-205", patient: "Jessica Taylor", date: "2024-03-20", amount: 75.00, status: "Pending" },
];

// ==================== MAIN PAGE ====================
export default function BillingPage() {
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
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">Billing & Invoices</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">Manage payments, invoices, and hospital revenue</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Create Invoice
                        </button>
                        <ThemeToggle />
                    </div>
                </header>

                {/* Financial Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                    <div className="bg-background rounded-3xl p-8 border border-border group overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                            <DollarSign className="w-24 h-24" />
                        </div>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Total Outstanding</p>
                        <h2 className="text-3xl font-black text-foreground">$12,450.00</h2>
                        <div className="mt-4 flex items-center gap-2 text-red-500 font-bold text-xs uppercase">
                            <ArrowUpRight className="w-4 h-4" />
                            +4% from last month
                        </div>
                    </div>
                    <div className="bg-background rounded-3xl p-8 border border-border group overflow-hidden relative text-primary-foreground bg-primary">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                            <CreditCard className="w-24 h-24" />
                        </div>
                        <p className="text-xs font-bold text-primary-foreground/70 uppercase tracking-widest mb-2">Monthly Revenue</p>
                        <h2 className="text-3xl font-black">$42,850.00</h2>
                        <div className="mt-4 flex items-center gap-2 text-primary-foreground/90 font-bold text-xs uppercase">
                            <ArrowUpRight className="w-4 h-4" />
                            +18% growth
                        </div>
                    </div>
                    <div className="bg-background rounded-3xl p-8 border border-border group overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                            <Receipt className="w-24 h-24" />
                        </div>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Pending Invoices</p>
                        <h2 className="text-3xl font-black text-foreground">12</h2>
                        <div className="mt-4 flex items-center gap-2 text-blue-500 font-bold text-xs uppercase">
                            <Clock className="w-4 h-4" />
                            6 urgent matters
                        </div>
                    </div>
                </div>

                {/* Invoice Table */}
                <div className="bg-background rounded-3xl border border-border overflow-hidden">
                    <div className="p-6 border-b border-border flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search by patient or ID..."
                                className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors">
                            <Download className="w-4 h-4 text-muted-foreground" />
                            Export Data
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-muted/30 text-muted-foreground text-[10px] uppercase font-bold tracking-widest border-b border-border">
                                    <th className="px-6 py-4">Invoice ID</th>
                                    <th className="px-6 py-4">Patient</th>
                                    <th className="px-6 py-4">Billing Date</th>
                                    <th className="px-6 py-4">Amount</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {INVOICES.map((inv) => (
                                    <tr key={inv.id} className="group hover:bg-muted/20 transition-colors">
                                        <td className="px-6 py-5">
                                            <span className="text-sm font-bold text-foreground">{inv.id}</span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center font-bold text-primary text-[10px]">
                                                    {inv.patient.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <span className="text-sm font-medium text-foreground">{inv.patient}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className="text-sm text-foreground">{inv.date}</span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className="text-sm font-black text-foreground">${inv.amount.toFixed(2)}</span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`flex items-center gap-1.5 w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                                                ${inv.status === 'Paid' ? 'bg-green-100 text-green-700' :
                                                    inv.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                                        'bg-red-100 text-red-700'}
                                            `}>
                                                {inv.status === 'Paid' ? <CheckCircle2 className="w-3.5 h-3.5" /> :
                                                    inv.status === 'Pending' ? <Clock className="w-3.5 h-3.5" /> :
                                                        <XCircle className="w-3.5 h-3.5" />}
                                                {inv.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 bg-muted text-foreground rounded-lg hover:bg-foreground hover:text-white transition-all">
                                                    <Download className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                                    <MoreVertical className="w-4 h-4 text-muted-foreground" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
