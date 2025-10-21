import React, { useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CameraPreview = ({ 
  stream, 
  onCapture, 
  isCapturing, 
  facingMode, 
  onToggleCamera,
  locationStatus,
  className = '' 
}) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [flashEnabled, setFlashEnabled] = useState(false);

  useEffect(() => {
    if (videoRef?.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const handleCapture = async () => {
    if (!videoRef?.current || !canvasRef?.current || locationStatus !== 'valid') return;

    const video = videoRef?.current;
    const canvas = canvasRef?.current;
    const context = canvas?.getContext('2d');

    canvas.width = video?.videoWidth;
    canvas.height = video?.videoHeight;
    
    // Apply flash effect if enabled
    if (flashEnabled) {
      const flashOverlay = document.createElement('div');
      flashOverlay.className = 'fixed inset-0 bg-white z-300 pointer-events-none';
      document.body?.appendChild(flashOverlay);
      
      setTimeout(() => {
        document.body?.removeChild(flashOverlay);
      }, 200);
    }
    
    context?.drawImage(video, 0, 0);
    
    // Add timestamp overlay
    const timestamp = new Date()?.toLocaleString('id-ID', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    
    context.fillStyle = 'rgba(0, 0, 0, 0.7)';
    context?.fillRect(10, canvas?.height - 60, 300, 40);
    context.fillStyle = 'white';
    context.font = '16px Inter';
    context?.fillText(`Absensi: ${timestamp}`, 20, canvas?.height - 35);
    
    const imageData = canvas?.toDataURL('image/jpeg', 0.8);
    
    if (onCapture) {
      await onCapture(imageData);
    }
  };

  const toggleFlash = () => {
    setFlashEnabled(!flashEnabled);
  };

  return (
    <div className={`relative flex-1 overflow-hidden bg-black ${className}`}>
      {/* Video Preview */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
      />
      
      {/* Hidden canvas for capture */}
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Face positioning guide overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative">
          {/* Outer guide circle */}
          <div className="w-72 h-72 border-2 border-white/40 rounded-full flex items-center justify-center">
            {/* Inner guide circle */}
            <div className="w-64 h-64 border border-white/60 rounded-full flex items-center justify-center">
              {/* Face positioning indicator */}
              <div className="w-48 h-56 border border-white/80 rounded-full relative">
                <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white/80 rounded-full"></div>
                <div className="absolute top-20 left-12 w-1.5 h-1.5 bg-white/60 rounded-full"></div>
                <div className="absolute top-20 right-12 w-1.5 h-1.5 bg-white/60 rounded-full"></div>
                <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-white/60 rounded-full"></div>
              </div>
            </div>
          </div>
          
          {/* Positioning text */}
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center">
            <p className="text-white text-sm font-medium">Posisikan wajah di dalam lingkaran</p>
            <p className="text-white/80 text-xs mt-1">Pastikan pencahayaan cukup</p>
          </div>
        </div>
      </div>
      
      {/* Camera controls */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center space-x-8 px-8">
        {/* Flash toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleFlash}
          className={`w-12 h-12 rounded-full ${
            flashEnabled 
              ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-400/30' :'bg-black/30 text-white border border-white/20'
          } backdrop-blur-sm`}
        >
          <Icon name={flashEnabled ? "Zap" : "ZapOff"} size={20} />
        </Button>
        
        {/* Capture button */}
        <Button
          variant="default"
          size="icon"
          onClick={handleCapture}
          disabled={locationStatus !== 'valid' || isCapturing}
          loading={isCapturing}
          className={`w-20 h-20 rounded-full ${
            locationStatus === 'valid' ?'bg-primary hover:bg-primary/90 border-4 border-white/30' :'bg-gray-500 cursor-not-allowed border-4 border-gray-400/30'
          } transition-all duration-200`}
        >
          {isCapturing ? (
            <Icon name="Loader2" size={32} className="animate-spin text-white" />
          ) : (
            <Icon name="Camera" size={32} className="text-white" />
          )}
        </Button>
        
        {/* Camera toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCamera}
          className="w-12 h-12 rounded-full bg-black/30 text-white border border-white/20 backdrop-blur-sm"
        >
          <Icon name="RotateCcw" size={20} />
        </Button>
      </div>
      
      {/* Location warning overlay */}
      {locationStatus !== 'valid' && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
          <div className="bg-black/80 rounded-lg p-6 mx-4 text-center">
            <Icon name="MapPinOff" size={48} className="text-warning mx-auto mb-4" />
            <h3 className="text-white text-lg font-semibold mb-2">Lokasi Tidak Valid</h3>
            <p className="text-white/80 text-sm mb-4">
              Anda harus berada dalam radius 10 meter dari area sekolah untuk melakukan absensi foto.
            </p>
            <div className="flex items-center justify-center space-x-2 text-warning text-sm">
              <Icon name="AlertTriangle" size={16} />
              <span>Silakan pindah ke area yang diizinkan</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraPreview;