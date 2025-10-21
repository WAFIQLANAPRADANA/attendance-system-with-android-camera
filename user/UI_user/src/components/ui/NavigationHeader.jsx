import React from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import LocationStatusIndicator from './LocationStatusIndicator';

const NavigationHeader = ({ 
  onLocationChange,
  showLocationStatus = true,
  className = '' 
}) => {
  const location = useLocation();

  const getPageConfig = () => {
    switch (location?.pathname) {
      case '/dashboard-screen':
        return {
          title: 'Dashboard',
          subtitle: 'Attendance Overview',
          icon: 'LayoutDashboard'
        };
      case '/schedule-management-screen':
        return {
          title: 'Schedule',
          subtitle: 'Work Hours & Calendar',
          icon: 'Calendar'
        };
      case '/account-profile-screen':
        return {
          title: 'Account',
          subtitle: 'Profile & Settings',
          icon: 'User'
        };
      default:
        return {
          title: 'SchoolAttend Pro',
          subtitle: 'Employee Attendance System',
          icon: 'GraduationCap'
        };
    }
  };

  const pageConfig = getPageConfig();
  const currentDate = new Date()?.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className={`bg-card border-b border-border ${className}`}>
      <div className="px-4 py-4">
        {/* Top row - Brand and Location */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            {/* School Logo */}
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <Icon name="GraduationCap" size={24} className="text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">SchoolAttend Pro</h1>
              <p className="text-xs text-muted-foreground">Employee Attendance System</p>
            </div>
          </div>
          
          {showLocationStatus && (
            <LocationStatusIndicator 
              onLocationChange={onLocationChange}
              className="hidden sm:inline-flex"
            />
          )}
        </div>

        {/* Bottom row - Page context and date */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-md">
              <Icon name={pageConfig?.icon} size={16} className="text-muted-foreground" />
            </div>
            <div>
              <h2 className="text-base font-medium text-foreground">{pageConfig?.title}</h2>
              <p className="text-xs text-muted-foreground">{pageConfig?.subtitle}</p>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">
              {new Date()?.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
              })}
            </p>
            <p className="text-xs text-muted-foreground">
              {new Date()?.toLocaleDateString('en-US', { weekday: 'short' })}
            </p>
          </div>
        </div>

        {/* Mobile location status */}
        {showLocationStatus && (
          <div className="mt-3 sm:hidden">
            <LocationStatusIndicator onLocationChange={onLocationChange} />
          </div>
        )}
      </div>
    </header>
  );
};

export default NavigationHeader;