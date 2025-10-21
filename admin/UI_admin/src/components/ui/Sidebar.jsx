import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
// ⬇️ pakai util theme pusat
import { toggleTheme } from '../../lib/theme';

const Sidebar = ({ isCollapsed = false, onToggle, className = '' }) => {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const navigationItems = [
    { path: '/dashboard-overview', label: 'Dashboard', icon: 'LayoutDashboard', tooltip: 'Dashboard Overview' },
    { path: '/employee-management', label: 'Karyawan', icon: 'Users', tooltip: 'Employee Management' },
    { path: '/device-management', label: 'Mesin', icon: 'Monitor', tooltip: 'Device Management' },
    { path: '/schedule-management', label: 'Jadwal', icon: 'Calendar', tooltip: 'Schedule Management' },
    { path: '/reports-and-analytics', label: 'Laporan', icon: 'BarChart3', tooltip: 'Reports & Analytics' }
  ];

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsMobileOpen(false);
  };

  const handleToggle = () => { onToggle?.(); };

  // ⬇️ gunakan util agar konsisten (menulis localStorage & class html)
  const handleThemeToggle = () => {
    setIsDarkMode((prev) => {
      toggleTheme();
      return !prev;
    });
  };

  // Initialize theme on mount (sinkron dengan localStorage)
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    setIsDarkMode(savedTheme === 'dark');
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsMobileOpen(false); }, [location?.pathname]);

  // Close mobile menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileOpen && !event?.target?.closest('.sidebar-container')) setIsMobileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileOpen]);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo Section */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="GraduationCap" size={20} color="white" />
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <h1 className="text-lg font-semibold text-foreground truncate">SchoolAttend Pro</h1>
              <p className="text-xs text-muted-foreground truncate">Attendance Management</p>
            </div>
          )}
        </div>
        
        {!isCollapsed && (
          <Button variant="ghost" size="icon" onClick={handleToggle} className="hidden lg:flex flex-shrink-0">
            <Icon name="PanelLeftClose" size={16} />
          </Button>
        )}
      </div>

      {/* Navigation Section */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems?.map((item) => {
          const isActive = location?.pathname === item?.path;
          return (
            <div key={item?.path} className="relative group">
              <Button
                variant={isActive ? "default" : "ghost"}
                size="default"
                onClick={() => handleNavigation(item?.path)}
                className={`w-full justify-start transition-smooth ${isCollapsed ? 'px-3' : 'px-3'} ${isActive ? 'shadow-sm' : 'hover:bg-muted'}`}
              >
                <Icon name={item?.icon} size={20} className={`flex-shrink-0 ${!isCollapsed ? 'mr-3' : ''}`} />
                {!isCollapsed && <span className="text-sm font-medium truncate">{item?.label}</span>}
              </Button>
              {isCollapsed && (
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-popover border border-border rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-1200 whitespace-nowrap">
                  <span className="text-xs text-popover-foreground">{item?.tooltip}</span>
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer Section */}
      <div className="p-4 border-t border-border space-y-2">
        {/* Theme Toggle */}
        <div className={`${isCollapsed ? 'flex justify-center' : ''}`}>
          <Button
            variant="ghost"
            size={isCollapsed ? "icon" : "sm"}
            onClick={handleThemeToggle}
            className={`${isCollapsed ? 'w-full' : 'w-full justify-start'}`}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <Icon name={isDarkMode ? "Sun" : "Moon"} size={16} className={!isCollapsed ? 'mr-2' : ''} />
            {!isCollapsed && <span className="text-sm">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>}
          </Button>
        </div>

        {/* Sidebar Toggle for Desktop */}
        {isCollapsed ? (
          <Button variant="ghost" size="icon" onClick={handleToggle} className="w-full" title="Expand Sidebar">
            <Icon name="PanelLeftOpen" size={16} />
          </Button>
        ) : (
          <div className="space-y-2">
            <Button variant="ghost" size="sm" className="w-full justify-start" iconName="Settings" iconPosition="left" iconSize={16}>
              Settings
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start" iconName="HelpCircle" iconPosition="left" iconSize={16}>
              Help
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside 
        className={`sidebar-container hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-1000 lg:flex-col bg-card border-r border-border transition-all duration-200 ease-out ${
          isCollapsed ? 'lg:w-16' : 'lg:w-60'
        } ${className}`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-1100">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsMobileOpen(false)} />
          <aside className="sidebar-container absolute left-0 top-0 bottom-0 w-60 bg-card border-r border-border animate-slide-in-from-left">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Mobile Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed bottom-4 left-4 z-1000 bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
      >
        <Icon name="Menu" size={20} />
      </Button>
    </>
  );
};

export default Sidebar;
