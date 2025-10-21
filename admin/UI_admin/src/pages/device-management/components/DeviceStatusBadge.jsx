import React from 'react';

const DeviceStatusBadge = ({ status, className = '' }) => {
  const getStatusConfig = () => {
    switch (status?.toLowerCase()) {
      case 'online':
        return {
          color: 'bg-success text-success-foreground',
          text: 'Online',
          dot: 'bg-success'
        };
      case 'offline':
        return {
          color: 'bg-destructive text-destructive-foreground',
          text: 'Offline',
          dot: 'bg-destructive'
        };
      case 'maintenance':
        return {
          color: 'bg-warning text-warning-foreground',
          text: 'Maintenance',
          dot: 'bg-warning'
        };
      default:
        return {
          color: 'bg-muted text-muted-foreground',
          text: 'Unknown',
          dot: 'bg-muted-foreground'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config?.color} ${className}`}>
      <div className={`w-2 h-2 rounded-full mr-2 ${config?.dot}`}></div>
      {config?.text}
    </div>
  );
};

export default DeviceStatusBadge;