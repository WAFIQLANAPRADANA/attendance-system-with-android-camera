import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomTabNavigation = ({ className = '' }) => {
  const location = useLocation();

  const navigationTabs = [
    {
      label: 'Dashboard',
      path: '/dashboard-screen',
      icon: 'LayoutDashboard',
      tooltip: 'View attendance overview and quick actions'
    },
    {
      label: 'Schedule',
      path: '/schedule-management-screen',
      icon: 'Calendar',
      tooltip: 'Manage your work schedule and hours'
    },
    {
      label: 'Account',
      path: '/account-profile-screen',
      icon: 'User',
      tooltip: 'View and edit your profile information'
    }
  ];

  const isActiveTab = (path) => {
    return location?.pathname === path;
  };

  return (
    <nav className={`fixed bottom-0 left-0 right-0 bg-card border-t border-border z-100 ${className}`}>
      <div className="flex items-center justify-around px-4 py-2 max-w-md mx-auto">
        {navigationTabs?.map((tab) => (
          <NavLink
            key={tab?.path}
            to={tab?.path}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-smooth min-w-0 flex-1 ${
              isActiveTab(tab?.path)
                ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
            title={tab?.tooltip}
          >
            <Icon 
              name={tab?.icon} 
              size={20} 
              className={`mb-1 ${isActiveTab(tab?.path) ? 'text-primary' : 'text-current'}`}
            />
            <span className={`text-xs font-medium truncate ${
              isActiveTab(tab?.path) ? 'text-primary' : 'text-current'
            }`}>
              {tab?.label}
            </span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomTabNavigation;