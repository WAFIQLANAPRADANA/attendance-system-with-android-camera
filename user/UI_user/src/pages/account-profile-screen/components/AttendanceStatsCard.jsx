import React from "react";
import Icon from "../../../components/AppIcon";

const AttendanceStatsCard = ({ stats, className = "" }) => {
  const attendanceStats = [
    {
      label: "Hadir Bulan Ini",
      value: stats?.present,
      icon: "CheckCircle",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
    },
    {
      label: "Total Cuti",
      value: stats?.leave,
      icon: "Calendar",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
    },
    {
      label: "Sakit",
      value: stats?.sick,
      icon: "Heart",
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
    },
    {
      label: "Terlambat",
      value: stats?.late,
      icon: "Clock",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
    },
  ];

  const currentMonth = new Date()?.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const totalAttendanceThisYear = 220; // mock
  const attendanceRatePercentage =
    Math.round(
      (stats?.present /
        (stats?.present + stats?.absent + stats?.leave + stats?.sick)) *
        100
    ) || 95;
  const yearsOfService = 4; // mock
  const timesLate = stats?.late || 12;

  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200 shadow-md ${className}`}
    >
      {/* Header */}
      <div className="p-6 bg-indigo-600 border-b border-slate-200 rounded-t-2xl">
        <div className="flex items-center space-x-4">
          <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl">
            <Icon name="BarChart3" size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              Statistik Kehadiran
            </h2>
            <p className="text-indigo-100">{currentMonth}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* Monthly Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8 lg:grid-cols-4">
          {attendanceStats?.map((stat, index) => (
            <div
              key={index}
              className={`${stat?.bgColor} ${stat?.borderColor} border p-4 rounded-xl text-center shadow-sm hover:shadow-md transition`}
            >
              <div className="flex justify-center mb-3">
                <Icon name={stat?.icon} size={24} className={stat?.color} />
              </div>
              <p className="mb-1 text-2xl font-bold text-slate-800">
                {stat?.value}
              </p>
              <p className="text-sm font-medium text-slate-600">
                {stat?.label}
              </p>
            </div>
          ))}
        </div>

        {/* Attendance Rate Progress */}
        <div className="p-6 mb-6 border bg-slate-50 rounded-xl border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <span className="flex items-center space-x-2 text-lg font-bold text-slate-700">
              <Icon name="TrendingUp" size={20} className="text-indigo-600" />
              <span>Tingkat Kehadiran</span>
            </span>
            <span className="text-2xl font-bold text-indigo-600">
              {attendanceRatePercentage}%
            </span>
          </div>
          <div className="w-full h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-3 transition-all duration-500 bg-indigo-500 rounded-full"
              style={{ width: `${attendanceRatePercentage}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-center text-slate-600">
            Tetap pertahankan performa yang bagus 🎉
          </p>
        </div>

        {/* Additional Statistics */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="p-6 border bg-slate-50 rounded-xl border-slate-200">
            <div className="flex items-center mb-4 space-x-3">
              <Icon name="Calendar" size={24} className="text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-700">Data Tahunan</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Total Kehadiran/Tahun:</span>
                <span className="text-lg font-bold text-indigo-600">
                  {totalAttendanceThisYear}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Persentase Kehadiran:</span>
                <span className="text-lg font-bold text-emerald-600">
                  {attendanceRatePercentage}%
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 border bg-slate-50 rounded-xl border-slate-200">
            <div className="flex items-center mb-4 space-x-3">
              <Icon name="Award" size={24} className="text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-700">Pencapaian</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Tahun Kerja:</span>
                <span className="text-lg font-bold text-indigo-600">
                  {yearsOfService} Tahun
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Kali Terlambat:</span>
                <span className="text-lg font-bold text-orange-600">
                  {timesLate}x
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceStatsCard;
