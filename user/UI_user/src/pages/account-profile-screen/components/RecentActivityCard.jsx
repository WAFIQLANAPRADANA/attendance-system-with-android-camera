import React from "react";
import Icon from "../../../components/AppIcon";

const RecentActivityCard = ({ activities, className = "" }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case "check-in":
        return { icon: "LogIn", color: "text-emerald-600" };
      case "check-out":
        return { icon: "LogOut", color: "text-indigo-600" };
      case "leave":
        return { icon: "Calendar", color: "text-amber-600" };
      case "sick":
        return { icon: "Heart", color: "text-red-600" };
      default:
        return { icon: "Activity", color: "text-slate-500" };
    }
  };

  const formatTime = (timestamp) =>
    new Date(timestamp)?.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const formatDate = (timestamp) =>
    new Date(timestamp)?.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
    });

  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200 shadow-md ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-50">
            <Icon name="Activity" size={18} className="text-indigo-600" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-800">
              Aktivitas Terbaru
            </h2>
            <p className="text-xs text-slate-500">7 hari terakhir</p>
          </div>
        </div>
        <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
          Lihat Semua
        </button>
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="space-y-3">
          {activities?.map((activity, index) => {
            const config = getActivityIcon(activity?.type);
            return (
              <div
                key={index}
                className="flex items-center gap-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0"
              >
                <div className="flex items-center justify-center rounded-full w-9 h-9 bg-slate-100">
                  <Icon
                    name={config?.icon}
                    size={14}
                    className={config?.color}
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800">
                    {activity?.description}
                  </p>
                  <p className="text-xs text-slate-500">{activity?.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-700">
                    {formatTime(activity?.timestamp)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatDate(activity?.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}

          {activities?.length === 0 && (
            <div className="py-8 text-center">
              <Icon
                name="Calendar"
                size={32}
                className="mx-auto mb-2 text-slate-400"
              />
              <p className="text-sm text-slate-500">
                Belum ada aktivitas terbaru
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecentActivityCard;
