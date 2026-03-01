"use client";
import React, { useState } from "react";
import {
    Settings,
    Building2,
    Hospital,
    Shield,
    Bell,
    Globe,
    Mail,
    Phone,
    MapPin,
    CreditCard,
    Save,
    Menu,
    ChevronRight,
    Lock,
    Eye
} from "lucide-react";
import HospitalSidebar from "@/components/HospitalSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

// ==================== MAIN PAGE ====================
export default function SettingsPage() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("general");

    const tabs = [
        { id: "general", label: "General", icon: Building2 },
        { id: "facility", label: "Facility", icon: Hospital },
        { id: "security", label: "Security", icon: Shield },
        { id: "notifications", label: "Notifications", icon: Bell },
        { id: "billing", label: "Billing Info", icon: CreditCard },
    ];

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
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">Settings</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">Configure hospital profile and system preferences</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            <Save className="w-4 h-4" />
                            Update Settings
                        </button>
                        <ThemeToggle />
                    </div>
                </header>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Navigation Tabs */}
                    <div className="w-full lg:w-64 space-y-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id
                                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]"
                                        : "text-muted-foreground hover:bg-background hover:text-foreground"
                                    }`}
                            >
                                <tab.icon className="w-5 h-5" />
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 bg-background rounded-3xl border border-border p-8 shadow-sm">
                        {activeTab === "general" && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div>
                                    <h2 className="text-xl font-black text-foreground mb-1">Hospital Profile</h2>
                                    <p className="text-sm text-muted-foreground">General information about your institution</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Hospital Name</label>
                                        <input type="text" defaultValue="Memorial Central Hospital" className="w-full px-4 py-2.5 bg-muted/30 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-semibold" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Hospital ID</label>
                                        <input type="text" defaultValue="H-MEM-001" readOnly className="w-full px-4 py-2.5 bg-muted/10 border border-border rounded-xl text-sm cursor-not-allowed opacity-70 font-mono" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Primary Email</label>
                                        <input type="email" defaultValue="contact@memorialcentral.org" className="w-full px-4 py-2.5 bg-muted/30 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Contact Number</label>
                                        <input type="tel" defaultValue="+1 (555) 012-3456" className="w-full px-4 py-2.5 bg-muted/30 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-semibold" />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">Hospital Address</label>
                                        <textarea rows={3} defaultValue="123 Medical Plaza, Midtown District, New York, NY 10001" className="w-full px-4 py-2.5 bg-muted/30 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab !== "general" && (
                            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-300">
                                <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-6 border border-primary/10">
                                    <Settings className="w-10 h-10" />
                                </div>
                                <h3 className="text-xl font-black text-foreground mb-2">{tabs.find(t => t.id === activeTab)?.label} Settings</h3>
                                <p className="text-sm text-muted-foreground max-w-xs">
                                    This module is currently initializing. Detailed configuration for {activeTab} will be available in the next system update.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
