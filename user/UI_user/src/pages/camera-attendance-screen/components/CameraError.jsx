import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CameraError = ({ 
  error, 
  onRetry, 
  onClose,
  className = '' 
}) => {
  const getErrorConfig = () => {
    switch (error?.type) {
      case 'permission':
        return {
          icon: 'ShieldX',
          title: 'Akses Kamera Ditolak',
          message: 'Aplikasi memerlukan akses kamera untuk mengambil foto absensi. Silakan izinkan akses kamera di pengaturan browser Anda.',
          color: 'text-error',
          bgColor: 'bg-error/10',
          showRetry: true,
          instructions: [
            'Klik ikon kunci/kamera di address bar',
            'Pilih "Izinkan" untuk akses kamera',
            'Refresh halaman dan coba lagi'
          ]
        };
      case 'unavailable':
        return {
          icon: 'CameraOff',
          title: 'Kamera Tidak Tersedia',
          message: 'Kamera tidak dapat diakses. Pastikan tidak ada aplikasi lain yang menggunakan kamera.',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          showRetry: true,
          instructions: [
            'Tutup aplikasi lain yang menggunakan kamera',
            'Periksa koneksi kamera eksternal',
            'Restart browser dan coba lagi'
          ]
        };
      case 'timeout':
        return {
          icon: 'Clock',
          title: 'Waktu Habis',
          message: 'Permintaan akses kamera memakan waktu terlalu lama. Silakan coba lagi.',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          showRetry: true,
          instructions: [
            'Periksa koneksi internet',
            'Pastikan kamera berfungsi normal',
            'Coba lagi dalam beberapa saat'
          ]
        };
      case 'network':
        return {
          icon: 'WifiOff',
          title: 'Koneksi Bermasalah',
          message: 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.',
          color: 'text-error',
          bgColor: 'bg-error/10',
          showRetry: true,
          instructions: [
            'Periksa koneksi WiFi atau data seluler',
            'Pastikan sinyal internet stabil',
            'Coba lagi setelah koneksi pulih'
          ]
        };
      default:
        return {
          icon: 'AlertCircle',
          title: 'Terjadi Kesalahan',
          message: error?.message || 'Terjadi kesalahan yang tidak diketahui. Silakan coba lagi.',
          color: 'text-error',
          bgColor: 'bg-error/10',
          showRetry: true,
          instructions: [
            'Refresh halaman',
            'Periksa pengaturan browser',
            'Hubungi admin jika masalah berlanjut'
          ]
        };
    }
  };

  const errorConfig = getErrorConfig();

  return (
    <div className={`fixed inset-0 bg-black z-200 flex flex-col ${className}`}>
      {/* Header */}
      <div className="bg-black/80 backdrop-blur-sm px-4 py-4 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name={errorConfig?.icon} size={24} className={errorConfig?.color} />
            <h2 className="text-white text-lg font-semibold">{errorConfig?.title}</h2>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:bg-white/10"
          >
            <Icon name="X" size={24} />
          </Button>
        </div>
      </div>
      {/* Error content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-6">
          {/* Error icon */}
          <div className={`w-20 h-20 mx-auto rounded-full ${errorConfig?.bgColor} flex items-center justify-center`}>
            <Icon name={errorConfig?.icon} size={40} className={errorConfig?.color} />
          </div>
          
          {/* Error message */}
          <div className="space-y-2">
            <h3 className="text-white text-xl font-semibold">{errorConfig?.title}</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              {errorConfig?.message}
            </p>
          </div>
          
          {/* Instructions */}
          {errorConfig?.instructions && (
            <div className="bg-white/5 rounded-lg p-4 text-left">
              <h4 className="text-white font-medium text-sm mb-3 flex items-center">
                <Icon name="Info" size={16} className="mr-2" />
                Langkah-langkah perbaikan:
              </h4>
              <ol className="space-y-2 text-white/70 text-sm">
                {errorConfig?.instructions?.map((instruction, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary font-medium mr-2 mt-0.5">{index + 1}.</span>
                    <span>{instruction}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
      {/* Action buttons */}
      <div className="bg-black/80 backdrop-blur-sm px-4 py-6 border-t border-white/10">
        <div className="max-w-md mx-auto space-y-3">
          {errorConfig?.showRetry && (
            <Button
              variant="default"
              size="lg"
              onClick={onRetry}
              className="w-full bg-primary hover:bg-primary/90"
            >
              <Icon name="RefreshCw" size={20} className="mr-2" />
              Coba Lagi
            </Button>
          )}
          
          <Button
            variant="outline"
            size="lg"
            onClick={onClose}
            className="w-full border-white/20 text-white hover:bg-white/10"
          >
            <Icon name="ArrowLeft" size={20} className="mr-2" />
            Kembali ke Dashboard
          </Button>
        </div>
        
        {/* Support info */}
        <div className="mt-4 text-center">
          <p className="text-white/50 text-xs">
            Butuh bantuan? Hubungi admin sekolah atau IT support
          </p>
        </div>
      </div>
    </div>
  );
};

export default CameraError;