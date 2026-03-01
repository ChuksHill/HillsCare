"use client";
import React, { useState, useMemo } from 'react';

// ==================== TYPES ====================
interface Staff {
  id: number;
  name: string;
  role: string;
  department: string;
  shift: 'morning' | 'afternoon' | 'night';
  status: 'on-duty' | 'off-duty' | 'on-break';
  efficiency: number;
  image: string;
}

// ==================== MOCK DATA ====================
const STAFF_DATA: Staff[] = [
  { id: 1, name: "Dr. Sarah Chen", role: "Chief Cardiologist", department: "Cardiology", shift: "morning", status: "on-duty", efficiency: 98, image: "👨‍⚕️" },
  { id: 2, name: "Dr. James Wilson", role: "Emergency Lead", department: "ER", shift: "night", status: "on-duty", efficiency: 94, image: "👨‍⚕️" },
  { id: 3, name: "Nurse Emily Blunt", role: "Senior Nurse", department: "ICU", shift: "morning", status: "on-break", efficiency: 100, image: "👩‍⚕️" },
  { id: 4, name: "Dr. Michael Ross", role: "Pediatrician", department: "Pediatrics", shift: "afternoon", status: "off-duty", efficiency: 92, image: "👨‍⚕️" },
  { id: 5, name: "Dr. Lisa Wong", role: "Neurosurgeon", department: "Surgery", shift: "afternoon", status: "on-duty", efficiency: 96, image: "👩‍⚕️" },
  { id: 6, name: "Dr. Robert Fox", role: "Trauma Specialist", department: "ER", shift: "morning", status: "off-duty", efficiency: 89, image: "👨‍⚕️" }
];

// ==================== SUB-COMPONENTS ====================

const StaffCard = ({ staff }: { staff: Staff }) => {
  const statusColors = {
    'on-duty': 'bg-green-500',
    'off-duty': 'bg-red-500',
    'on-break': 'bg-yellow-500'
  };

  return (
    <div className="bg-background border border-border rounded-2xl p-4 shadow-sm hover:shadow-md transition-all group">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-2xl relative">
          {staff.image}
          <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background ${statusColors[staff.status]}`} />
        </div>
        <div>
          <h4 className="font-bold text-foreground text-sm group-hover:text-primary transition-colors">{staff.name}</h4>
          <p className="text-xs text-muted-foreground">{staff.role}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-muted/30 rounded-lg p-2">
          <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Department</p>
          <p className="text-xs font-semibold text-foreground">{staff.department}</p>
        </div>
        <div className="bg-muted/30 rounded-lg p-2">
          <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Shift</p>
          <p className="text-xs font-semibold text-foreground capitalize">{staff.shift}</p>
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-[10px] font-bold">
          <span className="text-muted-foreground">EFFICIENCY</span>
          <span className="text-primary">{staff.efficiency}%</span>
        </div>
        <div className="h-1.5 bg-muted rounded-full">
          <div className="h-full bg-primary rounded-full" style={{ width: `${staff.efficiency}%` }} />
        </div>
      </div>
    </div>
  );
};

// ==================== MAIN COMPONENT ====================
export default function StaffManagement() {
  const [filter, setFilter] = useState('all');

  const filteredStaff = useMemo(() => {
    if (filter === 'all') return STAFF_DATA;
    return STAFF_DATA.filter(s => s.status === filter);
  }, [filter]);

  return (
    <div className="min-h-screen bg-background text-foreground bg-linear-to-b from-background to-muted/20">
      <main className="max-w-[1920px] mx-auto p-4 lg:p-6 xl:p-8">

        {/* Branding/Breadcrumbs */}
        <div className="mb-8 p-6 bg-background border border-border rounded-3xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-foreground mb-1">Staff Management</h1>
            <p className="text-muted-foreground font-medium">Coordinate and track clinical personnel across the network</p>
          </div>
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-bold hover:shadow-lg transition-all">
            Schedule New Shift
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          {['all', 'on-duty', 'on-break', 'off-duty'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all uppercase tracking-wider ${filter === f
                  ? 'bg-primary border-primary text-primary-foreground shadow-md'
                  : 'bg-background border-border text-muted-foreground hover:border-primary/50'
                }`}
            >
              {f.replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Staff Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-6">
          {filteredStaff.map(staff => (
            <StaffCard key={staff.id} staff={staff} />
          ))}

          {/* Add Placeholder */}
          <div className="border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center p-8 opacity-40 hover:opacity-100 hover:border-primary transition-all cursor-pointer">
            <span className="text-4xl mb-2">➕</span>
            <span className="text-xs font-bold">Add Staff</span>
          </div>
        </div>

        {/* Quick Insights */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-background border border-border rounded-3xl p-6 shadow-sm">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-4">Shift Coverage</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center text-xl font-bold">M</div>
                <div className="flex-1">
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Morning Shift</span>
                    <span>124 Personnel</span>
                  </div>
                  <div className="h-1 bg-muted rounded-full"><div className="h-full bg-blue-500 w-[85%]" /></div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-2xl flex items-center justify-center text-xl font-bold">A</div>
                <div className="flex-1">
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Afternoon Shift</span>
                    <span>98 Personnel</span>
                  </div>
                  <div className="h-1 bg-muted rounded-full"><div className="h-full bg-orange-500 w-[65%]" /></div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-500/10 text-indigo-500 rounded-2xl flex items-center justify-center text-xl font-bold">N</div>
                <div className="flex-1">
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Night Shift</span>
                    <span>42 Personnel</span>
                  </div>
                  <div className="h-1 bg-muted rounded-full"><div className="h-full bg-indigo-500 w-[40%]" /></div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 bg-primary rounded-3xl p-8 text-primary-foreground shadow-xl flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h2 className="text-2xl font-black mb-2">Optimize Your Workforce</h2>
              <p className="opacity-80 font-medium mb-6">Our AI-driven insight suggests reallocating 3 staff members from Pediatrics to ER for the upcoming morning shift based on predicted admission spikes.</p>
              <button className="px-8 py-4 bg-white text-primary rounded-xl font-black shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                Review AI Suggestion
              </button>
            </div>
            <div className="w-48 h-48 bg-white/10 rounded-full flex items-center justify-center border-4 border-white/20">
              <div className="text-center">
                <p className="text-4xl font-black mb-1">84%</p>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Efficiency</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
