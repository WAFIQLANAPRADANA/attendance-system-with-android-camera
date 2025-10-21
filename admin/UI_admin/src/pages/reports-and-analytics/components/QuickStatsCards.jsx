import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStatsCards = ({ stats }) => {
  const statsData = [
    {
      id: 'workDays',
      title: 'Total Hari Kerja',
      value: stats?.totalWorkDays || 22,
      icon: 'Calendar',
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      id: 'present',
      title: 'Total Hadir',
      value: stats?.totalPresent || 1847,
      icon: 'CheckCircle',
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      id: 'late',
      title: 'Total Terlambat',
      value: stats?.totalLate || 89,
      icon: 'Clock',
      color: 'bg-orange-500',
      textColor: 'text-orange-600'
    },
    {
      id: 'overtime',
      title: 'Total Lembur',
      value: stats?.totalOvertime || 156,
      icon: 'Timer',
      color: 'bg-purple-500',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {statsData?.map((stat) => (
        <div
          key={stat?.id}
          className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {stat?.title}
              </p>
              <p className={`text-2xl font-bold ${stat?.textColor}`}>
                {stat?.value?.toLocaleString('id-ID')}
              </p>
            </div>
            <div className={`w-12 h-12 ${stat?.color} rounded-lg flex items-center justify-center`}>
              <Icon name={stat?.icon} size={24} color="white" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStatsCards;