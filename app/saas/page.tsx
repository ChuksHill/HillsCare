"use client";
import { useState, useEffect, useMemo, useCallback, memo } from 'react';

// ==================== TYPES & INTERFACES ====================
interface Hospital {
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
  status: 'optimal' | 'stable' | 'warning' | 'critical';
  lastUpdated: string;
  location: string;
  departments: string[];
  alerts: Alert[];
}

interface Alert {
  type: 'critical' | 'warning' | 'info';
  message: string;
  time: string;
}

interface Region {
  name: string;
  hospitals: number;
  beds: number;
  occupancy: number;
}

// ==================== MOCK DATA ====================
const MOCK_HOSPITALS: Hospital[] = [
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

const REGIONS: Region[] = [
  { name: "Downtown", hospitals: 12, beds: 2450, occupancy: 84 },
  { name: "Westside", hospitals: 8, beds: 1680, occupancy: 79 },
  { name: "Eastside", hospitals: 10, beds: 1920, occupancy: 88 },
  { name: "Northside", hospitals: 6, beds: 980, occupancy: 73 },
  { name: "Medical District", hospitals: 15, beds: 3200, occupancy: 86 }
];

// ==================== CUSTOM HOOKS ====================
const useHospitalData = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>(MOCK_HOSPITALS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHospitals(prev => prev.map(h => ({
        ...h,
        occupancy: Math.min(100, Math.max(60, h.occupancy + (Math.random() - 0.5) * 2)),
        patients: Math.round(h.patients + (Math.random() - 0.5) * 5),
        lastUpdated: 'just now'
      })));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return { hospitals, loading, error };
};

// ==================== UTILITY FUNCTIONS ====================
const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1
  }).format(value);
};

const getStatusColor = (status: Hospital['status']): string => {
  const colors = {
    optimal: 'border-l-4 border-l-green-500 bg-gradient-to-r from-green-50 to-white',
    stable: 'border-l-4 border-l-blue-500 bg-gradient-to-r from-blue-50 to-white',
    warning: 'border-l-4 border-l-yellow-500 bg-gradient-to-r from-yellow-50 to-white',
    critical: 'border-l-4 border-l-red-500 bg-gradient-to-r from-red-50 to-white animate-pulse-slow'
  };
  return colors[status];
};

const getStatusBadge = (status: Hospital['status']): string => {
  const badges = {
    optimal: 'bg-green-100 text-green-700 border-green-200',
    stable: 'bg-blue-100 text-blue-700 border-blue-200',
    warning: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    critical: 'bg-red-100 text-red-700 border-red-200'
  };
  return badges[status];
};

// ==================== MEMOIZED COMPONENTS ====================

const SystemStatusBar = memo(() => {
  const metrics = {
    apiLatency: 124,
    uptime: 99.98,
    activeUsers: 847,
    integrations: 156,
    dataSync: 'optimal',
    pendingTasks: 23
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-slate-200 
                    flex flex-wrap gap-6 lg:gap-8 xl:gap-12 items-center justify-between">
      <StatusItem label="System Health" value={`${metrics.uptime}% Uptime`} status="healthy" />
      <StatusItem label="API Latency" value={`${metrics.apiLatency}ms`} />
      <StatusItem label="Active Users" value={metrics.activeUsers.toString()} />
      <StatusItem label="Integrations" value={metrics.integrations.toString()} />
      <StatusItem label="Data Sync" value={metrics.dataSync} status="optimal" />
      <StatusItem label="Pending Tasks" value={metrics.pendingTasks.toString()} status="warning" />
    </div>
  );
});

SystemStatusBar.displayName = 'SystemStatusBar';

