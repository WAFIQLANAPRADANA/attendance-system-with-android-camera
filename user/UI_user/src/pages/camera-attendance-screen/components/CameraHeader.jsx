import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import LocationStatusIndicator from '../../../components/ui/LocationStatusIndicator';

const CameraHeader = ({ 
  onClose, 
  locationStatus, 
  onLocationChange,
  className = '' 
}) => {
  const getCurrentTime = () => {
    return new Date()?.toLocaleTimeString('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCurrentDate = () => {
    return new Date()?.toLocaleDateString('id-ID', {
      timeZone: 'Asia/Jakarta',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className={`bg-black/80 backdrop-blur-sm border-b border-white/10 ${className}`}>
      <div className="px-4 py-4">
        {/* Top row - Close button and time */}
        <div className="flex items-center justify-between mb-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:bg-white/10 w-10 h-10"
          >
            <Icon name="X" size={24} />
          </Button>
          
          <div className="text-center">
            <p className="text-white text-lg font-semibold">{getCurrentTime()}</p>
            <p className="text-white/70 text-xs">{getCurrentDate()}</p>
          </div>
          
          <div className="w-10 h-10"></div> {/* Spacer for centering */}
        </div>
        
        {/* Title and subtitle */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <Icon name="Camera" size={20} className="text-white" />
            <h1 className="text-white text-lg font-semibold">Foto Absensi</h1>
          </div>
          <p className="text-white/80 text-sm">Ambil foto untuk verifikasi kehadiran</p>
        </div>
        
        {/* Location status */}
        <div className="flex items-center justify-center">
          <LocationStatusIndicator 
            onLocationChange={onLocationChange}
            className="bg-black/40 border border-white/20"
          />
        </div>
      </div>
      
      {/* Instructions bar */}
      <div className="bg-black/60 px-4 py-2 border-t border-white/10">
        <div className="flex items-center justify-center space-x-4 text-xs text-white/80">
          <div className="flex items-center space-x-1">
            <Icon name="Eye" size={14} />
            <span>Hadap kamera</span>
          </div>
          <div className="w-px h-4 bg-white/20"></div>
          <div className="flex items-center space-x-1">
            <Icon name="Sun" size={14} />
            <span>Cahaya cukup</span>
          </div>
          <div className="w-px h-4 bg-white/20"></div>
          <div className="flex items-center space-x-1">
            <Icon name="MapPin" size={14} />
            <span>Area sekolah</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CameraHeader;