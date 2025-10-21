import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ onSidebarToggle, isSidebarCollapsed = false }) => {
  const location = useLocation();
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const getPageTitle = () => {
    const pathTitles = {
      '/dashboard-overview': 'Dashboard',
      '/employee-management': 'Karyawan',
      '/device-management': 'Mesin',
      '/schedule-management': 'Jadwal',
      '/reports-and-analytics': 'Laporan',
      '/login-authentication': 'Login'
    };
    return pathTitles?.[location?.pathname] || 'SchoolAttend Pro';
  };

  const primaryNavItems = [
    { path: '/dashboard-overview', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/employee-management', label: 'Karyawan', icon: 'Users' },
    { path: '/device-management', label: 'Mesin', icon: 'Monitor' },
    { path: '/schedule-management', label: 'Jadwal', icon: 'Calendar' }
  ];

  const secondaryNavItems = [
    { path: '/reports-and-analytics', label: 'Laporan', icon: 'BarChart3' }
  ];

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsMoreMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-card border-b border-border z-1000">
      <div className="flex items-center justify-between h-full px-6">
        {/* Left Section - Mobile Menu & Title */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onSidebarToggle}
            className="lg:hidden"
          >
            <Icon name="Menu" size={20} />
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="GraduationCap" size={20} color="white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-foreground">
                {getPageTitle()}
              </h1>
            </div>
          </div>
        </div>

        {/* Center Section - Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {primaryNavItems?.map((item) => (
            <Button
              key={item?.path}
              variant={location?.pathname === item?.path ? "default" : "ghost"}
              size="sm"
              onClick={() => handleNavigation(item?.path)}
              iconName={item?.icon}
              iconPosition="left"
              iconSize={16}
              className="text-sm"
            >
              {item?.label}
            </Button>
          ))}
          
          {/* More Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
              iconName="MoreHorizontal"
              iconPosition="left"
              iconSize={16}
              className="text-sm"
            >
              More
            </Button>
            
            {isMoreMenuOpen && (
              <div className="absolute top-full right-0 mt-1 w-48 bg-popover border border-border rounded-md shadow-lg z-1100">
                <div className="py-1">
                  {secondaryNavItems?.map((item) => (
                    <button
                      key={item?.path}
                      onClick={() => handleNavigation(item?.path)}
                      className={`w-full flex items-center px-3 py-2 text-sm transition-smooth hover:bg-muted ${
                        location?.pathname === item?.path 
                          ? 'bg-primary text-primary-foreground' 
                          : 'text-foreground'
                      }`}
                    >
                      <Icon name={item?.icon} size={16} className="mr-2" />
                      {item?.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Section - User Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            className="relative"
          >
            <Icon name="Bell" size={20} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full"></span>
          </Button>
          
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
            <Icon name="User" size={16} color="var(--color-muted-foreground)" />
          </div>
        </div>
      </div>
      {/* Mobile Overlay Menu */}
      {isMoreMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-1100"
          onClick={() => setIsMoreMenuOpen(false)}
        >
          <div className="absolute top-16 left-0 right-0 bg-card border-b border-border">
            <nav className="py-2">
              {[...primaryNavItems, ...secondaryNavItems]?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center px-6 py-3 text-sm transition-smooth hover:bg-muted ${
                    location?.pathname === item?.path 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-foreground'
                  }`}
                >
                  <Icon name={item?.icon} size={16} className="mr-3" />
                  {item?.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;