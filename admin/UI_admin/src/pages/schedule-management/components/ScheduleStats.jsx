import React from 'react';
import Icon from '../../../components/AppIcon';

const ScheduleStats = ({ schedules }) => {
  const stats = {
    total: schedules?.length,
    active: schedules?.filter(s => s?.status === 'active')?.length,
    inactive: schedules?.filter(s => s?.status === 'inactive')?.length,
    totalEmployees: schedules?.reduce((sum, s) => sum + s?.assignedEmployees?.length, 0)
  };

  const statCards = [
    {
      title: 'Total Jadwal',
      value: stats?.total,
      icon: 'Calendar',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Jadwal Aktif',
      value: stats?.active,
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      title: 'Jadwal Nonaktif',
      value: stats?.inactive,
      icon: 'XCircle',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted'
    },
    {
      title: 'Total Penugasan',
      value: stats?.totalEmployees,
      icon: 'Users',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {statCards?.map((stat, index) => (
        <div key={index} className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{stat?.title}</p>
              <p className="text-2xl font-semibold text-foreground mt-1">{stat?.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
              <Icon name={stat?.icon} size={24} className={stat?.color} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScheduleStats;