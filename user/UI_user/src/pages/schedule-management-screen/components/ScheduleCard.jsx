import React, { useState } from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const ScheduleCard = ({ schedule, className = "" }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusConfig = (isActive) => {
    return isActive
      ? {
          color: "text-emerald-600",
          bgColor: "bg-emerald-100",
          text: "Aktif",
          icon: "CheckCircle",
        }
      : {
          color: "text-slate-500",
          bgColor: "bg-slate-200",
          text: "Tidak Aktif",
          icon: "XCircle",
        };
  };

  const statusConfig = getStatusConfig(schedule?.isActive);

  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}`)?.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const getDayAbbreviation = (day) => {
    const dayMap = {
      Senin: "Sen",
      Selasa: "Sel",
      Rabu: "Rab",
      Kamis: "Kam",
      Jumat: "Jum",
      Sabtu: "Sab",
      Minggu: "Min",
    };
    return dayMap?.[day] || day?.substring(0, 3);
  };

  return (
    <div
      className={`bg-white border border-slate-200 rounded-2xl shadow-md transition-smooth hover:shadow-xl overflow-hidden ${className}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between p-5 bg-gradient-to-r from-indigo-500/10 to-blue-500/10">
        <div className="flex-1 min-w-0">
          <h3 className="mb-1 text-lg font-semibold truncate text-slate-800">
            {schedule?.title}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-slate-500">
            <Icon name="Clock" size={14} />
            <span>
              {formatTime(schedule?.startTime)} -{" "}
              {formatTime(schedule?.endTime)}
            </span>
          </div>
        </div>
        <div
          className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${statusConfig?.bgColor}`}
        >
          <Icon
            name={statusConfig?.icon}
            size={14}
            className={statusConfig?.color}
          />
          <span className={statusConfig?.color}>{statusConfig?.text}</span>
        </div>
      </div>

      {/* Work Hours Summary */}
      <div className="flex items-center justify-between p-4 mb-3 bg-slate-50 border-y border-slate-100">
        <div className="flex-1 text-center">
          <p className="mb-1 text-xs text-slate-500">Total Jam</p>
          <p className="text-base font-semibold text-slate-800">
            {schedule?.totalHours} jam
          </p>
        </div>
        <div className="w-px h-10 bg-slate-200"></div>
        <div className="flex-1 text-center">
          <p className="mb-1 text-xs text-slate-500">Hari Kerja</p>
          <p className="text-base font-semibold text-slate-800">
            {schedule?.activeDays?.length} hari
          </p>
        </div>
        <div className="w-px h-10 bg-slate-200"></div>
        <div className="flex-1 text-center">
          <p className="mb-1 text-xs text-slate-500">Zona Waktu</p>
          <p className="text-base font-semibold text-slate-800">
            {schedule?.timezone}
          </p>
        </div>
      </div>

      {/* Active Days */}
      <div className="px-5 pb-4">
        <p className="mb-2 text-xs font-medium text-slate-500">Hari Aktif</p>
        <div className="flex flex-wrap gap-2">
          {[
            "Senin",
            "Selasa",
            "Rabu",
            "Kamis",
            "Jumat",
            "Sabtu",
            "Minggu",
          ]?.map((day) => {
            const isActive = schedule?.activeDays?.includes(day);
            return (
              <div
                key={day}
                className={`flex items-center justify-center w-9 h-9 rounded-full text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {getDayAbbreviation(day)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Expand/Collapse Button */}
      <div className="px-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="justify-between w-full p-2 text-slate-600 hover:bg-slate-50"
        >
          <span className="text-sm">
            {isExpanded ? "Sembunyikan Detail" : "Lihat Detail"}
          </span>
          <Icon
            name={isExpanded ? "ChevronUp" : "ChevronDown"}
            size={16}
            className="text-slate-400"
          />
        </Button>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="px-5 pt-4 pb-5 space-y-4 border-t border-slate-100 animate-fadeIn">
          {/* Break Times */}
          {schedule?.breakTimes && schedule?.breakTimes?.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-medium text-slate-700">
                Waktu Istirahat
              </p>
              <div className="space-y-1">
                {schedule?.breakTimes?.map((breakTime, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-slate-500">{breakTime?.name}</span>
                    <span className="font-medium text-slate-800">
                      {formatTime(breakTime?.startTime)} -{" "}
                      {formatTime(breakTime?.endTime)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Special Instructions */}
          {schedule?.instructions && (
            <div>
              <p className="mb-2 text-sm font-medium text-slate-700">
                Instruksi Khusus
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                {schedule?.instructions}
              </p>
            </div>
          )}

          {/* Effective Dates */}
          <div>
            <p className="mb-2 text-sm font-medium text-slate-700">
              Periode Berlaku
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <div>
                <span className="text-slate-500">Mulai: </span>
                <span className="font-medium text-slate-800">
                  {new Date(schedule.effectiveFrom)?.toLocaleDateString(
                    "id-ID",
                    {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    }
                  )}
                </span>
              </div>
              {schedule?.effectiveTo && (
                <div>
                  <span className="text-slate-500">Sampai: </span>
                  <span className="font-medium text-slate-800">
                    {new Date(schedule.effectiveTo)?.toLocaleDateString(
                      "id-ID",
                      {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      }
                    )}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleCard;
