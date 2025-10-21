import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import KPICard from './components/KPICard';
import AttendanceDonutChart from './components/AttendanceDonutChart';
import MonthlyAttendanceChart from './components/MonthlyAttendanceChart';
import TodayAttendanceTable from './components/TodayAttendanceTable';
import QuickActions from './components/QuickActions';

const DashboardOverview = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for KPI cards
  const kpiData = [
    {
      title: 'Total Karyawan',
      value: '248',
      change: '+2.5%',
      changeType: 'positive',
      icon: 'Users',
      iconColor: 'bg-primary'
    },
    {
      title: 'Hadir Hari Ini',
      value: '210',
      change: '+5.2%',
      changeType: 'positive',
      icon: 'UserCheck',
      iconColor: 'bg-success'
    },
    {
      title: 'Belum Hadir',
      value: '12',
      change: '-1.8%',
      changeType: 'negative',
      icon: 'UserX',
      iconColor: 'bg-error'
    },
    {
      title: 'Terlambat Hari Ini',
      value: '26',
      change: '+0.5%',
      changeType: 'positive',
      icon: 'Clock',
      iconColor: 'bg-warning'
    }
  ];

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isCollapsed={isSidebarCollapsed}
        onToggle={handleSidebarToggle}
      />
      <main className={`transition-all duration-200 ease-out ${
        isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
      }`}>
        <div className="p-6 space-y-6">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard Overview</h1>
              <p className="text-muted-foreground">
                Selamat datang di SchoolAttend Pro - {new Date()?.toLocaleDateString('id-ID', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <QuickActions />
          </div>

          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpiData?.map((kpi, index) => (
              <KPICard
                key={index}
                title={kpi?.title}
                value={kpi?.value}
                change={kpi?.change}
                changeType={kpi?.changeType}
                icon={kpi?.icon}
                iconColor={kpi?.iconColor}
              />
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AttendanceDonutChart />
            <MonthlyAttendanceChart />
          </div>

          {/* Today's Attendance Table */}
          <TodayAttendanceTable />

          {/* Footer */}
          <div className="text-center py-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} SchoolAttend Pro. All rights reserved.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardOverview;