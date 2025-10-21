import React from "react";
import Icon from "../../../components/AppIcon";

const PersonalInfoCard = ({ employee, className = "" }) => {
  const personalInfo = [
    { label: "PIN", value: employee?.pin, icon: "Hash", copyable: true },
    { label: "Nama Lengkap", value: employee?.fullName, icon: "User" },
    { label: "Nama Panggilan", value: employee?.nickname, icon: "UserCheck" },
    { label: "Unit Kerja", value: employee?.unit, icon: "Building" },
    { label: "Jabatan", value: employee?.position, icon: "Briefcase" },
    {
      label: "Jenis Kelamin",
      value: employee?.gender,
      icon: employee?.gender === "Laki-laki" ? "User" : "UserCheck",
    },
  ];

  const contactInfo = [
    {
      label: "Email",
      value: employee?.email || "sari.dewi@sekolah.edu",
      icon: "Mail",
      copyable: true,
    },
    {
      label: "Telepon",
      value: employee?.phone || "+62 812-3456-7890",
      icon: "Phone",
      copyable: true,
    },
    {
      label: "Tanggal Bergabung",
      value: employee?.joinDate || "15 Januari 2020",
      icon: "Calendar",
    },
  ];

  const handleCopy = (value) => {
    navigator.clipboard?.writeText(value);
    // Bisa tambahkan toast notifikasi disini
  };

  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200 shadow-md ${className}`}
    >
      {/* Header */}
      <div className="p-6 bg-indigo-600 border-b border-slate-200 rounded-t-2xl">
        <div className="flex items-center space-x-4">
          <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl">
            <Icon name="UserCircle" size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Informasi Personal</h2>
            <p className="text-indigo-100">Data pribadi karyawan</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* Personal Information Section */}
        <div className="mb-8">
          <h3 className="flex items-center mb-4 space-x-2 text-lg font-bold text-slate-700">
            <Icon name="User" size={20} className="text-indigo-600" />
            <span>Data Pribadi</span>
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {personalInfo?.map((info, index) => (
              <div
                key={index}
                className="p-4 border bg-slate-50 rounded-xl border-slate-200"
              >
                <div className="flex items-center mb-2 space-x-2">
                  <Icon
                    name={info?.icon}
                    size={16}
                    className="text-indigo-500"
                  />
                  <label className="text-sm font-bold text-slate-600">
                    {info?.label}
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-base font-semibold text-slate-800">
                    {info?.value || "-"}
                  </p>
                  {info?.copyable && info?.value && (
                    <button
                      onClick={() => handleCopy(info?.value)}
                      className="p-2 transition-all duration-200 rounded-lg hover:bg-indigo-100"
                      title={`Salin ${info?.label}`}
                    >
                      <Icon name="Copy" size={16} className="text-indigo-500" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Information Section */}
        <div>
          <h3 className="flex items-center mb-4 space-x-2 text-lg font-bold text-slate-700">
            <Icon name="Contact" size={20} className="text-indigo-600" />
            <span>Informasi Kontak</span>
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {contactInfo?.map((info, index) => (
              <div
                key={index}
                className="p-4 border bg-slate-50 rounded-xl border-slate-200"
              >
                <div className="flex items-center mb-2 space-x-2">
                  <Icon
                    name={info?.icon}
                    size={16}
                    className="text-indigo-500"
                  />
                  <label className="text-sm font-bold text-slate-600">
                    {info?.label}
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-base font-semibold text-slate-800">
                    {info?.value || "-"}
                  </p>
                  {info?.copyable && info?.value && (
                    <button
                      onClick={() => handleCopy(info?.value)}
                      className="p-2 transition-all duration-200 rounded-lg hover:bg-indigo-100"
                      title={`Salin ${info?.label}`}
                    >
                      <Icon name="Copy" size={16} className="text-indigo-500" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoCard;
