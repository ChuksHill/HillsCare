"use client";

import React from "react";
import Link from "next/link";
import {
    Hospital,
    ArrowRight,
    ShieldCheck,
    Activity,
    Users,
    Clock,
    Layout,
    ClipboardCheck,
    BarChart3,
    HeartPulse
} from "lucide-react";
import HillsCareLogo from "@/components/HillsCareLogo";

export default function HospitalDemoPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans transition-colors duration-300">
            {/* Navigation */}
            <nav className="w-full px-6 lg:px-12 py-6 flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200/60 font-sans">
                <HillsCareLogo />
                <div className="flex items-center gap-4">
                    <span className="hidden sm:flex px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full border border-primary/20">
                        Hospital Demo Overview
                    </span>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-1 w-full max-w-[1400px] mx-auto px-6 py-12 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Content */}
                    <div data-aos="fade-right">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 border border-primary/20">
                            <HeartPulse className="w-3 h-3" />
                            Next-Gen Medical ERP
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-8 tracking-tight leading-[1.1]">
                            The Future of <br />
                            <span className="text-primary italic">Clinical Care</span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium max-w-xl">
                            Experience a seamless, unified platform designed specifically for modern medical facilities with no dark mode.
                            From digital patient registration to real-time inventory and financial oversight.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-16">
                            <Link href="/hospitals/dashboard" className="flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 group">
                                Launch Hospital Demo
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link href="/" className="flex items-center justify-center gap-3 px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                                Back to Home
                            </Link>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-2 gap-8">
                            <FeatureItem icon={Users} title="Patient Core" desc="Digital records & profiles" />
                            <FeatureItem icon={ClipboardCheck} title="Clinical Flow" desc="Notes & Encounters" />
                            <FeatureItem icon={Activity} title="Real-time Stats" desc="Live facility monitoring" />
                            <FeatureItem icon={BarChart3} title="Finance Hub" desc="Invoicing & Analytics" />
                        </div>
                    </div>

                    {/* Right: Visual Preview */}
                    <div className="relative" data-aos="fade-left">
                        {/* Decorative background gradients */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 rounded-full blur-[120px] -z-10"></div>

                        <div className="bg-white rounded-[3rem] border border-slate-200 p-4 shadow-2xl relative">
                            {/* Browser Header */}
                            <div className="flex items-center gap-2 mb-4 px-4 border-b border-slate-100 pb-4">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                </div>
                                <div className="mx-auto bg-slate-50 px-4 py-1 rounded-full text-[10px] text-slate-400 font-mono border border-slate-100">
                                    hillscare.health/hospital/dashboard
                                </div>
                            </div>

                            {/* Dashboard Mockup Component */}
                            <div className="bg-slate-50 rounded-[2rem] h-[500px] overflow-hidden border border-slate-100 flex relative group cursor-pointer shadow-inner">
                                {/* Sidebar Mock */}
                                <div className="w-20 bg-white border-r border-slate-100 p-4 flex flex-col items-center gap-6">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                                        <Hospital className="w-6 h-6" />
                                    </div>
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-lg bg-slate-100/60"></div>
                                    ))}
                                </div>

                                {/* Content Mock */}
                                <div className="flex-1 p-8 space-y-6">
                                    <div className="flex justify-between items-end mb-8">
                                        <div className="space-y-2">
                                            <div className="h-4 w-32 bg-slate-200 rounded-full"></div>
                                            <div className="h-8 w-48 bg-slate-200/50 rounded-full"></div>
                                        </div>
                                        <div className="h-12 w-12 rounded-full bg-primary/10 border border-primary/5"></div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="h-24 bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                                            <div className="h-3 w-12 bg-slate-100 rounded mb-2"></div>
                                            <div className="h-6 w-20 bg-slate-100/50 rounded"></div>
                                        </div>
                                        <div className="h-24 bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                                            <div className="h-3 w-12 bg-slate-100 rounded mb-2"></div>
                                            <div className="h-6 w-20 bg-slate-100/50 rounded"></div>
                                        </div>
                                        <div className="h-24 bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                                            <div className="h-3 w-12 bg-slate-100 rounded mb-2"></div>
                                            <div className="h-6 w-20 bg-slate-100/50 rounded"></div>
                                        </div>
                                    </div>

                                    <div className="flex-1 bg-white rounded-3xl border border-slate-100 shadow-sm p-6 overflow-hidden">
                                        <div className="space-y-4">
                                            {[1, 2, 3, 4].map(i => (
                                                <div key={i} className="flex gap-4 items-center">
                                                    <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100"></div>
                                                    <div className="flex-1 space-y-2">
                                                        <div className="h-3 w-1/3 bg-slate-100 rounded"></div>
                                                        <div className="h-2 w-1/4 bg-slate-50 rounded"></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Overlay on Hover */}
                                <div className="absolute inset-0 bg-primary/30 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                                    <Link href="/hospitals/dashboard" className="px-8 py-4 bg-white text-primary rounded-2xl font-black shadow-2xl scale-90 group-hover:scale-100 transition-all duration-500 border border-primary/10">
                                        PREVIEW LIVE SYSTEM
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Floating elements */}
                        <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl border border-slate-200 shadow-2xl flex items-center gap-4 animate-bounce-slow">
                            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-500 border border-green-100 shadow-inner">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System Status</div>
                                <div className="text-sm font-black text-slate-900 uppercase">Operational</div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Stats */}
                <div className="mt-32 pt-16 border-t border-slate-100 w-full grid grid-cols-2 md:grid-cols-4 gap-12 text-center opacity-60">
                    <StatItem label="Active Hospitals" value="150+" />
                    <StatItem label="Healthcare Pros" value="2,400+" />
                    <StatItem label="Uptime Record" value="99.99%" />
                    <StatItem label="Data Security" value="AES-256" />
                </div>
            </main>

            {/* Footer */}
            <footer className="w-full py-12 px-6 bg-white text-center text-sm text-slate-500 font-medium border-t border-slate-100">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <p>© 2026 HillsCare Solutions. For demonstration purposes only.</p>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:text-primary transition-colors">Documentation Hub</Link>
                        <Link href="#" className="hover:text-primary transition-colors">HillsCare Support</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}

function FeatureItem({ icon: Icon, title, desc }: { icon: any; title: string, desc: string }) {
    return (
        <div className="space-y-2">
            <div className="text-primary group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-black text-slate-900 text-sm uppercase tracking-tight">{title}</h3>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">{desc}</p>
        </div>
    );
}

function StatItem({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</div>
            <div className="text-3xl font-black text-slate-900">{value}</div>
        </div>
    );
}
