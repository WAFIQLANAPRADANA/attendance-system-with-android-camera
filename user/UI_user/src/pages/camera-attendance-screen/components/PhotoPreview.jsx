import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const PhotoPreview = ({ 
  photoData, 
  onConfirm, 
  onRetake, 
  isSubmitting,
  className = '' 
}) => {
  const [showFullscreen, setShowFullscreen] = useState(false);

  const getCurrentTimestamp = () => {
    return new Date()?.toLocaleString('id-ID', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const handleConfirm = async () => {
    if (onConfirm) {
      await onConfirm({
        photoData,
        timestamp: getCurrentTimestamp(),
        location: {
          lat: -6.2088, // Mock Jakarta coordinates
          lng: 106.8456
        }
      });
    }
  };

  return (
    <div className={`fixed inset-0 bg-black z-200 flex flex-col ${className}`}>
      {/* Header */}
      <div className="bg-black/80 backdrop-blur-sm px-4 py-4 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="CheckCircle" size={24} className="text-success" />
            <div>
              <h2 className="text-white text-lg font-semibold">Foto Berhasil Diambil</h2>
              <p className="text-white/70 text-sm">Periksa dan konfirmasi foto Anda</p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowFullscreen(!showFullscreen)}
            className="text-white hover:bg-white/10"
          >
            <Icon name={showFullscreen ? "Minimize2" : "Maximize2"} size={20} />
          </Button>
        </div>
      </div>

      {/* Photo preview */}
      <div className="flex-1 relative overflow-hidden bg-black">
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="relative max-w-md w-full">
            <Image
              src={photoData}
              alt="Foto absensi preview"
              className="w-full h-auto rounded-lg border-2 border-white/20 shadow-2xl"
            />
            
            {/* Photo info overlay */}
            <div className="absolute bottom-2 left-2 right-2 bg-black/70 backdrop-blur-sm rounded-md p-2">
              <div className="flex items-center justify-between text-white text-xs">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={12} />
                  <span>{getCurrentTimestamp()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="MapPin" size={12} className="text-success" />
                  <span>Area Sekolah</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="bg-black/80 backdrop-blur-sm px-4 py-6 border-t border-white/10">
        <div className="max-w-md mx-auto space-y-4">
          {/* Primary action */}
          <Button
            variant="default"
            size="lg"
            onClick={handleConfirm}
            disabled={isSubmitting}
            loading={isSubmitting}
            className="w-full bg-success hover:bg-success/90 text-white"
          >
            {isSubmitting ? (
              <>
                <Icon name="Loader2" size={20} className="mr-2 animate-spin" />
                Mengirim Absensi...
              </>
            ) : (
              <>
                <Icon name="Check" size={20} className="mr-2" />
                Konfirmasi & Kirim Absensi
              </>
            )}
          </Button>
          
          {/* Secondary actions */}
          <div className="flex space-x-3">
            <Button
              variant="outline"
              size="lg"
              onClick={onRetake}
              disabled={isSubmitting}
              className="flex-1 border-white/20 text-white hover:bg-white/10"
            >
              <Icon name="RotateCcw" size={18} className="mr-2" />
              Ambil Ulang
            </Button>
            
            <Button
              variant="ghost"
              size="lg"
              onClick={() => setShowFullscreen(!showFullscreen)}
              disabled={isSubmitting}
              className="flex-1 text-white hover:bg-white/10"
            >
              <Icon name="Eye" size={18} className="mr-2" />
              {showFullscreen ? 'Normal' : 'Perbesar'}
            </Button>
          </div>
        </div>
        
        {/* Info text */}
        <div className="mt-4 text-center">
          <p className="text-white/60 text-xs">
            Pastikan wajah terlihat jelas dan foto diambil di area sekolah
          </p>
        </div>
      </div>

      {/* Fullscreen overlay */}
      {showFullscreen && (
        <div className="fixed inset-0 bg-black z-300 flex items-center justify-center p-4">
          <div className="relative max-w-full max-h-full">
            <Image
              src={photoData}
              alt="Foto absensi fullscreen"
              className="max-w-full max-h-full object-contain"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowFullscreen(false)}
              className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/70"
            >
              <Icon name="X" size={24} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoPreview;