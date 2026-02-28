"use client";
import { useState } from 'react';

type HospitalStatus = "optimal" | "stable" | "warning" | "critical";
type AlertType = "critical" | "warning" | "info";
type ViewMode = "grid" | "list";
type SortBy = "name" | "occupancy" | "revenue" | "beds";
type TimeRange = "realtime" | "today" | "week" | "month";

type HospitalAlert = {
  type: AlertType;
  message: string;
  time: string;
};

type Hospital = {
  id: number;
  name: string;
  type: string;
  beds: number;
  occupancy: number;
  revenue: number;
  patients: number;
  staff: number;
  erWaitTime: number;
  incidents: number;
  status: HospitalStatus;
  lastUpdated: string;
  location: string;
  departments: string[];
  alerts: HospitalAlert[];
};

// Mock data for hospitals
const hospitals: Hospital[] = [
  {
    id: 1,
    name: "Memorial Central Hospital",
    type: "Tertiary Care",
    beds: 450,
    occupancy: 87,
    revenue: 1240000,
    patients: 382,
    staff: 1240,
    erWaitTime: 24,
    incidents: 2,
    status: "optimal",
    lastUpdated: "2 min ago",
    location: "Downtown",
    departments: ["Emergency", "Cardiology", "Oncology", "Pediatrics"],
    alerts: [
      { type: "warning", message: "ICU occupancy at 92%", time: "15m" },
      { type: "info", message: "Staff shift change in 2h", time: "2h" }
    ]
  },
  {
    id: 2,
    name: "St. Mary's Medical Center",
    type: "Regional Hospital",
    beds: 320,
    occupancy: 79,
    revenue: 890000,
    patients: 253,
    staff: 980,
    erWaitTime: 18,
    incidents: 0,
    status: "stable",
    lastUpdated: "5 min ago",
    location: "Westside",
    departments: ["Emergency", "Maternity", "Surgery", "ICU"],
    alerts: []
  },
  {
    id: 3,
    name: "Children's Health Institute",
    type: "Specialty Pediatric",
    beds: 280,
    occupancy: 92,
    revenue: 1120000,
    patients: 258,
    staff: 1150,
    erWaitTime: 32,
    incidents: 1,
    status: "critical",
    lastUpdated: "1 min ago",
    location: "Eastside",
    departments: ["PICU", "NICU", "Emergency", "Cardiology"],
    alerts: [
      { type: "critical", message: "PICU at full capacity", time: "5m" },
      { type: "warning", message: "Ventilator shortage", time: "1h" }
    ]
  },
  {
    id: 4,
    name: "University Medical Center",
    type: "Teaching Hospital",
    beds: 680,
    occupancy: 81,
    revenue: 2100000,
    patients: 551,
    staff: 2100,
    erWaitTime: 28,
    incidents: 3,
    status: "warning",
    lastUpdated: "3 min ago",
    location: "University District",
    departments: ["Emergency", "Trauma", "Research", "Transplant"],
    alerts: [
      { type: "warning", message: "Lab results delayed", time: "25m" },
      { type: "info", message: "New residents onboarding", time: "3h" }
    ]
  },
  {
    id: 5,
    name: "Community Health Plus",
    type: "Community Hospital",
    beds: 180,
    occupancy: 76,
    revenue: 520000,
    patients: 137,
    staff: 420,
    erWaitTime: 15,
    incidents: 0,
    status: "stable",
    lastUpdated: "10 min ago",
    location: "Northside",
    departments: ["Emergency", "Family Medicine", "Pharmacy"],
    alerts: []
  },
  {
    id: 6,
    name: "Specialty Surgical Center",
    type: "Surgical Hospital",
    beds: 120,
    occupancy: 94,
    revenue: 780000,
    patients: 113,
    staff: 380,
    erWaitTime: 0,
    incidents: 1,
    status: "critical",
    lastUpdated: "2 min ago",
    location: "Medical District",
    departments: ["Surgery", "Recovery", "ICU"],
    alerts: [
      { type: "critical", message: "OR schedule overload", time: "10m" }
    ]
  }
];

