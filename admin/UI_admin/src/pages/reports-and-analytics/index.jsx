import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import FilterPanel from './components/FilterPanel';
import QuickStatsCards from './components/QuickStatsCards';
import ExportToolbar from './components/ExportToolbar';
import AttendanceTable from './components/AttendanceTable';
import AttendanceChart from './components/AttendanceChart';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ReportsAndAnalytics = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('attendance');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [isExporting, setIsExporting] = useState(false);
  const [filters, setFilters] = useState({});

  const tabs = [
    {
      id: 'attendance',
      label: 'Ringkasan Kehadiran',
      icon: 'Users',
      count: 2126
    },
    {
      id: 'leave',
      label: 'Cuti/Izin',
      icon: 'Calendar',
      count: 45
    },
    {
      id: 'overtime',
      label: 'Lembur',
      icon: 'Clock',
      count: 156
    }
  ];

  const quickStats = {
    totalWorkDays: 22,
    totalPresent: 1847,
    totalLate: 89,
    totalOvertime: 156
  };

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const handleSort = (column) => {
    let direction = 'asc';
    if (sortConfig?.key === column && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key: column, direction });
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    // Here you would typically fetch filtered data
    console.log('Applied filters:', newFilters);
  };

  const handleResetFilters = (resetFilters) => {
    setFilters(resetFilters);
    // Here you would typically reset to default data
    console.log('Reset filters:', resetFilters);
  };

  const handleExport = async (format) => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create mock download
    const fileName = `Laporan_Kehadiran_${new Date()?.toISOString()?.split('T')?.[0]}.${format}`;
    console.log(`Exporting report as ${fileName}`);
    
    // In a real application, you would generate and download the file here
    alert(`Laporan berhasil diunduh sebagai ${fileName}`);
    
    setIsExporting(false);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'attendance':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <AttendanceChart type="bar" />
              </div>
              <div>
                <AttendanceChart type="pie" />
              </div>
            </div>
            <AttendanceTable 
              data={[]} 
              onSort={handleSort} 
              sortConfig={sortConfig}
            />
          </div>
        );
      
      case 'leave':
        return (
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Laporan Cuti/Izin
            </h3>
            <p className="text-muted-foreground mb-4">
              Fitur laporan cuti dan izin sedang dalam pengembangan
            </p>
            <Button variant="outline" iconName="Clock" iconPosition="left">
              Segera Hadir
            </Button>
          </div>
        );
      
      case 'overtime':
        return (
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <Icon name="Clock" size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Laporan Lembur
            </h3>
            <p className="text-muted-foreground mb-4">
              Fitur laporan lembur sedang dalam pengembangan
            </p>
            <Button variant="outline" iconName="Timer" iconPosition="left">
              Segera Hadir
            </Button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onSidebarToggle={handleSidebarToggle}
        isSidebarCollapsed={isSidebarCollapsed}
      />
      <Sidebar 
        isCollapsed={isSidebarCollapsed}
        onToggle={handleSidebarToggle}
      />
      <main className={`pt-16 transition-all duration-200 ${
        isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
      }`}>
        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground flex items-center">
                  <Icon name="BarChart3" size={28} className="mr-3" />
                  Laporan & Analitik
                </h1>
                <p className="text-muted-foreground mt-1">
                  Kelola dan analisis data kehadiran karyawan dengan laporan komprehensif
                </p>
              </div>
              <div className="text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Icon name="Calendar" size={16} className="mr-1" />
                  {new Date()?.toLocaleDateString('id-ID', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Filter Panel */}
          <FilterPanel 
            onApplyFilters={handleApplyFilters}
            onResetFilters={handleResetFilters}
          />

          {/* Quick Stats */}
          <QuickStatsCards stats={quickStats} />

          {/* Export Toolbar */}
          <ExportToolbar 
            onExport={handleExport}
            isLoading={isExporting}
          />

          {/* Tabs Navigation */}
          <div className="bg-card border border-border rounded-lg mb-6">
            <div className="border-b border-border">
              <nav className="flex space-x-8 px-6" aria-label="Tabs">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => handleTabChange(tab?.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon name={tab?.icon} size={16} />
                      <span>{tab?.label}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        activeTab === tab?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {tab?.count?.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReportsAndAnalytics;