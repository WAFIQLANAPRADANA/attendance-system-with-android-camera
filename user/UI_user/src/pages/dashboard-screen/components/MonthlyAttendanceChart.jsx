import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Icon from "../../../components/AppIcon";

const MonthlyAttendanceChart = ({ className = "" }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const monthlyData = [
    { month: "Jan", Hadir: 22, Izin: 2, Sakit: 1, Alfa: 0, Terlambat: 3 },
    { month: "Feb", Hadir: 20, Izin: 1, Sakit: 2, Alfa: 1, Terlambat: 2 },
    { month: "Mar", Hadir: 23, Izin: 0, Sakit: 1, Alfa: 0, Terlambat: 1 },
    { month: "Apr", Hadir: 21, Izin: 3, Sakit: 0, Alfa: 1, Terlambat: 2 },
    { month: "Mei", Hadir: 22, Izin: 1, Sakit: 1, Alfa: 0, Terlambat: 1 },
    { month: "Jun", Hadir: 20, Izin: 2, Sakit: 2, Alfa: 1, Terlambat: 3 },
  ];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header dengan jam realtime */}
      <div className="p-6 text-white shadow rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-500">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center space-x-2 text-xl font-bold">
            <Icon name="Calendar" size={22} className="text-blue-100" />
            <span>Dashboard Kehadiran</span>
          </h3>
          <div className="font-mono text-lg font-semibold">
            {currentTime.toLocaleTimeString("id-ID", { hour12: false })}
          </div>
        </div>
      </div>

      {/* Kotak Rekap Bulanan */}
      <div className="p-6 bg-white shadow rounded-2xl">
        <h4 className="flex items-center mb-4 space-x-2 font-semibold text-md text-slate-700">
          <Icon name="BarChart" size={18} className="text-indigo-600" />
          <span>Rekap Bulanan</span>
        </h4>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={monthlyData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="Hadir" fill="#10b981" radius={[8, 8, 0, 0]} />
            <Bar dataKey="Terlambat" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            <Bar dataKey="Izin" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            <Bar dataKey="Sakit" fill="#ec4899" radius={[8, 8, 0, 0]} />
            <Bar dataKey="Alfa" fill="#ef4444" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlyAttendanceChart;
