import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ProfileHeader = ({ employee, className = '' }) => {
  const getStatusConfig = (status) => {
    switch (status?.toLowerCase()) {
      case 'aktif':
        return {
          color: 'bg-gradient-to-r from-emerald-500 to-green-500 text-white',
          icon: 'CheckCircle'
        };
      case 'cuti':
        return {
          color: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white',
          icon: 'Calendar'
        };
      case 'sakit':
        return {
          color: 'bg-gradient-to-r from-red-500 to-pink-500 text-white',
          icon: 'Heart'
        };
      default:
        return {
          color: 'bg-gradient-to-r from-gray-400 to-slate-500 text-white',
          icon: 'User'
        };
    }
  };

  const statusConfig = getStatusConfig(employee?.workStatus);

  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200 shadow-md p-6 ${className}`}
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        {/* Foto Profil */}
        <div className="relative">
          <div className="w-24 h-24 overflow-hidden border-4 border-white rounded-full shadow-md">
            <Image
              src={
                employee?.profilePhoto ||
                "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
              }
              alt={`Foto profil ${employee?.fullName}`}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="absolute flex items-center justify-center w-8 h-8 bg-white border rounded-full shadow -bottom-2 -right-2 border-slate-200">
            <Icon
              name={statusConfig?.icon}
              size={16}
              className={statusConfig?.color.split(" ")[1]}
            />
          </div>
        </div>

        {/* Info Profil */}
        <div className="flex-1 text-center sm:text-left">
          <h1 className="mb-1 text-2xl font-bold text-slate-800">
            {employee?.fullName}
          </h1>
          <p className="flex items-center justify-center gap-2 mb-2 text-sm text-slate-600 sm:justify-start">
            <Icon name="Briefcase" size={14} className="text-indigo-500" />
            <span>{employee?.position}</span>
            <span className="text-slate-400">•</span>
            <Icon name="Building" size={14} className="text-indigo-500" />
            <span>{employee?.unit}</span>
          </p>

          {/* Status Badge */}
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${statusConfig?.color}`}
          >
            <Icon name={statusConfig?.icon} size={14} />
            <span>{employee?.workStatus}</span>
          </div>
        </div>

        {/* Aksi Cepat */}
        <div>
          <button className="flex items-center gap-2 px-4 py-2 text-white transition bg-indigo-600 rounded-lg hover:bg-indigo-700">
            <Icon name="Edit" size={14} />
            <span className="text-sm font-medium">Edit Profil</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;