const StatusItem = memo(({ label, value, status }: { label: string; value: string; status?: string }) => (
  <div className="flex flex-col">
    <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</span>
    <span className={`text-sm lg:text-base font-semibold flex items-center gap-2
      ${status === 'healthy' ? 'text-green-600' : 
        status === 'warning' ? 'text-yellow-600' : 
        status === 'optimal' ? 'text-blue-600' : 'text-slate-900'}`}>
      {status === 'healthy' && <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />}
      {value}
    </span>
  </div>
));

StatusItem.displayName = 'StatusItem';

const KPICard = memo(({ icon, label, value, trend, trendValue, trendDirection }: any) => (
  <div className="bg-white rounded-xl p-4 lg:p-5 shadow-sm border border-slate-200 
                  hover:shadow-md transition-all duration-200 hover:-translate-y-0.5
                  group cursor-pointer">
    <div className="flex items-start gap-3">
      <span className="text-2xl lg:text-3xl group-hover:scale-110 transition-transform">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs lg:text-sm text-slate-500 uppercase tracking-wider truncate">{label}</p>
        <h2 className="text-xl lg:text-2xl xl:text-3xl font-bold text-slate-900 truncate">{value}</h2>
        {trend && (
          <p className={`text-xs lg:text-sm font-medium flex items-center gap-1
            ${trendDirection === 'up' ? 'text-green-600' : 
              trendDirection === 'down' ? 'text-red-600' : 'text-slate-500'}`}>
            <span>{trendDirection === 'up' ? '↑' : trendDirection === 'down' ? '↓' : '→'}</span>
            {trendValue} {trend}
          </p>
        )}
      </div>
    </div>
  </div>
));

KPICard.displayName = 'KPICard';