// Regional data
const regions = [
  { name: "Downtown", hospitals: 12, beds: 2450, occupancy: 84 },
  { name: "Westside", hospitals: 8, beds: 1680, occupancy: 79 },
  { name: "Eastside", hospitals: 10, beds: 1920, occupancy: 88 },
  { name: "Northside", hospitals: 6, beds: 980, occupancy: 73 },
  { name: "Medical District", hospitals: 15, beds: 3200, occupancy: 86 }
];

// System metrics
const systemMetrics = {
  apiLatency: 124,
  uptime: 99.98,
  activeUsers: 847,
  pendingTasks: 23,
  integrations: 156,
  dataSync: "optimal"
};

export default function HospitalManagementPage() {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<"all" | HospitalStatus>("all");
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const [timeRange, setTimeRange] = useState<TimeRange>("realtime");

  // Filter hospitals based on search, region, and status
  const filteredHospitals = hospitals.filter(hospital => {
    const matchesSearch = hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         hospital.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "all" || hospital.status === selectedStatus;
    const matchesRegion = selectedRegion === "all" || hospital.location === selectedRegion;
    return matchesSearch && matchesStatus && matchesRegion;
  });

  // Sort hospitals
  const sortedHospitals = [...filteredHospitals].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "occupancy") return b.occupancy - a.occupancy;
    if (sortBy === "revenue") return b.revenue - a.revenue;
    if (sortBy === "beds") return b.beds - a.beds;
    return 0;
  });

  // Calculate summary stats
  const totalBeds = hospitals.reduce((sum, h) => sum + h.beds, 0);
  const totalPatients = hospitals.reduce((sum, h) => sum + h.patients, 0);
  const totalRevenue = hospitals.reduce((sum, h) => sum + h.revenue, 0);
  const avgOccupancy = hospitals.reduce((sum, h) => sum + h.occupancy, 0) / hospitals.length;
  const criticalHospitals = hospitals.filter(h => h.status === "critical").length;
  const warningHospitals = hospitals.filter(h => h.status === "warning").length;

  const getStatusColor = (status: HospitalStatus) => {
    switch(status) {
      case 'optimal': return 'border-l-4 border-l-green-500';
      case 'stable': return 'border-l-4 border-l-blue-500';
      case 'warning': return 'border-l-4 border-l-yellow-500';
      case 'critical': return 'border-l-4 border-l-red-500';
      default: return 'border-l-4 border-l-gray-500';
    }
  };

  const getStatusBadge = (status: HospitalStatus) => {
    switch(status) {
      case 'optimal': return 'bg-green-100 text-green-700';
      case 'stable': return 'bg-blue-100 text-blue-700';
      case 'warning': return 'bg-yellow-100 text-yellow-700';
      case 'critical': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      {/* Header Section */}
      <section className="mb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-sm font-semibold text-blue-600 tracking-wider mb-2">
              SAAS ADMIN PORTAL
            </p>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Hospital Network Management
            </h1>
            <p className="text-slate-600">
              Real-time monitoring and management across {hospitals.length} healthcare facilities
            </p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold 
                             hover:bg-blue-700 transform hover:-translate-y-0.5 transition-all
                             shadow-lg hover:shadow-xl flex items-center gap-2">
              <span>➕</span>
              Add Hospital
            </button>
            <button className="px-6 py-3 bg-white text-slate-700 rounded-xl font-semibold 
                             border border-slate-200 hover:bg-slate-50 
                             transform hover:-translate-y-0.5 transition-all flex items-center gap-2">
              <span>📊</span>
              Generate Report
            </button>
            <button className="w-12 h-12 bg-white rounded-xl border border-slate-200 
                             hover:bg-slate-50 transition-all relative flex items-center justify-center">
              <span className="text-xl">🔔</span>
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white 
                           text-xs rounded-full flex items-center justify-center">
                {criticalHospitals + warningHospitals}
              </span>
            </button>
          </div>
        </div>

        {/* System Status Bar */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 
                      flex flex-wrap gap-8">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-slate-500 uppercase tracking-wider">System Health</span>
            <span className="text-base font-semibold text-green-600 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              {systemMetrics.uptime}% Uptime
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-slate-500 uppercase tracking-wider">API Latency</span>
            <span className="text-base font-semibold text-slate-900">{systemMetrics.apiLatency}ms</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Active Users</span>
            <span className="text-base font-semibold text-slate-900">{systemMetrics.activeUsers}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Integrations</span>
            <span className="text-base font-semibold text-slate-900">{systemMetrics.integrations}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Data Sync</span>
            <span className="text-base font-semibold text-blue-600">{systemMetrics.dataSync}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Pending Tasks</span>
            <span className="text-base font-semibold text-yellow-600">{systemMetrics.pendingTasks}</span>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-6 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 
                      hover:shadow-md transition-all flex gap-3">
          <span className="text-2xl">🏥</span>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Total Hospitals</p>
            <h2 className="text-2xl font-bold text-slate-900">{hospitals.length}</h2>
            <span className="text-xs text-green-600">↑ 2 this month</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 
                      hover:shadow-md transition-all flex gap-3">
          <span className="text-2xl">🛏️</span>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Total Beds</p>
            <h2 className="text-2xl font-bold text-slate-900">{totalBeds.toLocaleString()}</h2>
            <span className="text-xs text-green-600">↑ 5.2% capacity</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 
                      hover:shadow-md transition-all flex gap-3">
          <span className="text-2xl">👥</span>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Active Patients</p>
            <h2 className="text-2xl font-bold text-slate-900">{totalPatients.toLocaleString()}</h2>
            <span className="text-xs text-slate-600">{avgOccupancy.toFixed(1)}% occupancy</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 
                      hover:shadow-md transition-all flex gap-3">
          <span className="text-2xl">💰</span>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Total Revenue</p>
            <h2 className="text-2xl font-bold text-slate-900">${(totalRevenue / 1000000).toFixed(1)}M</h2>
            <span className="text-xs text-green-600">↑ 12.4% vs last month</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 
                      hover:shadow-md transition-all flex gap-3 bg-gradient-to-r from-red-50 to-red-100">
          <span className="text-2xl">⚠️</span>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Critical Alerts</p>
            <h2 className="text-2xl font-bold text-slate-900">{criticalHospitals + warningHospitals}</h2>
            <span className="text-xs text-red-600">{criticalHospitals} critical</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 
                      hover:shadow-md transition-all flex gap-3">
          <span className="text-2xl">⏱️</span>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Avg ER Wait</p>
            <h2 className="text-2xl font-bold text-slate-900">23 min</h2>
            <span className="text-xs text-red-600">↑ 4 min</span>
          </div>
        </div>
      </section>

      {/* Regional Overview */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Regional Performance</h3>
          <select 
            className="px-4 py-2 border border-slate-200 rounded-lg bg-white text-slate-700 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as TimeRange)}
          >
            <option value="realtime">Real-time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
        <div className="grid grid-cols-5 gap-4">
          {regions.map(region => (
            <div 
              key={region.name} 
              className={`p-4 rounded-xl cursor-pointer transition-all
                        ${selectedRegion === region.name 
                          ? 'bg-blue-50 border-2 border-blue-500' 
                          : 'bg-slate-50 border-2 border-transparent hover:bg-slate-100'}`}
              onClick={() => setSelectedRegion(region.name === selectedRegion ? 'all' : region.name)}
            >
              <h4 className="font-semibold text-slate-900 mb-2">{region.name}</h4>
              <div className="flex gap-3 text-sm text-slate-600 mb-3">
                <span>{region.hospitals} hospitals</span>
                <span>{region.beds} beds</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${region.occupancy}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-blue-600">{region.occupancy}%</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filters and Search */}
      <section className="flex gap-4 mb-8 flex-wrap">
        <div className="flex-1 min-w-[300px] flex items-center gap-2 bg-white 
                      border border-slate-200 rounded-xl px-4">
          <span className="text-slate-400">🔍</span>
          <input
            type="text"
            placeholder="Search hospitals by name or location..."
            className="flex-1 py-3 outline-none text-slate-700"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              className="text-slate-400 hover:text-slate-600"
              onClick={() => setSearchQuery('')}
            >
              ✕
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <select 
            className="px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-700 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as "all" | HospitalStatus)}
          >
            <option value="all">All Status</option>
            <option value="optimal">Optimal</option>
            <option value="stable">Stable</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
          </select>
          <select 
            className="px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-700 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
          >
            <option value="name">Sort by Name</option>
            <option value="occupancy">Sort by Occupancy</option>
            <option value="revenue">Sort by Revenue</option>
            <option value="beds">Sort by Beds</option>
          </select>
          <div className="flex bg-white border border-slate-200 rounded-xl overflow-hidden">
            <button 
              className={`px-4 py-3 font-medium transition-all
                        ${viewMode === 'grid' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-white text-slate-600 hover:bg-slate-50'}`}
              onClick={() => setViewMode('grid')}
            >
              ⊞ Grid
            </button>
            <button 
              className={`px-4 py-3 font-medium transition-all
                        ${viewMode === 'list' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-white text-slate-600 hover:bg-slate-50'}`}
              onClick={() => setViewMode('list')}
            >
              ≡ List
            </button>
          </div>
        </div>
      </section>

      {/* Hospitals Grid/List View */}
      <section className={`grid ${viewMode === 'grid' ? 'grid-cols-3' : 'grid-cols-1'} gap-6 mb-8`}>
        {sortedHospitals.map(hospital => (
          <div 
            key={hospital.id} 
            className={`bg-white rounded-2xl p-6 shadow-sm border border-slate-200 
                      hover:shadow-xl transform hover:-translate-y-1 transition-all 
                      cursor-pointer ${getStatusColor(hospital.status)}`}
            onClick={() => setSelectedHospital(hospital)}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${
                  hospital.status === 'critical' ? 'bg-red-500 animate-pulse' :
                  hospital.status === 'warning' ? 'bg-yellow-500' :
                  hospital.status === 'optimal' ? 'bg-green-500' : 'bg-blue-500'
                }`} />
                <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                  {hospital.type}
                </span>
              </div>
              <span className="text-xs text-slate-400">{hospital.lastUpdated}</span>
            </div>
            
            <h3 className="text-lg font-bold text-slate-900 mb-1">{hospital.name}</h3>
            <p className="text-sm text-slate-600 mb-4">{hospital.location}</p>
            
            <div className="grid grid-cols-4 gap-3 mb-4">
              <div>
                <p className="text-xs text-slate-500">Beds</p>
                <p className="text-sm font-semibold text-slate-900">{hospital.beds}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Occupancy</p>
                <p className="text-sm font-semibold text-slate-900">{hospital.occupancy}%</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Patients</p>
                <p className="text-sm font-semibold text-slate-900">{hospital.patients}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Staff</p>
                <p className="text-sm font-semibold text-slate-900">{hospital.staff}</p>
              </div>
            </div>

            <div className="h-1.5 bg-slate-100 rounded-full mb-4 overflow-hidden">
              <div 
                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                style={{ width: `${hospital.occupancy}%` }}
              />
            </div>

            <div className="flex gap-3 mb-4">
              <span className="text-xs text-slate-600 flex items-center gap-1">
                <span>⏱️</span> ER: {hospital.erWaitTime}min
              </span>
              <span className="text-xs text-slate-600 flex items-center gap-1">
                <span>💰</span> ${(hospital.revenue / 1000000).toFixed(1)}M
              </span>
            </div>

            {hospital.alerts.length > 0 && (
              <div className="bg-slate-50 rounded-lg p-3 mb-4">
                {hospital.alerts.slice(0, 2).map((alert, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs mb-1 last:mb-0">
                    <span>
                      {alert.type === 'critical' ? '🔴' : 
                       alert.type === 'warning' ? '🟡' : '🔵'}
                    </span>
                    <span className="flex-1 text-slate-700">{alert.message}</span>
                    <span className="text-slate-400">{alert.time}</span>
                  </div>
                ))}
                {hospital.alerts.length > 2 && (
                  <p className="text-xs text-blue-600 text-center mt-1">
                    +{hospital.alerts.length - 2} more alerts
                  </p>
                )}
              </div>
            )}

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg 
                               text-sm font-medium hover:bg-slate-200 transition-colors">
                View Details
              </button>
              <button className="w-10 h-9 bg-slate-100 text-slate-700 rounded-lg 
                               hover:bg-slate-200 transition-colors flex items-center justify-center">
                📊
              </button>
              <button className="w-10 h-9 bg-slate-100 text-slate-700 rounded-lg 
                               hover:bg-slate-200 transition-colors flex items-center justify-center">
                ⚙️
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Hospital Detail Modal */}
      {selectedHospital && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-[90%] max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 
                          flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">{selectedHospital.name}</h2>
              <button 
                className="w-10 h-10 rounded-lg hover:bg-slate-100 transition-colors 
                         flex items-center justify-center text-slate-600"
                onClick={() => setSelectedHospital(null)}
              >
                ✕
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                {/* Hospital Information */}
                <div className="bg-slate-50 rounded-xl p-4">
                  <h4 className="font-semibold text-slate-900 mb-3">Hospital Information</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600">Type:</span>
                      <strong className="text-slate-900">{selectedHospital.type}</strong>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600">Location:</span>
                      <strong className="text-slate-900">{selectedHospital.location}</strong>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600">Status:</span>
                      <strong className={`px-2 py-1 rounded-full text-xs ${getStatusBadge(selectedHospital.status)}`}>
                        {selectedHospital.status.toUpperCase()}
                      </strong>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-slate-600">Last Updated:</span>
                      <strong className="text-slate-900">{selectedHospital.lastUpdated}</strong>
                    </div>
                  </div>
                </div>

                {/* Capacity Metrics */}
                <div className="bg-slate-50 rounded-xl p-4">
                  <h4 className="font-semibold text-slate-900 mb-3">Capacity Metrics</h4>
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm text-slate-600">Bed Occupancy</span>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600 rounded-full" 
                               style={{ width: `${selectedHospital.occupancy}%` }} />
                        </div>
                        <span className="text-sm font-semibold text-slate-900">{selectedHospital.occupancy}%</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-slate-600">Staff Utilization</span>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: '78%' }} />
                        </div>
                        <span className="text-sm font-semibold text-slate-900">78%</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-slate-600">Equipment Usage</span>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-500 rounded-full" style={{ width: '82%' }} />
                        </div>
                        <span className="text-sm font-semibold text-slate-900">82%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Financial Overview */}
                <div className="bg-slate-50 rounded-xl p-4">
                  <h4 className="font-semibold text-slate-900 mb-3">Financial Overview</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white rounded-lg p-3 text-center">
                      <span className="text-xs text-slate-500 block mb-1">Monthly Revenue</span>
                      <strong className="text-sm text-slate-900">${(selectedHospital.revenue / 1000).toFixed(0)}k</strong>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center">
                      <span className="text-xs text-slate-500 block mb-1">Insurance Claims</span>
                      <strong className="text-sm text-slate-900">$842k</strong>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center">
                      <span className="text-xs text-slate-500 block mb-1">Pending Payments</span>
                      <strong className="text-sm text-slate-900">$124k</strong>
                    </div>
                  </div>
                </div>

                {/* Departments */}
                <div className="bg-slate-50 rounded-xl p-4">
                  <h4 className="font-semibold text-slate-900 mb-3">Departments</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedHospital.departments.map(dept => (
                      <span key={dept} className="px-3 py-1 bg-white text-slate-700 
                                               rounded-full text-xs border border-slate-200">
                        {dept}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Active Alerts */}
                <div className="col-span-2 bg-slate-50 rounded-xl p-4">
                  <h4 className="font-semibold text-slate-900 mb-3">Active Alerts</h4>
                  <div className="space-y-2">
                    {selectedHospital.alerts.map((alert, idx) => (
                      <div key={idx} className={`flex items-center gap-3 p-3 bg-white rounded-lg
                                               ${alert.type === 'critical' ? 'border-l-4 border-l-red-500' :
                                                 alert.type === 'warning' ? 'border-l-4 border-l-yellow-500' :
                                                 'border-l-4 border-l-blue-500'}`}>
                        <span>
                          {alert.type === 'critical' ? '🔴' : 
                           alert.type === 'warning' ? '🟡' : '🔵'}
                        </span>
                        <span className="flex-1 text-sm text-slate-700">{alert.message}</span>
                        <span className="text-xs text-slate-400">{alert.time}</span>
                        <button className="px-3 py-1 bg-blue-600 text-white text-xs 
                                         rounded-lg hover:bg-blue-700 transition-colors">
                          Resolve
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-6 
                          flex gap-3 justify-end">
              <button className="px-6 py-2 bg-slate-100 text-slate-700 rounded-lg 
                               font-medium hover:bg-slate-200 transition-colors">
                View Full Dashboard
              </button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg 
                               font-medium hover:bg-blue-700 transition-colors">
                Contact Admin
              </button>
              <button className="px-6 py-2 bg-red-600 text-white rounded-lg 
                               font-medium hover:bg-red-700 transition-colors">
                Emergency Override
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
