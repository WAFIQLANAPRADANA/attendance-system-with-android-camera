import React, { useEffect, useState } from "react";
import Icon from "../../../components/AppIcon";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const TodayAttendanceTable = ({
  className = "",
  currentUserPin = "EMP001",
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // data login user (dummy)
  const todayAttendance = [
    {
      id: 1,
      date: "24/08/2024",
      pin: currentUserPin,
      fullName: "Sari Dewi Kusuma",
      unit: "Guru Kelas 5A",
      status: "Hadir",
      checkIn: "07:45",
      checkOut: "15:30",
    },
  ];

  const userAttendance = todayAttendance.filter(
    (record) => record.pin === currentUserPin
  );

  const getStatusConfig = (status) => {
    switch (status) {
      case "Hadir":
        return {
          color: "text-emerald-600",
          bgColor: "bg-emerald-50",
          icon: "CheckCircle",
        };
      case "Terlambat":
        return {
          color: "text-orange-600",
          bgColor: "bg-orange-50",
          icon: "Clock",
        };
      case "Izin":
        return {
          color: "text-blue-600",
          bgColor: "bg-blue-50",
          icon: "Calendar",
        };
      case "Sakit":
        return { color: "text-pink-600", bgColor: "bg-pink-50", icon: "Heart" };
      case "Alpha":
        return { color: "text-red-600", bgColor: "bg-red-50", icon: "XCircle" };
      default:
        return {
          color: "text-gray-600",
          bgColor: "bg-gray-100",
          icon: "Minus",
        };
    }
  };

  // Dummy data untuk grafik bulanan
  const monthlyData = [
    { month: "Jan", Hadir: 20, Alfa: 1, Izin: 2, Sakit: 1, Terlambat: 3 },
    { month: "Feb", Hadir: 18, Alfa: 2, Izin: 1, Sakit: 0, Terlambat: 4 },
    { month: "Mar", Hadir: 22, Alfa: 0, Izin: 1, Sakit: 1, Terlambat: 2 },
  ];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Kotak 2: Rekap Kehadiran Hari Ini */}
      <div className="p-6 bg-white shadow rounded-2xl">
        <h4 className="flex items-center mb-4 space-x-2 font-semibold text-md text-slate-700">
          <Icon name="User" size={18} className="text-indigo-600" />
          <span>Rekap Kehadiran Hari Ini</span>
        </h4>
        <div className="overflow-x-auto border rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="p-3 text-left">Tanggal</th>
                <th className="p-3 text-left">PIN</th>
                <th className="p-3 text-left">Nama Lengkap</th>
                <th className="p-3 text-left">Unit</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Masuk</th>
                <th className="p-3 text-left">Keluar</th>
              </tr>
            </thead>
            <tbody>
              {userAttendance.length > 0 ? (
                userAttendance.map((record) => {
                  const statusConfig = getStatusConfig(record.status);
                  return (
                    <tr
                      key={record.id}
                      className="transition border-t hover:bg-slate-50"
                    >
                      <td className="p-3">{record.date}</td>
                      <td className="p-3 font-mono font-bold text-indigo-600">
                        {record.pin}
                      </td>
                      <td className="p-3 font-medium">{record.fullName}</td>
                      <td className="p-3 text-slate-600">{record.unit}</td>
                      <td className="p-3">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${statusConfig.bgColor} ${statusConfig.color}`}
                        >
                          <Icon
                            name={statusConfig.icon}
                            size={14}
                            className="mr-1"
                          />
                          {record.status}
                        </span>
                      </td>
                      <td className="p-3 font-mono font-bold text-emerald-600">
                        {record.checkIn}
                      </td>
                      <td className="p-3 font-mono font-bold text-orange-600">
                        {record.checkOut}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-slate-500">
                    Tidak ada data kehadiran hari ini
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Kotak 3: Jam Kerja Hari Ini */}
      {userAttendance.length > 0 && (
        <div className="p-6 bg-white shadow rounded-2xl">
          <h4 className="flex items-center mb-3 space-x-2 font-semibold text-md text-slate-700">
            <Icon name="Clock" size={18} className="text-indigo-600" />
            <span>Jam Kerja Hari Ini</span>
          </h4>
          <div className="flex items-center justify-center space-x-16">
            <div className="text-center">
              <p className="text-xs text-slate-500">Masuk</p>
              <p className="font-mono text-lg font-bold text-emerald-600">
                {userAttendance[0].checkIn}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-slate-500">Keluar</p>
              <p className="font-mono text-lg font-bold text-orange-600">
                {userAttendance[0].checkOut}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodayAttendanceTable;
