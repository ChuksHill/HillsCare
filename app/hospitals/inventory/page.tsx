"use client";
import React, { useState } from "react";
import {
    Search,
    Menu,
    Plus,
    Filter,
    MoreVertical,
    Package,
    Store,
    AlertTriangle,
    CheckCircle2,
    Clock,
    ArrowUpRight,
    ArrowDownLeft,
    Box,
    FileText,
    Activity
} from "lucide-react";
import HospitalSidebar from "@/components/HospitalSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

// ==================== TYPES ====================
interface InventoryItem {
    id: string;
    name: string;
    category: "Medicine" | "Equipment" | "Supplies";
    stock: number;
    unit: string;
    status: "In Stock" | "Low Stock" | "Out of Stock";
    expiryDate?: string;
    price: number;
}

// ==================== MOCK DATA ====================
const INVENTORY: InventoryItem[] = [
    { id: "INV-001", name: "Paracetamol 500mg", category: "Medicine", stock: 1200, unit: "Tablets", status: "In Stock", expiryDate: "2025-12-30", price: 0.10 },
    { id: "INV-002", name: "Surgical Masks", category: "Supplies", stock: 50, unit: "Boxes", status: "Low Stock", expiryDate: "2026-06-15", price: 5.00 },
    { id: "INV-003", name: "Ventilator Pro-X", category: "Equipment", stock: 5, unit: "Units", status: "In Stock", price: 15000 },
    { id: "INV-004", name: "Insulin Glargine", category: "Medicine", stock: 0, unit: "Vials", status: "Out of Stock", expiryDate: "2024-05-20", price: 25.00 },
    { id: "INV-005", name: "Latex Gloves (M)", category: "Supplies", stock: 200, unit: "Boxes", status: "In Stock", expiryDate: "2027-01-10", price: 8.50 },
];

// ==================== MAIN PAGE ====================
export default function InventoryPage() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredInventory = INVENTORY.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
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
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">Inventory</h1>
                        </div>
                        <p className="text-muted-foreground ml-10 lg:ml-0">Keep track of medical supplies, equipment, and medicines</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Add Item
                        </button>
                        <ThemeToggle />
                    </div>
                </header>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                    <div className="bg-background rounded-3xl p-6 border border-border flex items-center gap-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
                            <Package className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Total Items</p>
                            <p className="text-2xl font-black">{INVENTORY.length}</p>
                        </div>
                    </div>
                    <div className="bg-background rounded-3xl p-6 border border-border flex items-center gap-4">
                        <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
                            <AlertTriangle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Low Stock</p>
                            <p className="text-2xl font-black">2</p>
                        </div>
                    </div>
                    <div className="bg-background rounded-3xl p-6 border border-border flex items-center gap-4">
                        <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
                            <Box className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Out of Stock</p>
                            <p className="text-2xl font-black">1</p>
                        </div>
                    </div>
                </div>

                {/* Search & Table */}
                <div className="bg-background rounded-3xl border border-border overflow-hidden">
                    <div className="p-6 border-b border-border flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search inventory..."
                                className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors">
                            <Filter className="w-4 h-4 text-muted-foreground" />
                            Category
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-muted/30 text-muted-foreground text-[10px] uppercase font-bold tracking-widest border-b border-border">
                                    <th className="px-6 py-4">Item Name</th>
                                    <th className="px-6 py-4">Category</th>
                                    <th className="px-6 py-4">Stock Level</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Expiry</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {filteredInventory.map((item) => (
                                    <tr key={item.id} className="group hover:bg-muted/20 transition-colors">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                                    {item.category === "Medicine" ? <Activity className="w-5 h-5" /> :
                                                        item.category === "Equipment" ? <Activity className="w-5 h-5" /> :
                                                            <Store className="w-5 h-5" />}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-foreground">{item.name}</p>
                                                    <p className="text-[10px] text-muted-foreground uppercase">{item.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className="text-sm font-medium text-foreground">{item.category}</span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-sm font-black text-foreground">{item.stock} <span className="text-[10px] font-medium text-muted-foreground">{item.unit}</span></p>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider
                                                ${item.status === 'In Stock' ? 'text-green-600 bg-green-50' :
                                                    item.status === 'Low Stock' ? 'text-orange-600 bg-orange-50' :
                                                        'text-red-600 bg-red-50'}
                                            `}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-sm font-medium text-foreground">{item.expiryDate || 'N/A'}</p>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                                <MoreVertical className="w-4 h-4 text-muted-foreground" />
                                            </button>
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
