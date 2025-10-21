import React from 'react';
import Icon from '../../../components/AppIcon';

const ScheduleStats = ({ schedules, className = '' }) => {
  const activeSchedules = schedules?.filter(s => s?.isActive)?.length;
  const inactiveSchedules = schedules?.filter(s => !s?.isActive)?.length;
  const totalHours = schedules?.filter(s => s?.isActive)?.reduce((sum, s) => sum + s?.totalHours, 0);
  const averageHours = activeSchedules > 0 ? (totalHours / activeSchedules)?.toFixed(1) : 0;

  const stats = [
    {
      label: 'Total Jadwal',
      value: schedules?.length,
      icon: 'Calendar',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Jadwal Aktif',
      value: activeSchedules,
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Tidak Aktif',
      value: inactiveSchedules,
      icon: 'XCircle',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted'
    },
    {
      label: 'Rata-rata Jam',
      value: `${averageHours}h`,
      icon: 'Clock',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
      {stats?.map((stat, index) => (
        <div
          key={index}
          className="bg-card border border-border rounded-lg p-4 transition-smooth hover:shadow-elevated"
        >
          <div className="flex items-center justify-between mb-2">
            <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${stat?.bgColor}`}>
              <Icon name={stat?.icon} size={20} className={stat?.color} />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">{stat?.value}</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{stat?.label}</p>
        </div>
      ))}
    </div>
  );
};

export default ScheduleStats;