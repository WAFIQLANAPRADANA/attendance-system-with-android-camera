import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const AttendanceChart = ({ type = 'bar' }) => {
  const monthlyData = [
    { month: 'Jan', hadir: 1850, terlambat: 95, tidakHadir: 55, lembur: 120 },
    { month: 'Feb', hadir: 1780, terlambat: 110, tidakHadir: 110, lembur: 85 },
    { month: 'Mar', hadir: 1920, terlambat: 75, tidakHadir: 45, lembur: 160 },
    { month: 'Apr', hadir: 1865, terlambat: 88, tidakHadir: 67, lembur: 140 },
    { month: 'Mei', hadir: 1900, terlambat: 70, tidakHadir: 50, lembur: 180 },
    { month: 'Jun', hadir: 1825, terlambat: 105, tidakHadir: 90, lembur: 95 }
  ];

  const statusData = [
    { name: 'Hadir', value: 1847, color: '#10b981' },
    { name: 'Terlambat', value: 89, color: '#f59e0b' },
    { name: 'Tidak Hadir', value: 34, color: '#ef4444' },
    { name: 'Lembur', value: 156, color: '#8b5cf6' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-popover-foreground mb-2">{`Bulan: ${label}`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.dataKey}: ${entry?.value?.toLocaleString('id-ID')}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0];
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-popover-foreground">
            {`${data?.name}: ${data?.value?.toLocaleString('id-ID')}`}
          </p>
          <p className="text-sm text-muted-foreground">
            {`${((data?.value / statusData?.reduce((sum, item) => sum + item?.value, 0)) * 100)?.toFixed(1)}%`}
          </p>
        </div>
      );
    }
    return null;
  };

  if (type === 'pie') {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center">
            <Icon name="PieChart" size={20} className="mr-2" />
            Distribusi Status Kehadiran
          </h3>
          <div className="text-sm text-muted-foreground">
            Periode: Januari 2025
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomPieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          {statusData?.map((item) => (
            <div key={item?.name} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item?.color }}
              />
              <span className="text-sm text-foreground">
                {item?.name}: {item?.value?.toLocaleString('id-ID')}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center">
          <Icon name="BarChart3" size={20} className="mr-2" />
          Tren Kehadiran Bulanan
        </h3>
        <div className="text-sm text-muted-foreground">
          Periode: Januari - Juni 2025
        </div>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="month" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="hadir" fill="#10b981" name="Hadir" radius={[2, 2, 0, 0]} />
            <Bar dataKey="terlambat" fill="#f59e0b" name="Terlambat" radius={[2, 2, 0, 0]} />
            <Bar dataKey="tidakHadir" fill="#ef4444" name="Tidak Hadir" radius={[2, 2, 0, 0]} />
            <Bar dataKey="lembur" fill="#8b5cf6" name="Lembur" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AttendanceChart;