const RegionCard = memo(({ region, selected, onClick }: { region: Region; selected: boolean; onClick: () => void }) => (
  <div 
    className={`p-3 lg:p-4 rounded-xl cursor-pointer transition-all duration-200
                ${selected 
                  ? 'bg-blue-50 border-2 border-blue-500 shadow-md scale-[1.02]' 
                  : 'bg-slate-50 border-2 border-transparent hover:bg-slate-100 hover:scale-[1.01]'}`}
    onClick={onClick}
  >
    <h4 className="font-semibold text-slate-900 text-sm lg:text-base mb-1 lg:mb-2">{region.name}</h4>
    <div className="flex gap-2 lg:gap-3 text-xs lg:text-sm text-slate-600 mb-2 lg:mb-3">
      <span>{region.hospitals} hosp</span>
      <span>{region.beds} beds</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 lg:h-2 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${region.occupancy}%` }}
        />
      </div>
      <span className="text-xs font-semibold text-blue-600 min-w-[40px] text-right">
        {region.occupancy}%
      </span>
    </div>
  </div>
));

RegionCard.displayName = 'RegionCard';

const HospitalCard = memo(({ hospital, onClick }: { hospital: Hospital; onClick: () => void }) => {
  const criticalAlerts = hospital.alerts.filter(a => a.type === 'critical').length;
  const warningAlerts = hospital.alerts.filter(a => a.type === 'warning').length;

  return (
    <div 
      className={`bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 xl:p-6 shadow-sm 
                  border border-slate-200 hover:shadow-xl transform hover:-translate-y-1 
                  transition-all duration-300 cursor-pointer group
                  ${getStatusColor(hospital.status)}`}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-2 lg:mb-3">
        <div className="flex items-center gap-1.5 lg:gap-2 flex-wrap">
          <span className={`w-2 h-2 rounded-full ${
            hospital.status === 'critical' ? 'bg-red-500 animate-pulse' :
            hospital.status === 'warning' ? 'bg-yellow-500' :
            hospital.status === 'optimal' ? 'bg-green-500' : 'bg-blue-500'
          }`} />
          <span className="text-xs px-2 py-0.5 lg:px-2.5 lg:py-1 bg-slate-100 text-slate-600 
                         rounded-full border border-slate-200 whitespace-nowrap">
            {hospital.type}
          </span>
          {(criticalAlerts > 0 || warningAlerts > 0) && (
            <span className="text-xs px-2 py-0.5 lg:px-2.5 lg:py-1 bg-red-50 text-red-600 
                           rounded-full border border-red-200 font-medium animate-pulse-slow">
              {criticalAlerts > 0 ? `${criticalAlerts} critical` : `${warningAlerts} warning`}
            </span>
          )}
        </div>
        <span className="text-xs text-slate-400 whitespace-nowrap ml-2">{hospital.lastUpdated}</span>
      </div>
      
      {/* Hospital Info */}
      <h3 className="text-base lg:text-lg font-bold text-slate-900 mb-0.5 truncate">{hospital.name}</h3>
      <p className="text-xs lg:text-sm text-slate-600 mb-3 lg:mb-4 truncate">{hospital.location}</p>
      
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-3 mb-3 lg:mb-4">
        <MetricItem label="Beds" value={hospital.beds} />
        <MetricItem label="Occupancy" value={`${hospital.occupancy}%`} />
        <MetricItem label="Patients" value={hospital.patients} />
        <MetricItem label="Staff" value={hospital.staff.toLocaleString()} />
      </div>

      {/* Progress Bar */}
      <div className="mb-3 lg:mb-4">
        <div className="flex justify-between text-xs text-slate-600 mb-1">
          <span>Capacity</span>
          <span className="font-semibold">{hospital.occupancy}%</span>
        </div>
        <div className="h-1.5 lg:h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${hospital.occupancy}%` }}
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="flex gap-3 lg:gap-4 mb-3 lg:mb-4 text-xs lg:text-sm">
        <span className="text-slate-600 flex items-center gap-1">
          <span className="text-base">⏱️</span> ER: {hospital.erWaitTime}min
        </span>
        <span className="text-slate-600 flex items-center gap-1">
          <span className="text-base">💰</span> {formatCurrency(hospital.revenue)}
        </span>
      </div>

      {/* Alert Preview */}
      {hospital.alerts.length > 0 && (
        <div className="bg-slate-50 rounded-lg p-2 lg:p-3 mb-3 lg:mb-4 border border-slate-200">
          {hospital.alerts.slice(0, 2).map((alert, idx) => (
            <div key={idx} className="flex items-center gap-1.5 lg:gap-2 text-xs mb-1 last:mb-0">
              <span className="text-base">
                {alert.type === 'critical' ? '🔴' : alert.type === 'warning' ? '🟡' : '🔵'}
              </span>
              <span className="flex-1 text-slate-700 truncate">{alert.message}</span>
              <span className="text-slate-400 whitespace-nowrap">{alert.time}</span>
            </div>
          ))}
          {hospital.alerts.length > 2 && (
            <p className="text-xs text-blue-600 text-center mt-1 font-medium">
              +{hospital.alerts.length - 2} more alerts
            </p>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-1.5 lg:gap-2">
        <button className="flex-1 px-3 lg:px-4 py-1.5 lg:py-2 bg-slate-100 text-slate-700 
                         rounded-lg text-xs lg:text-sm font-medium hover:bg-slate-200 
                         transition-colors duration-200">
          View Details
        </button>
        <button className="w-8 h-8 lg:w-9 lg:h-9 bg-slate-100 text-slate-700 rounded-lg 
                         hover:bg-slate-200 transition-colors duration-200 flex items-center justify-center">
          📊
        </button>
        <button className="w-8 h-8 lg:w-9 lg:h-9 bg-slate-100 text-slate-700 rounded-lg 
                         hover:bg-slate-200 transition-colors duration-200 flex items-center justify-center">
          ⚙️
        </button>
      </div>
    </div>
  );
});

HospitalCard.displayName = 'HospitalCard';

const MetricItem = memo(({ label, value }: { label: string; value: string | number }) => (
  <div>
    <p className="text-xs text-slate-500">{label}</p>
    <p className="text-sm lg:text-base font-semibold text-slate-900">{value}</p>
  </div>
));

MetricItem.displayName = 'MetricItem';

// ==================== MAIN COMPONENT ====================
export default function HospitalManagementPage() {
  const { hospitals, loading } = useHospitalData();
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<string>('name');
  const [isFiltersVisible, setIsFiltersVisible] = useState(true);

  // Memoized calculations
  const stats = useMemo(() => ({
    totalBeds: hospitals.reduce((sum, h) => sum + h.beds, 0),
    totalPatients: hospitals.reduce((sum, h) => sum + h.patients, 0),
    totalRevenue: hospitals.reduce((sum, h) => sum + h.revenue, 0),
    avgOccupancy: hospitals.reduce((sum, h) => sum + h.occupancy, 0) / hospitals.length,
    criticalHospitals: hospitals.filter(h => h.status === 'critical').length,
    warningHospitals: hospitals.filter(h => h.status === 'warning').length
  }), [hospitals]);

  // Filter and sort hospitals
  const filteredHospitals = useMemo(() => {
    return hospitals
      .filter(hospital => {
        const matchesSearch = hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             hospital.location.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = selectedStatus === 'all' || hospital.status === selectedStatus;
        const matchesRegion = selectedRegion === 'all' || hospital.location === selectedRegion;
        return matchesSearch && matchesStatus && matchesRegion;
      })
      .sort((a, b) => {
        switch(sortBy) {
          case 'name': return a.name.localeCompare(b.name);
          case 'occupancy': return b.occupancy - a.occupancy;
          case 'revenue': return b.revenue - a.revenue;
          case 'beds': return b.beds - a.beds;
          case 'alerts': return b.alerts.length - a.alerts.length;
          default: return 0;
        }
      });
  }, [hospitals, searchQuery, selectedStatus, selectedRegion, sortBy]);

  // Handlers
  const handleRegionClick = useCallback((regionName: string) => {
    setSelectedRegion(prev => prev === regionName ? 'all' : regionName);
  }, []);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-slate-100">
      <div className="max-w-[1920px] mx-auto p-4 lg:p-6 xl:p-8">
        
        {/* Header */}
        <header className="mb-4 lg:mb-6 xl:mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4 mb-4">
            <div>
              <p className="text-xs lg:text-sm font-semibold text-blue-600 tracking-wider mb-1 lg:mb-2">
                SAAS ADMIN PORTAL
              </p>
              <h1 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-slate-900 mb-1 lg:mb-2">
                Hospital Network Management
              </h1>
              <p className="text-sm lg:text-base text-slate-600">
                Real-time monitoring across {hospitals.length} healthcare facilities
              </p>
            </div>
            
            <div className="flex gap-2 lg:gap-3 flex-wrap">
              <button className="px-4 lg:px-6 py-2 lg:py-3 bg-blue-600 text-white rounded-xl 
                               text-sm lg:text-base font-semibold hover:bg-blue-700 
                               transform hover:-translate-y-0.5 transition-all duration-200
                               shadow-lg hover:shadow-xl flex items-center gap-2">
                <span className="text-base lg:text-lg">➕</span>
                <span className="hidden sm:inline">Add Hospital</span>
              </button>
              <button className="px-4 lg:px-6 py-2 lg:py-3 bg-white text-slate-700 rounded-xl 
                               text-sm lg:text-base font-semibold border border-slate-200 
                               hover:bg-slate-50 transform hover:-translate-y-0.5 
                               transition-all duration-200 flex items-center gap-2">
                <span className="text-base lg:text-lg">📊</span>
                <span className="hidden sm:inline">Export</span>
              </button>
              <button className="w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-xl border border-slate-200 
                               hover:bg-slate-50 transition-all duration-200 relative 
                               flex items-center justify-center">
                <span className="text-lg lg:text-xl">🔔</span>
                {(stats.criticalHospitals + stats.warningHospitals) > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 lg:w-5 lg:h-5 
                                 bg-red-500 text-white text-xs rounded-full 
                                 flex items-center justify-center animate-pulse">
                    {stats.criticalHospitals + stats.warningHospitals}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* System Status */}
          <SystemStatusBar />
        </header>

        {/* KPI Grid */}
        <section className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 lg:gap-4 mb-6 lg:mb-8">
          <KPICard icon="🏥" label="Total Hospitals" value={hospitals.length} 
                  trend="vs last month" trendValue="+2" trendDirection="up" />
          <KPICard icon="🛏️" label="Total Beds" value={stats.totalBeds.toLocaleString()} 
                  trend="capacity" trendValue="+5.2%" trendDirection="up" />
          <KPICard icon="👥" label="Active Patients" value={stats.totalPatients.toLocaleString()} 
                  trend="occupancy" trendValue={`${stats.avgOccupancy.toFixed(1)}%`} />
          <KPICard icon="💰" label="Total Revenue" value={formatCurrency(stats.totalRevenue)} 
                  trend="vs last month" trendValue="+12.4%" trendDirection="up" />
          <KPICard icon="⚠️" label="Critical Alerts" value={stats.criticalHospitals + stats.warningHospitals} 
                  trend="critical" trendValue={stats.criticalHospitals.toString()} trendDirection="up" />
          <KPICard icon="⏱️" label="Avg ER Wait" value="23 min" 
                  trend="vs yesterday" trendValue="+4" trendDirection="down" />
        </section>

        {/* Regional Overview */}
        <section className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-6 shadow-sm border border-slate-200 mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
            <h3 className="text-base lg:text-lg font-semibold text-slate-900">Regional Performance</h3>
            <select 
              className="px-3 lg:px-4 py-1.5 lg:py-2 border border-slate-200 rounded-lg 
                       bg-white text-slate-700 text-sm focus:outline-none 
                       focus:ring-2 focus:ring-blue-500"
              onChange={(e) => {/* Handle time range change */}}
            >
              <option value="realtime">Real-time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 lg:gap-4">
            {REGIONS.map(region => (
              <RegionCard 
                key={region.name}
                region={region}
                selected={selectedRegion === region.name}
                onClick={() => handleRegionClick(region.name)}
              />
            ))}
          </div>
        </section>

        {/* Filters */}
        <section className="mb-6 lg:mb-8">
          <div className="flex flex-col lg:flex-row gap-3 lg:gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 lg:pl-4 flex items-center pointer-events-none">
                <span className="text-slate-400 text-lg">🔍</span>
              </div>
              <input
                type="text"
                placeholder="Search hospitals by name or location..."
                className="w-full pl-10 lg:pl-12 pr-10 py-2.5 lg:py-3 bg-white border border-slate-200 
                         rounded-xl text-sm lg:text-base text-slate-900 placeholder-slate-400
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchQuery}
                onChange={handleSearchChange}
              />
              {searchQuery && (
                <button 
                  className="absolute inset-y-0 right-0 pr-3 lg:pr-4 flex items-center 
                           text-slate-400 hover:text-slate-600"
                  onClick={clearSearch}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Filter Controls */}
            <div className="flex gap-2 lg:gap-3 flex-wrap">
              <select 
                className="px-3 lg:px-4 py-2.5 lg:py-3 border border-slate-200 rounded-xl 
                         bg-white text-slate-700 text-sm lg:text-base focus:outline-none 
                         focus:ring-2 focus:ring-blue-500 min-w-[120px] lg:min-w-[140px]"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="optimal">Optimal</option>
                <option value="stable">Stable</option>
                <option value="warning">Warning</option>
                <option value="critical">Critical</option>
              </select>

              <select 
                className="px-3 lg:px-4 py-2.5 lg:py-3 border border-slate-200 rounded-xl 
                         bg-white text-slate-700 text-sm lg:text-base focus:outline-none 
                         focus:ring-2 focus:ring-blue-500 min-w-[120px] lg:min-w-[140px]"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Sort by Name</option>
                <option value="occupancy">Sort by Occupancy</option>
                <option value="revenue">Sort by Revenue</option>
                <option value="beds">Sort by Beds</option>
                <option value="alerts">Sort by Alerts</option>
              </select>

              <div className="flex bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button 
                  className={`px-3 lg:px-4 py-2.5 lg:py-3 text-sm lg:text-base font-medium 
                            transition-all duration-200
                            ${viewMode === 'grid' 
                              ? 'bg-blue-600 text-white' 
                              : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                  onClick={() => setViewMode('grid')}
                >
                  ⊞ Grid
                </button>
                <button 
                  className={`px-3 lg:px-4 py-2.5 lg:py-3 text-sm lg:text-base font-medium 
                            transition-all duration-200
                            ${viewMode === 'list' 
                              ? 'bg-blue-600 text-white' 
                              : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                  onClick={() => setViewMode('list')}
                >
                  ≡ List
                </button>
              </div>

              <button 
                className="lg:hidden px-4 py-2.5 bg-white border border-slate-200 rounded-xl 
                         text-slate-600 hover:bg-slate-50 transition-colors"
                onClick={() => setIsFiltersVisible(!isFiltersVisible)}
              >
                {isFiltersVisible ? 'Hide Filters' : 'Show Filters'}
              </button>
            </div>
          </div>

          {/* Active Filters */}
          {(selectedStatus !== 'all' || selectedRegion !== 'all' || searchQuery) && (
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="text-xs text-slate-500">Active filters:</span>
              {selectedStatus !== 'all' && (
                <span className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full 
                               border border-blue-200 flex items-center gap-1">
                  Status: {selectedStatus}
                  <button onClick={() => setSelectedStatus('all')} className="hover:text-blue-800">✕</button>
                </span>
              )}
              {selectedRegion !== 'all' && (
                <span className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full 
                               border border-blue-200 flex items-center gap-1">
                  Region: {selectedRegion}
                  <button onClick={() => setSelectedRegion('all')} className="hover:text-blue-800">✕</button>
                </span>
              )}
              {searchQuery && (
                <span className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full 
                               border border-blue-200 flex items-center gap-1">
                  Search: "{searchQuery}"
                  <button onClick={clearSearch} className="hover:text-blue-800">✕</button>
                </span>
              )}
            </div>
          )}
        </section>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-slate-600">
            Showing <span className="font-semibold text-slate-900">{filteredHospitals.length}</span> of{' '}
            <span className="font-semibold text-slate-900">{hospitals.length}</span> hospitals
          </p>
          {loading && <span className="text-sm text-blue-600 animate-pulse">Updating...</span>}
        </div>

        {/* Hospital Grid/List */}
        <section className={`grid ${viewMode === 'grid' 
          ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4' 
          : 'grid-cols-1'} gap-4 lg:gap-6 mb-8`}>
          {filteredHospitals.map(hospital => (
            <HospitalCard 
              key={hospital.id}
              hospital={hospital}
              onClick={() => setSelectedHospital(hospital)}
            />
          ))}
        </section>

        {/* Empty State */}
        {filteredHospitals.length === 0 && (
          <div className="text-center py-12 lg:py-16 bg-white rounded-2xl border border-slate-200">
            <span className="text-4xl lg:text-5xl mb-4 block">🔍</span>
            <h3 className="text-lg lg:text-xl font-semibold text-slate-900 mb-2">No hospitals found</h3>
            <p className="text-sm lg:text-base text-slate-600 mb-4">
              Try adjusting your filters or search criteria
            </p>
            <button 
              className="px-4 lg:px-6 py-2 lg:py-3 bg-blue-600 text-white rounded-xl 
                       text-sm lg:text-base font-semibold hover:bg-blue-700 
                       transition-colors"
              onClick={() => {
                setSearchQuery('');
                setSelectedStatus('all');
                setSelectedRegion('all');
              }}
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Load More (if applicable) */}
        {filteredHospitals.length < hospitals.length && filteredHospitals.length > 0 && (
          <div className="text-center mt-6 lg:mt-8">
            <button className="px-6 lg:px-8 py-2.5 lg:py-3 bg-white border border-slate-200 
                             rounded-xl text-sm lg:text-base font-semibold text-slate-700 
                             hover:bg-slate-50 transition-colors shadow-sm hover:shadow">
              Load More Hospitals
            </button>
          </div>
        )}

        {/* Hospital Detail Modal */}
        {selectedHospital && (
          <HospitalDetailModal 
            hospital={selectedHospital}
            onClose={() => setSelectedHospital(null)}
          />
        )}
      </div>

      <style jsx global>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </main>
  );
}

// ==================== MODAL COMPONENT ====================
const HospitalDetailModal = memo(({ hospital, onClose }: { hospital: Hospital; onClose: () => void }) => {
  // Prevent scroll on mount
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div 
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto 
                   shadow-2xl transform scale-100 animate-in fade-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 p-4 lg:p-6 
                      flex justify-between items-center">
          <div>
            <h2 className="text-xl lg:text-2xl font-bold text-slate-900">{hospital.name}</h2>
            <p className="text-sm text-slate-600">{hospital.location}</p>
          </div>
          <button 
            className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg hover:bg-slate-100 
                     transition-colors flex items-center justify-center text-slate-600"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        
        {/* Modal Body */}
        <div className="p-4 lg:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            
            {/* Hospital Information */}
            <div className="bg-slate-50 rounded-xl p-4 lg:p-5">
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-blue-600">🏥</span> Hospital Information
              </h4>
              <div className="space-y-2">
                <InfoRow label="Type" value={hospital.type} />
                <InfoRow label="Status" value={hospital.status.toUpperCase()} 
                        valueClass={hospital.status === 'critical' ? 'text-red-600 font-bold' : ''} />
                <InfoRow label="Last Updated" value={hospital.lastUpdated} />
                <InfoRow label="Department's" value={`${hospital.departments.length} departments`} />
              </div>
            </div>

            {/* Capacity Metrics */}
            <div className="bg-slate-50 rounded-xl p-4 lg:p-5">
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-blue-600">📊</span> Capacity Metrics
              </h4>
              <div className="space-y-4">
                <MetricBar label="Bed Occupancy" value={hospital.occupancy} color="blue" />
                <MetricBar label="Staff Utilization" value={78} color="green" />
                <MetricBar label="Equipment Usage" value={82} color="yellow" />
                <MetricBar label="ICU Capacity" value={hospital.status === 'critical' ? 95 : 82} color="red" />
              </div>
            </div>

            {/* Financial Overview */}
            <div className="bg-slate-50 rounded-xl p-4 lg:p-5">
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-blue-600">💰</span> Financial Overview
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <StatCard label="Monthly Revenue" value={formatCurrency(hospital.revenue)} />
                <StatCard label="Insurance Claims" value="$842K" />
                <StatCard label="Pending Payments" value="$124K" />
                <StatCard label="YTD Revenue" value={formatCurrency(hospital.revenue * 8)} />
                <StatCard label="Operating Cost" value="$4.2M" />
                <StatCard label="Profit Margin" value="18.4%" />
              </div>
            </div>

            {/* Staff & Resources */}
            <div className="bg-slate-50 rounded-xl p-4 lg:p-5">
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-blue-600">👥</span> Staff & Resources
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <StatCard label="Total Staff" value={hospital.staff.toLocaleString()} />
                <StatCard label="Doctors" value={Math.round(hospital.staff * 0.25).toLocaleString()} />
                <StatCard label="Nurses" value={Math.round(hospital.staff * 0.45).toLocaleString()} />
                <StatCard label="Support" value={Math.round(hospital.staff * 0.3).toLocaleString()} />
                <StatCard label="Available Beds" value={hospital.beds - hospital.patients} />
                <StatCard label="ER Wait Time" value={`${hospital.erWaitTime} min`} />
              </div>
            </div>

            {/* Departments */}
            <div className="bg-slate-50 rounded-xl p-4 lg:p-5">
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-blue-600">🏛️</span> Departments
              </h4>
              <div className="flex flex-wrap gap-2">
                {hospital.departments.map(dept => (
                  <span key={dept} className="px-3 py-1.5 bg-white text-slate-700 
                                           rounded-full text-xs lg:text-sm border border-slate-200
                                           hover:bg-blue-50 hover:border-blue-200 transition-colors">
                    {dept}
                  </span>
                ))}
              </div>
            </div>

            {/* Active Alerts */}
            <div className="bg-slate-50 rounded-xl p-4 lg:p-5 lg:col-span-2">
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-blue-600">⚠️</span> Active Alerts ({hospital.alerts.length})
              </h4>
              <div className="space-y-2">
                {hospital.alerts.map((alert, idx) => (
                  <div key={idx} className={`flex items-center gap-3 p-3 bg-white rounded-lg
                                           border-l-4 ${alert.type === 'critical' ? 'border-l-red-500' :
                                             alert.type === 'warning' ? 'border-l-yellow-500' :
                                             'border-l-blue-500'}`}>
                    <span className="text-lg">
                      {alert.type === 'critical' ? '🔴' : alert.type === 'warning' ? '🟡' : '🔵'}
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

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 lg:p-6 
                      flex flex-col sm:flex-row gap-2 sm:gap-3 justify-end">
          <button className="px-4 lg:px-6 py-2 lg:py-2.5 bg-slate-100 text-slate-700 
                           rounded-lg text-sm lg:text-base font-medium hover:bg-slate-200 
                           transition-colors order-2 sm:order-1">
            View Full Dashboard
          </button>
          <button className="px-4 lg:px-6 py-2 lg:py-2.5 bg-blue-600 text-white 
                           rounded-lg text-sm lg:text-base font-medium hover:bg-blue-700 
                           transition-colors order-1 sm:order-2">
            Contact Administrator
          </button>
          {hospital.status === 'critical' && (
            <button className="px-4 lg:px-6 py-2 lg:py-2.5 bg-red-600 text-white 
                             rounded-lg text-sm lg:text-base font-medium hover:bg-red-700 
                             transition-colors animate-pulse-slow order-3">
              Emergency Override
            </button>
          )}
        </div>
      </div>
    </div>
  );
});

HospitalDetailModal.displayName = 'HospitalDetailModal';

const InfoRow = ({ label, value, valueClass = '' }: { label: string; value: string; valueClass?: string }) => (
  <div className="flex justify-between py-2 border-b border-slate-200 last:border-0">
    <span className="text-sm text-slate-600">{label}:</span>
    <strong className={`text-sm text-slate-900 ${valueClass}`}>{value}</strong>
  </div>
);

const MetricBar = ({ label, value, color }: { label: string; value: number; color: string }) => {
  const colorClasses = {
    blue: 'bg-blue-600',
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500'
  };
  
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-slate-600">{label}</span>
        <span className="font-semibold text-slate-900">{value}%</span>
      </div>
      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colorClasses[color as keyof typeof colorClasses]} 
                     rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
};

const StatCard = ({ label, value }: { label: string; value: string | number }) => (
  <div className="bg-white rounded-lg p-3 text-center border border-slate-200">
    <span className="text-xs text-slate-500 block mb-1">{label}</span>
    <strong className="text-sm lg:text-base text-slate-900">{value}</strong>
  </div>
);
