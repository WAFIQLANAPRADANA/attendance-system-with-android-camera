import React from 'react';
import Icon from '../../../components/AppIcon';

const AttendanceSummaryCard = ({ 
  title, 
  count, 
  icon, 
  color = 'text-foreground',
  bgColor = 'bg-card',
  className = '' 
}) => {
  return (
    <div className={`${bgColor} border border-border rounded-lg p-4 transition-smooth hover:shadow-elevated ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${color === 'text-success' ? 'bg-success/10' : color === 'text-warning' ? 'bg-warning/10' : color === 'text-error' ? 'bg-error/10' : color === 'text-primary' ? 'bg-primary/10' : 'bg-muted'}`}>
          <Icon 
            name={icon} 
            size={20} 
            className={color}
          />
        </div>
        <span className={`text-2xl font-bold ${color}`}>
          {count}
        </span>
      </div>
      <h3 className="text-sm font-medium text-muted-foreground">
        {title}
      </h3>
    </div>
  );
};

export default AttendanceSummaryCard;