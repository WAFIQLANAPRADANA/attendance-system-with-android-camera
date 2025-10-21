import React from 'react';
import Icon from '../../../components/AppIcon';

const SchoolBranding = ({ className = '' }) => {
  return (
    <div className={`text-center mb-8 ${className}`}>
      {/* School Logo */}
      <div className="flex justify-center mb-4">
        <div className="relative">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-elevated">
            <Icon name="GraduationCap" size={40} className="text-primary-foreground" />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
            <Icon name="Check" size={12} className="text-accent-foreground" />
          </div>
        </div>
      </div>

      {/* App Title */}
      <h1 className="text-2xl font-bold text-foreground mb-2">
        SchoolAttend Pro
      </h1>
      
      {/* Subtitle */}
      <p className="text-muted-foreground text-sm mb-1">
        Sistem Absensi Karyawan Sekolah
      </p>
      
      {/* Version/Build info */}
      <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
        <Icon name="Shield" size={12} />
        <span>Versi 2.1.0</span>
        <span>•</span>
        <span>Aman & Terpercaya</span>
      </div>

      {/* Decorative line */}
      <div className="mt-6 flex items-center justify-center">
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent w-32"></div>
      </div>
    </div>
  );
};

export default SchoolBranding;