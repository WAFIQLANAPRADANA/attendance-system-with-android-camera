import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
          <Icon name="GraduationCap" size={32} color="white" />
        </div>
      </div>

      {/* Welcome Message */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-foreground">
          Selamat Datang
        </h1>
        <h2 className="text-xl font-semibold text-primary">
          SchoolAttend Pro
        </h2>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          Sistem Manajemen Kehadiran Karyawan Sekolah
        </p>
      </div>

      {/* Security Indicator */}
      <div className="flex items-center justify-center mt-6 text-xs text-muted-foreground">
        <Icon name="Shield" size={16} className="mr-2 text-green-500" />
        <span>Koneksi Aman & Terenkripsi</span>
      </div>
    </div>
  );
};

export default LoginHeader;