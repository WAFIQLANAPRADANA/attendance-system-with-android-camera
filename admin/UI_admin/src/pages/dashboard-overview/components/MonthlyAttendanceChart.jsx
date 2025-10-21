import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const MonthlyAttendanceChart = () => {
  const data = [
    { month: 'Jan', Hadir: 420, Terlambat: 45, Izin: 15 },
    { month: 'Feb', Hadir: 380, Terlambat: 52, Izin: 28 },
    { month: 'Mar', Hadir: 445, Terlambat: 38, Izin: 17 },
    { month: 'Apr', Hadir: 410, Terlambat: 48, Izin: 22 },
    { month: 'May', Hadir: 435, Terlambat: 42, Izin: 23 },
    { month: 'Jun', Hadir: 425, Terlambat: 55, Izin: 20 },
    { month: 'Jul', Hadir: 450, Terlambat: 35, Izin: 15 },
    { month: 'Aug', Hadir: 465, Terlambat: 28, Izin: 12 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-popover-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.dataKey}: {entry?.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Kehadiran Bulanan</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              axisLine={{ stroke: 'var(--color-border)' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              axisLine={{ stroke: 'var(--color-border)' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="Hadir" fill="#10b981" radius={[2, 2, 0, 0]} />
            <Bar dataKey="Terlambat" fill="#f59e0b" radius={[2, 2, 0, 0]} />
            <Bar dataKey="Izin" fill="#ef4444" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlyAttendanceChart;