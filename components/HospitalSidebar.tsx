"use client";
import React from "react";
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
    Activity,
    X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HillsCareLogo from "./HillsCareLogo";

// ==================== TYPES ====================
interface NavItem {
    icon: React.ElementType;
    label: string;
    href: string;
}

const NAV_ITEMS: NavItem[] = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/hospitals/dashboard" },
    { icon: UserRound, label: "Patients", href: "/hospitals/patients" },
    { icon: Calendar, label: "Appointments", href: "/hospitals/appointments" },
    { icon: ClipboardList, label: "Encounters", href: "/hospitals/encounters" },
    { icon: Users, label: "Staff", href: "/hospitals/staff" },
    { icon: Shield, label: "Roles", href: "/hospitals/roles" },
    { icon: Receipt, label: "Billing", href: "/hospitals/billing" },
    { icon: Store, label: "Inventory", href: "/hospitals/inventory" },
    { icon: FileText, label: "Reports", href: "/hospitals/reports" },
    { icon: Settings, label: "Settings", href: "/hospitals/settings" },
];

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function HospitalSidebar({ isOpen, onClose }: SidebarProps) {
    const pathname = usePathname();

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300"
                    onClick={onClose}
                />
            )}

            <aside className={`
                fixed inset-y-0 left-0 z-50 w-64 bg-background border-r border-border transition-transform duration-300 lg:translate-x-0 lg:static
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
            `}>
                <div className="h-full flex flex-col p-6">
                    <div className="flex items-center justify-between mb-10">
                        <Link href="/" className="hover:opacity-80 transition-opacity">
                            <HillsCareLogo />
                        </Link>
                        <button onClick={onClose} className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
                        {NAV_ITEMS.map((item) => {
                            const isActive = pathname === item.href || (item.href !== "/hospitals/dashboard" && pathname.startsWith(item.href));
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`
                                        flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group
                                        ${isActive
                                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                            : "hover:bg-muted text-muted-foreground hover:text-foreground"}
                                    `}
                                >
                                    <item.icon className={`w-5 h-5 ${isActive ? "" : "group-hover:scale-110 transition-transform"}`} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="mt-auto pt-6 border-t border-border">
                        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">
                            <LogOut className="w-5 h-5" />
                            Sign Out
                        </button>
                    </div>
                </div>
            </aside>
            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: hsl(var(--muted-foreground) / 0.2);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: hsl(var(--muted-foreground) / 0.4);
                }
            `}</style>
        </>
    );
}
