import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AttendanceSuccess = ({ 
  attendanceData,
  onClose,
  className = '' 
}) => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/dashboard-screen');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const handleGoToDashboard = () => {
    navigate('/dashboard-screen');
  };

  const getAttendanceTypeConfig = () => {
    const hour = new Date()?.getHours();
    const isCheckIn = hour < 12;
    
    return {
      type: isCheckIn ? 'check-in' : 'check-out',
      label: isCheckIn ? 'Masuk' : 'Keluar',
      icon: isCheckIn ? 'LogIn' : 'LogOut',
      color: isCheckIn ? 'text-success' : 'text-primary',
      bgColor: isCheckIn ? 'bg-success/10' : 'bg-primary/10'
    };
  };

  const typeConfig = getAttendanceTypeConfig();

  return (
    <div className={`fixed inset-0 bg-gradient-to-br from-success/20 to-primary/20 backdrop-blur-sm z-200 flex flex-col ${className}`}>
      {/* Success animation background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-success/10 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-primary/10 rounded-full animate-pulse delay-300"></div>
        <div className="absolute bottom-1/3 left-1/3 w-20 h-20 bg-accent/10 rounded-full animate-pulse delay-700"></div>
      </div>
      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <div className="max-w-md w-full text-center space-y-8">
          {/* Success icon with animation */}
          <div className="relative">
            <div className={`w-24 h-24 mx-auto rounded-full ${typeConfig?.bgColor} flex items-center justify-center animate-bounce`}>
              <Icon name="CheckCircle" size={48} className="text-success" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Icon name={typeConfig?.icon} size={16} className="text-white" />
            </div>
          </div>
          
          {/* Success message */}
          <div className="space-y-3">
            <h2 className="text-white text-2xl font-bold">Absensi Berhasil!</h2>
            <p className="text-white/90 text-lg">
              Absensi {typeConfig?.label?.toLowerCase()} Anda telah tercatat
            </p>
          </div>
          
          {/* Attendance details */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-white/80 text-sm">Jenis Absensi:</span>
              <div className="flex items-center space-x-2">
                <Icon name={typeConfig?.icon} size={16} className={typeConfig?.color} />
                <span className="text-white font-medium">{typeConfig?.label}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-white/80 text-sm">Waktu:</span>
              <span className="text-white font-medium">
                {attendanceData?.timestamp || new Date()?.toLocaleString('id-ID', {
                  timeZone: 'Asia/Jakarta',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit'
                })}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-white/80 text-sm">Tanggal:</span>
              <span className="text-white font-medium">
                {new Date()?.toLocaleDateString('id-ID', {
                  timeZone: 'Asia/Jakarta',
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-white/80 text-sm">Lokasi:</span>
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={14} className="text-success" />
                <span className="text-white font-medium text-sm">Area Sekolah</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-white/80 text-sm">Status:</span>
              <div className="flex items-center space-x-1">
                <Icon name="CheckCircle" size={14} className="text-success" />
                <span className="text-success font-medium text-sm">Terverifikasi</span>
              </div>
            </div>
          </div>
          
          {/* Additional info */}
          <div className="bg-primary/10 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={20} className="text-primary mt-0.5" />
              <div className="text-left">
                <p className="text-white text-sm font-medium mb-1">Informasi Penting:</p>
                <p className="text-white/80 text-xs leading-relaxed">
                  Data absensi telah tersimpan dan akan disinkronkan dengan sistem. 
                  Anda dapat melihat riwayat absensi di halaman dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Action buttons */}
      <div className="bg-black/20 backdrop-blur-sm px-4 py-6 border-t border-white/10">
        <div className="max-w-md mx-auto space-y-4">
          <Button
            variant="default"
            size="lg"
            onClick={handleGoToDashboard}
            className="w-full bg-white text-primary hover:bg-white/90"
          >
            <Icon name="LayoutDashboard" size={20} className="mr-2" />
            Kembali ke Dashboard
          </Button>
          
          <div className="text-center">
            <p className="text-white/70 text-sm">
              Otomatis kembali ke dashboard dalam {countdown} detik
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceSuccess;